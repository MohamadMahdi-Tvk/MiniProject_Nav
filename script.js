let toggle = document.querySelector('.toggle');
let Navigation = document.querySelector('.Navigation');

toggle.onclick = function(){
    toggle.classList.toggle('active');
    Navigation.classList.toggle('active');
}

let list = document.querySelectorAll('.list');
for(let i = 0; i < list.length; i++){
    list[i].onclick = function(){
        let j = 0;
        while(j < list.length){
            list[j++].className = 'list';
        }
        list[i].className = 'list active';
    }
}