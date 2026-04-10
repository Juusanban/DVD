var dvd = document.getElementById('dvd');
var start = document.getElementById('start');
var stop = document.getElementById('stop');
var resetBtn = document.getElementById('reset');

var x = 0, y = 0;
var dx = 3, dy = 2;
var timer = null;

function move() {
    x += dx;
    y += dy;

    var w = document.documentElement.clientWidth;
    var h = document.documentElement.clientHeight;

    var bw = dvd.offsetWidth;
    var bh = dvd.offsetHeight;

    if (x > w - bw) { x = w - bw; dx = -dx; }
    if (x < 0)      { x = 0;      dx = -dx; }
    if (y > h - bh) { y = h - bh; dy = -dy; }
    if (y < 0)      { y = 0;      dy = -dy; }

    dvd.style.left = x + 'px';
    dvd.style.top  = y + 'px';

}

start.addEventListener('click', function() {
    if (timer != null) return;
    timer = setInterval(move, 16); //60fps
});

stop.addEventListener('click', function() {
    clearInterval(timer);
    timer = null;
});

resetBtn.addEventListener('click', function() {
    clearInterval(timer);
    timer = null;
    x = 0; y = 0;
    dx = 3; dy = 2;
    dvd.style.left = '0px';
    dvd.style.top  = '0px';
});
