// TYPING EFFECT
var typed = new Typed("#typing", {
    strings: [
        "Aspiring Full Stack Developer"
        
    ],
    typeSpeed: 60,
    backSpeed: 40,
    loop: true
});

// TILT EFFECT
VanillaTilt.init(document.querySelectorAll(".tilt-card"), {
    max: 15,
    speed: 400,
    glare: true,
    "max-glare": 0.3
});

// SKILLS FILTERING
document.addEventListener('DOMContentLoaded', function () {
    const filterButtons = document.querySelectorAll('.filter-btn');
    const groups = document.querySelectorAll('.skills-group');

    function showGroup(filter) {
        groups.forEach(group => {
            if (filter === 'all') {
                group.style.display = '';
            } else {
                group.style.display = group.dataset.group === filter ? '' : 'none';
            }
        });
    }

    filterButtons.forEach(btn => {
        btn.addEventListener('click', () => {
            filterButtons.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            const f = btn.dataset.filter;
            showGroup(f);
        });
    });

    // Skill pill click: small feedback (toggle selected)
    document.querySelectorAll('.skill-pill').forEach(pill => {
        pill.addEventListener('click', () => {
            pill.classList.toggle('selected');
        });
    });
});