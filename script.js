const fullName = document.getElementById("fullName");
const email = document.getElementById("email");
const githubUsername = document.getElementById("github");
const form = document.querySelector("form");
const ticketContainer = document.querySelector(".ticket-container");
const avatarLabel = document.querySelector("label[for='uploadAvatar']");
const uploadAvatar = document.getElementById("uploadAvatar");
const avatarPreview = document.querySelector(".avatar-preview");

function validateEmail(email) {
  const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return re.test(email);
}

function validateGithubUsername(username) {
  const re = /^@([a-zA-Z0-9-]+)$/;
  return re.test(username);
}

let avatarURL = "";

uploadAvatar.addEventListener("change", (e) => {
  const file = e.target.files[0];
  if (!file) return;

  avatarURL = URL.createObjectURL(file);

  avatarPreview.innerHTML = `
    <img src="${avatarURL}" alt="Avatar Preview" class="rounded-xl w-32 h-32 object-cover mb-2">
    <div class="flex gap-2">
      <button type="button" id="changeAvatarBtn" class="bg-gray-700 text-gray-300 px-4 py-1 rounded">Change</button>
      <button type="button" id="removeAvatarBtn" class="bg-gray-700 text-gray-300 px-4 py-1 rounded">Remove</button>
    </div>
  `;

  document.getElementById("changeAvatarBtn").addEventListener("click", () => uploadAvatar.click());
  document.getElementById("removeAvatarBtn").addEventListener("click", () => {
    avatarURL = "";
    uploadAvatar.value = "";
    avatarPreview.innerHTML = `
      <img src="./assets/images/icon-upload.svg" alt="" class="bg-gray-700 rounded-xl p-2">
      <p>Drag and drop or click to upload</p>
    `;
  });
});

form.addEventListener("submit", (e) => {
  e.preventDefault();

  const nameValue = fullName.value.trim();
  const emailValue = email.value.trim();
  const githubValue = githubUsername.value.trim();

  if (!nameValue || !emailValue || !githubValue) {
    alert("Please fill in all fields.");
    return;
  }

  if (!validateEmail(emailValue)) {
    alert("Please enter a valid email address.");
    return;
  }

  if (!validateGithubUsername(githubValue)) {
    alert("Please enter a valid GitHub username (eg @johnDoe).");
    return;
  }

  form.style.display = "none";

  ticketContainer.innerHTML = `
    <div class="ticket-preview relative z-10">
      <div class="relative font-[Inconsolata] flex flex-col items-center">
        <h1 class="font-bold text-4xl my-4 text-center max-w-lg">
          Congrats, <span class="ticket-fullname bg-gradient-to-r from-[hsl(7,86%,67%)] to-white bg-clip-text text-transparent">${nameValue}</span> Your ticket is ready.
        </h1>
        <p class="text-gray-500 text-center text-sm mb-4">
          We've emailed your ticket to <span class="ticket-email text-[hsl(7,86%,67%)]">${emailValue}</span> and will send updates in the run up to the event.
        </p>
        <div class="ticket p-4 bg-[url(./assets/images/pattern-ticket.svg)] bg-contain bg-no-repeat w-full mt-6 mb-10">
          <img src="./assets/images/logo-full.svg" alt="">
          <p>Date</p>
          <div class="flex gap-4 py-4 items-center">
            <img src="${avatarURL || './assets/images/image-avatar.jpg'}" alt="Avatar" class="rounded-xl size-20">
            <div class="flex flex-col gap-1">
              <h2 class="ticket-fullname text-lg">${nameValue}</h2>
              <div class="flex gap-2 items-center">
                <img src="./assets/images/icon-github.svg" alt="">
                <span class="ticket-github text-gray-600">${githubValue}</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  `;
});