// =========================
// GLOBALS
// =========================
let posts = []
let currentUser = null

const usernameInput = document.getElementById("username")
const title = document.getElementById("title")
const description = document.getElementById("description")
const imageURL = document.getElementById("imageURL")
const imageFile = document.getElementById("imageFile")
const imagePreview = document.getElementById("imagePreview")
const feed = document.getElementById("feed")

let uploadedImage = ""

// =========================
// HANDLE IMAGE UPLOAD
// =========================
imageFile.addEventListener("change", function () {
  const file = this.files[0]

  if (!file) return

  const reader = new FileReader()

  reader.onload = function (e) {
    uploadedImage = e.target.result

    imagePreview.classList.remove("hidden")
    imagePreview.innerHTML = `<img src="${uploadedImage}" width="100%">`
  }

  reader.readAsDataURL(file)
})

// =========================
// LOAD USER
// =========================
function loadUser() {
  const userEmail = localStorage.getItem("loggedInUser")

  if (!userEmail) {
    window.location.href = "./index.html"
    return
  }

  const userData = JSON.parse(localStorage.getItem(userEmail))

  if (!userData) {
    window.location.href = "./index.html"
    return
  }

  currentUser = userData

  if (usernameInput) {
    usernameInput.value = userData.username
    usernameInput.setAttribute("readonly", true)
  }
}

// =========================
// LOAD POSTS
// =========================
function loadPosts() {
  posts = JSON.parse(localStorage.getItem("posts")) || []
  render()
}

// =========================
// ADD POST
// =========================
window.addPost = function () {
  const postTitle = title.value.trim()
  const postDesc = description.value.trim()
  const urlImage = imageURL.value.trim()

  if (!postTitle || !postDesc) {
    Swal.fire({
      icon: "warning",
      title: "Missing Fields",
      text: "Title & Description required!"
    })
    return
  }

  // choose uploaded image OR URL
  const finalImage = uploadedImage || urlImage

  const newPost = {
    id: Date.now(),
    user: currentUser.username,
    user_id: currentUser.email,
    title: postTitle,
    description: postDesc,
    image_url: finalImage,
    likes: 0,
    comments: [],
    time: new Date().toISOString()
  }

  posts.unshift(newPost)
  localStorage.setItem("posts", JSON.stringify(posts))

  render()

  // reset
  title.value = ""
  description.value = ""
  imageURL.value = ""
  imagePreview.innerHTML = ""
  imagePreview.classList.add("hidden")
  uploadedImage = ""
}

// =========================
// DELETE POST
// =========================
window.deletePost = function (id) {
  posts = posts.filter(p => p.id !== id)
  localStorage.setItem("posts", JSON.stringify(posts))
  render()
}

// =========================
// EDIT POST
// =========================
window.editPost = function (id) {
  const post = posts.find(p => p.id === id)

  const newTitle = prompt("New title:", post.title)
  const newDesc = prompt("New description:", post.description)

  if (!newTitle || !newDesc) return

  post.title = newTitle
  post.description = newDesc

  localStorage.setItem("posts", JSON.stringify(posts))
  render()
}

// =========================
// LIKE POST
// =========================
window.likePost = function (id) {
  const post = posts.find(p => p.id === id)
  post.likes++
  localStorage.setItem("posts", JSON.stringify(posts))
  render()
}

// =========================
// COMMENT POST
// =========================
window.commentPost = function (id) {
  const text = prompt("Write comment")
  if (!text) return

  const post = posts.find(p => p.id === id)
  post.comments.push(text)

  localStorage.setItem("posts", JSON.stringify(posts))
  render()
}

// =========================
// RENDER POSTS
// =========================
function render(list = posts) {
  if (!feed) return

  feed.innerHTML = ""

  list.forEach(post => {
    feed.innerHTML += `
      <div class="post">
        <h3>${post.title}</h3>
        <p>${post.description}</p>

        ${
          post.image_url
            ? `<img src="${post.image_url}" class="post-img"
                 onerror="this.src='https://via.placeholder.com/300'">`
            : ""
        }

        <small>Posted by ${post.user}</small>

        <div>
          <button onclick="likePost(${post.id})">❤️ ${post.likes}</button>
          <button onclick="commentPost(${post.id})">💬 ${post.comments.length}</button>

          ${
            post.user_id === currentUser.email
              ? `
            <button onclick="editPost(${post.id})">Edit</button>
            <button onclick="deletePost(${post.id})">Delete</button>
          `
              : ""
          }
        </div>

        <div>
          ${post.comments.map(c => `<p>💬 ${c}</p>`).join("")}
        </div>
      </div>
    `
  })
}

// =========================
// SEARCH
// =========================
function setupSearch() {
  const form = document.getElementById("searchForm")
  const input = document.getElementById("searchInput")
  const btn = document.getElementById("searchBtn")

  let searching = false

  form.addEventListener("submit", (e) => {
    e.preventDefault()

    const query = input.value.toLowerCase().trim()

    if (searching) {
      input.value = ""
      render()
      btn.textContent = "Search"
      searching = false
      return
    }

    if (!query) return

    const filtered = posts.filter(post =>
      post.title.toLowerCase().includes(query) ||
      post.description.toLowerCase().includes(query) ||
      post.user.toLowerCase().includes(query)
    )

    render(filtered)
    btn.textContent = "Back"
    searching = true
  })
}

// =========================
// LOGOUT
// =========================
document.querySelector(".logout-btn")?.addEventListener("click", () => {
  localStorage.removeItem("loggedInUser")

  Swal.fire({
    icon: "success",
    title: "Logged Out"
  }).then(() => {
    window.location.href = "index.html"
  })
})

// =========================
// INIT
// =========================
document.addEventListener("DOMContentLoaded", () => {
  loadUser()
  loadPosts()
  setupSearch()
})























