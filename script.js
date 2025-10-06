const addBtn = document.getElementById('add');
const list = document.getElementById('list');
addBtn.onclick = () => {
  const task = document.getElementById('task');
  if (!task.value) return alert('Type a task');
  const li = document.createElement('li');
  li.textContent = task.value;
  list.appendChild(li);
  task.value = '';
};
