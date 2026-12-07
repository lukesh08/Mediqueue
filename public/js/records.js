async function loadRecords(){

    const response = await fetch(
    '/api/booking/all');

    const data = await response.json();

    const recordsData =
    document.getElementById('recordsData');

    recordsData.innerHTML = '';

    data.forEach((item,index)=>{

        recordsData.innerHTML += `

        <div class="record-card">

            <h2>

                Medical Record #${index + 1}

            </h2>

            <p>

                <strong>Patient:</strong>

                ${item.patientName}

            </p>

            <p>

                <strong>Doctor:</strong>

                ${item.doctor}

            </p>

            <p>

                <strong>Visit Date:</strong>

                ${item.date}

            </p>

            <p>

                <strong>Appointment Time:</strong>

                ${item.time}

            </p>

            <p>

                <strong>Status:</strong>

                Appointment Confirmed

            </p>

        </div>

        `;

    });

}

loadRecords();