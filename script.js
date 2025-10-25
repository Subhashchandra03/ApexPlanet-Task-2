
document.addEventListener("DOMContentLoaded", () => {
    
    const form = document.getElementById("contactForm");
    const nameField = document.getElementById("name");
    const emailField = document.getElementById("email");
    const messageField = document.getElementById("message");

    
    form.addEventListener("submit", (event) => {
        event.preventDefault(); 

        const name = nameField.value.trim();
        const email = emailField.value.trim();
        const message = messageField.value.trim();

       
        if (!name || !email || !message) {
            alert(" Please fill in all fields!");
            return;
        }

        
        const emailPattern = /^[^ ]+@[^ ]+\.[a-z]{2,3}$/;
        if (!emailPattern.test(email)) {
            alert(" Please enter a valid email address!");
            return;
        }

        
        alert(` Thank you, ${name}! Your message has been submitted.`);
        form.reset(); 
    });

    
    const addTaskBtn = document.getElementById("addTaskBtn");
    const taskInput = document.getElementById("taskInput");
    const taskList = document.getElementById("taskList");

    addTaskBtn.addEventListener("click", () => {
        const task = taskInput.value.trim();
        if (task === "") {
            alert(" Please enter a task!");
            return;
        }

        const li = document.createElement("li");
        li.textContent = task;

        const removeBtn = document.createElement("button");
        removeBtn.textContent = "❌";
        removeBtn.onclick = () => li.remove();

        li.appendChild(removeBtn);
        taskList.appendChild(li);

        taskInput.value = "";
    });
});
