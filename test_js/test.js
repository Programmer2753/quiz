document.addEventListener("DOMContentLoaded", function(){

let buttons = document.querySelectorAll(".button");
let button_start = buttons[0];
let button_restart = buttons[1];

let quiz_container = document.querySelector(".quiz-card");
let result_card = document.querySelector(".result-card");
let question = document.querySelector(".quiz-question");
let answers = document.querySelectorAll(".answer");
let result_p = document.querySelector(".result-p");

questions = {
    1: {
        question: "2+2?",       
        wrong_ans1: "81",
        wrong_ans2: "3",
        wrong_ans3: "7",
        wrong_ans4: "6",
        right_ans: "4",
    },
    2: {
        question: "4*5?",
        wrong_ans1: "8",
        wrong_ans2: "9",
        right_ans: "20",
        wrong_ans3: "12",
        wrong_ans4: "24",
    },
    3: {
        question: "4*2?",
        wrong_ans1: "3",
        right_ans: "8",
        wrong_ans2: "2",
        wrong_ans3: "16",
        wrong_ans4: "24",
    },
    4: {
        question: "17-3?",
        wrong_ans1: "12",
        wrong_ans2: "9",
        right_ans: "14",
        wrong_ans3: "20",
        wrong_ans4: "24",
    },
    5: {
        question: "24/6",
        wrong_ans1: "8",
        right_ans: "4",
        wrong_ans2: "2",
        wrong_ans3: "12",
        wrong_ans4: "24",
    },
    6: {
        question: "27*9",
        wrong_ans1: "3",
        right_ans: "243",
        wrong_ans2: "650",
        wrong_ans3: "642",
        wrong_ans4: "24",
    },
    7: {
        question: "1*6",
        wrong_ans1: "16",
        right_ans: "6",
        wrong_ans2: "24",
        wrong_ans3: "12",
        wrong_ans4: "36",
    },
    8: {
        question: "24*27",
        wrong_ans1: "650",
        right_ans: "648",
        wrong_ans2: "642",
        wrong_ans3: "3",
        wrong_ans4: "51",
    },
}

button_start.addEventListener("click", function(){
    button_start.style.display = "none";
    result_card.style.display = "none";
    quiz_container.style.display = "flex";
});

button_restart.addEventListener("click", function(){
    result_card.style.display = "none";
    quiz_container.style.display = "flex";

    number_question = 1;
    correct_ans = 0;
    question_list = [];

    question_list.push(new Question(1));
    question_list[0].display();
});

class Question{
    constructor(number){
        this.question = questions[`${number}`]["question"];
        this.right_ans = questions[`${number}`]["right_ans"];
        this.answers = [
            this.right_ans, 
            questions[`${number}`]["wrong_ans1"], 
            questions[`${number}`]["wrong_ans2"], 
            questions[`${number}`]["wrong_ans3"], 
            questions[`${number}`]["wrong_ans4"]
        ].sort(() => Math.random() - 0.5);
    }
    display(){
        question.innerHTML = this.question;
        for (let i = 0; i < answers.length; i += 1){
            answers[i].innerHTML = this.answers[i];
        }
    }
}

let number_question = 1;
let question_list = [];
let correct_ans = 0;

question_list.push(new Question(number_question));
question_list[0].display();

for (let i = 0; i < answers.length; i += 1){

    answers[i].addEventListener("click", function(){

        if (number_question < Object.keys(questions).length){

            if (answers[i].innerHTML === question_list[number_question - 1].right_ans){
                answers[i].style.background = "hsla(120, 100%, 50%, 0.50)";

                setTimeout(() => {
                    number_question += 1;
                    correct_ans += 1;

                    question_list.push(new Question(number_question));
                    question_list[number_question - 1].display();

                    answers[i].style.background = "hsla(0, 0%, 100%, 0.1)";
                }, 500);

            } else {
                answers[i].style.background = "hsla(0, 100%, 50%, 0.70)";

                setTimeout(() => {
                    number_question += 1;

                    question_list.push(new Question(number_question));
                    question_list[number_question - 1].display();

                    answers[i].style.background = "hsla(0, 0%, 100%, 0.1)";
                }, 500);
            }

        } else {

            if (answers[i].innerHTML === question_list[number_question - 1].right_ans){
                correct_ans += 1;
            }

            showResults();
        }
    });
}

function showResults() {
    quiz_container.style.display = "none";
    result_card.style.display = "flex";

    result_p.innerHTML = `Ви дали ${correct_ans} правильних відповідей із ${Object.keys(questions).length}. Точність - ${Math.round((correct_ans / Object.keys(questions).length) * 100)}%.`;
}

});

