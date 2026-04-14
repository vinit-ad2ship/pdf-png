import pdf from "pdf-poppler";
import fs from "fs";
import path from "path";

export const convertPDFToPNG = async (filePath) => {
  try {
    const outputDir = path.join("output");

    // create folder if not exists
    if (!fs.existsSync(outputDir)) {
      fs.mkdirSync(outputDir);
    }

    const options = {
      format: "png",
      out_dir: outputDir,
      out_prefix: "page",
      page: null
    };

    // convert PDF → PNG
    await pdf.convert(filePath, options);

    // read generated files
    const files = fs.readdirSync(outputDir);

    const images = files
      .filter(file => file.endsWith(".png"))
      .map(file => `http://localhost:5000/output/${file}`);

    return images;

  } catch (error) {
    console.error("Conversion Error:", error);
    throw error;
  }
};