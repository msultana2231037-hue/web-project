
// SkillUnlock - Learning Platform

// All course information
var courses = [
    {
        id: "html",
        name: "HTML Basics",
        description: "Learn the basic structure of a website.",
        lesson: `
            <h1>HTML Basics</h1>
            <p>HTML stands for HyperText Markup Language.</p>
            <p>It is used to create the structure of a website.</p>

            <h3>Basic HTML Structure</h3>
            <pre>
&lt;!DOCTYPE html&gt;
&lt;html&gt;
&lt;head&gt;
    &lt;title&gt;My Website&lt;/title&gt;
&lt;/head&gt;
&lt;body&gt;
    &lt;h1&gt;Hello World&lt;/h1&gt;
    &lt;p&gt;My first website&lt;/p&gt;
&lt;/body&gt;
&lt;/html&gt;
            </pre>

            <h3>Important HTML Tags</h3>
            <p><b>&lt;h1&gt;</b> - Used for heading.</p>
            <p><b>&lt;p&gt;</b> - Used for paragraph.</p>
            <p><b>&lt;a&gt;</b> - Used for links.</p>
            <p><b>&lt;img&gt;</b> - Used for images.</p>
            <p><b>&lt;br&gt;</b> - Used for line break.</p>
        `,
        questions: [
            {
                question: "What does HTML stand for?",
                options: ["HyperText Markup Language", "HighText Machine Language", "Hyper Tool Multi Language", "Home Text Markup Language"],
                answer: 0
            },
            {
                question: "Which tag is used for the largest heading?",
                options: ["<p>", "<h1>", "<head>", "<title>"],
                answer: 1
            },
            {
                question: "Which tag is used to create a paragraph?",
                options: ["<br>", "<div>", "<p>", "<img>"],
                answer: 2
            },
            {
                question: "Which tag is used to add an image?",
                options: ["<a>", "<image>", "<pic>", "<img>"],
                answer: 3
            },
            {
                question: "Which tag contains the visible webpage content?",
                options: ["<body>", "<head>", "<title>", "<meta>"],
                answer: 0
            }
        ]
    },

    {
        id: "css",
        name: "CSS Basics",
        description: "Learn how to design and style webpages.",
        lesson: `
            <h1>CSS Basics</h1>
            <p>CSS stands for Cascading Style Sheets.</p>
            <p>It is used to design and style HTML elements.</p>

            <h3>Example CSS</h3>
            <pre>
h1 {
    color: blue;
    font-size: 30px;
}

p {
    background-color: lightgray;
    padding: 10px;
}
            </pre>

            <h3>Important CSS Properties</h3>
            <p><b>color:</b> Changes text color.</p>
            <p><b>background-color:</b> Changes background color.</p>
            <p><b>font-size:</b> Changes text size.</p>
            <p><b>margin:</b> Creates space outside an element.</p>
            <p><b>padding:</b> Creates space inside an element.</p>
        `,
        questions: [
            {
                question: "What does CSS stand for?",
                options: ["Computer Style Sheet", "Cascading Style Sheets", "Creative Style System", "Colorful Style Sheet"],
                answer: 1
            },
            {
                question: "Which property changes text color?",
                options: ["background", "font-size", "color", "text-style"],
                answer: 2
            },
            {
                question: "Which property changes the background color?",
                options: ["background-color", "color", "margin", "padding"],
                answer: 0
            },
            {
                question: "Which property adds space inside an element?",
                options: ["margin", "border", "width", "padding"],
                answer: 3
            },
            {
                question: "Which symbol is used for a class selector?",
                options: ["#", ".", "*", "&"],
                answer: 1
            }
        ]
    },

    {
        id: "javascript",
        name: "JavaScript Basics",
        description: "Learn how to make webpages interactive.",
        lesson: `
            <h1>JavaScript Basics</h1>
            <p>JavaScript is a programming language.</p>
            <p>It makes websites interactive and dynamic.</p>

            <h3>Example JavaScript</h3>
            <pre>
var name = "Student";

function sayHello() {
    alert("Hello " + name);
}
            </pre>

            <h3>Important JavaScript Concepts</h3>
            <p><b>var:</b> Used to declare a variable.</p>
            <p><b>function:</b> Used to create a function.</p>
            <p><b>if-else:</b> Used for decision making.</p>
            <p><b>for loop:</b> Used to repeat a task.</p>
            <p><b>onclick:</b> Runs a function when an element is clicked.</p>
        `,
        questions: [
            {
                question: "Which language makes a webpage interactive?",
                options: ["HTML", "CSS", "JavaScript", "SQL"],
                answer: 2
            },
            {
                question: "Which keyword can declare a variable?",
                options: ["var", "print", "style", "html"],
                answer: 0
            },
            {
                question: "Which keyword is used to create a function?",
                options: ["loop", "function", "if", "return"],
                answer: 1
            },
            {
                question: "Which statement is used for decision making?",
                options: ["for", "var", "function", "if-else"],
                answer: 3
            },
            {
                question: "Which event happens when a button is clicked?",
                options: ["onclick", "onload", "onchange", "onhover"],
                answer: 0
            }
        ]
    }
];


