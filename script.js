let btn = document.querySelector("#btn");
let result = document.querySelector("#result");

let recognition = new webkitSpeechRecognition();

recognition.lang = "en-US";

btn.addEventListener("click", () => {
    recognition.start();
    result.innerHTML = "Listening......👂🏻"
})

recognition.onresult = (event) => {
    let command = event.results[0][0].transcript
    result.innerHTML = command;
    let LowerCommand = command.toLowerCase();


    // open youtube

    if (LowerCommand.includes("youtube")) {

        speak("Opening youtube");
        window.open("https://youtube.com");

    } else if (LowerCommand.includes("google")) {

        speak("Opening Google")
        window.open("https://google.com");

    } else if(LowerCommand.includes("time")) {

        let time = new Date().toLocaleTimeString();
        speak("current time is " + time);
        result.innerHTML = "Current time is : " + time;

    } else if(LowerCommand.includes("date")) {

        let date = new Date().toLocaleDateString();
        speak("today's date is " + date);
        result.innerHTML = "Today's date is : " + date;
    }
    else {
        speak(" I have not installed this command")
    }


}




function speak(text) {

    let speech = new SpeechSynthesisUtterance(text);

    speech.volume = 1;

    speech.rate = 1;

    speech.pitch = 1;

    window.speechSynthesis.speak(speech);
}