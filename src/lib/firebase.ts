import { initializeApp, getApps, getApp } from "firebase/app";
import { getFirestore, collection, addDoc, doc, setDoc, updateDoc, onSnapshot, query, orderBy } from "firebase/firestore";
import firebaseConfigJson from "../../firebase-applet-config.json";
import { AdmissionApplication } from "../types";

const firebaseConfig = {
  apiKey: firebaseConfigJson.apiKey,
  authDomain: firebaseConfigJson.authDomain,
  projectId: firebaseConfigJson.projectId,
  storageBucket: firebaseConfigJson.storageBucket,
  messagingSenderId: firebaseConfigJson.messagingSenderId,
  appId: firebaseConfigJson.appId,
};

const app = getApps().length > 0 ? getApp() : initializeApp(firebaseConfig);

// Use named firestore database ID from config if present
export const db = firebaseConfigJson.firestoreDatabaseId
  ? getFirestore(app, firebaseConfigJson.firestoreDatabaseId)
  : getFirestore(app);

const ADMISSIONS_COLLECTION = "admissions";

// Real-time listener for admission applications
export const subscribeAdmissions = (onUpdate: (admissions: AdmissionApplication[]) => void) => {
  try {
    const q = query(collection(db, ADMISSIONS_COLLECTION));
    return onSnapshot(
      q,
      (snapshot) => {
        const items: AdmissionApplication[] = [];
        snapshot.forEach((doc) => {
          const data = doc.data() as AdmissionApplication;
          items.push({ ...data, id: data.id || doc.id });
        });
        // Sort descending by submittedAt
        items.sort((a, b) => new Date(b.submittedAt).getTime() - new Date(a.submittedAt).getTime());
        if (items.length > 0) {
          onUpdate(items);
        }
      },
      (error) => {
        console.warn("Firestore snapshot error (falling back to local):", error);
      }
    );
  } catch (err) {
    console.warn("Firestore subscription error:", err);
    return () => {};
  }
};

// Save a new admission application to Firestore
export const saveAdmissionToFirestore = async (admission: AdmissionApplication) => {
  try {
    const docRef = doc(db, ADMISSIONS_COLLECTION, admission.id);
    await setDoc(docRef, admission, { merge: true });
    return true;
  } catch (err) {
    console.error("Error saving admission to Firestore:", err);
    return false;
  }
};

// Update status (Approve/Reject) in Firestore
export const updateAdmissionStatusInFirestore = async (
  id: string,
  status: "Approved" | "Rejected" | "Pending",
  adminComment?: string
) => {
  try {
    const docRef = doc(db, ADMISSIONS_COLLECTION, id);
    await updateDoc(docRef, {
      status,
      adminComment: adminComment || "",
    });
    return true;
  } catch (err) {
    console.error("Error updating admission status in Firestore:", err);
    return false;
  }
};
