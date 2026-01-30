// ================= auth.js =================
function getUsers(){ return JSON.parse(localStorage.getItem("users")) || []; }
function saveUsers(u){ localStorage.setItem("users", JSON.stringify(u)); }

function register(){
  const users = getUsers();
  users.push({
    name: regName.value,
    email: regEmail.value,
    username: regUser.value,
    password: regPass.value
  });
  saveUsers(users);
  window.location = "home.html";
}

function login(){
  const users = getUsers();
  const ok = users.find(u => u.username === loginUser.value && u.password === loginPass.value);
  if(ok) window.location = "home.html";
  else alert("Invalid user");
}

function logout(){ window.location = "index.html"; }
function goRegister(){ window.location = "register.html"; }
function goLogin(){ window.location = "index.html"; }
