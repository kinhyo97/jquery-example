$(function () {
  var $grid = $(".js-showcase-grid");

  if ($grid.length === 0) {
    return;
  }

  $.getJSON("./data/showcase.json", function (items) {
    var cards = items.map(function (item) {
      return [
        '<a class="showcase-card" href="' + item.href + '">',
        '  <div class="showcase-meta">',
        '    <span class="showcase-category">' + item.category + "</span>",
        '    <span class="showcase-tag">' + item.tag + "</span>",
        '    <h3 class="showcase-title">' + item.title + "</h3>",
        '    <p class="showcase-description">' + item.description + "</p>",
        "  </div>",
        "</a>"
      ].join("");
    });

    $grid.html(cards.join(""));
  });
});
