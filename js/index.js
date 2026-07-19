// All inputs
var userPhotoInput2 = document.getElementById("photoInput2");
var userPhotoInput = document.getElementById("photoInput");
var userNameInput = document.getElementById("userName");
var userPhoneInput = document.getElementById("phone");
var userEmailInput = document.getElementById("email");
var userAdressInput = document.getElementById("address");
var userSelectInput = document.getElementById("select");
var userNotesInput = document.getElementById("notes");
var userFavoriteInput = document.getElementById("favorite");
var userEmergencyInput = document.getElementById("emergency");
var nameError = document.getElementById("nameError");
var phoneError = document.getElementById("phoneError");
var emailError = document.getElementById("emailError");
var totalContacts = document.getElementById("totalContacts");
var totalContacts2 = document.getElementById("totalContacts2");
var favoritesCount = document.getElementById("favoritesCount");
var emergencyCount = document.getElementById("emergencyCount");
// update index
var updateIndex = -1;
// array of contact
var contacts;
if (localStorage.getItem("userContact") == null) {
  contacts = [];
} else {
  contacts = JSON.parse(localStorage.getItem("userContact"));
  displayAll();
}
// Validate Input
function validateInput(element) {
  var regex = {
    userName: /^[A-Za-z ]{3,50}$/,
    phone: /^01[0125][0-9]{8}$/,
    email: /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[A-Za-z]{2,}$/,
  };
  if (regex[element.id].test(element.value) == true) {
    element.classList.add("is-valid");
    element.classList.remove("is-invalid");
    // Error.classList.add("d-none");
  } else {
    element.classList.add("is-invalid");
    element.classList.remove("is-valid");
    // Error.classList.remove("d-none");
  }
}
// function addContact
function addContact() {
  if (userNameInput.value.trim() == "") {
    Swal.fire({
      icon: "warning",
      title: "Missing Name",
      text: "Please enter contact name.",
    });
    return;
  }

  if (userPhoneInput.value.trim() == "") {
    Swal.fire({
      icon: "warning",
      title: "Missing Phone Number",
      text: "Please enter phone number.",
    });
    return;
  }

  if (
    userNameInput.classList.contains("is-valid") &&
    userPhoneInput.classList.contains("is-valid")
  ) {
    var group = "";
    if (userSelectInput.value != "Select a group") {
      group = userSelectInput.value;
    }

    // object of contact
    var contact = {
      name: userNameInput.value,
      phone: userPhoneInput.value,
      email: userEmailInput.value,
      address: userAdressInput.value,
      select: group,
      notes: userNotesInput.value,
      favorite: userFavoriteInput.checked,
      emergency: userEmergencyInput.checked,
      img: `images/${userPhotoInput.files[0]?.name}`,
    };
    var isExist = false;

    for (var i = 0; i < contacts.length; i++) {
      if (contacts[i].phone == userPhoneInput.value && i != updateIndex) {
        isExist = true;
        break;
      }
    }

    if (isExist) {
      Swal.fire({
        icon: "error",
        title: "Duplicate Contact",
        text: "Contact with this phone number already exists.",
      });
      return;
    }
    if (updateIndex == -1) {
      contacts.push(contact);
    } else {
      contacts[updateIndex] = contact;
      updateIndex = -1;
    }

    document.getElementById("nocontact").classList.add("d-none");

    localStorage.setItem("userContact", JSON.stringify(contacts));

    closeModal();
    Swal.fire({
      title: "Added Successfully!",
      text: "You clicked the button!",
      icon: "success",
    });
    clear();
    displayAll();
  }
}
function closeModal() {
  var Modal = document.getElementById("addContactModal");
  var bootstrapModal = bootstrap.Modal.getInstance(Modal);
  bootstrapModal.hide();
}
// clear input
function clear() {
  userNameInput.value = "";
  userPhoneInput.value = "";
  userEmailInput.value = "";
  userAdressInput.value = "";
  userSelectInput.value = "";
  userNotesInput.value = "";
  userFavoriteInput.checked = false;
  userEmergencyInput.checked = false;
}
var searchInput = document.getElementById("searchInput");

