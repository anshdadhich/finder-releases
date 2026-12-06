(function () {
  var saved = localStorage.getItem('fs-site-theme');
  if (saved) document.documentElement.setAttribute('data-site-theme', saved);

  function paint() {
    var light = document.documentElement.getAttribute('data-site-theme') === 'light';
    var moon = document.getElementById('iconMoon');
    var sun = document.getElementById('iconSun');
    if (moon) moon.style.display = light ? 'none' : 'block';
    if (sun) sun.style.display = light ? 'block' : 'none';
  }

  paint();

  var btn = document.getElementById('themeToggle');
  if (btn) {
    btn.addEventListener('click', function () {
      var next = document.documentElement.getAttribute('data-site-theme') === 'light' ? 'dark' : 'light';
      document.documentElement.setAttribute('data-site-theme', next);
      localStorage.setItem('fs-site-theme', next);
      paint();
    });
  }
})();
