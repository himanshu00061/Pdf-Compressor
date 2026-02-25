function uploadPDF() {

    const fileInput = document.getElementById("pdfFile");
    const status = document.getElementById("status");

    if (fileInput.files.length === 0) {
        alert("Please select a PDF file");
        return;
    }

    const file = fileInput.files[0];

    const formData = new FormData();
    formData.append("pdf", file);

    status.innerText = "Compressing... Please wait";

    fetch("http://localhost:5000/compress", {
        method: "POST",
        body: formData
    })
    .then(response => response.blob())
    .then(blob => {
        const url = window.URL.createObjectURL(blob);
        const a = document.createElement("a");
        a.href = url;
        a.download = "compressed.pdf";
        a.click();

        status.innerText = "Compression completed!";
    })
    .catch(() => {
        status.innerText = "Error occurred";
    });
}