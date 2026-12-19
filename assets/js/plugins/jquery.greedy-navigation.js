/*
* Greedy Navigation
*
* http://codepen.io/lukejacksonn/pen/PwmwWV
*
* Unlike the original, every call starts over from the fully unfolded list instead
* of moving one link and remembering the width it was folded at. A resize is often a
* single event -- maximising a window, rotating a phone -- so one link per call left
* the rest stranded in the dropdown, and the remembered widths were wrong as soon as
* the language switch changed the labels.
*/

var $nav = $('#site-nav');
var $btn = $('#site-nav button');
var $vlinks = $('#site-nav .visible-links');
var $hlinks = $('#site-nav .hidden-links');

function updateNav() {

  // Unfold everything, then fold back only what does not fit
  $vlinks.append($hlinks.children());
  $btn.addClass('hidden');

  if($vlinks.width() > $nav.width()) {

    $btn.removeClass('hidden');
    var availableSpace = $nav.width() - $btn.width() - 30;

    // The site title (first item) never folds: it is what gives the bar its height,
    // and the dropdown button is as tall as the bar, so folding it on a small phone
    // collapsed both to nothing and left no navigation at all.
    while($vlinks.children().length > 1 && $vlinks.width() > availableSpace) {
      $vlinks.children().last().prependTo($hlinks);
    }

  } else {

    $hlinks.addClass('hidden');
    $btn.removeClass('close');

  }

  // Keep counter updated
  $btn.attr("count", $hlinks.children().length);

}

// Window listeners

$(window).resize(function() {
  updateNav();
});

$btn.on('click', function() {
  $hlinks.toggleClass('hidden');
  $(this).toggleClass('close');
});

updateNav();