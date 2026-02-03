// data
const songs = [
    {name: "Agar Tum Saath Ho", file: "download (29).mp3", img: "download (29).jpeg"},
    {name: "Suno Na Sangmarmar", file: "download (1).mp3", img: "download (1).jpg"},
    {name: "Dilbar", file: "download (2).mp3", img: "download (2).jpg"},
    {name: "One Dream", file: "download (3).mp3", img: "download (3).jpg"},
    {name: "Kesariya", file: "download (1).mp3", img: "download (1).jpeg"},
    {name: "Badli si hawa h", file: "download (20).mp3", img: "download (20).jpeg"},
    {name: "Boyfriend", file: "download (22).mp3", img: "download (22).jpeg"},
    {name: "For a Reason", file: "download (14).mp3", img: "download (14).jpeg"},
    {name: "Saki Saki", file: "download (34).mp3", img: "download (34).jpeg"},
    {name: "One Love", file: "download (35).mp3", img: "download (35).jpeg"},
    {name: "Green Flag", file: "download (36).mp3", img: "download (36).jpeg"},
    {name: "Naam Chale", file: "download (37).mp3", img: "download (37).jpeg"},
    {name: "Deewana", file: "download (40).mp3", img: "download (40).jpeg"},
    {name: "Got You", file: "download (39).mp3", img: "download (39).jpeg"},
    {name: "Saturday Saturday", file: "download (2).mp3", img: "download (2).jpeg"},
    {name: "One question", file: "download (23).mp3", img: "download (23).jpeg"},
    {name: "Azul", file: "download (27).mp3", img: "download (27).jpeg"},
    {name: "Perfect", file: "download (24).mp3", img: "download (24).jpeg"},
    {name: "Pal Pal Dil Ke Pas", file: "download (25).mp3", img: "download (25).jpeg"},
    {name: "Sirra", file: "download (26).mp3", img: "download (26).jpeg"},
    {name: "Admiring you", file: "download (15).mp3", img: "download (15).jpeg"},
    {name: "Uyi Amma", file: "download (16).mp3", img: "download (16).jpeg"},
    {name: "Mehrma", file: "download (41).mp3", img: "download (41).jpeg"},
    {name: "Chammka Chalo", file: "download (42).mp3", img: "download (42).jpeg"},
    {name: "Soni Soni", file: "download (44).mp3", img: "download (44).jpeg"},
    {name: "Top Notch Gabru", file: "download (45).mp3", img: "download (45).jpeg"},
    {name: "Tanhai", file: "download (48).mp3", img: "download (48).jpeg"},
    {name: "Bang Bang", file: "download (47).mp3", img: "download (47).jpeg"},
];

// including the elements
const mainImg = document.querySelector('.main-song img');
const mainTitle = document.querySelector('.main-song h2');
const playBtn = document.querySelector('.play-btn');
const followBtn = document.querySelector('.follow-btn');
const seekBar = document.getElementById('seekBar');
const audio = new Audio();
let currentSongIndex = 0;

// initialising 
function loadSong(index) {
    const song = songs[index];
    mainTitle.textContent = song.name;
    mainImg.src = song.img;
    audio.src = song.file;
    audio.currentTime = 0;
    seekBar.value = 0;
}

loadSong(currentSongIndex);

// for playing and pause the song
function togglePlay() {
    if(audio.paused) {
        audio.play();
        playBtn.textContent = "PAUSE";
    } else {
        audio.pause();
        playBtn.textContent = "PLAY";
    }
}

// previous and next song functions 
function prevSong() {
    currentSongIndex--;
    if(currentSongIndex < 0) currentSongIndex = songs.length - 1;
    loadSong(currentSongIndex);
    audio.play();
    playBtn.textContent = "PAUSE";
}

function nextSong() {
    currentSongIndex++;
    if(currentSongIndex >= songs.length) currentSongIndex = 0;
    loadSong(currentSongIndex);
    audio.play();
    playBtn.textContent = "PAUSE";
}

// seek bar functionality
audio.addEventListener('timeupdate', () => {
    const progress = (audio.currentTime / audio.duration) * 100;
    seekBar.value = progress || 0;
});

seekBar.addEventListener('input', () => {
    audio.currentTime = (seekBar.value / 100) * audio.duration;
});

// follow button
followBtn.addEventListener('click', () => {
    if(followBtn.textContent === "FOLLOW") {
        followBtn.textContent = "FOLLOWING";
        followBtn.style.background = "#1db954";
        followBtn.style.color = "#fff";
    } else {
        followBtn.textContent = "FOLLOW";
        followBtn.style.background = "#fff";
        followBtn.style.color = "#000";
    }
});

// clcik on all the card songs
const allSongCards = document.querySelectorAll('.song-row .song-card');
allSongCards.forEach((card, index) => {
    card.style.cursor = "pointer"; // make the whole card clickable
    card.addEventListener('click', () => {
        currentSongIndex = index;
        loadSong(currentSongIndex);
        audio.play();
        playBtn.textContent = "PAUSE";
    });
});

// clicking on sidebar menu
const menuItems = document.querySelectorAll('.menu-item');
menuItems.forEach(item => {
    item.style.cursor = "pointer";
    item.addEventListener('click', () => {
        alert("Clicked playlist: " + item.textContent.trim());
       
    });
});


window.togglePlay = togglePlay;
window.prevSong = prevSong;
window.nextSong = nextSong;





