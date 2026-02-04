const strBtn = document.querySelector('.startButton');
const infoBox = document.querySelector('.infoBox');
const exitQuizBtn = document.querySelector('.quit');
const continueBtn = document.querySelector('.restart');
const quizBox = document.querySelector('.quiz_box');
const queText = document.querySelector('.que_text');
const optionList = document.querySelector('.option_list');
const quizOptions = document.querySelectorAll('.option');
const nextQueBtn = document.querySelector('.next_btn');
const timeCount = document.querySelector('.timer_sec');
const timeLine = document.querySelector('.time_line');
const noOfQue = document.querySelector('.noOfQue');
const resultBox = document.querySelector('.result_box');
const restartBtn = document.querySelector('.restart-Quiz');
const QuitBtn = document.querySelector('.quit-Quiz');
const timeLeftTxt = document.querySelector('.time_left_txt');
const scoreText = document.querySelector('.score_text');

const tickIcon = `<div class="icon tick"><i class="fa-solid fa-check"></i></div>`
const crossIcon = `<div class="icon cross"><i class="fa-solid fa-xmark"></i></div>`

let currentIndex = 0;
let userScore = 0;
let timeCountIntervalValue = null;
let timeLineIntervalValue = null;

strBtn.onclick = () => {
  infoBox.classList.add('activeInfoBox');
};

exitQuizBtn.onclick = () => {
  infoBox.classList.remove('activeInfoBox');
};

continueBtn.addEventListener('click', () => {
  infoBox.classList.remove('activeInfoBox');
  quizBox.classList.add('activeQuizBox');
  timeLeftTxt.innerHTML = "Time Left";
  timeCountInterval(15)
  timeLineInterval();
  showQuestion(); 
})

nextQueBtn.addEventListener('click', () => {
  if (currentIndex < questions.length - 1){
    currentIndex = currentIndex + 1
    timeLeftTxt.innerHTML = "Time Left";
    clearInterval(timeCountIntervalValue);
    clearInterval(timeLineIntervalValue);
    showQuestion(); 
    timeCountInterval(15);
    timeLineInterval();
  }else {
    quizBox.classList.remove('activeQuizBox');
    resultBox.classList.add('activeResultBox');
    userTotalScore();
  }
  
})

QuitBtn.addEventListener('click', () => {
  restart();
  resultBox.classList.remove('activeResultBox');
})

restartBtn.addEventListener('click', () => {
  restart();
  resultBox.classList.remove('activeResultBox');
  quizBox.classList.add('activeQuizBox');
  timeCountInterval(15)
  timeLineInterval();
  showQuestion(); 
})

function showQuestion() {

  if (currentIndex < 10) {
    queText.innerHTML = questions[currentIndex]?.num + ". " + questions[currentIndex]?.question;
    noOfQue.innerHTML = questions[currentIndex]?.num;

     for (let index = 0; index < quizOptions?.length; index++) {
      quizOptions[index].innerHTML = questions[currentIndex]?.options[index];
      quizOptions[index].classList.remove('correct');
      quizOptions[index].classList.remove('incorrect');
      quizOptions[index].classList.remove('disabled');
      nextQueBtn.classList.remove('active');
      quizOptions[index]?.addEventListener('click', optionClickHandler);
    }
  }

}

function timeCountInterval(time) {
  let timeInterval  = time;
  timeCount.innerHTML = timeInterval;

  timeCountIntervalValue = setInterval(() => {
    timeInterval--;
    if(timeInterval < 10) {
      timeCount.innerHTML = '0' + timeInterval;
    }else {
      timeCount.innerHTML = timeInterval;
    }
    if(timeInterval === 0) {
      clearInterval(timeCountIntervalValue);
    }
  }, 1000);
}

function timeLineInterval(time) {
  let lineInterval = 0;
  timeLine.style.width = '0%';

  timeLineIntervalValue = setInterval(() => {
    lineInterval += 1 / 15;
    timeLine.style.width = lineInterval + '%';

    if (lineInterval >= 100) {
      clearInterval(timeLineIntervalValue);
    }
  }, 10)
}

const optionClickHandler = (e) => {
  clearInterval(timeCountIntervalValue);
  clearInterval(timeLineIntervalValue);
  const userAnswer = e.target.innerHTML;
  const correctAnswer = questions[currentIndex].answer;

  if(userAnswer === correctAnswer) {
    userScore++;
    e.target.classList.add('correct');
    e.target.insertAdjacentHTML('beforeend', tickIcon);
  }else {
    e.target.classList.add('incorrect');
    e.target.insertAdjacentHTML('beforeend', crossIcon);
  }  

  nextQueBtn.classList.add('active');

  for (let i = 0; i < quizOptions?.length; i++) {
    quizOptions[i].classList.add('disabled');

    if (
      userAnswer !== correctAnswer && 
      quizOptions[i].innerHTML === correctAnswer
    ) {
      quizOptions[i].classList.add('correct');
      quizOptions[i].insertAdjacentHTML('beforeend', tickIcon);
    }
  }
}

const restart = () => {
  clearInterval(timeCountIntervalValue);
  clearInterval(timeLineIntervalValue);
  currentIndex = 0;
  userScore = 0;
  showQuestion(); 
}

const userTotalScore = () => {
  scoreText.innerHTML = `<span>
          and nice 😎, You got 
          <p>${userScore}</p>
           out of 
          <p>${questions.length}</p>
        </span>`
}











































// ---------------- FUNCTIONS ----------------

// function startQuestion() {
//   showQuestion(currentIndex);
//   startTimer(15);
//   startTimeLine();
// }

// function goToNextQuestion() {
//   if (isMoving) return;
//   isMoving = true;

//   clearInterval(timeCountInterval);
//   clearInterval(timeLineInterval);

//   if (currentIndex < questions.length - 1) {
//     currentIndex++;
//     startQuestion();
//   }

//   setTimeout(() => (isMoving = false), 200);
// }

// function showQuestion(index) {
//   const q = questions[index];
//   queText.innerHTML = `${q.num}. ${q.question}`;
//   currentIndexIndicator.innerText = index + 1;

//   quizOptions.forEach((option, i) => {
//     option.innerHTML = q.options[i];
//     option.style.pointerEvents = "auto";
//   });
// }

// function startTimer(time) {
//   let t = time;
//   timeCount.innerText = t;

//   timeCountInterval = setInterval(() => {
//     t--;
//     timeCount.innerText = t < 10 ? `0${t}` : t;

//     if (t === 0) {
//       clearInterval(timeCountInterval);
//       goToNextQuestion();
//     }
//   }, 1000);
// }

// function startTimeLine() {
//   let width = 0;
//   timeLine.style.width = "0%";

//   timeLineInterval = setInterval(() => {
//     width += 0.33;
//     timeLine.style.width = width + "%";

//     if (width >= 100) {
//       clearInterval(timeLineInterval);
//     }
//   }, 50);
// }