/* =========================================
   ADMIN LOGIN PROTECTION
========================================= */

const isAdmin =
    sessionStorage.getItem(
        "roadFixAdmin"
    );


if (isAdmin !== "true") {

    window.location.href =
        "login.html";

}
/* =========================================
   ROADFIX - ADMIN DASHBOARD
========================================= */


/* =========================================
   GET ELEMENTS
========================================= */



const adminTotal =
    document.getElementById("adminTotal");

const adminPending =
    document.getElementById("adminPending");

const adminProgress =
    document.getElementById("adminProgress");

const adminResolved =
    document.getElementById("adminResolved");

const adminReportsBody =
    document.getElementById("adminReportsBody");

const adminNoReports =
    document.getElementById("adminNoReports");

const refreshReports =
    document.getElementById("refreshReports");



/* =========================================
   GET REPORTS
========================================= */

function getReports() {

    return JSON.parse(
        localStorage.getItem(
            "roadFixReports"
        )
    ) || [];

}



/* =========================================
   DISPLAY STATISTICS
========================================= */

function updateStatistics(reports) {


    let pending = 0;

    let progress = 0;

    let resolved = 0;


    reports.forEach(function (report) {

        if (report.status === "Pending") {

            pending++;

        }

        else if (
            report.status === "In Progress"
        ) {

            progress++;

        }

        else if (
            report.status === "Resolved"
        ) {

            resolved++;

        }

    });


    adminTotal.textContent =
        reports.length;

    adminPending.textContent =
        pending;

    adminProgress.textContent =
        progress;

    adminResolved.textContent =
        resolved;

}



/* =========================================
   DISPLAY REPORTS
========================================= */

function displayAdminReports() {


    const reports =
        getReports();


    adminReportsBody.innerHTML = "";


    updateStatistics(reports);


    /* NO REPORTS */

    if (reports.length === 0) {

        adminNoReports.style.display =
            "block";

        return;

    }


    adminNoReports.style.display =
        "none";



    /* DISPLAY EACH REPORT */

    reports.forEach(function (report) {


        const row =
            document.createElement("tr");


        row.innerHTML = `

            <td>
                <strong>
                    ${report.id}
                </strong>
            </td>


            <td>
                ${report.damageType}
            </td>


            <td>
                📍 ${report.location}
            </td>


            <td>

                <span class="severity-badge">
                    ${report.severity}
                </span>

            </td>


            <td>
                ${report.date}
            </td>


            <td>

                <select
                    class="admin-status"
                    data-id="${report.id}">

                    <option
                        value="Pending"
                        ${report.status === "Pending"
                            ? "selected"
                            : ""}>

                        Pending

                    </option>


                    <option
                        value="In Progress"
                        ${report.status === "In Progress"
                            ? "selected"
                            : ""}>

                        In Progress

                    </option>


                    <option
                        value="Resolved"
                        ${report.status === "Resolved"
                            ? "selected"
                            : ""}>

                        Resolved

                    </option>

                </select>

            </td>


            <td>

                <div class="admin-actions">

                    <a
                        href="details.html?id=${report.id}"
                        class="view-admin-btn">

                        View

                    </a>


                    <button
                        class="delete-btn"
                        data-id="${report.id}">

                        Delete

                    </button>

                </div>

            </td>

        `;


        adminReportsBody.appendChild(row);

    });



    /* =================================
       STATUS CHANGE
    ================================= */

    const statusSelects =
        document.querySelectorAll(
            ".admin-status"
        );


    statusSelects.forEach(function (select) {

        select.addEventListener(
            "change",
            function () {

                updateReportStatus(
                    select.dataset.id,
                    select.value
                );

            }
        );

    });



    /* =================================
       DELETE BUTTON
    ================================= */

    const deleteButtons =
        document.querySelectorAll(
            ".delete-btn"
        );


    deleteButtons.forEach(function (button) {

        button.addEventListener(
            "click",
            function () {

                deleteReport(
                    button.dataset.id
                );

            }
        );

    });

}



/* =========================================
   UPDATE STATUS
========================================= */

function updateReportStatus(
    reportId,
    newStatus
) {


    let reports =
        getReports();


    const report =
        reports.find(function (item) {

            return item.id === reportId;

        });


    if (!report) {

        return;

    }


    report.status =
        newStatus;


    localStorage.setItem(
        "roadFixReports",
        JSON.stringify(reports)
    );


    displayAdminReports();

}



/* =========================================
   DELETE REPORT
========================================= */

function deleteReport(reportId) {


    const confirmDelete =
        confirm(
            "Are you sure you want to delete this report?"
        );


    if (!confirmDelete) {

        return;

    }


    let reports =
        getReports();


    reports =
        reports.filter(function (report) {

            return report.id !== reportId;

        });


    localStorage.setItem(
        "roadFixReports",
        JSON.stringify(reports)
    );


    displayAdminReports();


    alert(
        "Report deleted successfully."
    );

}



/* =========================================
   REFRESH
========================================= */

refreshReports.addEventListener(
    "click",
    function () {

        displayAdminReports();

    }
);



/* =========================================
   INITIAL LOAD
========================================= */

displayAdminReports();

/* =========================================
   LOGOUT
========================================= */

const logoutButton =
    document.getElementById(
        "logoutButton"
    );


logoutButton.addEventListener(
    "click",
    function () {


        sessionStorage.removeItem(
            "roadFixAdmin"
        );


        window.location.href =
            "login.html";

    }
);

const menuToggle =
    document.getElementById("menuToggle");

const mainNav =
    document.getElementById("mainNav");

menuToggle.addEventListener(
    "click",
    function () {

        mainNav.classList.toggle("show");

    }
);