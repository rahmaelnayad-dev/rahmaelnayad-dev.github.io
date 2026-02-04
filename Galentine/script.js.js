document.addEventListener('DOMContentLoaded', function() {
    document.getElementById('envelope').addEventListener('click', function() {
        this.style.transform = 'translate(-50%, -50%) scale(0.8)';
        setTimeout(() => {
            this.classList.add('hidden');
            const invitation = document.getElementById('invitation');
            invitation.classList.remove('hidden');
            invitation.classList.add('show');
            document.getElementById('partyAudio').play();
            const colors = ['pink', 'red', 'silver'];
            for (let i = 0; i < 20; i++) {
                const firework = document.createElement('div');
                firework.className = 'firework ' + colors[Math.floor(Math.random() * colors.length)];
                firework.style.left = Math.random() * 100 + '%';
                firework.style.top = Math.random() * 100 + '%';
                document.body.appendChild(firework);
                setTimeout(() => firework.remove(), 2000);
            }
        }, 500);
    });
});