// Save student progress
var progress = JSON.parse(localStorage.getItem("skillProgress"));

if (progress == null) {
    progress = {
        scores: {}
    };
}


// Save progress in browser
function saveProgress() {
    localStorage.setItem("skillProgress", JSON.stringify(progress));
}


// Check whether a course is unlocked
function isUnlocked(index) {
    if (index == 0) {
        return true;
    }

    var previousCourse = courses[index - 1];

    if (progress.scores[previousCourse.id] >= 80) {
        return true;
    }

    return false;
}


// Change pages
function showPage(pageName) {
    var pages = document.getElementsByClassName("page");

    for (var i = 0; i < pages.length; i++) {
        pages[i].classList.remove("active-page");
    }

    document.getElementById(pageName).classList.add("active-page");

    var heading = document.getElementById("page-heading");

    if (pageName == "dashboard") {
        heading.innerText = "Dashboard";
    }
    else if (pageName == "courses") {
        heading.innerText = "My Courses";
        showCourses();
    }
    else if (pageName == "progress") {
        heading.innerText = "My Progress";
        showProgress();
    }
    else if (pageName == "lesson") {
        heading.innerText = "Study Materials";
    }
    else if (pageName == "quiz") {
        heading.innerText = "Course Quiz";
    }

    updateDashboard();
}


// Show course cards
function showCourses() {
    var courseList = document.getElementById("course-list");
    courseList.innerHTML = "";

    for (var i = 0; i < courses.length; i++) {
        var course = courses[i];
        var unlocked = isUnlocked(i);
        var score = progress.scores[course.id];

        var status = "Locked 🔒";
        var buttonText = "Locked";
        var buttonCode = "";
        var scoreText = "";

        if (unlocked) {
            status = "Unlocked 🔓";
            buttonText = "Study Lesson";
            buttonCode = "openLesson('" + course.id + "')";
        }

        if (score >= 80) {
            status = "Completed ✓";
            scoreText = "<p>Your best score: " + score + "%</p>";
        }
        else if (score != undefined) {
            scoreText = "<p>Your best score: " + score + "%</p>";
        }

        var card = `
            <div class="course-box">
                <h2>${course.name}</h2>
                <p>${course.description}</p>
                <p>${status}</p>
                ${scoreText}
                <button onclick="${buttonCode}" ${unlocked ? "" : "disabled"}>
                    ${buttonText}
                </button>
            </div>
        `;

        courseList.innerHTML += card;
    }
}


// Open study materials
function openLesson(courseId) {
    var course = null;

    for (var i = 0; i < courses.length; i++) {
        if (courses[i].id == courseId) {
            course = courses[i];
            break;
        }
    }

    if (course == null) {
        return;
    }

    if (!isUnlocked(courses.indexOf(course))) {
        alert("Please complete the previous course first!");
        return;
    }

    document.getElementById("lesson-content").innerHTML =
        course.lesson +
        '<button onclick="startQuiz(\'' + course.id + '\')">Start Quiz →</button>';

    showPage("lesson");
}


// Start course quiz
function startQuiz(courseId) {
    var course = null;

    for (var i = 0; i < courses.length; i++) {
        if (courses[i].id == courseId) {
            course = courses[i];
            break;
        }
    }

    if (course == null) {
        return;
    }

    if (!isUnlocked(courses.indexOf(course))) {
        alert("This course is locked!");
        return;
    }

    var quizContent = document.getElementById("quiz-content");

    var quizHTML = `
        <h1>${course.name} Quiz</h1>
        <p>Answer all 5 questions. You need 80% to pass.</p>
        <form id="quiz-form">
    `;

    for (var i = 0; i < course.questions.length; i++) {
        quizHTML += `
            <div class="course-box">
                <h3>${i + 1}. ${course.questions[i].question}</h3>
        `;

        for (var j = 0; j < course.questions[i].options.length; j++) {
            quizHTML += `
                <label>
                    <input type="radio" name="question${i}" value="${j}">
                    ${course.questions[i].options[j]}
                </label>
            `;
        }

        quizHTML += "</div>";
    }

    quizHTML += `
            <button type="button" onclick="submitQuiz('${course.id}')">
                Submit Answers
            </button>
        </form>
    `;

    quizContent.innerHTML = quizHTML;

    showPage("quiz");
}


