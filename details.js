/* =========================================
   ROADFIX - REPORT DETAILS
========================================= */


/* GET REPORT ID FROM URL */

const urlParams =
    new URLSearchParams(
        window.location.search
    );


const reportId =
    urlParams.get("id");



/* GET ELEMENT */

const reportDetails =
    document.getElementById(
        "reportDetails"
    );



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

        return item.id === reportId;

    });



/* =========================================
   REPORT NOT FOUND
========================================= */

if (!report) {

    reportDetails.innerHTML = `

        <div class="details-not-found">

            <div>
                ❌
            </div>

            <h2>
                Report Not Found
            </h2>

            <p>
                The requested report does not exist.
            </p>

        </div>

    `;

}



/* =========================================
   DISPLAY REPORT
========================================= */

else {

    let imageSection = "";


    /* CHECK IMAGE */

    if (report.imageData) {

        imageSection = `

            <img
                src="${report.imageData}"
                alt="Road Damage"
                class="actual-road-image">

            <p>
                ${report.imageName}
            </p>

        `;

    }

    else {

        imageSection = `

            <div class="no-image">

                📷

                <p>
                    No image uploaded
                </p>

            </div>

        `;

    }



    /* DISPLAY */

    reportDetails.innerHTML = `

        <div class="details-card">


            <div class="details-title">

                <h2>
                    🚧 ${report.damageType}
                </h2>

                <span class="status">
                    ${report.status}
                </span>

            </div>



            <div class="details-grid">


                <div class="detail-item">

                    <span>
                        Report ID
                    </span>

                    <strong>
                        ${report.id}
                    </strong>

                </div>


                <div class="detail-item">

                    <span>
                        Reported Date
                    </span>

                    <strong>
                        ${report.date}
                    </strong>

                </div>


                <div class="detail-item">

                    <span>
                        Reported By
                    </span>

                    <strong>
                        ${report.name}
                    </strong>

                </div>


                <div class="detail-item">

                    <span>
                        Email
                    </span>

                    <strong>
                        ${report.email}
                    </strong>

                </div>


                <div class="detail-item">

                    <span>
                        Location
                    </span>

                    <strong>
                        📍 ${report.location}
                    </strong>

                </div>


                <div class="detail-item">

                    <span>
                        Damage Type
                    </span>

                    <strong>
                        ${report.damageType}
                    </strong>

                </div>


                <div class="detail-item">

                    <span>
                        Severity
                    </span>

                    <strong>
                        ${report.severity}
                    </strong>

                </div>


                <div class="detail-item">

                    <span>
                        Status
                    </span>

                    <strong>
                        ${report.status}
                    </strong>

                </div>


            </div>



            <!-- DESCRIPTION -->

            <div class="description-box">

                <h3>
                    Description
                </h3>

                <p>
                    ${report.description}
                </p>

            </div>



            <!-- ROAD IMAGE -->

            <div class="image-box">

                <h3>
                    Road Image
                </h3>

                ${imageSection}

            </div>



            <!-- TRACK STATUS -->

            <div class="tracking-box">

                <h3>
                    📊 Report Progress
                </h3>


                <div class="tracking-line">

                    <div class="track-step completed">

                        <span>
                            ✓
                        </span>

                        <p>
                            Submitted
                        </p>

                    </div>


                    <div class="track-step
                        ${report.status === "In Progress" ||
                          report.status === "Resolved"
                          ? "completed"
                          : ""}">

                        <span>
                            ${report.status === "In Progress" ||
                              report.status === "Resolved"
                              ? "✓"
                              : "2"}
                        </span>

                        <p>
                            In Progress
                        </p>

                    </div>


                    <div class="track-step
                        ${report.status === "Resolved"
                          ? "completed"
                          : ""}">

                        <span>
                            ${report.status === "Resolved"
                              ? "✓"
                              : "3"}
                        </span>

                        <p>
                            Resolved
                        </p>

                    </div>

                </div>

            </div>


        </div>

    `;

}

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