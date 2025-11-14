const apiURL = "https://690b0de31a446bb9cc2503ae.mockapi.io/users";

// CRUD (POST, GET, PUT, DELETE)

const nameInput = document.getElementById("name");
const emailInput = document.getElementById("email");
const phoneInput = document.getElementById("phone");
    const addBTN = document.getElementById("addBtn");

    // GET
function getUsers(){
      fetch(apiURL)
    .then((res) => res.json())
    .then((users) => {
      arrUsers = users;
      renderUsers(arrUsers);
    })
    .catch((err) => console.log(err));
}


function renderUsers(){
      container.innerHTML = "";

  users.map((user) => {
    const renderElement = document.createElement("div");
    renderElement.classList.add("card");

    renderElement.innerHTML = `
          <h2 class ="name" onclick="showUser(${user.id})">${user.name}</h2>
          <button class="remove" onclick="deleteUser(${user.id})">Удалить</button>
          <button class="update" onclick="updateUser(${user.id})">Обновить</button>
        `;

    container.appendChild(renderElement);
  });
}

    // post (object {})
function addUser() {
    const newUser = {
        name: nameInput.value.trim(),
        email: emailInput.value.trim(),
        phone_number: phoneInput.value.trim(),
    };

    if(!newUser.name || !newUser.email || !newUser.phone_number) {
        alert("Empty !!");
        return;
    }

    fetch(apiURL, {
        method: "POST",
        headers: {"Content-Type": "application/json" },
        body: JSON.stringify(newUser),
    }).then((user) => {
        getUsers();
        clearForm();
    })
    .catch((e) => console.log(e));
    
}

function clearForm() {
    nameInput.innerHTML = "";
    emailInput.innerHTML = "";
    phoneInput.innerHTML = "";
}

addBTN.addEventListener("click", addUser);

getUsers()