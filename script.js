let volunteers =
JSON.parse(localStorage.getItem("volunteers")) || [];

const form = document.getElementById("volunteerForm");
const cards = document.getElementById("volunteerCards");
const total = document.getElementById("totalVolunteers");
const search = document.getElementById("search");

function saveData() {
    localStorage.setItem(
        "volunteers",
        JSON.stringify(volunteers)
    );
}

function updateCount() {
    total.textContent = volunteers.length;
}

function displayVolunteers(data = volunteers) {

    cards.innerHTML = "";

    if (data.length === 0) {
        cards.innerHTML =
        "<h3>No Volunteers Registered</h3>";
        updateCount();
        return;
    }

    data.forEach((v, index) => {

        cards.innerHTML += `
        <div class="volunteer-card">

            <h3 class="volunteer-name">
                ${v.name}
            </h3>

            <p><strong>Volunteer ID:</strong> ${v.id}</p>

            <p><strong>Age:</strong> ${v.age}</p>

            <p><strong>Email:</strong> ${v.email || "Not Provided"}</p>

            <p><strong>Phone:</strong> ${v.phone}</p>

            <p><strong>City/District:</strong> ${v.city}</p>

            <button
                class="delete-btn"
                onclick="deleteVolunteer(${index})">
                Delete Volunteer
            </button>

        </div>
        `;
    });

    updateCount();
}

form.addEventListener("submit", function(e) {

    e.preventDefault();

    let volunteer = {

        id: document.getElementById("id").value,

        name: document.getElementById("name").value,

        age: document.getElementById("age").value,

        email: document.getElementById("email").value,

        phone: document.getElementById("phone").value,

        city: document.getElementById("city").value
    };

    volunteers.push(volunteer);

    saveData();

    displayVolunteers();

    form.reset();

    alert("Volunteer Registered Successfully!");
});

function deleteVolunteer(index) {

    let result =
    confirm("Are you sure you want to delete this volunteer?");

    if(result){

        volunteers.splice(index, 1);

        saveData();

        displayVolunteers();

        alert("Volunteer Deleted Successfully!");
    }
}

search.addEventListener("keyup", () => {

    let keyword =
    search.value.toLowerCase();

    let filtered =
    volunteers.filter(v =>
        v.name.toLowerCase().includes(keyword)
    );

    displayVolunteers(filtered);
});

displayVolunteers();