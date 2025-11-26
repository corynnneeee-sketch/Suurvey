import formidable from "formidable";
import { Storage } from "@google-cloud/storage";

export const config = { api: { bodyParser: false } };

export default async function handler(req, res) {
  if (req.method !== "POST") {
    return res.status(405).json({ message: "Only POST allowed", success: false });
  }

  const form = new formidable.IncomingForm();
  form.parse(req, async (err, fields, files) => {
    if (err) return res.status(500).json({ message: "Form parse error", success: false });

    try {
      const storage = new Storage({
        projectId: process.env.GC_PROJECT_ID,
        credentials: JSON.parse(process.env.GC_SERVICE_ACCOUNT)
      });

      const bucket = storage.bucket(process.env.GC_BUCKET_NAME);
      const file = files.document; // Must match input name="document"

      await bucket.upload(file.filepath, { destination: file.originalFilename });

      res.status(200).json({ message: "File uploaded successfully!", success: true });
    } catch (error) {
      console.error(error);
      res.status(500).json({ message: "Upload failed", success: false });
    }
  });
}
