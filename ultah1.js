let inputCode = "";
const secretCode = "0405";

function press(num) {
    if (inputCode.length < 4) {
        inputCode += num;
        updateDost();
    }
}

function del() {
    inputCode = "";
    updateDost();
}

function updateDost() {
    const dost = document.querySelectorAll('.dot');
    dost.forEach((dot, index) => {
        if (index < inputCode.length) {
            dot.classList.add('active');
        } else {
            dot.classList.remove('active');
        }
    });
}

function check() {
    if (inputCode === secretCode) {
        document.getElementById('lock-screen').style.display = 'none';
        document.getElementById('main-content').classList.remove('hidden');
    } else {
        alert("KODE SALAH!!");
        del();
    }
}