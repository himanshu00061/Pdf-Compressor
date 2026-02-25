const express = require("express");
const multer = require("multer");
const cors = require("cors");
const { exec } = require("child_process");
const fs = require("fs");

const app = express();
app.use(cors());

// Storage for uploaded files
const upload = multer({ dest: "uploads/" });

// Create folders if not exist
if (!fs.existsSync("uploads")) fs.mkdirSync("uploads");
if (!fs.existsSync("compressed")) fs.mkdirSync("compressed");

// API to compress PDF
app.post("/compress", upload.single("pdf"), (req, res) => {

    const inputPath = req.file.path;
    const outputPath = `compressed/compressed-${Date.now()}.pdf`;

    // Ghostscript command
   const command = `gswin64c -sDEVICE=pdfwrite -dCompatibilityLevel=1.4 -dPDFSETTINGS=/screen -dNOPAUSE -dQUIET -dBATCH -sOutputFile="${outputPath}" "${inputPath}"`;
    exec(command, (error) => {
        if (error) {
            console.log(error);
            return res.status(500).send("Compression failed");
        }

        res.download(outputPath, () => {
            fs.unlinkSync(inputPath); // delete original file
        });
    });
});

app.listen(5000, () => {
    console.log("Server running on port 5000");
});