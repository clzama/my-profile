const btn = document.querySelector("#helloBtn");
const message = document.querySelector("#message");
let count = 0;

btn.addEventListener("click", () => {
    count = count + 1;
    message.textContent = `สวัสดี! คุณได้กดปุ่มนี้ ${count} ครั้งแล้ว`;
    if (count === 10) {
        message.textContent = `สวัสดี! ยินดีด้วย คุณได้กดปุ่มนี้ ${count} ครั้งแล้ว`;
    }
});