const descrip = {
    "Ballet" : "Ballet is a classic dance style that focuses on control, elegance, and strength. While younger dancers are introduced to foundational ballet principles and terminology, older dancers eventually study variations, pointe work and partnering.",
    "Creative Dance" : "Creative dance classes are a great introduction to principles of dance such as coordination, and musicality, and storytelling in a fun and welcoming environment to help foster young students’ love for dance.",
    "Gymnastics" : "Gymnastics is a highly athletic sport that encourages strength and power. Students will learn to tumble on the floor as well as be introduced to other events like beam, bars, and vault. In acro classes, students will focus solely on floor skills that can be brought over into dance styles like jazz and lyrical.",
    "Hip Hop" : "Hip Hop emphasizes fierce energy, strong dynamics, and expressive performance quality. This style of dance is a great opportunity for dancers to develop strength and confidence.",
    "Jazz /Lyrical" : "Jazz and Lyrical both incorporate elements of ballet to explore more freedom in dynamics, rhythm, and body control. These styles encourage dancers to develop their strength and sharpness as well as fluidity and flexibility.",
    "Folklorico /Musical Theater" : " Folklorico is a blend of classical Mexican folk dances that requires both grace and strength. Musical Theatre Dance explores various styles of dance that are commonly used in the theatre world and on Broadway.",
    "Tap" : "Tap is an energetic and percussive style of dance where a dancer’s shoes are their own instrument. Tap helps dancers develop high stamina and an understanding of intricate footwork"
}


async function loadClasses() {
    const formData = new FormData();
    formData.append("orgid", "113183");
    formData.append("session", "Fall");
    formData.append("Status", "Active");
    formData.append("ShowClosed", "1");
    const response = await fetch(
        "https://app.jackrabbitclass.com/jr4.0/Openings/OpeningsJson",
        {
            method: "POST",
            body: formData
        }
    );
    const data = await response.json();
    console.log("Total classes returned:", data.rows.length);
    const fallClasses = data.rows.filter(cls => {
        return cls.session === "Fall" &&
            cls.category1 !== "Private Classes";
    });

    const classesByType = {
        "Creative Dance": [],
        "Gymnastics": [],
        "Ballet": [],
        "Jazz /Lyrical": [],
        "Tap": [],
        "Hip Hop": [],
        "Folklorico /Musical Theater": []
    };

    fallClasses.forEach(cls => {
        const name = cls.name.toLowerCase();
        if (name.includes("team") || name.includes("auditions") || name.includes("audition") ) {
            return;
        }
        let type = "Folklorico /Musical Theater";

        if (name.includes("creative")) {
            type = "Creative Dance";
        } else if (name.includes("gymnastics") || name.includes("tumbling") || name.includes("acro")) {
            type = "Gymnastics";
        } else if (name.includes("ballet") || name.includes("pointe")) {
            type = "Ballet";
        } else if (name.includes("jazz") || name.includes("lyrical")) {
            type = "Jazz /Lyrical";
        } else if (name.includes("tap")) {
            type = "Tap";
        } else if (name.includes("hip hop")) {
            type = "Hip Hop";
        }

        classesByType[type].push({
            name: cls.name,
            days: getMeetingDays(cls.meeting_days),
            time: formatTime(cls.start_time) + " - " + formatTime(cls.end_time),
            spots: cls.openings?.calculated_openings ?? 0,
            cost: cls.tuition?.fee ?? 0,
            minAge: cls.min_age,
            maxAge: cls.max_age,
            link: cls.online_reg_link || ""
        });
    });

    renderClasses(classesByType);
}

