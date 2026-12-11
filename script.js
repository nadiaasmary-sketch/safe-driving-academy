// الاختبار النظري
const questions = document.querySelectorAll('.question');
let answered = 0;
let correct = 0;

questions.forEach(function (q) {
    const buttons = q.querySelectorAll('button');
    const answer = q.dataset.answer;

    buttons.forEach(function (btn, i) {
        btn.onclick = function () {
            q.classList.add('done');
            buttons[answer].classList.add('right');

            if (i == answer) correct++;
            else btn.classList.add('wrong');

            answered++;
            if (answered == questions.length) showScore();
        };
    });
});

function showScore() {
    document.getElementById('result').textContent = correct + ' من ' + questions.length;
    document.getElementById('msg').textContent =
        correct >= questions.length - 2 ? 'ممتاز! أنت مستعد للاختبار 🏆' : 'راجع الدروس ثم أعد المحاولة 💪';
    document.getElementById('score').classList.add('visible');
}
