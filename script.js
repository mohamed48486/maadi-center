function sendWhatsApp() {

    let childName = document.getElementById("childName").value;
    let age = document.getElementById("age").value;
    let phone = document.getElementById("phone").value;

    let message =
`السلام عليكم، أريد حجز موعد في مركز حدائق المعادي للتخاطب وصعوبات التعلم

اسم الطفل: ${childName}
العمر: ${age}
رقم ولي الأمر: ${phone}`;

    let whatsappUrl =
`https://wa.me/201099776431?text=${encodeURIComponent(message)}`;

    window.open(whatsappUrl, "_blank");
}