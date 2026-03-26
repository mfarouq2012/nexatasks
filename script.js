// المستخدم الحالي (محليًا فقط)
let currentUser = { user: { username: "DemoUser" } };

// تسجيل دخول تجريبي
document.getElementById("user").innerText = "Logged in as: DemoUser";

// المهام (LocalStorage)
let tasks = JSON.parse(localStorage.getItem("tasks")) || [];
function saveTasks() {
  localStorage.setItem("tasks", JSON.stringify(tasks));
}

// اختيار الدور
function selectRole(role) {
  if (role === 'client') {
    document.getElementById('app').innerHTML = `
      <h2>Post a Task</h2>
      <input id="taskTitle" placeholder="Task title"><br><br>
      <input id="taskPrice" placeholder="Price"><br><br>
      <button onclick="postTask()">Post Task</button>
    `;
  } else if (role === 'freelancer') {
    showTasks();
  } else {
    document.getElementById('app').innerHTML = `
      <h2>Women Safe Zone 👩</h2>
      <p>Special safe tasks for women</p>
    `;
  }
}

// نشر مهمة
function postTask() {
  let title = document.getElementById('taskTitle').value;
  let price = document.getElementById('taskPrice').value;

  if (!title || !price) return alert("Fill all fields");

  tasks.push({
    title,
    price,
    status: "open",
    owner: currentUser.user.username,
    worker: null
  });

  saveTasks();
  alert("Task added ✅");
}

// عرض المهام
function showTasks() {
  let html = "<h2>Tasks</h2>";
  tasks.forEach((task, i) => {
    html += `
      <div>
        <b>${task.title}</b> - ${task.price} Pi<br>
        Owner: ${task.owner}<br>
        ${task.status === "open" ? `<button onclick="acceptTask(${i})">Accept</button>` : "✔ Accepted"}
        <hr>
      </div>
    `;
  });
  document.getElementById("app").innerHTML = html;
}

// قبول المهمة
function acceptTask(i) {
  tasks[i].status = "accepted";
  tasks[i].worker = currentUser.user.username;
  saveTasks();
  showTasks();
}

// الدفع (تعطيل مؤقت)
function payWithPi(amount) {
  alert("Payment skipped (Demo Mode)");
}