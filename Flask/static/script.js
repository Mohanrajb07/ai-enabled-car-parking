// Define your JavaScript code here
document.addEventListener('DOMContentLoaded', function() {
    // Get the video container element
    var videoContainer = document.getElementById('video-container');

    // Create the video element
    var video = document.createElement('video');
    video.src = "Data\carParkingInput.mp4";
    video.controls = true;

    // Append the video element to the video container
    videoContainer.appendChild(video);
});
