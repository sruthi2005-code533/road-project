/* =================================
   ROADFIX MAIN JAVASCRIPT
================================= */

console.log("RoadFix website loaded successfully");


/* =================================
   CURRENT YEAR
================================= */

const currentYear = new Date().getFullYear();

console.log("Current Year:", currentYear);

/* =====================================================
   ROADFIX - MAIN JAVASCRIPT
===================================================== */


/* =====================================================
   PAGE LOADED
===================================================== */

console.log("RoadFix website loaded successfully");


/* =========================================
   ROADFIX - REPORT FORM
========================================= */


/* GET ELEMENTS */

const reportForm =
    document.getElementById("reportForm");

const imageInput =
    document.getElementById("image");

const imagePreview =
    document.getElementById("imagePreview");

const successMessage =
    document.getElementById("successMessage");

const generatedReportId =
    document.getElementById("generatedReportId");



/* =========================================
   IMAGE PREVIEW
========================================= */

imageInput.addEventListener(
    "change",
    function () {

        imagePreview.innerHTML = "";

        const file =
            imageInput.files[0];

        if (!file) {
            return;
        }


        const reader =
            new FileReader();


        reader.onload =
            function (event) {

                imagePreview.innerHTML = `

                    <img
                        src="${event.target.result}"
                        alt="Road Damage Preview">

                    <p>
                        ${file.name}
                    </p>

                `;

            };


        reader.readAsDataURL(file);

    }
);



/* =========================================
   FORM SUBMIT
========================================= */

reportForm.addEventListener(
    "submit",
    function (event) {

        event.preventDefault();


        /* GET VALUES */

        const name =
            document.getElementById("name")
            .value.trim();

        const email =
            document.getElementById("email")
            .value.trim();

        const location =
            document.getElementById("location")
            .value.trim();

        const damageType =
            document.getElementById("damageType")
            .value;

        const severity =
            document.getElementById("severity")
            .value;

        const description =
            document.getElementById("description")
            .value.trim();


        const image =
            imageInput.files[0];


        /* VALIDATION */

        if (
            name === "" ||
            email === "" ||
            location === "" ||
            damageType === "" ||
            severity === "" ||
            description === ""
        ) {

            alert(
                "Please fill all required fields."
            );

            return;

        }


        /* =================================
           GENERATE REPORT ID
        ================================= */

        const reportId =
            "RF" +
            Math.floor(
                100000 +
                Math.random() * 900000
            );



        /* =================================
           SAVE IMAGE
        ================================= */

        if (image) {

            const reader =
                new FileReader();


            reader.onload =
                function (event) {

                    saveReport(
                        reportId,
                        name,
                        email,
                        location,
                        damageType,
                        severity,
                        description,
                        image.name,
                        event.target.result
                    );

                };


            reader.readAsDataURL(image);

        }

        else {

            saveReport(
                reportId,
                name,
                email,
                location,
                damageType,
                severity,
                description,
                "No image uploaded",
                ""
            );

        }

    }
);



/* =========================================
   SAVE REPORT FUNCTION
========================================= */

function saveReport(
    reportId,
    name,
    email,
    location,
    damageType,
    severity,
    description,
    imageName,
    imageData
) {


    /* GET OLD REPORTS */

    let reports =
        JSON.parse(
            localStorage.getItem(
                "roadFixReports"
            )
        ) || [];


    /* CREATE REPORT */

    const newReport = {

        id: reportId,

        name: name,

        email: email,

        location: location,

        damageType: damageType,

        severity: severity,

        description: description,

        imageName: imageName,

        imageData: imageData,

        date:
            new Date()
            .toLocaleDateString(),

        status: "Pending"

    };


    /* ADD REPORT */

    reports.push(newReport);


    /* SAVE */

    localStorage.setItem(
        "roadFixReports",
        JSON.stringify(reports)
    );


    /* HIDE FORM */

    reportForm.style.display =
        "none";


    /* SHOW SUCCESS */

    successMessage.style.display =
        "block";


    generatedReportId.innerHTML = `

        Report ID:

        <strong>
            ${reportId}
        </strong>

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

