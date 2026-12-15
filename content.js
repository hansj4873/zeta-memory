//console.log("Zeta Memory Extension Loaded v0.1.1");
const button1 = document.createElement("button");

button1.textContent = "기억 도우미";

button1.style.cssText = `
    position: fixed;
    bottom: 100px;
    right: 20px;
    z-index: 99999;
    padding: 12px 20px;
    background-color: purple;
    color: white;
    border: none;
    border-radius: 20px;
    cursor: pointer;
`;
/*
position: fixed;           화면 기준 위치 고정
bottom: 100px;             하단에서 100px
right: 20px;               우측에서 20px
z-index: 99999;            겹침 순서 설정
padding: 12px 20px;        내부 여백 상하 12, 좌우 20
background-color: purple;  배경색
color: white;              글자색
border: none;              테두리 제거
border-radius: 20px;       모서리 둥글기
cursor: pointer;           마우스 커서 변경
*/

document.body.appendChild(button1);

let count = 0;

button1.addEventListener("click", () => {
  count++;
  button1.textContent = `기억 도우미 (${count})`;

  console.log("버튼 클릭", count);
});

//
const button2 = document.createElement("button");