//! Search Function
function search() {
  var text = searchInput.value.toLowerCase();
  var box = "";
  for (var i = 0; i < contacts.length; i++) {
    var noneClass = "d-none";
    if (contacts[i].email != "") {
      noneClass = "";
    }
    var addressClass = "d-none";
    if (contacts[i].address != "") {
      addressClass = "";
    }
    var selectClass = "d-none";
    if (contacts[i].select != "") {
      selectClass = "";
    }
    var emergancyClass = "d-none";
    if (contacts[i].emergency != false) {
      emergancyClass = "";
    }
    var favoriteClass = "d-none";
    if (contacts[i].favorite != false) {
      favoriteClass = "";
    }
    var starClass = "fa-regular text-secondary";
    if (contacts[i].favorite) {
      starClass = "fa-solid text-warning";
    }

    var heartClass = "fa-regular text-secondary fa-heart";
    if (contacts[i].emergency) {
      heartClass = "fa-solid fa-heart-pulse text-danger";
    }

    if (
      contacts[i].name.toLowerCase().includes(text) ||
      contacts[i].email.includes(text) ||
      contacts[i].phone.includes(text)
    ) {
      box += ` <div class="col-lg-6 col-sm-12">
                  <div class="card h-100 rounded-4 shadow-sm border-0 p-3">
                    <div
                      class="d-flex gap-3 justify-content-start align-items-center"
                    >
                      <div class="position-relative">
                        <span
                          class="span-1 d-flex justify-content-center align-items-center text-white fw-bold rounded-3"
                          >MA</span
                        ><span
                          class="${favoriteClass} rounded-circle d-flex justify-content-center align-items-center span-5 position-absolute top-0 end-0"
                        >
                          <i
                            class="fa-solid fa-star fa-2xs"
                            style="color: white"
                          ></i>
                        </span>
                        <span
                          class="${emergancyClass} rounded-circle d-flex justify-content-center align-items-center span-6 position-absolute bottom-0 end-0"
                        >
                          <i
                            class="fa-solid fa-heart-pulse fa-2xs"
                            style="color: white"
                          ></i>
                        </span>
                      </div>
                      <div>
                        <h4 class="fw-bold fs-5">${contacts[i].name}</h4>
                        <div
                          class="d-flex justify-content-start align-items-center gap-2"
                        >
                          <span
                            class="span-2 d-flex justify-content-center align-items-center rounded-3"
                          >
                            <i
                              class="fa-solid fa-phone fa-2xs"
                              style="color: #155dfc"
                            ></i>
                          </span>
                          <p class="p1 m-0 text-secondary">
                            ${contacts[i].phone}
                          </p>
                        </div>
                      </div>
                    </div>
                    <div
                      class="d-flex justify-content-start align-items-center gap-2 mt-2"
                    >
                      <span
                        class="span-3 ${noneClass} d-flex justify-content-center align-items-center rounded-3"
                      >
                        <i
                          class="fa-solid fa-envelope fa-xs"
                          style="color: #7f22fe"
                        ></i>
                      </span>
                      <p class="p1 text-secondary m-0">${contacts[i].email}</p>
                    </div>
                    <div
                      class="d-flex justify-content-start align-items-center gap-2 mt-2 mb-2"
                    >
                      <span
                        class="span-4 d-flex justify-content-center ${addressClass} align-items-center rounded-3"
                      >
                        <i
                          class="fa-solid fa-location-dot fa-xs"
                          style="color: #009966"
                        ></i>
                      </span>
                      <p class="p1 text-secondary m-0">
                        ${contacts[i].address}
                      </p>
                    </div>
                    <div
                      class="d-flex mb-2 justify-content-start align-items-center gap-3"
                    >
                      <span
                        class="${selectClass} rounded-2 d-flex justify-content-center align-items-center text-primary"
                        style="
                          width: 50px;
                          height: 30px;
                          background-color: #dbeafe;
                          font-size: 14px;
                        "
                      >
                        ${contacts[i].select}
                      </span>
                      <span
                        class="d-flex ${emergancyClass} gap-2 justify-content-center align-items-center text-danger rounded-2"
                        style="
                          width: 100px;
                          height: 30px;
                          background-color: #fff1f2;
                          font-size: 14px;
                        "
                      >
                        <i
                          class="fa-solid fa-heart-pulse fa-2xs"
                          style="color: red"
                        ></i>
                        Emergancy
                      </span>
                    </div>
                    <div class="card-footer mt-auto bg-body">
                      <div
                        class="d-flex justify-content-between align-items-center"
                      >
                        <div
                          class="d-flex align-items-center gap-2 justify-content-start"
                        >
                          <span
                            class="span-4 d-flex justify-content-center align-items-center rounded-3"
                          >
                            <i
                              class="fa-solid fa-phone"
                              style="color: #009966"
                            ></i>
                          </span>
                          <span
                            class="span-3 d-flex justify-content-center align-items-center rounded-3"
                          >
                            <i
                              class="fa-solid fa-envelope"
                              style="color: #7f22fe"
                            ></i>
                          </span>
                        </div>
                        <div class="d-flex align-items-center gap-2">
                          <i class=" fa-star ${starClass}" onclick="star(${i})"></i>
                          <i class="${heartClass}" onclick="heart(${i})"></i>
                          <i class="fa-solid fa-pen text-secondary"  data-bs-toggle="modal"
  data-bs-target="#addContactModal" onclick="editContact(${i})"></i>
                          <i class="fa-solid fa-trash text-secondary" onclick="deletContact(${i})"></i>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>`;
    }
  }
  if (box == "") {
    document.getElementById("nocontact").classList.remove("d-none");
    document.getElementById("contactsContainer").innerHTML = "";
  } else {
    document.getElementById("nocontact").classList.add("d-none");
    document.getElementById("contactsContainer").innerHTML = box;
  }
  document.getElementById("contactsContainer").innerHTML = box;
}

