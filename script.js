
const player = document.querySelector('.player');
const video = player.querySelector('.viewer');
const progress = player.querySelector('.progress');
const progressBar = player.querySelector('.progress__filled');
const toggle = player.querySelector('.toggle');
const skipButtons = player.querySelectorAll('[data-skip]');
const ranges = player.querySelectorAll('.player__slider');

function togglePlay() {
    if (video.paused) {
        video.play();
    } else {
        video.pause();
    }
}

function updateButton() {
    const icon = video.paused ? '►' : '❚ ❚';
    toggle.textContent = icon;
}

function updateProgress() {
    const percentage = (video.currentTime / video.duration) * 100;
    progressBar.style.flexBasis = `${percentage}%`;
    progressBar.style.width = `${percentage}%`;
}

function handleRangeUpdate() {
    video[this.name] = parseFloat(this.value);
}

function skip() {
    const skipValue = Number(this.dataset.skip);
    video.currentTime = video.currentTime + skipValue;
}

function scrub(e) {
    const scrubTime = (e.offsetX / progress.offsetWidth) * video.duration;
    video.currentTime = scrubTime;
}

video.addEventListener('click', togglePlay);
toggle.addEventListener('click', togglePlay);

video.addEventListener('play', updateButton);
video.addEventListener('pause', updateButton);

video.addEventListener('timeupdate', updateProgress);

ranges.forEach(range => {
    range.addEventListener('input', handleRangeUpdate);
});

skipButtons.forEach(button => {
    button.addEventListener('click', skip);
});

progress.addEventListener('click', scrub);
