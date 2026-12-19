/*-----------------------------------
CARTE INTERACTIVE
-----------------------------------*/

document
.querySelectorAll(".map-point")
.forEach(point => {

    point.addEventListener(
        "click",
        function(){

            document.getElementById(
                "locationTitle"
            ).textContent =
            this.dataset.title;

            document.getElementById(
                "locationText"
            ).textContent =
            this.dataset.text;

        }
    );

});