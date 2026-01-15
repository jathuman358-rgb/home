// Initialize votes and voted IDs
let votes = JSON.parse(localStorage.getItem("votes")) || {};
let votedIds = JSON.parse(localStorage.getItem("votedIds")) || {};

// Get DOM elements
const continueBtn = document.getElementById("continueBtn");
const voteBtn = document.getElementById("voteBtn");
const candidatesDiv = document.getElementById("candidates");
let selectedCandidate = null;

// Continue button click - validate ID
continueBtn.addEventListener("click", () => {
  const userId = document.getElementById("userId").value.trim();

  // Regex to check format J- followed by 3 digits
  const idPattern = /^J-\d{3}$/;

  if (!idPattern.test(userId)) {
    alert("Invalid ID! Format must start with 'J-' followed by 3 digits.");
    return;
  }

  if (votedIds[userId]) {
    alert("This ID has already voted");
    return;
  }

  // Show candidates
  candidatesDiv.style.display = "block";
  continueBtn.style.display = "none";
});

// Candidate selection
document.querySelectorAll(".candidate").forEach(div => {
  div.addEventListener("click", () => {
    selectedCandidate = div.dataset.name;

    // Highlight selected candidate
    document.querySelectorAll(".candidate").forEach(d => d.classList.remove("selected"));
    div.classList.add("selected");
  });
});

// Vote button click
voteBtn.addEventListener("click", () => {
  const userId = document.getElementById("userId").value.trim();

  if (!selectedCandidate) {
    alert("Please select a candidate");
    return;
  }

  // Save vote
  votes[selectedCandidate] = (votes[selectedCandidate] || 0) + 1;
  votedIds[userId] = true;

  localStorage.setItem("votes", JSON.stringify(votes));
  localStorage.setItem("votedIds", JSON.stringify(votedIds));

  // Redirect to thank-you page
  window.location.href = "thankyou.html";
});
