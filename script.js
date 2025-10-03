// script.js
document.getElementById('callBtn').addEventListener('click', function() {
  const phoneNumber = '0984954212';
  navigator.clipboard.writeText(phoneNumber).then(() => {
    alert('تم نسخ الرقم: ' + phoneNumber);
  }).catch(err => {
    console.error('فشل النسخ: ', err);
    // Fallback for older browsers
    const textArea = document.createElement('textarea');
    textArea.value = phoneNumber;
    document.body.appendChild(textArea);
    textArea.select();
    try {
      document.execCommand('copy');
      alert('تم نسخ الرقم: ' + phoneNumber);
    } catch (err) {
      alert('يرجى نسخ الرقم يدويًا: ' + phoneNumber);
    }
    document.body.removeChild(textArea);
  });
});