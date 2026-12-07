// Healthcare Made Simple
// CINF201 Final Project Part II
// Created by Cassandra Gaboton

// Wait until the webpage has finished loading.
document.addEventListener("DOMContentLoaded", initializePage);

// Connect functions to the appropriate page elements.
function initializePage() {

    const welcomeForm = document.getElementById("welcomeForm");

    if (welcomeForm) {
        welcomeForm.addEventListener("submit", welcomeUser);
    }

    const insuranceForm = document.getElementById("insuranceForm");

    if (insuranceForm) {
        insuranceForm.addEventListener("submit", calculateInsurance);
        insuranceForm.addEventListener("reset", resetInsurance);
    }

    if (document.getElementById("appointmentChecklist")) {
        createChecklist();

        document.getElementById("checkProgress")
            .addEventListener("click", checkProgress);

        document.getElementById("resetChecklist")
            .addEventListener("click", resetChecklist);
    }

    if (document.getElementById("patientFAQ")) {
        createFAQ();
    }

    if (document.getElementById("resourceCategory")) {

        document.getElementById("findResources")
            .addEventListener("click", showResources);

        document.getElementById("resourceCategory")
            .addEventListener("change", showResources);

        document.getElementById("resetResources")
            .addEventListener("click", resetResources);
    }
}


// FEATURE 1: Personalized welcome message
// Uses user input and conditional statements.

