const password = document.getElementById("password");
const length = document.getElementById("length");
const generate = document.getElementById("generate");
const copy = document.getElementById("copy");

const characters =
    "ABCDEFGHIJKLMNOPQRSTUVWXYZ" +
    "abcdefghijklmnopqrstuvwxyz" +
    "0123456789" +
    "!@#$%^&*()_+";

generate.addEventListener("click", function () {

    if (length.value < 8 || length.value > 32) {
    alert("Password uzunligi 8 dan 32 gacha bo‘lishi kerak!");
    return;
 }  

    let result = "";

    for (let i = 0; i < length.value; i++) {

        const random =
            Math.floor(Math.random() * characters.length);

        result += characters[random];
    }

    password.value = result;
});

copy.addEventListener("click", function () {

    navigator.clipboard.writeText(password.value);

    copy.innerHTML = "✅";

    setTimeout(function () {
        copy.innerHTML = "📋";
    }, 1000);
});