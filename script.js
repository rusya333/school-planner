const schedules = {

    monday: {
        title: "Понедельник",
        lessons: [
            "Разговоры о важном",
            "История",
            "Английский язык",
            "География",
            "Биология",
            "Химия",
            "Геометрия"
        ]
    },

    tuesday: {
        title: "Вторник",
        lessons: [
            "Физкультура",
            "Физкультура",
            "Физика",
            "Алгебра",
            "Русский язык",
            "Литература"
        ]
    },

    wednesday: {
        title: "Среда",
        lessons: [
            "Геометрия",
            "Теория вероятности и статистика",
            "Музыка",
            "Химия",
            "Английский язык",
            "История"
        ]
    },

    thursday: {
        title: "Четверг",
        lessons: [
            "География",
            "Физика",
            "Труды",
            "Информатика",
            "Алгебра",
            "Алгебра",
            "История"
        ]
    },

    friday: {
        title: "Пятница",
        lessons: [
            "Биология",
            "ОБЖ",
            "Русский язык",
            "Английский язык",
            "Литература",
            "Русский язык"
        ]
    },

    saturday: {
        title: "Суббота",
        lessons: []
    },

    sunday: {
        title: "Воскресенье",
        lessons: []
    }

};


const scheduleElement = document.getElementById("schedule");
const dayTitle = document.getElementById("dayTitle");

const dayButtons = document.querySelectorAll(".day");


function showSchedule(day) {

    const currentDay = schedules[day];

    dayTitle.textContent = currentDay.title;

    scheduleElement.innerHTML = "";


    if (currentDay.lessons.length === 0) {

        scheduleElement.innerHTML = `
            <div class="lesson">
                <span class="lesson-name">
                    🎉 Уроков нет!
                </span>
            </div>
        `;

        return;
    }


    currentDay.lessons.forEach((lesson, index) => {

        const lessonElement = document.createElement("div");

        lessonElement.className = "lesson";

        lessonElement.innerHTML = `
            <div class="lesson-number">
                ${index + 1}
            </div>

            <div class="lesson-name">
                ${lesson}
            </div>
        `;

        scheduleElement.appendChild(lessonElement);

    });

}


dayButtons.forEach(button => {

    button.addEventListener("click", () => {

        dayButtons.forEach(btn => {
            btn.classList.remove("active");
        });

        button.classList.add("active");

        showSchedule(button.dataset.day);

    });

});


showSchedule("monday");



/* ========================= */
/* ДОМАШНИЕ ЗАДАНИЯ */
/* ========================= */


const tasksElement = document.getElementById("tasks");

const addTaskButton =
    document.getElementById("addTaskButton");

const taskForm =
    document.getElementById("taskForm");

const saveTaskButton =
    document.getElementById("saveTaskButton");

const cancelTaskButton =
    document.getElementById("cancelTaskButton");

const taskSubject =
    document.getElementById("taskSubject");

const taskText =
    document.getElementById("taskText");

const taskDate =
    document.getElementById("taskDate");


let tasks =
    JSON.parse(localStorage.getItem("schoolTasks")) || [];



function saveTasks() {

    localStorage.setItem(
        "schoolTasks",
        JSON.stringify(tasks)
    );

}



function renderTasks() {

    tasksElement.innerHTML = "";


    if (tasks.length === 0) {

        tasksElement.innerHTML = `
            <p class="empty-message">
                Пока нет заданий 🎉
            </p>
        `;

        updateProgress();

        return;
    }


    tasks.forEach(task => {

        const taskElement =
            document.createElement("div");

        taskElement.className =
            "homework-task";


        taskElement.innerHTML = `

            <div class="homework-info">

                <strong>
                    ${task.subject}
                </strong>

                <span>
                    ${task.text}
                </span>

                <small>
                    📅 ${task.date || "Без даты"}
                </small>

            </div>


            <div class="homework-actions">

                <button
                    class="complete-button"
                    data-id="${task.id}">
                    ${task.completed ? "↩️" : "✓"}
                </button>

                <button
                    class="delete-button"
                    data-id="${task.id}">
                    🗑️
                </button>

            </div>

        `;


        if (task.completed) {

            taskElement.classList.add(
                "completed"
            );

        }


        tasksElement.appendChild(
            taskElement
        );

    });


    updateProgress();

}



addTaskButton.addEventListener(
    "click",
    () => {

        taskForm.classList.toggle(
            "hidden"
        );

    }
);



cancelTaskButton.addEventListener(
    "click",
    () => {

        taskForm.classList.add(
            "hidden"
        );

        taskSubject.value = "";
        taskText.value = "";
        taskDate.value = "";

    }
);



saveTaskButton.addEventListener(
    "click",
    () => {

        const subject =
            taskSubject.value.trim();

        const text =
            taskText.value.trim();

        const date =
            taskDate.value;


        if (!subject || !text) {

            alert(
                "Напиши предмет и задание 💗"
            );

            return;

        }


        const newTask = {

            id: Date.now(),

            subject: subject,

            text: text,

            date: date,

            completed: false

        };


        tasks.push(newTask);

        saveTasks();

        renderTasks();


        taskSubject.value = "";
        taskText.value = "";
        taskDate.value = "";


        taskForm.classList.add(
            "hidden"
        );

    }
);



tasksElement.addEventListener(
    "click",
    event => {

        const id =
            Number(
                event.target.dataset.id
            );


        if (
            event.target.classList.contains(
                "complete-button"
            )
        ) {

            const task =
                tasks.find(
                    task => task.id === id
                );


            if (task) {

                task.completed =
                    !task.completed;

                saveTasks();

                renderTasks();

            }

        }


        if (
            event.target.classList.contains(
                "delete-button"
            )
        ) {

            tasks =
                tasks.filter(
                    task => task.id !== id
                );

            saveTasks();

            renderTasks();

        }

    }
);



/* ========================= */
/* ПРОГРЕСС */
/* ========================= */


const progress =
    document.getElementById("progress");

const progressText =
    document.getElementById("progressText");


function updateProgress() {

    const total =
        tasks.length;

    const completed =
        tasks.filter(
            task => task.completed
        ).length;


    const percent =
        total === 0
            ? 0
            : (completed / total) * 100;


    progress.style.width =
        percent + "%";


    progressText.textContent =
        `Выполнено: ${completed} из ${total}`;

}


renderTasks();
