const sendBtn =
document.getElementById('sendBtn');

const userInput =
document.getElementById('userInput');

const chatMessages =
document.getElementById('chatMessages');

sendBtn.addEventListener('click', async()=>{

    const message = userInput.value;

    if(message === ''){
        return;
    }

    const userDiv =
    document.createElement('div');

    userDiv.classList.add('user-message');

    userDiv.innerHTML = message;

    chatMessages.appendChild(userDiv);

    try{

        const response =
        await axios.post(
            '/api/chatbot/chat',
            {
                message:message
            }
        );

        const botDiv =
        document.createElement('div');

        botDiv.classList.add('bot-message');

        botDiv.innerHTML =
        response.data.reply;

        chatMessages.appendChild(botDiv);

    }catch(error){

        const errorDiv =
        document.createElement('div');

        errorDiv.classList.add('bot-message');

        errorDiv.innerHTML =
        'Request Failed';

        chatMessages.appendChild(errorDiv);

    }

    userInput.value='';

    chatMessages.scrollTop =
    chatMessages.scrollHeight;

});