const githubBtn = document.getElementById('github-btn');
const msgBtn = document.getElementById('message-btn');
const TMI = document.getElementById('tme');
const modal = document.getElementById('modal');
const popupElement = document.getElementById('popup');
const GITHUB_LINK  = 'https://github.com/Mike635306';
const TME_LINK = 'https://max.ru/u/f9LHodD0cOInWQcELtv8g1srfIvf-Ip7TO6Mr7rzpB9X2Iv8YN52AeRz3NY'; 


githubBtn.addEventListener('click', () => {
  window.open(GITHUB_LINK, '_blank'); //Открывает ссылку в новой вкладке
});

TMI.addEventListener('click', () => {
  window.open(TME_LINK, '_blank'); //Открывает ссылку в новой вкладке
});

msgBtn.addEventListener('click', () => {
  window.open(TME_LINK, '_blank'); //Открывает ссылку в новой вкладке
});






document.addEventListener('DOMContentLoaded',()=>{
var typed = new Typed('#element', {
      strings: ['Web app','Landing page','Web admin','Fullstack app','Computer modeling'],
      typeSpeed: 50,
      loop:true,
      backDelay:1500,
      showCursor:false
    });

})
function openModal() {
            modal.classList.add('show');
            document.body.style.overflow = 'hidden'; // Запрещаем прокрутку фона
        }

        // Функция закрытия модального окна
        function closeModal() {
            modal.classList.remove('show');
            document.body.style.overflow = ''; // Возвращаем прокрутку
        }

        // Закрытие по клику вне окна
        function closeModalOnClick(event) {
            if (event.target === modal) {
                closeModal();
            }
        }

        // Обработка кнопки ОК
        function handleConfirm() {
            alert('Вы нажали ОК!');
            closeModal();
        }

        // Закрытие по ESC
        document.addEventListener('keydown', function(event) {
            if (event.key === 'Escape' && modal.classList.contains('show')) {
                closeModal();
            }
        });
        function openPopup() {
            popupElement.classList.add('show');
            document.body.style.overflow = 'hidden';
        }

        // Функция закрытия окна
        function closePopup() {
            popupElement.classList.remove('show');
            document.body.style.overflow = '';
        }

        // Закрытие по клику вне окна
        function closeOnOutsideClick(event) {
            if (event.target === popupElement) {
                closePopup();
            }
        }

        // Обработка кнопки ОК
        function confirmAction() {
            alert('Вы нажали ОК!');
            closePopup();
        }

        // Закрытие по ESC
        document.addEventListener('keydown', function(event) {
            if (event.key === 'Escape' && popupElement.classList.contains('show')) {
                closePopup();
            }
        });
