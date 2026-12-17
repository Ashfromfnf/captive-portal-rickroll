const directory = 'assets/';
const files = ['rick', 'stick', 'josh', 'fish', 'puke'];
const extension = '.webp';
const extensionAudio = '.mp3';
var path = '';


function pickFile() {
    var i = Math.floor(Math.random()*files.length);
    path = directory + files[i];
    document.getElementById("img").src = path + extension;
    document.getElementById("audio").src = path + extensionAudio;
    document.getElementById("audioCtrl").volume = 100
}

pickFile()