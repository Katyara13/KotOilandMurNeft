let slideIndex = 0;
function changeSlide(n) {
  const slides = document.querySelectorAll('.slide');
  if (!slides.length) return;
  slides[slideIndex].classList.remove('active');
  slideIndex = (slideIndex + n + slides.length) % slides.length;
  slides[slideIndex].classList.add('active');
}

function openModal(itemName) {
  document.getElementById('itemInput').value = itemName;
  const formStep = document.getElementById('formStep');
  const catStep = document.getElementById('catStep');
  
  if (formStep) formStep.style.display = 'block';
  if (catStep) catStep.style.display = 'none';
  
  document.getElementById('modal').classList.add('open');
}

function closeModal() {
  document.getElementById('modal').classList.remove('open');
}

function sendForm(e) {
  e.preventDefault();
  const catStep = document.getElementById('catStep');
  
  if (catStep) {
    const itemName = document.getElementById('itemInput').value;
    document.getElementById('catText').innerText = `Вы заказали: «${itemName}». Наш пушистый менеджер уже бежит всё оформлять! 🐾`;
    document.getElementById('formStep').style.display = 'none';
    catStep.style.display = 'block';
  } else {
    alert('Заявка отправлена! Мы скоро свяжемся с вами.');
    closeModal();
  }
  e.target.reset();
}

window.onclick = function(event) {
  const modal = document.getElementById('modal');
  if (event.target === modal) {
    closeModal();
  }
};
