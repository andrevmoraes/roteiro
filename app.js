const HOUR_HEIGHT = 48;
const LAST_HOUR_MARK = 23;

function getDayName(date) {
    const match = /^(\d{2})\/(\d{2})\/(\d{2}|\d{4})$/.exec(date);
    if (!match) {
        throw new Error(`Data inválida: ${date}`);
    }

    const day = Number(match[1]);
    const month = Number(match[2]);
    const year = Number(match[3]) < 100 ? 2000 + Number(match[3]) : Number(match[3]);
    const dateValue = new Date(Date.UTC(year, month - 1, day));

    if (
        dateValue.getUTCFullYear() !== year ||
        dateValue.getUTCMonth() !== month - 1 ||
        dateValue.getUTCDate() !== day
    ) {
        throw new Error(`Data inválida: ${date}`);
    }

    return new Intl.DateTimeFormat("pt-BR", {
        weekday: "long",
        timeZone: "UTC"
    }).format(dateValue);
}

function hourPosition(time) {
    const [hours, minutes = 0] = time.split(":").map(Number);
    const index = hours >= 6 ? hours - 6 : hours + 18;
    return (index + minutes / 60) * HOUR_HEIGHT;
}

function durationPosition(start, end) {
    let duration = hourPosition(end) - hourPosition(start);
    if (duration <= 0) {
        duration += 24 * HOUR_HEIGHT;
    }
    return duration;
}

function createHourMark(hour) {
    const mark = document.createElement("div");
    mark.className = "hour";
    mark.style.top = `${(hour >= 6 ? hour - 6 : hour + 18) * HOUR_HEIGHT}px`;
    mark.innerHTML = `<span>${String(hour).padStart(2, "0")}:00</span>`;
    return mark;
}

function formatEventLabel(label) {
    if (!label.startsWith("Viagem")) {
        return label;
    }

    const separator = label.indexOf(" · ");
    if (separator === -1) {
        return label;
    }

    const description = label.slice(0, separator);
    const route = label.slice(separator + 3);
    return `<span class="event-label-main">${description}</span><span class="event-label-route">${route}</span>`;
}

function createEvent(event, hasGapAfter = false, day) {
    const card = document.createElement("article");
    card.className = "event";

    if (hasGapAfter) {
        card.classList.add("gap-after");
    }

    if (event.label.startsWith("Viagem")) {
        card.classList.add("travel");
    }

    if (event.alternatives?.length) {
        card.classList.add("has-alternatives");
        card.tabIndex = 0;
        card.setAttribute("role", "button");
        card.setAttribute("aria-haspopup", "dialog");
        card.setAttribute("aria-label", `${event.start} a ${event.end}, ${event.label}. Ver outros horários de ônibus.`);

        const openOptions = () => openBusOptions(event, card, day);
        card.addEventListener("click", openOptions);
        card.addEventListener("keydown", (keyboardEvent) => {
            if (keyboardEvent.key === "Enter" || keyboardEvent.key === " ") {
                keyboardEvent.preventDefault();
                openOptions();
            }
        });
    }

    if (event.night) {
        card.classList.add("night");
        card.style.top = `${hourPosition("23:00")}px`;
        card.style.height = `${7 * HOUR_HEIGHT}px`;
        card.innerHTML = `
            <strong>23:00–06:00</strong>
            ${event.label}
        `;
        return card;
    }

    if (event.final) {
        card.classList.add("final");
    }

    card.style.top = `${hourPosition(event.start)}px`;

    if (event.end) {
        const height = Math.max(
            44,
            durationPosition(event.start, event.end)
        );
        card.style.height = `${height}px`;
        card.innerHTML = `
            <strong>${event.start}–${event.end}</strong>
            ${formatEventLabel(event.label)}
        `;

        if (event.interruptions?.length) {
            card.classList.add("has-interruption");
            event.interruptions.forEach((interrupt) => {
                const interruption = document.createElement("div");
                interruption.className = "event-interruption";
                interruption.style.top = `${hourPosition(interrupt.start) - hourPosition(event.start)}px`;
                interruption.style.height = `${Math.max(
                    44,
                    durationPosition(interrupt.start, interrupt.end)
                )}px`;
                interruption.innerHTML = `
                    <strong>${interrupt.start}–${interrupt.end}</strong>
                    ${interrupt.label}
                `;
                card.appendChild(interruption);
            });
        }
    } else {
        card.innerHTML = `
            <strong>${event.start}</strong>
            ${formatEventLabel(event.label)}
        `;
    }

    return card;
}

function openBusOptions(event, trigger, day) {
    const dialog = document.querySelector(".bus-dialog");
    const optionsList = dialog.querySelector(".bus-options-list");
    optionsList.replaceChildren();

    dialog.querySelector(".bus-dialog-eyebrow").textContent = `${getDayName(day.date)} · ${day.date}`;

    const route = event.label.slice(event.label.indexOf(" · ") + 3).split(" → ");
    const routeElement = dialog.querySelector(".bus-dialog-route");
    const arrow = document.createElement("span");
    arrow.setAttribute("aria-hidden", "true");
    arrow.textContent = "→";
    routeElement.replaceChildren(
        document.createTextNode(route[0]),
        arrow,
        document.createTextNode(route[1])
    );
    routeElement.setAttribute("aria-label", `${route[0]} para ${route[1]}`);

    event.alternatives.forEach((option, index) => {
        const item = document.createElement("div");
        item.className = "bus-option";
        item.setAttribute("role", "listitem");

        const number = document.createElement("span");
        number.className = "bus-option-number";
        number.textContent = String(index + 1).padStart(2, "0");

        const times = document.createElement("strong");
        times.className = "bus-option-times";
        times.textContent = `${option.start} – ${option.end}`;

        const company = document.createElement("span");
        company.className = "bus-option-company";
        company.textContent = option.company;

        item.append(number, times, company);
        optionsList.appendChild(item);
    });

    dialog.showModal();
    dialog.querySelector(".bus-dialog-close").focus();

    const closeButton = dialog.querySelector(".bus-dialog-close");
    closeButton.onclick = () => dialog.close();
    dialog.onclick = (clickEvent) => {
        if (clickEvent.target === dialog) {
            dialog.close();
        }
    };
    dialog.onclose = () => {
        trigger.focus();
        dialog.onclick = null;
        dialog.onclose = null;
        closeButton.onclick = null;
    };
}

function createSchedule(day) {
    const schedule = document.createElement("div");
    schedule.className = "schedule";

    for (let hour = 6; hour <= LAST_HOUR_MARK; hour++) {
        schedule.appendChild(createHourMark(hour));
    }

    for (let hour = 0; hour <= 5; hour++) {
        schedule.appendChild(createHourMark(hour));
    }

    day.events.forEach((event, index) => {
        const nextEvent = day.events[index + 1];
        const hasGapAfter = event.end && nextEvent?.start === event.end;
        schedule.appendChild(createEvent(event, hasGapAfter, day));
    });

    return schedule;
}

function createDay(day) {
    const section = document.createElement("section");
    section.className = "day";

    const heading = document.createElement("h2");
    heading.className = "day-heading";
    const isFinalDay = day.events.some((event) => event.final);
    heading.textContent = `${getDayName(day.date)}${isFinalDay ? " · final" : ""}`;

    const date = document.createElement("span");
    date.className = "date";
    date.textContent = day.date;
    heading.appendChild(date);

    section.appendChild(heading);
    section.appendChild(createSchedule(day));
    return section;
}

const timeline = document.getElementById("timeline");
itinerary.forEach((day) => timeline.appendChild(createDay(day)));
