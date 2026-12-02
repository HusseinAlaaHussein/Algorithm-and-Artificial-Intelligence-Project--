
// Food Rescue - Shared Front-End Interactions

document.addEventListener("DOMContentLoaded", function () {

    // تحديد رابط الصفحة الحالية في القوائم
    const currentPage = window.location.pathname.split("/").pop();

    document.querySelectorAll(".nav-links a, .sidebar a, .admin-sidebar a")
        .forEach(function (link) {
            const linkPage = link.getAttribute("href");

            if (linkPage === currentPage) {
                link.classList.add("active");
            }
        });

    // رسالة عامة للتنبيهات
    window.showMessage = function (message) {
        alert(message);
    };

});
