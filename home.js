/* =========================================
   ROADFIX - HOME PAGE
========================================= */


/* =========================================
   GET ELEMENTS
========================================= */

const homeTotal =
    document.getElementById("homeTotal");

const homePending =
    document.getElementById("homePending");

const homeProgress =
    document.getElementById("homeProgress");

const homeResolved =
    document.getElementById("homeResolved");

const recentReports =
    document.getElementById("recentReports");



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
   UPDATE STATISTICS
========================================= */

function updateHomeStatistics() {


    const reports =
        getReports();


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


    homeTotal.textContent =
        reports.length;

    homePending.textContent =
        pending;

    homeProgress.textContent =
        progress;

    homeResolved.textContent =
        resolved;

}



/* =========================================
   RECENT REPORTS
========================================= */

function displayRecentReports() {


    const reports =
        getReports();


    recentReports.innerHTML = "";


    /* NO REPORTS */

    if (reports.length === 0) {

        recentReports.innerHTML = `

            <div class="no-recent">

                <div>
                    📋
                </div>

                <h3>
                    No Reports Yet
                </h3>

                <p>
                    Be the first person to report
                    a road problem.
                </p>

                <a href="report.html">
                    Submit a Report
                </a>

            </div>

        `;

        return;

    }



    /* GET LATEST 3 */

    const latestReports =
        reports.slice(-3).reverse();



    latestReports.forEach(function (report) {


        const card =
            document.createElement("div");


        card.className =
            "recent-card";


        card.innerHTML = `

            <div class="recent-card-top">

                <span class="recent-id">
                    ${report.id}
                </span>

                <span class="recent-status">
                    ${report.status}
                </span>

            </div>


            <h3>
                🚧 ${report.damageType}
            </h3>


            <p class="recent-location">
                📍 ${report.location}
            </p>


            <p class="recent-description">

                ${report.description}

            </p>


            <div class="recent-bottom">

                <span>
                    ${report.date}
                </span>


                <a
                    href="details.html?id=${report.id}">

                    View Details →

                </a>

            </div>

        `;


        recentReports.appendChild(card);

    });

}



/* =========================================
   INITIAL LOAD
========================================= */

updateHomeStatistics();

displayRecentReports();

/* =========================================
   MOBILE MENU
========================================= */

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