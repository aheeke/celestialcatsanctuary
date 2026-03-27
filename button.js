"use strict";

$(function () {
    $(".widget a").button();
    $("a").on("click", function (e) {
        e.preventDefault();
    });
});
