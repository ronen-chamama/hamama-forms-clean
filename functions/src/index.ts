import * as functions from "firebase-functions";
import * as admin from "firebase-admin";

admin.initializeApp();
const db = admin.firestore();
const bucket = admin.storage().bucket();

export const submitForm = functions.https.onRequest(async (req, res) => {
  try {
    if (req.method !== "POST") {
      res.status(405).send("Method Not Allowed");
      return;
    }

    const { publicId, data, signature } = req.body;
    if (!publicId || !signature) {
      res.status(400).send("Missing fields");
      return;
    }

    // שמירת החתימה ל-Storage
    const sigBuffer = Buffer.from(signature.split(",")[1], "base64");
    const sigPath = `signatures/${publicId}/${Date.now()}.png`;
    await bucket.file(sigPath).save(sigBuffer, { contentType: "image/png" });

    // כתיבת ההגשה ל-Firestore
    const subRef = await db.collection("submissions").add({
      formId: publicId,
      data,
      signatureStoragePath: sigPath,
      createdAt: Date.now(),
    });

    res.status(200).send({ ok: true, id: subRef.id });
  } catch (err: any) {
    console.error(err);
    res.status(500).send("Server error");
  }
});
