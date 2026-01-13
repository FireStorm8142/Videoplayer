const video = document.getElementById('video');
const thumbnail = document.getElementById('thumbnail');
const playpause =document.getElementById('playpause');
const forward =document.getElementById('forwards10');
const backward =document.getElementById('backwards10');
const volume =document.getElementById('volume');
const mute =document.getElementById('mute');
const videocontainer =document.querySelector('.videocontainer');
const controls =document.querySelector('.controls');
const progressbar =document.querySelector('.progressbar');
const playbackline =document.querySelector('.playbackline');
const currenttime =document.getElementById('current');
const maxtime =document.getElementById('maxduration');
const fullscreen =document.querySelector('.fullscreen');

//play/pause button styling and playback functions
playpause.addEventListener("click", ()=>{
    if(video.paused){
        thumbnail.style.display="none";
        video.play();
        playpause.innerHTML='<i class="fa-solid fa-pause"></i>'
    }
    else{
        video.pause();
        playpause.innerHTML='<i class="fa-solid fa-play"></i>'
    }
})
controls.addEventListener("click", (event)=>{
    event.stopPropagation();
})
videocontainer.addEventListener("click",()=>{
    if(video.paused){
        thumbnail.style.display="none";
        video.play();
        playpause.innerHTML='<i class="fa-solid fa-pause"></i>'
    }
    else{
        video.pause();
        playpause.innerHTML='<i class="fa-solid fa-play"></i>'
    }
})

let isplaying=false;

//play/pause button function
function toggleplaypause(){
    if(isplaying){
        video.pause();
        playpause.innerHTML='<i class="fa-solid fa-play"></i>'
    } 
    else{
        thumbnail.style.display="none";
        video.play();
        playpause.innerHTML='<i class="fa-solid fa-pause"></i>'
    }
    isplaying=!isplaying;
}
document.addEventListener("keydown", (event)=>{
    if(event.key==32 || event.key==" "){
        event.preventDefault();
        toggleplaypause();
    }
})
video.addEventListener("play", ()=>{
    isplaying=true;
})
video.addEventListener("pause", ()=>{
    isplaying=false;
})
video.addEventListener("ended", ()=>{
    playpause.innerHTML='<i class="fa-solid fa-play"></i>';
})

//skip/rewind function
forward.addEventListener("click", ()=>{ 
    video.currentTime +=5
})
document.addEventListener("keydown", (event)=>{
    if (event.key=="ArrowRight"){
        video.currentTime +=5;
    }
})
backward.addEventListener("click", ()=>{
    video.currentTime -=5
})
document.addEventListener("keydown", (event)=>{
    if (event.key=="ArrowLeft"){
        video.currentTime -=5;
    }
})

//volume button styling and mute/unmute function
mute.addEventListener("click", ()=>{
    if(video.muted){
        video.muted=false;
        mute.innerHTML='<i class="fas fa-volume-up"></i>';
        volume.value=video.volume;
    }
    else{
        video.muted=true;
        mute.innerHTML='<i class="fas fa-volume-xmark"></i>';
        volume.value=0;
    }
})

//keyboard function to mute/unmute sound
document.addEventListener("keydown", (event)=>{
    if (event.key=="M" || event.key=="m"){
        event.preventDefault();
        if(video.muted){
            video.muted=false;
            mute.innerHTML='<i class="fas fa-volume-up"></i>';
            volume.value=video.volume;
            const value = (volume.value-volume.min) / (volume.max-volume.min)*100;
            volume.style.setProperty('--value', `${value}%`)
        }
        else{
            video.muted=true;
            mute.innerHTML='<i class="fas fa-volume-xmark"></i>';
            volume.value=0;
            const value = (volume.value-volume.min) / (volume.max-volume.min)*100;
            volume.style.setProperty('--value', `${value}%`)
        }
    }
})

//function to change sound icon when mute/unmuting manually
volume.addEventListener("input", ()=>{
    video.volume=volume.value;
    if (video.volume==0){
        mute.innerHTML='<i class="fas fa-volume-xmark"></i>';
    }
    else{
        mute.innerHTML='<i class="fas fa-volume-up"></i>';
    }
})

//shows/hides control panel on mouse hover 
videocontainer.addEventListener("mouseenter", ()=>{
    controls.style.opacity=1;
})
videocontainer.addEventListener("mouseleave", ()=>{
    if(!isplaying) return;
    controls.style.opacity=0;
})

//updates progressbar
video.addEventListener("timeupdate", ()=>{
    const currentTime=video.currentTime;
    const duration=video.duration;
    const percentage=(currentTime/duration)*100;
    progressbar.style.width=percentage+"%";
})

//showing/hiding thumbnail
function showThumbnail(){
    thumbnail.style.display="block";
}
video.addEventListener("ended", ()=>{
    progressbar.style.width="0%";
    showThumbnail();
})

//timestamp updation function
const timeFormatter = (timeinput) =>{
    let minute =Math.floor(timeinput/60);
    minute=minute<10?"0"+minute : minute;

    let second =Math.floor(timeinput%60);
    second=second<10? "0"+second : second;

    return `${minute}:${second}`;
}

//keeps updating time interval
setInterval(()=>{
    currenttime.innerText=timeFormatter(video.currentTime);
    maxtime.innerText=timeFormatter(video.duration);
})

//function to allow seeking using the playback line
playbackline.addEventListener("click", (event)=>{
    let timelinewidth =  playbackline.clientWidth;
    video.currentTime=(event.offsetX/timelinewidth)*video.duration;
})

//function to update volume slider background
function UpdateVolumeBackground(){
    const value = (volume.value-volume.min) / (volume.max-volume.min)*100;
    volume.style.setProperty('--value', `${value}%`)
}
volume.addEventListener("input", UpdateVolumeBackground);
UpdateVolumeBackground();

//fullscreen button function
fullscreen.addEventListener("click", ()=>{
    if(!document.fullscreenElement){
        videocontainer.requestFullscreen().catch((err)=>{
            alert("couldin't enter fullscreen mode");
        })
        fullscreen.innerHTML='<i class="fa-solid fa-compress"></i>'
    }
    else{
        document.exitFullscreen();
        fullscreen.innerHTML='<i class="fa-solid fa-expand"></i>'
    }
})
//fullscreen using F key function
document.addEventListener("keydown",(event)=>{
    if(event.key=="f"){
        if(!document.fullscreenElement){
            videocontainer.requestFullscreen().catch((err)=>{
                alert("couldin't enter fullscreen mode");
            })
            fullscreen.innerHTML='<i class="fa-solid fa-compress"></i>'
        }
        else{
            document.exitFullscreen();
            fullscreen.innerHTML='<i class="fa-solid fa-expand"></i>'
        }
    }
})

//control panel fading in fullscreen function
let timer;
document.addEventListener("mousemove", ()=>{
    if(!document.fullscreenElement) return;

    controls.style.opacity=1;
    clearTimeout(timer);
    timer=setTimeout(()=>{
        controls.style.opacity=0;
    }, 2000);
})