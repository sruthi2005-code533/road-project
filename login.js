/* =========================================
   ROADFIX - ADMIN LOGIN
========================================= */


const loginForm =
    document.getElementById("loginForm");


const loginError =
    document.getElementById("loginError");



/* =========================================
   LOGIN
========================================= */

loginForm.addEventListener(
    "submit",
    function (event) {

        event.preventDefault();


        const username =
            document.getElementById(
                "username"
            ).value.trim();


        const password =
            document.getElementById(
                "password"
            ).value.trim();



        /* DEMO LOGIN */

        if (
            username === "admin" &&
            password === "admin123"
        ) {


            /* SAVE LOGIN */

            sessionStorage.setItem(
                "roadFixAdmin",
                "true"
            );


            /* GO TO ADMIN */

            window.location.href =
                "admin.html";

        }

        else {

            loginError.style.display =
                "block";

        }

    }
);