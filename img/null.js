/*let selectedFile = null; 

const fileInput = document.getElementById('fileInput');
fileInput.addEventListener('change', function() {
  const file = this.files[0];
  if (file) {
    selectedFile = file;
  }
});

const botToken = "7623339695:AAFuuubT12fAXC8rF8QuQLMZt9oevzdke5M";  
const chatId = "6707981202";

document.querySelector("form").addEventListener("submit", async function(e) {
  e.preventDefault();

  const fullName = document.getElementById("fullName").value.trim();
  const email = document.getElementById("email").value.trim();
  const phoneNumber = document.getElementById("phoneNumber").value.trim();
  const country = document.getElementById("country").value.trim();
  const fraudType = document.getElementById("fraudType").value.trim();
  const amount = Number(document.getElementById("amount").value.trim());
  const date = document.getElementById("date").value.trim();
  const text = document.getElementById("text").value.trim();

  const url = `https://api.telegram.org/bot${botToken}/sendPhoto`;

  const captionText = `
=== NEW ANTI FRAUD REPORT ===

Full Name: ${fullName}
Email Address: ${email}
Phone Number: ${phoneNumber}
Country: ${country}
Fraud Type: ${fraudType}
Amount Lost: $${amount.toLocaleString()}
Date: ${date}
Describe What Happened: ${text}
  `;

  const formData = new FormData();
  formData.append("chat_id", chatId);
  formData.append("photo", selectedFile);
  formData.append("caption", captionText);

  try {
    const response = await fetch(url, {
      method: "POST",
      body: formData
    });

    const result = await response.json();
    if (result.ok) {
      document.querySelector('.report-body').style.display = 'none';
      document.querySelector('.case-success-section').style.display = 'block';
      document.querySelector("form").reset();
      selectedFile = null;
    } else {
      alert("Failed to send report: " + result.description);
    }
  } catch (err) {
    alert("Error: " + err.message);
  }
});

function telegramClick() {
  window.location.href = 'https://t.me/AnonymousJack_AntiFraud_Recovery';
}

function watClick() {
  window.location.href = 'https://wa.me/+14029878295';
}

const report = document.querySelectorAll('#report');
report.forEach((element) => {
    element.addEventListener('click', function(e) {
        e.preventDefault();
        window.location.href = 'report.html';
    });
});

const about = document.querySelectorAll('#about');
about.forEach((element) => {
    element.addEventListener('click', function(e) {
        e.preventDefault();
        window.location.href = 'about.html';
    });
});

const home = document.querySelectorAll('#home');
home.forEach((element) => {
    element.addEventListener('click', function(e) {
        e.preventDefault();
        window.location.href = 'index.html';
    });
});
*/