//Register user with email 
function registerUser(event) {
    event.preventDefault();
    const username = document.getElementById('reg-username').value;
    const password = document.getElementById('reg-password').value;
    const email = document.getElementById('reg-email').value;

    const user = {
        username,
        password,
        email,
        favourites: []
    };

    localStorage.setItem(username,JSON.stringify(user));
    alert('Registration successful!');
}

//Login and store
function loginUser(event) {
    event.preventDefault();
    const username = document.getElementById('login-username').value;
    const password = document.getElementById('login-password').value;
    const userData = localStorage.getItem(username);

    if (userData) {
        const user = JSON.parse(userData);
        if (user.password === password) {
            localStorage.setItem('currentUser', username);
            alert('Login successful!');
            window.location.href = 'profile.html';
        } else {
            alert('Incorrect password.');
        }
    } else {
        alert('User not registered.');
    }
}

//Add comments
function addComment(button) {
    const section = button.closest('.event');
    const eventName = section.getAttribute('data-event');
    const textarea = button.previousElementSibling;
    const commentText = textarea.value.trim();
    const ul = button.nextElementSibling;

    if (!commentText) return;

    //Get existing comments from localStorage
    const allComments = JSON.parse(localStorage.getItem('publicComments')) || {};

    //Add comment
    if (!allComments[eventName]) {
        allComments[eventName] = [];
    }
    allComments[eventName].push(commentText);
    localStorage.setItem('publicComments', JSON.stringify(allComments));

    //Render new comment
    const li = document.createElement('li');
    li.textContent = commentText;
    ul.appendChild(li);
    textarea.value = ``;
}

//Load public comments on page load
if (window.location.pathname.includes('index.html')) {
    document.addEventListener('DOMContentLoaded', () => {
        const allComments =JSON.parse(localStorage.getItem('publicComments')) || {};
        document.querySelectorAll('.event').forEach(section => {
            const eventName = section.getAttribute('data-event');
            const ul = section.querySelector('.comments ul');
            const comments = allComments[eventName] || []
            commentsforEach(text => {
                const li =document.createElement('li');
                li.textContent = text;
                ul.appendChild(li);
            })
        })
    })
}

//Add events to favourites
function addToFavourites(button) {
    const section = button.closest('.event');
    const eventName = section.getAttribute('data-event');
    const username = localStorage.getItem('currentUser');

    if (!username) {
        alert('Please log in to add Favourites.');
        return;
    }

    const user= JSON.parse(localStorage.getItem(username));
    if (!user.favourites.includes(eventName)) {
        user.favourites.push(eventName);
        localStorage.setItem(username, JSON.stringify(user));
        alert(`"${eventName}" is already in your favourites.`);
    }
}

//Display profile info and favourites with remove button
if (window.location.pathname.includes('profile.html')) {
    document.addEventListener ('DOMContentLoaded', () => {
        const username = localStorage.getItem('currentUser');
        if (!username) {
            alert('Please log in first.');
            window.location.href = 'login.html';
            return;
        }

        const user =JSON.parse(localStorage.getItem(username));
        document.getElementById('profile-username').textContent += user.username;
        document.getElementById('profile-email').textContent += user.email;

        const favList = document.getElementById('favourites-list');
        favList.innerHTML = ``;

        user.favourites.forEach((event ,index) => {
            const li = document.createElement('li');
            li.textContent = event;

            const removeBtn = document.createElement('button');
            removeBtn.textContent = 'Remove';
            removeBtn.style.marginLeft = '10px';
            removeBtn.onclick = () => {
                user.favourites.splice(index, 1);
                localStorage.setItem(username, JSON.stringify(user));
                li.remove();
            };

            li.appendChild(removeBtn);
            favList.appendChild(li);
        });
    });
}

//Logout 
function logout() {
    localStorage.removeItem('currentUser');
    alert('Logged out.');
    window.location.href = 'index.html';
}