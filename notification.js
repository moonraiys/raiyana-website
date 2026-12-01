
/* ==================================
   WEBSITE NOTIFICATION
=================================== */

// GET HTML ELEMENTS

const notificationBell =
    document.getElementById("notification-bell");

const notificationPanel =
    document.getElementById("notification-panel");

const notificationClose =
    document.getElementById("notification-close");

const notificationTitle =
    document.getElementById("notification-title");

const notificationMessage =
    document.getElementById("notification-message");

const notificationNumber =
    document.getElementById("notification-number");

const notificationPrev =
    document.getElementById("notification-prev");

const notificationNext =
    document.getElementById("notification-next");

const notificationDot =
    document.querySelector(".notification-dot");


// NOTIFICATION MESSAGES

const reminders = [

    {
        title: "Welcome!",
        message: "Welcome to my little corner of the internet ♡"
    },

    {
        title: "Accessibility ♡",
        message: "Did you know? You can customise your browsing experience using Accessibility Options."
    },

    {
        title: "Explore More!",
        message: "Feel free to explore the different pages and discover more about me!"
    },

    {
        title: "Little Memories ♡",
        message: "Take a little peek at my Gallery to explore my favourite memories."
    }

];


// CURRENT NOTIFICATION

let currentReminder = 0;


// DISPLAY NOTIFICATION

function showReminder(index) {

    notificationTitle.textContent =
        reminders[index].title;

    notificationMessage.textContent =
        reminders[index].message;

    notificationNumber.textContent =
        String(index + 1).padStart(2, "0") +
        " / " +
        String(reminders.length).padStart(2, "0");


    // DISABLE BUTTONS AT THE START AND END

    notificationPrev.disabled = index === 0;

    notificationNext.disabled =
        index === reminders.length - 1;

}


// OPEN NOTIFICATION

function openNotification() {

    notificationPanel.hidden = false;

    notificationBell.setAttribute(
        "aria-expanded",
        "true"
    );

    if (notificationDot) {
        notificationDot.style.display = "none";
    }

}


// CLOSE NOTIFICATION

function closeNotification() {

    notificationPanel.hidden = true;

    notificationBell.setAttribute(
        "aria-expanded",
        "false"
    );

    notificationBell.focus();

}


// BELL CLICK

notificationBell.addEventListener("click", function() {

    const isOpen = !notificationPanel.hidden;

    if (isOpen) {

        closeNotification();

    } else {

        openNotification();

    }

});


// CLOSE BUTTON

notificationClose.addEventListener(
    "click",
    closeNotification
);


// NEXT REMINDER

notificationNext.addEventListener("click", function() {

    if (currentReminder < reminders.length - 1) {

        currentReminder++;

        showReminder(currentReminder);

    }

});


// PREVIOUS REMINDER

notificationPrev.addEventListener("click", function() {

    if (currentReminder > 0) {

        currentReminder--;

        showReminder(currentReminder);

    }

});


// ESCAPE KEY TO CLOSE

document.addEventListener("keydown", function(event) {

    if (
        event.key === "Escape" &&
        !notificationPanel.hidden
    ) {

        closeNotification();

    }

});


// INITIALISE NOTIFICATION

showReminder(currentReminder);