function renderClasses(classesByType) {
    const container = document.getElementById("classes");
    container.innerHTML = "";
    Object.entries(classesByType).sort(([a], [b]) => a.localeCompare(b)).forEach(([type, classes]) => {
        if (classes.length === 0) return;
        classes.sort((a, b) => {
            return getClassLevel(a.name) - getClassLevel(b.name) ||
                getDayOrder(a.days) - getDayOrder(b.days) ||
                getStartMinutes(a.time) - getStartMinutes(b.time);
        });
        const section = document.createElement("div");
        section.className = "category";
        section.innerHTML = `
                    <button class="dropdown-title" type="button">
                    <span class="arrow">+</span>
                    <span>${formatTitle(type)} (${classes.length} classes)<span>
                    </button>
                    <div class="category-content hidden">
                        <p class="category-descript">${descrip[type] || ""}</p>
                    <div class="class-grid"></div>
                    </div>
                `;
        const content = section.querySelector(".category-content");
        const grid = section.querySelector(".class-grid");
        const button = section.querySelector(".dropdown-title");
        const arrow = button.querySelector(".arrow");

        button.addEventListener("click", () => {
            content.classList.toggle("hidden");
            arrow.textContent = content.classList.contains("hidden") ? "+" : "-";
        });
        classes.forEach(cls => {
            const card = document.createElement("div");
            card.className = "class-card";
            const registerButton = cls.link
                ? `<a class="register-btn" href="${cls.link}" target="_blank">Register</a>`
                : "";
            card.innerHTML = `
                <div class="class-name">${cls.name}</div>
                <p><strong>Ages:</strong> ${formatAge(cls.minAge, cls.maxAge)}</p>
                <p><strong>Days:</strong> ${cls.days}</p>
                <p><strong>Time:</strong> ${cls.time}</p>
                <p><strong>Openings:</strong> ${cls.spots}</p>
                <p><strong>Cost:</strong> $${cls.cost}</p>
                ${registerButton}
            `;

            grid.appendChild(card);
        });
        container.appendChild(section);
    });
}

function getDayOrder(days) {
    const firstDay = days.split(", ")[0];

    const order = {
        Mon: 1,
        Tue: 2,
        Wed: 3,
        Thu: 4,
        Fri: 5,
        Sat: 6,
        Sun: 7
    };

    return order[firstDay] || 99;
}

function getStartMinutes(timeRange) {
    const start = timeRange.split(" - ")[0];
    const [time, period] = start.split(" ");
    let [hours, minutes] = time.split(":").map(Number);

    if (period === "PM" && hours !== 12) hours += 12;
    if (period === "AM" && hours === 12) hours = 0;

    return hours * 60 + minutes;
}

function getMeetingDays(days) {
    const result = [];
    if (days.mon) result.push("Mon");
    if (days.tue) result.push("Tue");
    if (days.wed) result.push("Wed");
    if (days.thu) result.push("Thu");
    if (days.fri) result.push("Fri");
    if (days.sat) result.push("Sat");
    if (days.sun) result.push("Sun");
    return result.join(", ");
}

function getClassLevel(name) {
    const lowerName = name.toLowerCase();

    // Put pre / preschool classes first
    if (
        lowerName.includes("preschool") ||
        lowerName.includes("pre ballet") ||
        lowerName.includes("pre-ballet") ||
        lowerName.includes("pre ")
    ) {
        return 0;
    }

    // Match numbers like 1A, 1B, 2, 2A, 3 & 4, 5/6, etc.
    const levelMatch = lowerName.match(/\b(\d+)/);

    if (levelMatch) {
        return Number(levelMatch[1]);
    }

    // Advanced classes after numbered levels
    if (
        lowerName.includes("advanced") ||
        lowerName.includes("adv")
    ) {
        return 99;
    }

    // Anything unknown goes near the end
    return 50;
}

function formatTime(time) {
    const [h, m] = time.split(":");
    const date = new Date();
    date.setHours(h);
    date.setMinutes(m);
    return date.toLocaleTimeString([], {
        hour: "numeric",
        minute: "2-digit"
    });
}

function formatAge(minAge, maxAge) {
    if (!minAge && !maxAge) return "All ages";

    function convertAge(age) {
        if (!age) return "";

        const yearMatch = age.match(/P(\d+)Y/);
        const monthMatch = age.match(/(\d+)M/);

        const years = yearMatch ? Number(yearMatch[1]) : 0;
        const months = monthMatch ? Number(monthMatch[1]) : 0;

        if (years && months) return `${years} yrs ${months} mos`;
        if (years) return `${years} yrs`;
        if (months) return `${months} mos`;

        return "";
    }

    const min = convertAge(minAge);
    const max = convertAge(maxAge);

    if (min && max) return `${min} - ${max}`;
    if (min) return `${min}+`;
    if (max) return `Up to ${max}`;

    return "All ages";
}

function formatTitle(text) {
    return text
        .replace(/([A-Z])/g, " $1")
        .replace(/^./, c => c.toUpperCase());
}
loadClasses();
