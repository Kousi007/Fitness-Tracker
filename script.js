document.getElementById("fitnessForm").addEventListener("submit", function(event) {
  event.preventDefault();

  let name = document.getElementById("name").value.trim();
  let age = document.getElementById("age").value.trim();
  let gender = document.getElementById("gender").value;
  let email = document.getElementById("email").value.trim();
  let goal = document.getElementById("goal").value.trim();
  let plan = document.getElementById("plan").value;

  if (!name || !age || !gender || !email || !goal || !plan) {
    alert("⚠️ Please fill in all fields.");
    return;
  }

  if (isNaN(age) || age < 15) {
    alert("⚠️ Age must be a number and at least 15.");
    return;
  }

  let emailPattern = /^[^ ]+@[^ ]+\.[a-z]{2,3}$/;
  if (!email.match(emailPattern)) {
    alert("⚠️ Enter a valid email address.");
    return;
  }

  alert("🎉 Registration Successful! Welcome to Fitness Club 🏋️");
  document.getElementById("fitnessForm").reset();
});