// Check quiz answers
function submitQuiz(courseId) {
    var course = null;

    for (var i = 0; i < courses.length; i++) {
        if (courses[i].id == courseId) {
            course = courses[i];
            break;
        }
    }

    if (course == null) {
        return;
    }

    var correct = 0;
    var answered = 0;

    for (var i = 0; i < course.questions.length; i++) {
        var selected = document.querySelector(
            'input[name="question' + i + '"]:checked'
        );

        if (selected != null) {
            answered++;

            if (Number(selected.value) == course.questions[i].answer) {
                correct++;
            }
        }
    }

    if (answered < course.questions.length) {
        alert("Please answer all questions first!");
        return;
    }

    var score = (correct / course.questions.length) * 100;

    // Keep the best score
    if (progress.scores[courseId] == undefined ||
        score > progress.scores[courseId]) {
        progress.scores[courseId] = score;
    }

    saveProgress();

    var result = "";

    if (score >= 80) {
        result = `
            <h2>Congratulations! 🎉</h2>
            <p>You passed the quiz!</p>
            <p>Your score: ${score}%</p>
            <p>Your next course is now unlocked.</p>
        `;
    }
    else {
        result = `
            <h2>Keep Practicing!</h2>
            <p>You did not reach the passing score.</p>
            <p>Your score: ${score}%</p>
            <p>You need at least 80% to unlock the next course.</p>
        `;
    }

    document.getElementById("quiz-content").innerHTML = `
        <div class="course-box">
            ${result}
            <button onclick="startQuiz('${courseId}')">Try Again</button>
            <button onclick="showPage('courses')">Back to Courses</button>
        </div>
    `;

    updateDashboard();
}


// Update dashboard information
function updateDashboard() {
    var completed = 0;
    var unlocked = 0;
    var totalScore = 0;
    var attempted = 0;

    for (var i = 0; i < courses.length; i++) {
        if (isUnlocked(i)) {
            unlocked++;
        }

        if (progress.scores[courses[i].id] >= 80) {
            completed++;
        }

        if (progress.scores[courses[i].id] != undefined) {
            totalScore += progress.scores[courses[i].id];
            attempted++;
        }
    }

    var average = 0;

    if (attempted > 0) {
        average = Math.round(totalScore / attempted);
    }

    var percentage = Math.round((completed / courses.length) * 100);

    document.getElementById("completed-count").innerText = completed;
    document.getElementById("unlocked-count").innerText = unlocked;
    document.getElementById("average-score").innerText = average + "%";
    document.getElementById("overall-label").innerText = percentage + "% Complete";
    document.getElementById("overall-bar").style.width = percentage + "%";

    showDashboardCourses();
}


// Show courses on dashboard
function showDashboardCourses() {
    var dashboardCourses = document.getElementById("dashboard-courses");

    var courseHTML = "";

    for (var i = 0; i < courses.length; i++) {
        var status = "Locked 🔒";

        if (isUnlocked(i)) {
            status = "Unlocked 🔓";
        }

        if (progress.scores[courses[i].id] >= 80) {
            status = "Completed ✓";
        }

        courseHTML += `
            <div class="course-box">
                <h3>${courses[i].name}</h3>
                <p>${courses[i].description}</p>
                <p>${status}</p>
            </div>
        `;
    }

    dashboardCourses.innerHTML = courseHTML;
}


// Show progress details
function showProgress() {
    var details = document.getElementById("progress-details");

    var progressHTML = "";

    for (var i = 0; i < courses.length; i++) {
        var score = progress.scores[courses[i].id];
        var status = "Not Started";

        if (score != undefined) {
            if (score >= 80) {
                status = "Completed";
            }
            else {
                status = "Try Again";
            }
        }

        progressHTML += `
            <div class="course-box">
                <h3>${courses[i].name}</h3>
                <p>Status: ${status}</p>
                <p>Best Score: ${score == undefined ? "No score yet" : score + "%"}</p>
            </div>
        `;
    }

    details.innerHTML = progressHTML;
}


// Reset all progress
function resetProgress() {
    var answer = confirm("Are you sure you want to reset all progress?");

    if (answer == true) {
        progress = {
            scores: {}
        };

        saveProgress();

        updateDashboard();
        showCourses();
        showProgress();

        alert("Your progress has been reset!");
        showPage("dashboard");
    }
}


// Run when the website opens
showPage("dashboard");
