let questions = [
  {
    question: "1. World Wide Web kisne invent kiya tha?",
    options: ["Bill Gates", "Tim Berners-Lee", "Steve Jobs", "Charles Babbage"],
    correctAnswer: "Tim Berners-Lee",
    time: 60,
    marks: 2
  },
  {
    question: "2. HTML ka full form kya hai?",
    options: ["HighText Machine Language", "HyperText and Links Markup Language", "HyperText Markup Language", "None of these"],
    correctAnswer: "HyperText Markup Language",
    time: 60,
    marks: 2
  },
  {
    question: "3. Pakistan ka national game kaunsa hai?",
    options: ["Hockey", "Cricket", "Football", "Kabaddi"],
    correctAnswer: "Hockey",
    time: 60,
    marks: 2
  },
  {
    question: "4. CPU ka brain kisko kaha jata hai?",
    options: ["ALU", "Control Unit", "Memory", "Register"],
    correctAnswer: "Control Unit",
    time: 60,
    marks: 2
  },
  {
    question: "5. WordPress kis programming language par bana hai?",
    options: ["Python", "PHP", "Java", "Ruby"],
    correctAnswer: "PHP",
    time: 60,
    marks: 2
  }
  ,
  {
    question: "6. Microsoft ka founder kaun hai?",
    options: ["Steve Jobs", "Bill Gates", "Mark Zuckerberg", "Elon Musk"],
    correctAnswer: "Bill Gates",
    time: 60,
    marks: 2
  },
  {
    question: "7. Google ka parent company kaunsa hai?",
    options: ["Alphabet Inc.", "Meta", "Microsoft", "Amazon"],
    correctAnswer: "Alphabet Inc.",
    time: 60,
    marks: 2
  },
  {
    question: "8. CSS ka full form kya hai?",
    options: ["Colorful Style Sheets", "Cascading Style Sheets", "Computer Style Sheets", "Creative Style System"],
    correctAnswer: "Cascading Style Sheets",
    time: 60,
    marks: 2
  },
  {
    question: "9. Pakistan ki currency ka naam kya hai?",
    options: ["Dinar", "Rupee", "Taka", "Riyal"],
    correctAnswer: "Rupee",
    time: 60,
    marks: 2
  },
  {
    question: "10. First computer virus ka naam kya tha?",
    options: ["Creeper Virus", "ILOVEYOU", "Trojan", "Brain Virus"],
    correctAnswer: "Creeper Virus",
    time: 60,
    marks: 2
  }
];



let questionindex = 0;
let totalMarks = 0;
let maxmarks = 0;
let displayquestion = document.getElementById("displayQuestion")
let displayOptions = document.getElementById("displayOptions")
let currentquestionno = document.getElementById("currentquestionno")
let totalquestionno = document.getElementById("totalquestionno")
let QuestionTimer = document.getElementById("QuestionTimer")
let Timer = questions[0].time


let checkAnswer = (a,b,c)=>{
  if(a === b){
    totalMarks += +c
  }
  console.log(totalMarks)
  nextQuestion()
}
let renderQuestion = ()=>{
  let currentquestion = questions[questionindex]

  currentquestionno.innerHTML= questionindex + 1;
  totalquestionno.innerHTML=questions.length;
  displayquestion.innerHTML = currentquestion.question

      displayOptions.innerHTML=""
  for(let i = 0; i<currentquestion.options.length;i++){
    let option = currentquestion.options[i];
    displayOptions.innerHTML+=`<button class="font-semibold text-2xl w-auto text-left px-4 py-2 border rounded-lg bg-[#222] text-white my-3  hover:bg-[#51e351] transition" onclick="checkAnswer('${currentquestion.correctAnswer}','${option}','${currentquestion.marks}')">${option}</button>`
  }
}
renderQuestion()
for(let i=0; i<questions.length;i++){
  maxmarks = maxmarks+questions[i].marks
}


function nextQuestion(){
  // questionindex++
  if(questionindex + 1 == questions.length){
    // alert("your Quiz is Completed and your Result" +" "+ totalMarks+"/10")
    // yahan result ko localStorage me save karo
    localStorage.setItem("quizResult", totalMarks);
    // aur result page par bhej do
    localStorage.setItem("maxmarks", maxmarks);
    window.location.href="result.html";
    return; // stop execution yahan
    
  }
  if(questionindex < questions.length - 1){
    questionindex++;
  }
  renderQuestion()
  Timer=questions[questionindex].time
  QuestionTimer.innerHTML = "Time Left : "+Timer
  
}


const checkTimer =() =>{
  const currentquestion = questions[questionindex]
  if(Timer === 0){
    nextQuestion()
    Timer = currentquestion.time
  }else{
    Timer--
  }
  QuestionTimer.innerHTML = "Time Left:"+Timer
}

setInterval(checkTimer,1000)






