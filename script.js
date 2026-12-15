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

const likes = ["มายคราฟโปเกม่อน", "ชาไทย", "แจฮยอน", "เนื้อย่าง"];

const ui = document.querySelector("#likeList");

for (const item of likes) {
    const li = document.createElement("li");
    li.textContent = item;
    ui.appendChild(li);
}

const likeInput = document.querySelector("#likeInput");
const addBtn = document.querySelector("#addBtn");

addBtn.addEventListener("click", () => {
    if (likeInput.value.trim() === "") {
        return;
    }
    const li = document.createElement("li");
    li.textContent = (likeInput.value.trim());
    ui.appendChild(li);
    likeInput.value = "";
});