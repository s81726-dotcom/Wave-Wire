// script.js

// Feature 1: Toggle form fields based on free vs. paid ticket
function toggleFields() {
    const ticketSelect = document.getElementById("ticketType").value;
    const studentField = document.getElementById("studentField");
    const paymentField = document.getElementById("paymentField");

    if (ticketSelect === "student") {
        // Show matric number, hide payment
        studentField.style.display = "block";
        paymentField.style.display = "none";
    } else if (ticketSelect === "general" || ticketSelect === "vip") {
        // Show payment, hide matric number
        studentField.style.display = "none";
        paymentField.style.display = "block";
    } else {
        // Hide both if nothing is selected
        studentField.style.display = "none";
        paymentField.style.display = "none";
    }
}

// Feature 2: Validate the form before submission
function validateForm(event) {
    event.preventDefault(); // Prevents page reload
    
    const nameInput = document.getElementById('name').value;
    const ticketSelect = document.getElementById('ticketType').value;
    
    // Check if name is empty
    if(nameInput.trim() === "") {
        alert("Please enter your name.");
        return;
    }
    
    // Check if ticket is selected
    if(ticketSelect === "") {
        alert("Please select a ticket type.");
        return;
    }

    // Success message based on free vs paid
    if (ticketSelect === "student") {
        alert("Success! Your FREE student pass has been reserved, " + nameInput + ".");
    } else {
        alert("Proceeding to payment gateway for " + nameInput + "...");
    }
    
    document.getElementById('regForm').reset();
    toggleFields(); // Reset dynamic fields
}