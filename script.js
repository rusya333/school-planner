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

        const selectedDay = button.dataset.day;

        showSchedule(selectedDay);

    });

});


/* Показываем понедельник при открытии */

showSchedule("monday");



/* ПРОГРЕСС ДОМАШНИХ ЗАДАНИЙ */

const checkboxes = document.querySelectorAll(
    '#tasks input[type="checkbox"]'
);

const progress = document.getElementById("progress");
const progressText = document.getElementById("progressText");


function updateProgress() {

    const total = checkboxes.length;

    const completed = document.querySelectorAll(
        '#tasks input[type="checkbox"]:checked'
    ).length;

    const percent = (completed / total) * 100;

    progress.style.width = percent + "%";

    progressText.textContent =
        `Выполнено: ${completed} из ${total}`;
}


checkboxes.forEach(checkbox => {

    checkbox.addEventListener(
        "change",
        updateProgress
    );

});


updateProgress();
