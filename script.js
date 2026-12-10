// Частота задана в МГц. Скорость света для модели: 300 000 000 м/с.
const frequencyInput = document.querySelector('#frequency');
const frequencyOutput = document.querySelector('#frequency-value');
const wavelengthOutput = document.querySelector('#wavelength');
const periodOutput = document.querySelector('#period');
const wavePath = document.querySelector('#wave-path');

function updateWave() {
  const frequencyMHz = Number(frequencyInput.value);
  const wavelength = 300 / frequencyMHz; // Длина волны в метрах.
  const periodNs = 1000 / frequencyMHz; // Период в наносекундах.

  frequencyOutput.textContent = `${frequencyMHz} МГц`;
  frequencyInput.setAttribute('aria-valuetext', `${frequencyMHz} мегагерц`);
  wavelengthOutput.textContent = `${wavelength.toLocaleString('ru-RU', { minimumFractionDigits: 2, maximumFractionDigits: 2 })} м`;
  periodOutput.textContent = `${periodNs.toLocaleString('ru-RU', { minimumFractionDigits: 2, maximumFractionDigits: 2 })} нс`;

  // Рисуем участок длиной 12 метров в фиксированный момент времени.
  let path = '';
  for (let x = 0; x <= 720; x += 2) {
    const distance = (x / 720) * 12;
    const y = 100 - 65 * Math.sin((2 * Math.PI * distance) / wavelength);
    path += `${x === 0 ? 'M' : 'L'}${x} ${y.toFixed(2)} `;
  }
  wavePath.setAttribute('d', path);
}

frequencyInput.addEventListener('input', updateWave);
updateWave();

const answerButtons = document.querySelectorAll('.answers button');
const result = document.querySelector('#quiz-result');

answerButtons.forEach(button => {
  button.addEventListener('click', () => {
    answerButtons.forEach(answer => answer.classList.remove('correct', 'wrong'));
    const isCorrect = button.dataset.correct === 'true';
    button.classList.add(isCorrect ? 'correct' : 'wrong');
    result.textContent = isCorrect
      ? 'Верно! По формуле λ = c / f при увеличении частоты в 2 раза длина волны уменьшается в 2 раза.'
      : 'Попробуй ещё раз. Скорость света в вакууме постоянна: λ = c / f. Как изменится дробь, если знаменатель увеличить?';
  });
});
