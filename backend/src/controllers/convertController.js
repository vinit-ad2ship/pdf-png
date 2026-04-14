import fs from "fs";
import { convertPDFToPNG } from "../services/convertService.js";

export const convertPDF = async (req, res) => {
  try {
    if (!req.file) {
      return res.status(400).json({
        success: false,
        error: "No file uploaded"
      });
    }

    const filePath = req.file.path;

    const images = await convertPDFToPNG(filePath);

    fs.unlinkSync(filePath);

    res.json({
      success: true,
      message: "PDF converted successfully",
      images
    });

  } catch (error) {
    console.log(error);
    res.status(500).json({
      success: false,
      error: "Conversion failed"
    });
  }
};