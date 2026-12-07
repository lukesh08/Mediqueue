const menuToggle =
document.getElementById(
'menuToggle'
);

const navLinks =
document.getElementById(
'navLinks'
);

/* MOBILE MENU */

if(menuToggle){

    menuToggle.addEventListener(
    'click',

    ()=>{

        navLinks.classList.toggle(
        'active'
        );

    }

    );

}

/* CURSOR GLOW */

document.addEventListener(
'mousemove',

(e)=>{

    const glow =
    document.querySelector(
    '.cursor-glow'
    );

    if(glow){

        glow.style.left =
        e.pageX + 'px';

        glow.style.top =
        e.pageY + 'px';

    }

});

/* LIVE PATIENT COUNT */

async function loadLiveCount(){

    try{

        const response =
        await axios.get(
        '/api/booking/all'
        );

        const total =
        response.data.length;

        const formatted =
        String(total)
        .padStart(3,'0');

        const liveCount =
        document.getElementById(
        'liveCount'
        );

        if(liveCount){

            liveCount.innerHTML =
            formatted;

        }

    }catch(error){

        console.log(error);

    }

}

loadLiveCount();

/* AUTO REFRESH */

setInterval(()=>{

    loadLiveCount();

},3000);

/* LOGOUT */

const logoutBtn =
document.getElementById(
'logoutBtn'
);

if(logoutBtn){

    logoutBtn.addEventListener(
    'click',

    ()=>{

        localStorage.removeItem(
        'token'
        );

        alert(
        'Logging Out...'
        );

        setTimeout(()=>{

            window.location.href =
            'login.html';

        },1000);

    }

    );

}

/* PROFILE DROPDOWN */

const profileIcon =
document.getElementById(
'profileIcon'
);

const profileDropdown =
document.getElementById(
'profileDropdown'
);

if(profileIcon){

    profileIcon.addEventListener(
    'click',

    ()=>{

        profileDropdown.classList.toggle(
        'show'
        );

    }

    );

}

/* THEME TOGGLE */

const themeToggle =
document.getElementById(
'themeToggle'
);

themeToggle.addEventListener(
'click',

()=>{

    document.body.classList.toggle(
    'light-mode'
    );

    if(document.body.classList.contains(
    'light-mode'
    )){

        themeToggle.innerHTML = '☀️';

    }else{

        themeToggle.innerHTML = '🌙';

    }

});