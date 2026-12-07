const bookingForm =
document.getElementById('bookingForm');

const successMessage =
document.getElementById('successMessage');

bookingForm.addEventListener(
'submit',

async(e)=>{

    e.preventDefault();

    const patientName =
    document.getElementById('patientName').value;

    const doctor =
    document.getElementById('doctor').value;

    const date =
    document.getElementById('date').value;

    const time =
    document.getElementById('time').value;

    try{

        const response =
        await axios.post(

            '/api/booking/book',

            {
                patientName,
                doctor,
                date,
                time
            }

        );

        successMessage.innerHTML =
        response.data.message;

        bookingForm.reset();

    }catch(error){

        console.log(error);

        successMessage.innerHTML =
        'Booking Failed';

    }

});