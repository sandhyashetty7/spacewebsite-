// Navigation toggle
function toggleNav(){document.querySelector('nav ul').classList.toggle('active');}

// Dark Mode
function toggleDarkMode(){
    document.body.classList.toggle('dark-mode');
    const btn=document.querySelector('.dark-toggle');
    btn.innerText=document.body.classList.contains('dark-mode')?"☀️":"🌙";
}

// Home button alert
function showAlert(){alert("Welcome to Space Explorer! 🚀🌌");}

// Facts alert
const facts=["The Sun is 93 million miles away from Earth.","Jupiter has 79 moons.","A day on Venus is longer than a year on Venus.","Neutron stars can spin 600 times per second.","There are more stars in the universe than grains of sand on Earth."];
function showFact(msg){alert(msg?msg+": "+facts[Math.floor(Math.random()*facts.length)]:facts[Math.floor(Math.random()*facts.length)]);}

// Mission Logs
document.getElementById('missionForm').addEventListener('submit', function(e){
    e.preventDefault();
    const name=this.querySelector('input').value;
    const msg=this.querySelector('textarea').value;
    const feed=document.getElementById('missionFeed');
    const newEntry=document.createElement('p');
    newEntry.innerHTML=`<strong>${name}:</strong> ${msg}`;
    feed.prepend(newEntry);
    this.reset();
});

// Gallery Modals
function openModal(id){document.getElementById(id).style.display='block';}
function closeModal(id){document.getElementById(id).style.display='none';}
window.onclick=function(e){if(e.target.classList.contains('modal')){e.target.style.display='none';}}