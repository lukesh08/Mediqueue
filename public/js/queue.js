const queueList =
document.getElementById('queueList');

async function loadQueue(){

    try{

        const response =
        await axios.get(
            '/api/booking/all'
        );

        queueList.innerHTML = '';

        response.data.forEach(
        (item,index)=>{

            const card =
            document.createElement('div');

            card.classList.add(
            'queue-card'
            );

            card.innerHTML = `

            <div class="queue-top">

                <div>

                    <div class="queue-number">

                        #${index + 1}

                    </div>

                    <div class="patient-name">

                        ${item.patientName}

                    </div>

                    <div class="doctor">

                        ${item.doctor}

                    </div>

                </div>

                <div class="status waiting">

                    Waiting

                </div>

            </div>

            <div class="progress-bar">

                <div class="progress">

                </div>

            </div>

            `;

            queueList.appendChild(card);

        });

    }catch(error){

        console.log(error);

    }

}

loadQueue();