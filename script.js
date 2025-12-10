function sendMsg() {
  const msgBox = document.getElementById('messages');
  const input = document.getElementById('msgInput');
  const text = input.value.trim();
  if (!text) return;
  const div = document.createElement('div');
  div.textContent = text;
  msgBox.appendChild(div);
  input.value = "";
  msgBox.scrollTop = msgBox.scrollHeight;
}
