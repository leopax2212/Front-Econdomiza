function showScreen(screenId) {
    document.querySelectorAll('.form-screen').forEach(screen => {
        screen.classList.remove('active');
    });

    document.getElementById(screenId).classList.add('active');
}