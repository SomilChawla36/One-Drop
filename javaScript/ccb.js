




































































function verifyEligibilityAsync(score) {
  return new Promise((resolve, reject) => {
    console.log("Analyzing donor responses with clinical database...");
    
    setTimeout(() => {
      if (score >= 80) {
        resolve("🎉 Congratulations! You are eligible to donate blood.");
      } else {
        reject("⚠️ Score below 80%. You do not meet the safety criteria.");
      }
    }, 1500); 
  });
}

verifyEligibilityAsync(90)
  .then((successMsg) => {
    console.log(successMsg); // Show Pass Modal
  })
  .catch((errorMsg) => {
    console.error(errorMsg); // Show Fail Modal
  });



  function submitStory() {
    const name = document.getElementById("story-name").value.trim();
    const city = document.getElementById("story-city").value.trim();
    const quote = document.getElementById("story-quote").value.trim();

    if (name === "" || quote === "") {
        alert("Please enter your name and story!");
        return;
    }

    const story = {
        name: name,
        city: city || "Community Member",
        quote: quote
    };

    const stories = JSON.parse(
        localStorage.getItem("stories")
    ) || [];

    stories.unshift(story);

    localStorage.setItem("stories", JSON.stringify(stories));

    alert("Your story has been published!");

    document.getElementById("story-name").value = "";
    document.getElementById("story-city").value = "";
    document.getElementById("story-quote").value = "";
}











const drives = document.querySelectorAll(".drive-row");

drives.forEach((drive) => {
    drive.addEventListener("click", () => {

        const name = prompt("Enter your name:");

        if (!name || name.trim() === "") {
            alert("Please enter your name!");
            return;
        }

        const bookings = JSON.parse(
            localStorage.getItem("bookings")
        ) || [];

        bookings.push({
            name: name,
            drive: drive.querySelector("h3").textContent,
            time: new Date().toISOString()
        });

        localStorage.setItem("bookings", JSON.stringify(bookings));

        alert("Your slot has been booked successfully!");
    });
});



function loginUser() {

  const email = document.getElementById("email").value;
  const password = document.getElementById("password").value;

  
  const storedUser = JSON.parse(localStorage.getItem("userData"));

  if (!storedUser) {
    alert("No registered user found! Please sign up first.");
    return;
  }

  if (storedUser.email === email && storedUser.password === password) {
    alert("Login Successful! Welcome, " + storedUser.name);


    localStorage.setItem("isLoggedIn", "true");
    window.location.href = "dashboard.html"; 
  } else {
    alert("Invalid Email or Password!");
  }
}



function registerUser() {

  const name = document.getElementById("name").value;
  const email = document.getElementById("email").value;
  const password = document.getElementById("password").value;


  if (!name || !email || !password) {
    alert("Please fill in all fields!");
    return;
  }

  const user = {
    name: name,
    email: email,
    password: password
  };

  localStorage.setItem("userData", JSON.stringify(user));

  alert("Registration Successful!");
  window.location.href = "login.html"; 
}