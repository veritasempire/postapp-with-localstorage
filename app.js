const card = document.getElementById("card")

window.flipCard = function() {
  card.classList.toggle("flipped")
}

window.togglePassword = function(id, icon) {
  const input = document.getElementById(id)
  input.type = input.type === "password" ? "text" : "password"
  icon.textContent = input.type === "password" ? "👁️" : "🙈"
}

// SIGNUP
window.validateSignup = function() {

  const user = document.getElementById("signupUser").value.trim()
  const email = document.getElementById("signupEmail").value.trim()
  const pass = document.getElementById("signupPass").value.trim()
  const errorMsg = document.getElementById("errorMsg")

  errorMsg.textContent = ""

  if (!user || !email || !pass) {
    errorMsg.textContent = "All fields are required"
    return
  }

  // Check if user already exists
  const existingUser = JSON.parse(localStorage.getItem(email))

  if (existingUser) {
    errorMsg.textContent = "User already exists"
    return
  }

  // Save user
  const userData = {
    username: user,
    email: email,
    password: pass
  }

  localStorage.setItem(email, JSON.stringify(userData))

  Swal.fire({
    title: 'Account Created!',
    text: 'Your account has been successfully created.',
    icon: 'success',
    confirmButtonText: 'OK'
  }).then(() => {
    card.classList.remove("flipped");
  });
}

// LOGIN
window.validateLogin = function() {

  const email = document.getElementById("loginEmail").value.trim()
  const pass = document.getElementById("loginPass").value.trim()
  const errorMsg = document.getElementById("loginErrorMsg")

  errorMsg.textContent = ""

  if (!email || !pass) {
    errorMsg.textContent = "All fields are required"
    return
  }

  const userData = JSON.parse(localStorage.getItem(email))

  if (!userData) {
    errorMsg.textContent = "User not found"
    return
  }

  if (userData.password !== pass) {
    errorMsg.textContent = "Incorrect password"
    return
  }

  // Save session
  localStorage.setItem("loggedInUser", email)

  Swal.fire({
    title: 'Login Successful!',
    text: 'Welcome to your dashboard',
    icon: 'success',
    confirmButtonText: 'Continue'
  }).then(() => {
    window.location.href = "./dashboard.html";
  });
}