// display contacts
function displayContacts() {
  var cartona = "";
  for (var i = 0; i < contacts.length; i++) {
    var noneClass = "d-none";
    if (contacts[i].email != "") {
      noneClass = "";
    }
    var addressClass = "d-none";
    if (contacts[i].address != "") {
      addressClass = "";
    }
    var selectClass = "d-none";
    if (contacts[i].select != "") {
      selectClass = "";
    }
    var emergancyClass = "d-none";
    if (contacts[i].emergency != false) {
      emergancyClass = "";
    }
    var favoriteClass = "d-none";
    if (contacts[i].favorite != false) {
      favoriteClass = "";
    }
    var starClass = "fa-regular text-secondary";
    if (contacts[i].favorite) {
      starClass = "fa-solid text-warning";
    }

    var heartClass = "fa-regular text-secondary fa-heart";
    if (contacts[i].emergency) {
      heartClass = "fa-solid fa-heart-pulse text-danger";
    }

    var imageClass = "d-none";
    var initialsClass = "";

    if (contacts[i].img != "") {
      imageClass = "";
      initialsClass = "d-none";
    }
    cartona += ` <div class="col-lg-6 col-sm-12">
                  <div class="card h-100 rounded-4 shadow-sm border-0 p-3">
                    <div
                      class="d-flex gap-3 justify-content-start align-items-center"
                    >
                      <div class="position-relative">
                      
                        <span
                          class=" span-1 d-flex justify-content-center align-items-center  rounded-3"
                          ><img src="${contacts[i].img}" class="w-100 h-100 ${imageClass} object-fit-cover rounded-3" id="photoInput2">
                          <span id="initials" class="${initialsClass} span-1 d-flex justify-content-center align-items-center  rounded-3 text-white fw-bold">MA</span></span
                        ><span
                          class="${favoriteClass} rounded-circle d-flex justify-content-center align-items-center span-5 position-absolute top-0 end-0"
                        >
                          <i
                            class="fa-solid fa-star fa-2xs"
                            style="color: white"
                          ></i>
                        </span>
                        <span
                          class="${emergancyClass} rounded-circle d-flex justify-content-center align-items-center span-6 position-absolute bottom-0 end-0"
                        >
                          <i
                            class="fa-solid fa-heart-pulse fa-2xs"
                            style="color: white"
                          ></i>
                        </span>
                      </div>
                      <div>
                        <h4 class="fw-bold fs-5">${contacts[i].name}</h4>
                        <div
                          class="d-flex justify-content-start align-items-center gap-2"
                        >
                          <span
                            class="span-2 d-flex justify-content-center align-items-center rounded-3"
                          >
                            <i
                              class="fa-solid fa-phone fa-2xs"
                              style="color: #155dfc"
                            ></i>
                          </span>
                          <p class="p1 m-0 text-secondary">
                            ${contacts[i].phone}
                          </p>
                        </div>
                      </div>
                    </div>
                    <div
                      class="d-flex justify-content-start align-items-center gap-2 mt-2"
                    >
                      <span
                        class="span-3 ${noneClass} d-flex justify-content-center align-items-center rounded-3"
                      >
                        <i
                          class="fa-solid fa-envelope fa-xs"
                          style="color: #7f22fe"
                        ></i>
                      </span>
                      <p class="p1 text-secondary m-0">${contacts[i].email}</p>
                    </div>
                    <div
                      class="d-flex justify-content-start align-items-center gap-2 mt-2 mb-2"
                    >
                      <span
                        class="span-4 d-flex justify-content-center ${addressClass} align-items-center rounded-3"
                      >
                        <i
                          class="fa-solid fa-location-dot fa-xs"
                          style="color: #009966"
                        ></i>
                      </span>
                      <p class="p1 text-secondary m-0">
                        ${contacts[i].address}
                      </p>
                    </div>
                    <div
                      class="d-flex mb-2 justify-content-start align-items-center gap-3"
                    >
                      <span
                        class="${selectClass} rounded-2 d-flex justify-content-center align-items-center text-primary"
                        style="
                          width: 50px;
                          height: 30px;
                          background-color: #dbeafe;
                          font-size: 14px;
                        "
                      >
                        ${contacts[i].select}
                      </span>
                      <span
                        class="d-flex ${emergancyClass} gap-2 justify-content-center align-items-center text-danger rounded-2"
                        style="
                          width: 100px;
                          height: 30px;
                          background-color: #fff1f2;
                          font-size: 14px;
                        "
                      >
                        <i
                          class="fa-solid fa-heart-pulse fa-2xs"
                          style="color: red"
                        ></i>
                        Emergancy
                      </span>
                    </div>
                    <div class="card-footer mt-auto bg-body">
                      <div
                        class="d-flex justify-content-between align-items-center"
                      >
                        <div
                          class="d-flex align-items-center gap-2 justify-content-start"
                        >
                          <span
                            class="span-4 d-flex justify-content-center align-items-center rounded-3"
                          >
                            <i
                              class="fa-solid fa-phone"
                              style="color: #009966"
                            ></i>
                          </span>
                          <span
                            class="span-3 d-flex justify-content-center align-items-center rounded-3"
                          >
                            <i
                              class="fa-solid fa-envelope"
                              style="color: #7f22fe"
                            ></i>
                          </span>
                        </div>
                        <div class="d-flex align-items-center gap-2">
                          <i class=" fa-star ${starClass}" onclick="star(${i})"></i>
                          <i class="${heartClass}" onclick="heart(${i})"></i>
                          <i class="fa-solid fa-pen text-secondary"  data-bs-toggle="modal"
  data-bs-target="#addContactModal" onclick="editContact(${i})"></i>
                          <i class="fa-solid fa-trash text-secondary" onclick="deletContact(${i})"></i>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>`;
  }
  document.getElementById("contactsContainer").innerHTML = cartona;
}
// edit contact
function editContact(i) {
  updateIndex = i;

  userNameInput.value = contacts[i].name;
  userPhoneInput.value = contacts[i].phone;
  userEmailInput.value = contacts[i].email;
  userAdressInput.value = contacts[i].address;
  userSelectInput.value = contacts[i].select;
  userNotesInput.value = contacts[i].notes;
  userFavoriteInput.checked = contacts[i].favorite;
  userEmergencyInput.checked = contacts[i].emergency;
}
// display Favorites
function displayFavorites() {
  var cartona = "";
  for (var i = 0; i < contacts.length; i++) {
    if (contacts[i].favorite) {
      cartona += `
        <div class="favorite-card w-100  p-2 rounded-3 mb-2 d-flex justify-content-between align-items-center" style="background-color: #f0f0f1">

  <div class="d-flex gap-3 justify-content-start align-items-center">

    <span class="span-1 d-flex justify-content-center align-items-center text-white fw-bold rounded-3">
      MA
    </span>

    <div>
      <h4 class="fw-bold fs-5 mb-1">${contacts[i].name}</h4>

      <p class="p1 m-0 text-secondary">
        ${contacts[i].phone}
      </p>
    </div>

  </div>

  <span
    class="d-flex justify-content-center align-items-center rounded-3"
    style="width: 30px; height: 30px; background-color: #d0fae5;"
  >
    <i class="fa-solid fa-phone" style="color: #009966"></i>
  </span>

</div>
      `;
    }
  }

  if (cartona == "") {
    cartona = `<p class="text-secondary text-center">No favorites yet</p>`;
  }

  document.getElementById("favoritesContainer").innerHTML = cartona;
}
// display Emergency
function displayEmergency() {
  var cartona = "";
  for (var i = 0; i < contacts.length; i++) {
    if (contacts[i].emergency) {
      cartona += `
        <div class="favorite-card w-100  p-2 rounded-3 mb-2 d-flex justify-content-between align-items-center" style="background-color: #f0f0f1">

  <div class="d-flex gap-3 justify-content-start align-items-center">

    <span class="span-1 d-flex justify-content-center align-items-center text-white fw-bold rounded-3">
      MA
    </span>

    <div>
      <h4 class="fw-bold fs-5 mb-1">${contacts[i].name}</h4>

      <p class="p1 m-0 text-secondary">
        ${contacts[i].phone}
      </p>
    </div>

  </div>

  <span
    class="d-flex justify-content-center align-items-center rounded-3"
    style="width: 30px; height: 30px; background-color: #ffe4e6;"
  >
    <i class="fa-solid fa-phone" style="color: #ec003f;"></i>
  </span>

</div>
      `;
    }
  }

  if (cartona == "") {
    cartona = `<p class="text-secondary text-center">No emergency yet</p>`;
  }

  document.getElementById("emergencyContainer").innerHTML = cartona;
}
// star
function star(i) {
  contacts[i].favorite = !contacts[i].favorite;
  localStorage.setItem("userContact", JSON.stringify(contacts));
  displayAll();
}
function heart(i) {
  contacts[i].emergency = !contacts[i].emergency;
  localStorage.setItem("userContact", JSON.stringify(contacts));
  displayAll();
}

