function generateQRCode() {
                var inputText = document.getElementById("inputText").value;
                var qrcodeContainer = document.getElementById("qrcode");
                console.log(inputText);
                console.log(typeof inputText);
                qrcodeContainer.innerHTML = "";
                if (!inputText.trim()) {
                   alert("Please enter a URL");
                   return;
                }
                QRCode.toCanvas(qrcodeContainer, inputText, function (error) {
                    if (error) console.error(error);
                    console.log("QR code generated!");
                    document.getElementById("downloadBtn").style.display = "block";
                });
}

function downloadQR() {
    const canvas = document.getElementById("qrcode");

    const link = document.createElement("a");

    link.download = "qrcode.jpg";

    link.href = canvas.toDataURL("image/jpeg", 1.0);

    link.click();
}

document.addEventListener("DOMContentLoaded", function() {
    const inputText = document.getElementById("inputText");
    const qrcodeContainer = document.getElementById("qrcode");
    const generateBtn = document.getElementById("generateBtn");

    generateBtn.addEventListener("click", function() {
        const text = inputText.value.trim();
        if (text) {
            qrcodeContainer.innerHTML = "";
            QRCode.toCanvas(qrcodeContainer, text, function (error) {
                if (error) console.error(error);
                console.log("QR code generated!");
            });
        }
    });
});