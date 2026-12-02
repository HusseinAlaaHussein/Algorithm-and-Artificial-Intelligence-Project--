
// اختيار نوع الحساب
const userType = document.getElementById("userType");

if (userType) {
    const restaurantFields = document.getElementById("restaurantFields");
    const charityFields = document.getElementById("charityFields");

    userType.addEventListener("change", function () {
        restaurantFields.style.display =
            this.value === "restaurant" ? "block" : "none";

        charityFields.style.display =
            this.value === "charity" ? "block" : "none";
    });
}

// التحقق من تطابق كلمة المرور
const registerForm = document.getElementById("registerForm");

if (registerForm) {
    registerForm.addEventListener("submit", function (event) {
        event.preventDefault();

        const password = document.getElementById("password").value;
        const confirmPassword = document.getElementById("confirmPassword").value;

        if (password !== confirmPassword) {
            alert("كلمتا المرور غير متطابقتين!");
            return;
        }

        alert("كلمتا المرور متطابقتان بنجاح!");
    });
}
