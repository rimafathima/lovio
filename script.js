// Screen Elements
const welcomeScreen = document.getElementById("welcome-screen");
const loginScreen = document.getElementById("login-screen");
const signupScreen = document.getElementById("signup-screen");
const profileScreen = document.getElementById("profile-screen");
const matchScreen = document.getElementById("match-screen");
const profilesContainer = document.getElementById("profiles-container");

// Navigation Functions
function showLogin() {
    welcomeScreen.classList.add("hidden");
    loginScreen.classList.remove("hidden");
}

function showSignup() {
    welcomeScreen.classList.add("hidden");
    signupScreen.classList.remove("hidden");
}

function goToProfile() {
    loginScreen.classList.add("hidden");
    signupScreen.classList.add("hidden");
    profileScreen.classList.remove("hidden");
}

function saveProfile() {
    const name = document.getElementById("user-name").value;
    const age = document.getElementById("user-age").value;
    const bio = document.getElementById("user-bio").value;

    if (name === "" || age === "" || bio === "") {
        alert("Please fill all fields!");
        return;
    }

    profileScreen.classList.add("hidden");
    matchScreen.classList.remove("hidden");

    displayProfiles();
}

// FAKE PROFILES FOR HACKATHON DEMO
const profiles = [
    {
        name: "Aisha",
        age: 20,
        bio: "Coffee lover ☕ | Sunset chaser 🌅",
        img: "https://randomuser.me/api/portraits/women/44.jpg"
    },
    {
        name: "Zara",
        age: 22,
        bio: "Traveller ✈️ | Foodie 🍕",
        img: "https://randomuser.me/api/portraits/women/68.jpg"
    },
    {
        name: "Noor",
        age: 19,
        bio: "Tech enthusiast 💻 | Music 🎶",
        img: "https://randomuser.me/api/portraits/women/65.jpg"
    },
    {
        name: "Emma",
        age: 23,
        bio: "Fitness freak 💪 | Dog lover 🐶",
        img: "https://randomuser.me/api/portraits/women/12.jpg"
    },
    {
        name: "Sophia",
        age: 21,
        bio: "Artist 🎨 | Netflix binge watcher 🍿",
        img: "https://randomuser.me/api/portraits/women/32.jpg"
    }
    ,
{
    name: "Devaprasad",
    age: 22,
    bio: "Tech leader 🚀 | Hackathon Judge ⭐",
    img: "https://randomuser.me/api/portraits/men/11.jpg",
    special: true
},
{
    name: "Gaius K Thomas",
    age: 21,
    bio: "Innovation mindset 💡 | Startup thinker 💼",
    img: "https://randomuser.me/api/portraits/men/12.jpg",
    special: true
},
{
    name: "Aryan",
    age: 20,
    bio: "Creative mind 🎨 | Code lover 💻",
    img: "https://randomuser.me/api/portraits/men/13.jpg",
    special: true
},
{
    name: "Aman",
    age: 23,
    bio: "Problem solver 🧠 | Visionary 👑",
    img: "https://randomuser.me/api/portraits/men/14.jpg",
    special: true
}
];

// Display Profiles
function displayProfiles(filteredProfiles = profiles) {
    profilesContainer.innerHTML = "";

    filteredProfiles.forEach((profile, index) => {
        const card = document.createElement("div");
        card.classList.add("card");

        if (profile.special) {
         card.style.border = "3px solid gold";
         card.style.boxShadow = "0 0 15px gold";
}
        card.innerHTML = `
            <img src="${profile.img}">
            <h3>${profile.name}, ${profile.age}</h3>
            <p>${profile.bio}</p>
            <div class="buttons">
                <button onclick="passProfile(${index})">❌ Pass</button>
                <button onclick="likeProfile('${profile.name}')">❤️ Like</button>
            </div>
        `;

        profilesContainer.appendChild(card);
    });
}

// Like
function likeProfile(name) {
    if (
        name === "Devaprasad" ||
        name === "Gaius K Thomas" ||
        name === "Aryan" ||
        name === "Aman"
    ) {
        alert("👑 Perfect Match with Judge " + name + "!");
    } else {
        alert("💕 It's a Match with " + name + "!");
    }
}
// Pass
function passProfile(index) {
    profiles.splice(index, 1);
    displayProfiles();
}

// Search
function filterProfiles() {
    const searchValue = document
        .getElementById("search-input")
        .value
        .toLowerCase();

    const filtered = profiles.filter(profile =>
        profile.name.toLowerCase().includes(searchValue) ||
        profile.bio.toLowerCase().includes(searchValue)
    );

    displayProfiles(filtered);
}