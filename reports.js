/* =========================================
   ROADFIX - REPORTS
========================================= */


/* =========================================
   ELEMENTS
========================================= */

const reportsContainer =
    document.getElementById("reportsContainer");


const searchReport =
    document.getElementById("searchReport");


const statusFilter =
    document.getElementById("statusFilter");


const severityFilter =
    document.getElementById("severityFilter");


const sortReports =
    document.getElementById("sortReports");



/* =========================================
   GET REPORTS
========================================= */

function getReports() {

    return JSON.parse(
        localStorage.getItem("roadFixReports")
    ) || [];

}



/* =========================================
   DISPLAY REPORTS
========================================= */

function displayReports() {


    let reports =
        getReports();


    /* SEARCH */

    const searchValue =
        searchReport.value
            .trim()
            .toLowerCase();


    if (searchValue !== "") {

        reports =
            reports.filter(function (report) {

                return (

                    report.id
                        .toLowerCase()
                        .includes(searchValue)

                    ||

                    report.location
                        .toLowerCase()
                        .includes(searchValue)

                );

            });

    }



    /* STATUS FILTER */

    if (statusFilter.value !== "all") {

        reports =
            reports.filter(function (report) {

                return report.status ===
                    statusFilter.value;

            });

    }



    /* SEVERITY FILTER */

    if (severityFilter.value !== "all") {

        reports =
            reports.filter(function (report) {

                return report.severity ===
                    severityFilter.value;

            });

    }



    /* SORT */

    if (sortReports.value === "latest") {

        reports.reverse();

    }



    /* CLEAR */

    reportsContainer.innerHTML = "";



    /* NO RESULT */

    if (reports.length === 0) {

        reportsContainer.innerHTML = `

            <div class="no-results">

                <div>
                    🔍
                </div>

                <h3>
                    No Reports Found
                </h3>

                <p>
                    Try changing your search or filters.
                </p>

            </div>

        `;

        return;

    }



    /* DISPLAY */

    reports.forEach(function (report) {


        const card =
            document.createElement("div");


        card.className =
            "report-card";


        card.innerHTML = `

            <div class="report-card-header">

                <span class="report-id">
                    ${report.id}
                </span>

                <span class="report-status">
                    ${report.status}
                </span>

            </div>


            <h3>
                🚧 ${report.damageType}
            </h3>


            <p class="report-location">

                📍 ${report.location}

            </p>


            <p class="report-description">

                ${report.description}

            </p>


            <div class="report-info">

                <span>
                    Severity:
                    <strong>
                        ${report.severity}
                    </strong>
                </span>

                <span>
                    ${report.date}
                </span>

            </div>


            <a
                href="details.html?id=${report.id}"
                class="report-view-btn">

                View Details →

            </a>

        `;


        reportsContainer.appendChild(card);

    });

}



/* =========================================
   FILTER EVENTS
========================================= */

searchReport.addEventListener(
    "input",
    displayReports
);


statusFilter.addEventListener(
    "change",
    displayReports
);


severityFilter.addEventListener(
    "change",
    displayReports
);


sortReports.addEventListener(
    "change",
    displayReports
);



/* =========================================
   INITIAL LOAD
========================================= */

displayReports();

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