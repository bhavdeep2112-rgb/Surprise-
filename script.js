const yesButton = document.getElementById('yesButton');
const noButton = document.getElementById('noButton');

// YES button click
yesButton.addEventListener('click', () => {
    // Remove buttons after YES
    yesButton.style.display = 'none';
    noButton.style.display = 'none';

    // Create message
    const message = document.createElement('h1');
    message.innerText = 'Yay! 💖 She said YES!';
    message.style.color = '#d6336c';
    message.style.marginTop = '20px';
    document.querySelector('.container').appendChild(message);

    // Create teddy bear
    const teddy = document.createElement('img');
    teddy.src = 'https://media.giphy.com/media/3oriO0OEd9QIDdllqo/giphy.gif'; // dancing teddy
    teddy.style.width = '200px';
    teddy.style.marginTop = '20px';

    document.querySelector('.container').appendChild(teddy);
});

// NO button escape
noButton.addEventListener('mouseover', () => {
    const x = Math.random() * (window.innerWidth - noButton.offsetWidth);
    const y = Math.random() * (window.innerHeight - noButton.offsetHeight);

    noButton.style.position = 'absolute';
    noButton.style.left = x + 'px';
    noButton.style.top = y + 'px';
});