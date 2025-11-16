const report = document.querySelectorAll('#report');
report.forEach((element) => {
    element.addEventListener('click', function(e) {
        e.preventDefault();
        window.location.href = 'report.html';
    });
});

const about = document.querySelectorAll('#about');
about.forEach((element) => {
    element.addEventListener('click', function(e) {
        e.preventDefault();
        window.location.href = 'about.html';
    });
});

const home = document.querySelectorAll('#home');
home.forEach((element) => {
    element.addEventListener('click', function(e) {
        e.preventDefault();
        window.location.href = 'index.html';
    });
});