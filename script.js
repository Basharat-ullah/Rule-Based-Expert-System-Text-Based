let step = 0;
let mainChoice = "";
let levelChoice = "";

window.onload = () => showMainMenu();

function showMainMenu() {
    step = 1;
    mainChoice = "";
    levelChoice = "";
    botReply(
        "Welcome to University Assistant 👋\n\n" +
        "You can ask things like:\n" +
        "• What programs are offered?\n" +
        "• Fee structure for graduate programs\n" +
        "• Eligibility criteria\n" +
        "• Admission deadlines\n" +
        "• Required documents\n" +
        "• Contact details\n"
    );
}

function sendInput() {
    let input = document.getElementById("userInput");
    let value = input.value.trim().toLowerCase();
    input.value = "";
    if (!value) return;

    addUserMessage(value);

    /* ===== GLOBAL COMMANDS ===== */
    if (value.includes("menu")) {
        showMainMenu();
        return;
    }

    if (value.includes("back")) {
        step = 1;
        mainChoice = "";
        levelChoice = "";
        showMainMenu();
        return;
    }

    /* ===== GLOBAL INTENT DETECTION (RESET STEP) ===== */
    if (
        value.includes("program") ||
        value.includes("fee") ||
        value.includes("fees") ||
        value.includes("eligibility") ||
        value.includes("criteria") ||
        value.includes("document") ||
        value.includes("deadline") ||
        value.includes("admission") ||
        value.includes("contact")
    ) {
        step = 1;
        mainChoice = "";
    }

    /* ===== LEVEL MEMORY ===== */
    if (value.includes("graduate")) levelChoice = "graduate";
    if (value.includes("undergraduate")) levelChoice = "undergraduate";

    /* ===== STEP 1 : TOPIC ===== */
    if (step === 1) {

        if (value.includes("program")) {
            mainChoice = "programs";
            step = 2;

            if (levelChoice) {
                showPrograms(levelChoice);
            } else {
                botReply("Programs Offered:\nGraduate\nUndergraduate");
            }
        }

        else if (value.includes("fee")) {
            mainChoice = "fees";
            step = 2;

            if (levelChoice) {
                showFees(levelChoice);
            } else {
                botReply("Fee Structure:\nGraduate\nUndergraduate");
            }
        }

        else if (value.includes("eligibility") || value.includes("criteria")) {
            mainChoice = "eligibility";
            step = 2;

            if (levelChoice) {
                showEligibility(levelChoice);
            } else {
                botReply("Eligibility:\nGraduate\nUndergraduate");
            }
        }

        else if (value.includes("document")) {
            mainChoice = "documents";
            step = 2;

            if (levelChoice) {
                showDocuments(levelChoice);
            } else {
                botReply("Required Documents:\nGraduate\nUndergraduate");
            }
        }

        else if (value.includes("deadline") || value.includes("admission")) {
            botReply(
                "Admission Deadlines:\n" +
                "Graduate: 26 January 2026\n" +
                "Undergraduate: 26 February 2026"
            );
        }

        else if (value.includes("contact")) {
            botReply(
                "Contact Details:\n" +
                "+92-336-07514100\n" +
                "Monday–Sunday 9:00am–6:00pm"
            );
        }

        else {
            botReply("Sorry, I didn’t understand. Please ask about programs, fees, eligibility, documents, or deadlines.");
        }
    }

    /* ===== STEP 2 : LEVEL ===== */
    else if (step === 2) {

        if (!levelChoice) {
            botReply("Please specify: Graduate or Undergraduate");
            return;
        }

        if (mainChoice === "programs") showPrograms(levelChoice);
        else if (mainChoice === "fees") showFees(levelChoice);
        else if (mainChoice === "eligibility") showEligibility(levelChoice);
        else if (mainChoice === "documents") showDocuments(levelChoice);
    }
}

/* ===== DATA FUNCTIONS ===== */

function showPrograms(level) {
    if (level === "graduate") {
        botReply("Graduate Programs:\nMS CS\nMS SE\nPhD CS");
    } else {
        botReply("Undergraduate Programs:\nBS CS\nBS SE\nBS AI\nBS Cyber Security");
    }
}

function showFees(level) {
    if (level === "graduate") {
        botReply(
            "Graduate Fee Structure:\n" +
            "Admission: 25,000\n" +
            "Security: 10,000\n" +
            "Tuition: 8,000 per credit hour"
        );
    } else {
        botReply(
            "Undergraduate Fee Structure:\n" +
            "Admission: 20,000\n" +
            "Security: 10,000\n" +
            "Tuition: 5,000 per credit hour"
        );
    }
}

function showEligibility(level) {
    if (level === "graduate") {
        botReply("Graduate Eligibility:\n16 years education with minimum 50%");
    } else {
        botReply("Undergraduate Eligibility:\nIntermediate with minimum 50%");
    }
}

function showDocuments(level) {
    if (level === "graduate") {
        botReply(
            "Graduate Documents:\n" +
            "Application Form\nBachelor Degree\nTranscripts\nCNIC\nPhotographs"
        );
    } else {
        botReply(
            "Undergraduate Documents:\n" +
            "Application Form\nIntermediate Certificate\nTranscripts\nCNIC\nPhotographs"
        );
    }
}

/* ===== UI FUNCTIONS ===== */

function botReply(msg) {
    showTyping();
    setTimeout(() => {
        removeTyping();
        addBotMessage(msg);
    }, 600);
}

function showTyping() {
    let chatBox = document.getElementById("chatBox");
    chatBox.innerHTML += `<div class="typing" id="typing">Typing...</div>`;
    chatBox.scrollTop = chatBox.scrollHeight;
}

function removeTyping() {
    let t = document.getElementById("typing");
    if (t) t.remove();
}

function addBotMessage(msg) {
    let chatBox = document.getElementById("chatBox");
    chatBox.innerHTML += `<div class="bot">${msg.replace(/\n/g, "<br>")}</div>`;
    chatBox.scrollTop = chatBox.scrollHeight;
}

function addUserMessage(msg) {
    let chatBox = document.getElementById("chatBox");
    chatBox.innerHTML += `<div class="user">${msg}</div>`;
    chatBox.scrollTop = chatBox.scrollHeight;
}