function welcomeUser(event) {

    event.preventDefault();

    const name = document.getElementById("visitorName").value.trim();
    const message = document.getElementById("welcomeMessage");

    if (name === "") {

        message.textContent = "Please enter your first name.";
        message.className = "error";

    } else if (name.length > 40 || !/^[\p{L}\p{M} '\u2019-]+$/u.test(name)) {

        message.textContent = "Please enter a valid first name.";
        message.className = "error";

    } else {

        message.textContent = "Welcome, " + name +
            "! We are happy to help you understand healthcare.";

        message.className = "success";
    }
}


// FEATURE 2: Healthcare cost calculator
// Calculates estimated patient and insurance costs.

function calculateInsurance(event) {

    event.preventDefault();

    const costInput = document.getElementById("medicalCost").value;
    const percentageInput = document.getElementById("coinsurance").value;

    const cost = Number(costInput);
    const percentage = Number(percentageInput);

    const result = document.getElementById("insuranceResult");

    if (costInput === "" || !Number.isFinite(cost) || cost < 0) {

        result.textContent = "Please enter a valid medical service cost.";
        result.className = "error";

    } else if (percentageInput === "" ||
               !Number.isFinite(percentage) ||
               percentage < 0 || percentage > 100) {

        result.textContent = "Please select a coinsurance percentage.";
        result.className = "error";

    } else {

        const patientCost = cost * percentage / 100;
        const insuranceCost = cost - patientCost;

        result.innerHTML =
            "Estimated patient cost: $" + patientCost.toFixed(2) +
            "<br>Estimated insurance portion: $" +
            insuranceCost.toFixed(2);

        result.className = "success";
    }
}


// Clears the calculator results.

function resetInsurance() {

    const result = document.getElementById("insuranceResult");

    result.textContent = "";
    result.className = "";
}


// FEATURE 3: Interactive appointment checklist
// Stores checklist items inside an array.

const appointmentItems = [

    "Confirm appointment date and time",
    "Bring photo identification",
    "Bring health insurance card",
    "Prepare a list of current medications",
    "Write down symptoms and concerns",
    "Gather relevant medical records",
    "Prepare questions for the doctor",
    "Confirm transportation arrangements"

];


// Uses a loop to create the checklist dynamically.

function createChecklist() {

    const checklist = document.getElementById("appointmentChecklist");

    checklist.innerHTML = "";

    for (let i = 0; i < appointmentItems.length; i++) {

        const label = document.createElement("label");
        const checkbox = document.createElement("input");

        checkbox.type = "checkbox";
        checkbox.className = "appointmentItem";

        label.appendChild(checkbox);

        label.appendChild(
            document.createTextNode(" " + appointmentItems[i])
        );

        checklist.appendChild(label);

        // Automatically update progress when an item changes.
        checkbox.addEventListener("change", checkProgress);
    }
}


// Counts completed items and calculates progress.

function checkProgress() {

    const checkboxes = document.querySelectorAll(".appointmentItem");

    const result = document.getElementById("checklistResult");

    let completed = 0;

    for (let i = 0; i < checkboxes.length; i++) {

        if (checkboxes[i].checked) {
            completed++;
        }
    }

    const percentage = Math.round(
        completed / appointmentItems.length * 100
    );

    if (completed === 0) {

        result.textContent = "Start checking off items to prepare for your appointment.";
        result.className = "error";

    } else if (completed === appointmentItems.length) {

        result.textContent = "Great job! You completed your appointment checklist.";
        result.className = "success";

    } else {

        result.textContent = "Good progress! You completed " +
            completed + " out of " + appointmentItems.length + " items.";

        result.className = "";
    }

    // Create a visual progress bar.
    const progressBar = document.createElement("progress");

    progressBar.max = 100;
    progressBar.value = percentage;
    progressBar.style.width = "100%";
    progressBar.style.height = "25px";
    progressBar.style.accentColor = "#176b87";

    progressBar.setAttribute("aria-label", "Appointment preparation progress");

    result.appendChild(document.createElement("br"));

    result.appendChild(
        document.createTextNode(percentage + "% completed")
    );

    result.appendChild(document.createElement("br"));
    result.appendChild(progressBar);
}


// Resets all checklist items.

function resetChecklist() {

    const checkboxes = document.querySelectorAll(".appointmentItem");

    for (let i = 0; i < checkboxes.length; i++) {

        checkboxes[i].checked = false;
    }

    const result = document.getElementById("checklistResult");

    result.textContent = "";
    result.className = "";
}


// FEATURE 4: Interactive frequently asked questions
// Uses an array of objects to store questions and answers.

const faqItems = [

    {
        question: "Can I request a copy of my medical records?",
        answer: "Yes. Patients generally have the right to request copies of their medical records, subject to certain exceptions."
    },

    {
        question: "Can I refuse medical treatment?",
        answer: "Generally, adults with decision-making capacity can refuse treatment, although legal exceptions may apply."
    },

    {
        question: "Can I ask for a second opinion?",
        answer: "Yes. You can seek another healthcare provider's opinion about your diagnosis or treatment options."
    },

    {
        question: "Is my medical information private?",
        answer: "HIPAA and other applicable laws protect certain health information and regulate how it may be used or disclosed."
    },

    {
        question: "Can I file a complaint about my care?",
        answer: "Yes. You can contact the healthcare facility's patient relations department or an appropriate regulatory agency."
    }

];


// Creates FAQ buttons and hidden answers.

function createFAQ() {

    const faqContainer = document.getElementById("patientFAQ");

    for (let i = 0; i < faqItems.length; i++) {

        const questionButton = document.createElement("button");

        questionButton.type = "button";
        questionButton.textContent = faqItems[i].question;
        questionButton.style.width = "100%";
        questionButton.style.textAlign = "left";
        questionButton.style.margin = "5px 0";

        questionButton.setAttribute("aria-expanded", "false");
        questionButton.setAttribute("aria-controls", "faqAnswer" + i);

        const answer = document.createElement("p");

        answer.id = "faqAnswer" + i;
        answer.textContent = faqItems[i].answer;
        answer.hidden = true;
        answer.style.padding = "15px";
        answer.style.backgroundColor = "#e1f1f5";
        answer.style.borderRadius = "5px";

        questionButton.addEventListener("click", function() {

            toggleFAQ(answer, questionButton);

        });

        faqContainer.appendChild(questionButton);
        faqContainer.appendChild(answer);
    }
}


// Displays or hides an FAQ answer.

function toggleFAQ(answer, button) {

    if (answer.hidden) {

        answer.hidden = false;
        button.setAttribute("aria-expanded", "true");

    } else {

        answer.hidden = true;
        button.setAttribute("aria-expanded", "false");
    }
}


// FEATURE 5: Personalized healthcare resource finder
// Stores recommended resources by category.

const healthcareResources = {

    insurance: [

        {
            name: "HealthCare.gov",
            url: "https://urldefense.com/v3/__https://www.healthcare.gov/__;!!ImrjaIx7aFlmhR9N8wyi6OhRV68o!QiOwzQHMAZmR7S2v8XTEFr1nJFsfP8V_rdkjkpuYv-I68jGBTLCEZTVBEjaLYX3clhLHEJ8c5-G2gYe26rEhxw$ "
        },

        {
            name: "New York State of Health",
            url: "https://urldefense.com/v3/__https://nystateofhealth.ny.gov/__;!!ImrjaIx7aFlmhR9N8wyi6OhRV68o!QiOwzQHMAZmR7S2v8XTEFr1nJFsfP8V_rdkjkpuYv-I68jGBTLCEZTVBEjaLYX3clhLHEJ8c5-G2gYeZwzmrQA$ "
        }

    ],

    medical: [

        {
            name: "MedlinePlus",
            url: "https://urldefense.com/v3/__https://medlineplus.gov/__;!!ImrjaIx7aFlmhR9N8wyi6OhRV68o!QiOwzQHMAZmR7S2v8XTEFr1nJFsfP8V_rdkjkpuYv-I68jGBTLCEZTVBEjaLYX3clhLHEJ8c5-G2gYcQ7rUKOA$ "
        }

    ],

    rights: [

        {
            name: "HHS Patient Privacy",
            url: "https://urldefense.com/v3/__https://www.hhs.gov/hipaa/index.html__;!!ImrjaIx7aFlmhR9N8wyi6OhRV68o!QiOwzQHMAZmR7S2v8XTEFr1nJFsfP8V_rdkjkpuYv-I68jGBTLCEZTVBEjaLYX3clhLHEJ8c5-G2gYePvYQp9w$ "
        }

    ],

    financial: [

        {
            name: "Medicaid",
            url: "https://urldefense.com/v3/__https://www.medicaid.gov/__;!!ImrjaIx7aFlmhR9N8wyi6OhRV68o!QiOwzQHMAZmR7S2v8XTEFr1nJFsfP8V_rdkjkpuYv-I68jGBTLCEZTVBEjaLYX3clhLHEJ8c5-G2gYdKZxcT-g$ "
        },

        {
            name: "Find a Health Center",
            url: "https://urldefense.com/v3/__https://findahealthcenter.hrsa.gov/__;!!ImrjaIx7aFlmhR9N8wyi6OhRV68o!QiOwzQHMAZmR7S2v8XTEFr1nJFsfP8V_rdkjkpuYv-I68jGBTLCEZTVBEjaLYX3clhLHEJ8c5-G2gYccQBgRww$ "
        }

    ],

    mental: [

        {
            name: "Find Treatment",
            url: "https://urldefense.com/v3/__https://findtreatment.gov/__;!!ImrjaIx7aFlmhR9N8wyi6OhRV68o!QiOwzQHMAZmR7S2v8XTEFr1nJFsfP8V_rdkjkpuYv-I68jGBTLCEZTVBEjaLYX3clhLHEJ8c5-G2gYfmGCntsQ$ "
        },

        {
            name: "988 Suicide and Crisis Lifeline",
            url: "https://urldefense.com/v3/__https://988lifeline.org/__;!!ImrjaIx7aFlmhR9N8wyi6OhRV68o!QiOwzQHMAZmR7S2v8XTEFr1nJFsfP8V_rdkjkpuYv-I68jGBTLCEZTVBEjaLYX3clhLHEJ8c5-G2gYcLpSp2uw$ "
        }

    ]

};


// Displays resources based on the selected category.

function showResources() {

    const category = document.getElementById("resourceCategory").value;

    const result = document.getElementById("resourceResult");

    result.innerHTML = "";

    if (category === "") {

        result.textContent = "Please select a healthcare topic.";
        result.className = "error";

    } else if (!healthcareResources[category]) {

        result.textContent = "No resources were found.";
        result.className = "error";

    } else {

        result.className = "";

        const heading = document.createElement("h3");

        heading.textContent = "Recommended Resources for You";

        result.appendChild(heading);

        const resourceList = document.createElement("ul");

        const selectedResources = healthcareResources[category];

        // Loop through the selected resources.
        for (let i = 0; i < selectedResources.length; i++) {

            const listItem = document.createElement("li");
            const link = document.createElement("a");

            link.textContent = selectedResources[i].name;
            link.href = selectedResources[i].url;
            link.target = "_blank";
            link.rel = "noopener noreferrer";

            listItem.appendChild(link);
            resourceList.appendChild(listItem);
        }

        result.appendChild(resourceList);
    }
}


// Resets the resource finder.

function resetResources() {

    document.getElementById("resourceCategory").value = "";

    const result = document.getElementById("resourceResult");

    result.textContent = "";
    result.className = "";
}
