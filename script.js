window.setInterval(rotatingGreetingText, 3000);

function rotatingGreetingText(){
	const greeting = document.getElementById('greeting');
	if(greeting.innerText == 'Szia!'){
		greeting.innerText = 'Jó reggelt!'
		return;
	}
	if(greeting.innerText == 'Jó reggelt!'){
		greeting.innerText = 'Jó napot!'
		return;
	}
	if(greeting.innerText == 'Jó napot!'){
		greeting.innerText = 'Jó estét!'
		return;
	}
	if(greeting.innerText == 'Jó estét!'){
		greeting.innerText = 'Hello!'
		return;
	}
	if(greeting.innerText == 'Hello!'){
		greeting.innerText = 'Szia!'
		return;
	}
}

function toggleMenu() {
    const menu = document.getElementById('mobile-menu');
    const menuIcon = document.getElementById('menu-icon');
    const closeIcon = document.getElementById('close-icon');

    if (menu.classList.contains('hidden')) {
        menu.classList.remove('hidden');
        menuIcon.classList.add('hidden');
        closeIcon.classList.remove('hidden');
    } else {
        menu.classList.add('hidden');
        menuIcon.classList.remove('hidden');
        closeIcon.classList.add('hidden');
    }
}

document.querySelectorAll('#mobile-menu a').forEach(link => {
    link.addEventListener('click', () => {
        document.getElementById('mobile-menu').classList.add('hidden');
        document.getElementById('menu-icon').classList.remove('hidden');
        document.getElementById('close-icon').classList.add('hidden');
    });
});