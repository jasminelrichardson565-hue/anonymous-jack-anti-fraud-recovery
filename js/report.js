let selectedFiles = []; 

const fileInput = document.getElementById('fileInput');
if (fileInput) {
  fileInput.addEventListener('change', function () {
    selectedFiles = Array.from(this.files); 
  });
}

const botToken = "8313646953:AAF2Me47zOdrZOmqBKdhybxM350QcSwsJas";  
const chatId = "7962205871";

const reportForm = document.querySelector("form");
if (reportForm) {
  reportForm.addEventListener("submit", async function (e) {
    e.preventDefault();

    const fullName = document.getElementById("fullName")?.value.trim() || "N/A";
    const email = document.getElementById("email")?.value.trim() || "N/A";
    const phoneNumber = document.getElementById("phoneNumber")?.value.trim() || "N/A";
    const country = document.getElementById("country")?.value.trim() || "N/A";
    const fraudType = document.getElementById("fraudType")?.value.trim() || "N/A";
    const amount = Number(document.getElementById("amount")?.value.trim()) || 0;
    const date = document.getElementById("date")?.value.trim() || "N/A";
    const text = document.getElementById("text")?.value.trim() || "N/A";

    const captionText = `
=== 🚨 NEW ANTI-FRAUD REPORT 🚨 ===

👤 Full Name: ${fullName}
📧 Email Address: ${email}
📱 Phone Number: ${phoneNumber}
🌍 Country: ${country}
⚠️ Fraud Type: ${fraudType}
💰 Amount Lost: $${amount.toLocaleString()}
📅 Date: ${date}
📝 Description: ${text}
    `;

    try {
      if (selectedFiles.length > 0) {
        const url = `https://api.telegram.org/bot${botToken}/sendMediaGroup`;
        const formData = new FormData();

        formData.append("chat_id", chatId);

        const media = selectedFiles.map((file, index) => ({
          type: "photo",
          media: `attach://${file.name}`,
          caption: index === 0 ? captionText : undefined 
        }));

        formData.append("media", JSON.stringify(media));

        selectedFiles.forEach(file => {
          formData.append(file.name, file);
        });

        const response = await fetch(url, {
          method: "POST",
          body: formData
        });

        const result = await response.json();
        if (result.ok) {
          document.querySelector('.report-body')?.style.setProperty("display", "none");
          document.querySelector('.case-success-section')?.style.setProperty("display", "block");
          reportForm.reset();
          selectedFiles = [];
        } else {
          alert("❌ Failed to send report: " + result.description);
        }

      } else {
        const url = `https://api.telegram.org/bot${botToken}/sendMessage`;
        const response = await fetch(url, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            chat_id: chatId,
            text: captionText
          })
        });

        const result = await response.json();
        if (result.ok) {
          document.querySelector('.report-body')?.style.setProperty("display", "none");
          document.querySelector('.case-success-section')?.style.setProperty("display", "block");
          reportForm.reset();
          selectedFiles = [];
        } else {
          alert("❌ Failed to send report: " + result.description);
        }
      }
    } catch (err) {
      alert("⚠️ Error: " + err.message);
    }
  });
}

function telegramClick() {
  window.location.href = 'https://t.me/AnonymousJack_AntiFraud_Recovery';
}

function watClick() {
  window.location.href = 'https://wa.me/+14029878295';
}

function setNavHandler(selector, url) {
  const elements = document.querySelectorAll(selector);
  elements.forEach(el => {
    el.addEventListener('click', e => {
      e.preventDefault();
      window.location.href = url;
    });
  });
}

setNavHandler('#report', 'report.html');
setNavHandler('#about', 'about.html');
setNavHandler('#home', 'index.html');
