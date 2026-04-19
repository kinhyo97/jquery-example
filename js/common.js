$(function () {
  $("a[href^='#']").on("click", function (event) {
    var targetId = $(this).attr("href");

    if (targetId.length <= 1) {
      return;
    }

    var $target = $(targetId);

    if ($target.length === 0) {
      return;
    }

    event.preventDefault();
    $("html, body").animate(
      {
        scrollTop: $target.offset().top - 72
      },
      500
    );
  });
});
