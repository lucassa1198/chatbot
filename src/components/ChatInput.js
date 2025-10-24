
const ChatInput = ({newChatMessages, setNewChatMessages}) => {

  const [inputText, setInputText] = React.useState('');

  function saveInputText(event) {
    setInputText(event.target.value);
  }

  function sendMessage() {

    if(inputText === ''){
      alert('Enter a message!');
      return;
    }

    setNewChatMessages([
      ...newChatMessages, {
        message: inputText,
        sender: 'user',
        id: crypto.randomUUID()
      }, {
        message: Chatbot.getResponse(inputText),
        sender: 'robot',
        id: crypto.randomUUID()
      }
    ]);

    setInputText('');
  }

  return (
    <div className='flex gap-7'>
      <input
        onChange={saveInputText}
        value={inputText}
        placeholder='Send a message!'
        className="placeholder:italic placeholder:text-blue-800 p-2 border border-red-600 radius rounded-xl"

                
      />
      <button onClick={sendMessage}
      className="bg-green-700 text-white rounded-xl"
      >Send</button>
    </div>
  );
}