// Delet contact
function deletContact(deletIndex) {
  Swal.fire({
    title: "Are you sure?",
    text: "You won't be able to revert this!",
    icon: "warning",
    showCancelButton: true,
    confirmButtonColor: "#3085d6",
    cancelButtonColor: "#d33",
    confirmButtonText: "Yes, delete it!",
  }).then((result) => {
    if (result.isConfirmed) {
      contacts.splice(deletIndex, 1);
      displayAll();
      localStorage.setItem("userContact", JSON.stringify(contacts));
      Swal.fire({
        title: "Deleted!",
        text: "Your file has been deleted.",
        icon: "success",
      });
    }
  });
}

// call
function displayAll() {
  if (contacts.length > 0) {
    document.getElementById("nocontact").classList.add("d-none");
  } else {
    document.getElementById("nocontact").classList.remove("d-none");
  }
  displayFavorites();
  displayContacts();
  displayEmergency();
  displayCounters();
}
// display Counters
function displayCounters() {
  var favoritesCounter = 0;
  var emergencyCounter = 0;

  for (var i = 0; i < contacts.length; i++) {
    if (contacts[i].favorite) {
      favoritesCounter++;
    }

    if (contacts[i].emergency) {
      emergencyCounter++;
    }
  }

  totalContacts.innerHTML = contacts.length;
  totalContacts2.innerHTML = contacts.length;
  favoritesCount.innerHTML = favoritesCounter;
  emergencyCount.innerHTML = emergencyCounter;
}
