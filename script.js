
const player = document.querySelector('.player');
const video = player.querySelector('.viewer');
const progress = player.querySelector('.progress');
const progressBar = player.querySelector('.progress__filled');
const toggle = player.querySelector('.toggle');
const skipButtons = player.querySelectorAll('[data-skip]');
const ranges = player.querySelectorAll('.player__slider');

function togglePlay() {
    if (video.paused) {
        video.play().catch(() => {
            showError();
        });
    } else {
        video.pause();
    }
}

function updateButton() {
    toggle.textContent = video.paused ? '►' : '❚ ❚';
}

function updateProgress() {
    if (!video.duration || !isFinite(video.duration)) return;

    const percentage = (video.currentTime / video.duration) * 100;
    progressBar.style.width = `${percentage}%`;
    progressBar.style.flexBasis = `${percentage}%`;
}

function handleRangeUpdate() {
    video[this.name] = parseFloat(this.value);
}

function skip() {
    video.currentTime += parseFloat(this.dataset.skip);
}

function scrub(e) {
    if (!video.duration || !isFinite(video.duration)) return;

    const scrubTime = (e.offsetX / progress.offsetWidth) * video.duration;
    video.currentTime = Math.max(0, Math.min(scrubTime, video.duration));
}

function showError() {
    let errorMessage = player.querySelector('.video-error');

    if (!errorMessage) {
        errorMessage = document.createElement('div');
        errorMessage.className = 'video-error';
        errorMessage.textContent = 'Unable to load video. Please check the video file.';
        errorMessage.style.cssText = 'position:absolute;top:50%;left:50%;transform:translate(-50%,-50%);background:#222;color:white;padding:12px;border-radius:5px;font-size:14px;text-align:center;width:85%;';
        player.appendChild(errorMessage);
    }
}

video.addEventListener('click', togglePlay);
toggle.addEventListener('click', togglePlay);

video.addEventListener('play', updateButton);
video.addEventListener('pause', updateButton);

video.addEventListener('timeupdate', updateProgress);
video.addEventListener('loadedmetadata', updateProgress);

video.addEventListener('error', showError);

ranges.forEach(range => {
    range.addEventListener('input', handleRangeUpdate);
});

skipButtons.forEach(button => {
    button.addEventListener('click', skip);
});

progress.addEventListener('click', scrub);

let mousedown = false;

progress.addEventListener('mousedown', () => {
    mousedown = true;
});

progress.addEventListener('mouseup', () => {
    mousedown = false;
});

progress.addEventListener('mouseleave', () => {
    mousedown = false;
});

progress.addEventListener('mousemove', e => {
    if (mousedown) scrub(e);
});

toggle.addEventListener('click', updateButton);
