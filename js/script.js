const directory = 'assets/';
const files = ['rick', 'stick', 'josh'];
const extension = '.webp';
var path = '';


function pickFile() {
    var i = Math.floor(Math.random()*files.length);
    path = directory + files[i] + extension;
    document.getElementById("img").src = path;
    console.log(path)
    console.log(i)
}

pickFile()