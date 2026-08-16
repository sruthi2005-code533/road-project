/* =========================================
   ROADFIX - TRACK REPORT
========================================= */


/* GET ELEMENTS */

const trackId =
    document.getElementById("trackId");

const trackButton =
    document.getElementById("trackButton");

const trackError =
    document.getElementById("trackError");

const trackResult =
    document.getElementById("trackResult");



/* =========================================
   TRACK REPORT
========================================= */

function trackReport() {


    const searchId =
        trackId.value
        .trim()
        .toUpperCase();


    /* EMPTY */

    if (searchId === "") {

        trackError.textContent =
            "⚠️ Please enter your Report ID.";

        trackError.style.display =
            "block";

        trackResult.style.display =
            "none";

        return;

    }



    /* GET REPORTS */

    const reports =
        JSON.parse(
            localStorage.getItem(
                "roadFixReports"
            )
        ) || [];



    /* FIND REPORT */

    const report =
        reports.find(function (item) {

            return item.id.toUpperCase()
                === searchId;

        });



    /* NOT FOUND */

    if (!report) {

        trackError.textContent =
            "❌ Report not found. Please check your Report ID.";

        trackError.style.display =
            "block";

        trackResult.style.display =
            "none";

        return;

    }



    /* FOUND */

    trackError.style.display =
        "none";

    trackResult.style.display =
        "block";



    /* =================================
       STATUS STEPS
    ================================= */

    let inProgressClass = "";

    let resolvedClass = "";


    if (
        report.status === "In Progress" ||
        report.status === "Resolved"
    ) {

        inProgressClass =
            "completed";

    }


    if (
        report.status === "Resolved"
    ) {

        resolvedClass =
            "completed";

    }



    /* =================================
       IMAGE
    ================================= */

    let imageHTML = "";


    if (report.imageData) {

        imageHTML = `

            <img
                src="${report.imageData}"
                class="track-image"
                alt="Road Damage">

        `;

    }



    /* =================================
       DISPLAY RESULT
    ================================= */

    trackResult.innerHTML = `

        <div class="track-card">


            <div class="track-card-header">

                <div>

                    <p class="track-label">
                        REPORT ID
                    </p>

                    <h2>
                        ${report.id}
                    </h2>

                </div>


                <span class="track-status">
                    ${report.status}
                </span>

            </div>



            <!-- DETAILS -->

            <div class="track-details">


                <div>

                    <span>
                        Damage Type
                    </span>

                    <strong>
                        🚧 ${report.damageType}
                    </strong>

                </div>


                <div>

                    <span>
                        Location
                    </span>

                    <strong>
                        📍 ${report.location}
                    </strong>

                </div>


                <div>

                    <span>
                        Severity
                    </span>

                    <strong>
                        ${report.severity}
                    </strong>

                </div>


                <div>

                    <span>
                        Reported Date
                    </span>

                    <strong>
                        ${report.date}
                    </strong>

                </div>

            </div>



            <!-- DESCRIPTION -->

            <div class="track-description">

                <h3>
                    Description
                </h3>

                <p>
                    ${report.description}
                </p>

            </div>



            <!-- IMAGE -->

            ${imageHTML}



            <!-- PROGRESS -->

            <div class="track-progress">

                <h3>
                    📊 Report Progress
                </h3>


                <div class="progress-steps">


                    <div class="progress-step completed">

                        <div class="progress-circle">
                            ✓
                        </div>

                        <p>
                            Submitted
                        </p>

                    </div>



                    <div class="progress-step
                        ${inProgressClass}">

                        <div class="progress-circle">

                            ${
                                inProgressClass
                                ? "✓"
                                : "2"
                            }

                        </div>

                        <p>
                            In Progress
                        </p>

                    </div>



                    <div class="progress-step
                        ${resolvedClass}">

                        <div class="progress-circle">

                            ${
                                resolvedClass
                                ? "✓"
                                : "3"
                            }

                        </div>

                        <p>
                            Resolved
                        </p>

                    </div>


                </div>

            </div>


        </div>

    `;

}



/* =========================================
   BUTTON
========================================= */

trackButton.addEventListener(
    "click",
    trackReport
);



/* =========================================
   ENTER KEY
========================================= */

trackId.addEventListener(
    "keypress",
    function (event) {

        if (event.key === "Enter") {

            trackReport();

        }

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