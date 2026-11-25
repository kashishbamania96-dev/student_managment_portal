"use strict";

document.addEventListener("DOMContentLoaded", function () {
    var year = document.getElementById("current-year");
    var dateLabel = document.getElementById("today-label");
    if (year) year.textContent = new Date().getFullYear();
    if (dateLabel) {
        dateLabel.textContent = new Intl.DateTimeFormat(undefined, {
            weekday: "short",
            month: "short",
            day: "numeric"
        }).format(new Date());
    }

    document.querySelectorAll(".flash-dismiss").forEach(function (button) {
        button.addEventListener("click", function () {
            button.closest(".flash-message").remove();
        });
    });

    var search = document.getElementById("student-search");
    var rows = Array.from(document.querySelectorAll(".student-row"));
    var noResults = document.getElementById("no-search-results");

    if (search) {
        search.addEventListener("input", function () {
            var query = search.value.trim().toLocaleLowerCase();
            var visibleCount = 0;
            rows.forEach(function (row) {
                var matches = row.textContent.toLocaleLowerCase().includes(query);
                row.hidden = !matches;
                if (matches) visibleCount += 1;
            });
            if (noResults) noResults.hidden = visibleCount > 0;
        });

        document.addEventListener("keydown", function (event) {
            if (event.key === "/" && !event.ctrlKey && !event.metaKey &&
                !["INPUT", "TEXTAREA"].includes(document.activeElement.tagName)) {
                event.preventDefault();
                search.focus();
            }
        });
    }

    document.querySelectorAll(".delete-form").forEach(function (form) {
        form.addEventListener("submit", function (event) {
            if (!window.confirm("Delete this student record? This cannot be undone.")) {
                event.preventDefault();
            }
        });
    });

    var dialog = document.getElementById("student-dialog");
    var form = document.getElementById("student-form");
    if (!dialog || !form) return;

    var addAction = form.action;
    var updateUrl = form.dataset.updateUrl;
    var title = document.getElementById("dialog-title");
    var submit = document.getElementById("save-student");
    var nameField = document.getElementById("student-name");
    var emailField = document.getElementById("student-email");
    var courseField = document.getElementById("student-course");

    function openForAdd() {
        form.reset();
        form.action = addAction;
        title.textContent = "Add a student";
        submit.textContent = "Add student";
        dialog.showModal();
        nameField.focus();
    }

    document.querySelectorAll("#open-add-student, [data-open-student]").forEach(function (button) {
        button.addEventListener("click", openForAdd);
    });

    document.querySelectorAll(".edit-student").forEach(function (button) {
        button.addEventListener("click", function () {
            form.action = updateUrl.replace(/\/0\/update$/, "/" + encodeURIComponent(button.dataset.id) + "/update");
            nameField.value = button.dataset.name;
            emailField.value = button.dataset.email;
            courseField.value = button.dataset.course;
            title.textContent = "Edit student";
            submit.textContent = "Save changes";
            dialog.showModal();
            nameField.focus();
        });
    });

    document.getElementById("close-student-dialog").addEventListener("click", function () {
        dialog.close();
    });
    document.getElementById("cancel-student-dialog").addEventListener("click", function () {
        dialog.close();
    });
    dialog.addEventListener("click", function (event) {
        if (event.target === dialog) dialog.close();
    });

    document.addEventListener("keydown", function (event) {
        if (event.key === "Escape" && dialog.open) dialog.close();
    });

    if (window.location.hash === "#add-student") openForAdd();
});
