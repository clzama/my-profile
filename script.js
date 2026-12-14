const btn = document.querySelector("#helloBtn");
const message = document.querySelector("#message");
const resetBtn = document.querySelector("#resetBtn");

let count = 0;

btn.addEventListener("click", () => {
    count = count + 1;
    message.textContent = `คุณได้กดปุ่ม ${count} ครั้ง`;
    if (count >= 10) {
        message.textContent = `ขอแสดงความยินดี คุณได้กดปุ่ม ${count} ครั้งแล้ว!`;
    }
});

resetBtn.addEventListener("click", () => {
    count = 0;
    message.textContent = 'คุณได้รีเซ็ตจำนวนการกดปุ่มแล้ว';
});

const fruits = ["ส้ม","มะม่วง", "กล้วย"];

for (const fruit of fruits) {
    console.log(fruit);
}

const likes = ["มายคราฟโปเกม่อน", "ชาไทย", "แจฮยอน", "เนื้อย่าง"];

const ui = document.querySelector("#likeList");

const li = document.createElement("li");

for (const item of likes) {
    const li = document.createElement("li");
    li.textContent = item;
    ui.appendChild(li);
}
