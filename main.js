const nextButton = document.querySelector('.next');
const clickButton = document.querySelector('.video-playing');
const container = document.getElementById('trailerContainer');
const video = document.getElementById('trailerVideo');
const list = ['videos/video-9.mp4','videos/vvideo-6.mp4','videos/video-7.mp4','videos/viddeo-8.mp4',];
let index = 0;
nextButton.addEventListener("click",function(){
    index += 1;
    clickButton.src=list[index];
    
    if(index === 3){
        index = -1;
    }
});

trailer.addEventListener("click",function(){
    trailer.setAttribute
})

function playTrailer(){

    container.style.display = 'flex';
    video.play();

    video.onended = function(){
        container.style.display = 'none';
        video.pause();
        video.currentTime = 0;
    };

    document.addEventListener("keydown",function(event){
        if(event.key === "Escape"){
            container.style.display='none';
            video.pause();
            video.currentTime=0;
        }
    })
}