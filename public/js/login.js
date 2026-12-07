const loginForm =
document.getElementById('loginForm');

const registerForm =
document.getElementById('registerForm');

/* TOGGLE FORMS */

function showLogin(){

    loginForm.classList.add('active');

    registerForm.classList.remove('active');

}

function showRegister(){

    registerForm.classList.add('active');

    loginForm.classList.remove('active');

}

window.showLogin = showLogin;
window.showRegister = showRegister;

/* REGISTER */

if(registerForm){

    registerForm.addEventListener(

        'submit',

        async(e)=>{

            e.preventDefault();

            const name =
            document.getElementById(
            'registerName'
            ).value;

            const email =
            document.getElementById(
            'registerEmail'
            ).value;

            const password =
            document.getElementById(
            'registerPassword'
            ).value;

            try{

                const response =
                await axios.post(

                    '/api/auth/register',

                    {
                        name,
                        email,
                        password
                    }

                );

                alert(
                response.data.message
                );

                registerForm.reset();

                showLogin();

            }

            catch(error){

                alert(

                    error.response?.data?.message ||

                    'Registration Failed'

                );

            }

        }

    );

}

/* LOGIN */

if(loginForm){

    loginForm.addEventListener(

        'submit',

        async(e)=>{

            e.preventDefault();

            const email =
            document.getElementById(
            'loginEmail'
            ).value;

            const password =
            document.getElementById(
            'loginPassword'
            ).value;

            try{

                const response =
                await axios.post(

                    '/api/auth/login',

                    {
                        email,
                        password
                    }

                );

                if(
                    response.data.success
                ){

                    localStorage.setItem(

                        'userName',

                        response.data.name

                    );

                    localStorage.setItem(

                        'token',

                        'loggedin'

                    );

                    alert(
                    'Login Successful'
                    );

                    window.location.href =
                    'home.html';

                }

            }

            catch(error){

                alert(

                    error.response?.data?.message ||

                    'Login Failed'

                );

            }

        }

    );

}