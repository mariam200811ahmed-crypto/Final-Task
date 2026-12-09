// JavaScript: التفاعل مع أزرار الصفحة

const welcomeButton = document.getElementById("welcomeBtn");
const themeButton = document.getElementById("themeBtn");
const welcomeMessage = document.getElementById("welcomeMessage");

// عرض رسالة ترحيب عند الضغط على الزر
welcomeButton.addEventListener("click", function () {
    welcomeMessage.textContent =
        "أهلًا وسهلًا بك في صفحة البحث! نتمنى لك قراءة ممتعة ومفيدة.";
});

// تغيير ألوان خلفية الصفحة عند الضغط على الزر
themeButton.addEventListener("click", function () {
    document.body.classList.toggle("alternate-theme");

    if (document.body.classList.contains("alternate-theme")) {
        themeButton.textContent = "العودة إلى اللون الأصلي";
    } else {
        themeButton.textContent = "تغيير لون الخلفية";
    }
});
