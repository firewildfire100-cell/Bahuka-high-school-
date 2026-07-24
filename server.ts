import express from "express";
import path from "path";
import { createServer as createViteServer } from "vite";
import { GoogleGenAI } from "@google/genai";
import dotenv from "dotenv";

dotenv.config();

const app = express();
const PORT = 3000;

app.use(express.json({ limit: "25mb" }));
app.use(express.urlencoded({ extended: true, limit: "25mb" }));

// Server-side Gemini AI initialization
const getAiClient = () => {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) return null;
  return new GoogleGenAI({
    apiKey,
    httpOptions: {
      headers: {
        "User-Agent": "aistudio-build",
      },
    },
  });
};

// ZIP Source Download Endpoint
import { execSync } from "child_process";
import fs from "fs";

app.get("/api/download-zip", (req, res) => {
  try {
    const zipPath = path.join(process.cwd(), "bahuka-high-school-source-code.zip");
    const pyScript = `
import zipfile, os
zip_path = 'bahuka-high-school-source-code.zip'
with zipfile.ZipFile(zip_path, 'w', zipfile.ZIP_DEFLATED) as z:
    for root, dirs, files in os.walk('.'):
        if any(skip in root for skip in ['node_modules', 'dist', '.git']):
            continue
        for f in files:
            if f.endswith('.zip') or f.endswith('.tar.gz'): continue
            fp = os.path.join(root, f)
            z.write(fp, os.path.relpath(fp, '.'))
`;
    fs.writeFileSync("/tmp/make_zip.py", pyScript);
    execSync("python3 /tmp/make_zip.py", { cwd: process.cwd() });
    
    res.download(zipPath, "bahuka-high-school-source-code.zip", (err) => {
      if (err && !res.headersSent) {
        res.status(500).send("Error serving zip file");
      }
    });
  } catch (err: any) {
    console.error("Zip generation error:", err);
    res.status(500).json({ error: "Failed to create source ZIP archive" });
  }
});

// API Endpoints
app.get("/api/health", (req, res) => {
  res.json({
    status: "ok",
    school: "Bahuka High School",
    code: "3765",
    eiin: "131220",
    timestamp: new Date().toISOString(),
  });
});

// Gemini AI Helper Endpoints
app.post("/api/ai/generate-notice", async (req, res) => {
  try {
    const { topic, audience, category, lang } = req.body;
    const ai = getAiClient();
    if (!ai) {
      return res.status(500).json({
        error: "GEMINI_API_KEY is not configured.",
        noticeText: `[Draft Notice - ${topic}] Dear ${audience || "Students and Parents"}, Please be informed regarding ${topic}. Official notice issued by Bahuka High School Administration.`,
      });
    }

    const prompt = `You are the Administrative Officer at Bahuka High School (Sirajganj, Bangladesh, EIIN: 131220).
Draft an official school notice regarding: "${topic}".
Target audience: ${audience || "All Students, Teachers, and Parents"}.
Notice Category: ${category || "General"}.
Language requested: ${lang === "bn" ? "Bangla (Bengali)" : "English"}.

Include a formal heading, school header details (Bahuka High School, Sirajganj), clear bullet points if necessary, important dates, and a signature line from the Head Teacher / Principal. Ensure high clarity and academic decorum.`;

    const response = await ai.models.generateContent({
      model: "gemini-3.6-flash",
      contents: prompt,
    });

    return res.json({ noticeText: response.text });
  } catch (error: any) {
    console.error("AI Notice Error:", error);
    return res.status(500).json({ error: error.message || "Failed to generate AI notice" });
  }
});

app.post("/api/ai/student-advice", async (req, res) => {
  try {
    const { studentName, gpa, attendance, strengths, weakSubjects } = req.body;
    const ai = getAiClient();
    if (!ai) {
      return res.status(500).json({
        advice: `Keep up the dedication ${studentName}! Focus on improving performance in ${weakSubjects || "weaker subjects"} through daily revision and attending smart classroom sessions.`,
      });
    }

    const prompt = `You are an expert Academic Counselor at Bahuka High School (Sirajganj).
Provide personalized academic feedback and actionable improvement tips for a student with the following profile:
Student Name: ${studentName}
Current GPA: ${gpa}
Attendance Rate: ${attendance}%
Strong Subjects: ${strengths || "General Studies"}
Needs Improvement in: ${weakSubjects || "Mathematics, English"}

Provide 3 concise, encouraging bullet points with actionable daily study habits tailored for Bangladeshi secondary school curriculum (Classes 6-10).`;

    const response = await ai.models.generateContent({
      model: "gemini-3.6-flash",
      contents: prompt,
    });

    return res.json({ advice: response.text });
  } catch (error: any) {
    console.error("AI Student Advice Error:", error);
    return res.status(500).json({ error: error.message || "Failed to generate advice" });
  }
});

// Admission Applications API Endpoint (simulated backend storage)
const mockApplications: any[] = [];

app.post(["/api/admissions/submit", "/api/public/admission"], (req, res) => {
  const application = {
    id: req.body.id || `BHS-ADM-${Date.now().toString().slice(-5)}`,
    ...req.body,
    submittedAt: req.body.submittedAt || new Date().toISOString(),
    status: req.body.status || "Pending",
  };
  mockApplications.push(application);
  return res.json({ success: true, application });
});

app.get("/api/admissions/list", (req, res) => {
  return res.json({ success: true, applications: mockApplications });
});

async function startServer() {
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Bahuka High School ERP running on http://localhost:${PORT}`);
  });
}

startServer();
