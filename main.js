const wheel = document.getElementById('колесо');
const optionsInput = document.getElementById('параметры');
const spinBtn = document.getElementById('Вращающийся элемент');
const resetWheelBtn = document.getElementById('Сбросить колесо');

const resDisplay = document.getElementById('Повторно отобразить');
константа minInput = document.getElementById('minVal');
константа maxInput = document.getElementById('maxVal');
константа genBtn = document.getElementById('genBtn');
const resetGenBtn = document.getElementById('resetGenBtn');

разрешить вращение = 0;

если (колесо) {
const ctx = wheel.getContext('2d');

 функция draw() {
const items = optionsInput.value.split('\n').filter(s => s.trim() !== ");
 если (пункты.длина === 0) возврат;
 
 const arc = (математич.PI * 2) / элементы.длина;
ctx.clearRect(0, 0, 400, 400);

 items.forEach((item, i) => {
постоянный угол = i * дуга;
ctx.fillStyle = `hsl(${i * (360 / items.длина)}, 65%, 50%)`;
 ctx.beginPath();
c