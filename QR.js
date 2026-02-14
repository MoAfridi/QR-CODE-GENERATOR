function generateQR() {
        let text = document.getElementById("qrText").value;

        let qrContainer = document.getElementById("qrcode");
        qrContainer.innerHTML = ""; // clear old QR

        if (text.trim() === "") {
            alert("Please enter something!");
            return;
        }

        new QRCode(qrContainer, {
            text: text,
            width: 200,
            height: 200,
        });
    }