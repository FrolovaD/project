// Mock данные для демонстрации
const mockData = {
    courses: [
        {
            id: 1,
            name: 'Математика профиль',
            subject: 'Математика',
            startDate: '2024-02-01',
            endDate: '2024-06-15',
            cost: 17900,
            teacher: 'Дмитрий Смирнов',
            description: 'Полный курс подготовки к ЕГЭ по математике профильного уровня'
        },
        {
            id: 2,
            name: 'Русский язык ЕГЭ',
            subject: 'Русский язык',
            startDate: '2024-02-01',
            endDate: '2024-06-10',
            cost: 15900,
            teacher: 'Анна Петрова',
            description: 'Интенсивная подготовка к ЕГЭ по русскому языку'
        },
        {
            id: 3,
            name: 'Физика ЕГЭ',
            subject: 'Физика',
            startDate: '2024-02-01',
            endDate: '2024-06-20',
            cost: 16900,
            teacher: 'Сергей Козлов',
            description: 'Углубленный курс физики для успешной сдачи ЕГЭ'
        }
    ],
    teachers: [
        {
            id: 1,
            name: 'Дмитрий Смирнов',
            subject: 'Математика',
            phone: '+79998887766',
            experience: '10 лет',
            bio: 'Эксперт ЕГЭ, автор методических пособий'
        },
        {
            id: 2,
            name: 'Анна Петрова',
            subject: 'Русский язык',
            phone: '+79995554433',
            experience: '8 лет',
            bio: 'Кандидат филологических наук'
        },
        {
            id: 3,
            name: 'Сергей Козлов',
            subject: 'Физика',
            phone: '+79994443322',
            experience: '12 лет',
            bio: 'Преподаватель МФТИ, член жюри олимпиад'
        }
    ],
    schedule: [
        {
            id: 1,
            course: 'Математика профиль',
            date: '2024-02-05',
            time: '14:00',
            teacher: 'Дмитрий Смирнов'
        },
        {
            id: 2,
            course: 'Русский язык ЕГЭ',
            date: '2024-02-05',
            time: '15:30',
            teacher: 'Анна Петрова'
        },
        {
            id: 3,
            course: 'Физика ЕГЭ',
            date: '2024-02-06',
            time: '16:00',
            teacher: 'Сергей Козлов'
        }
    ]
};

// Текущий пользователь
let currentUser = null;

// Инициализация при загрузке страницы
document.addEventListener('DOMContentLoaded', function() {
    loadCourses();
    loadTeachers();
    loadSchedule();
    setupEventListeners();
    checkAuth();
});

// Загрузка курсов
function loadCourses() {
    const coursesGrid = document.getElementById('coursesGrid');
    coursesGrid.innerHTML = '';

    mockData.courses.forEach(course => {
        const courseCard = document.createElement('div');
        courseCard.className = 'course-card';
        courseCard.innerHTML = `
            <h3>${course.name}</h3>
            <p><strong>Предмет:</strong> ${course.subject}</p>
            <p><strong>Преподаватель:</strong> ${course.teacher}</p>
            <div class="course-price">${course.cost.toLocaleString()} руб.</div>
            <div class="course-dates">
                С ${formatDate(course.startDate)} по ${formatDate(course.endDate)}
            </div>
            <p>${course.description}</p>
            <button class="btn-primary" onclick="showCourseDetails(${course.id})">
                Подробнее
            </button>
        `;
        coursesGrid.appendChild(courseCard);
    });
}

// Загрузка преподавателей
function loadTeachers() {
    const teachersGrid = document.getElementById('teachersGrid');
    teachersGrid.innerHTML = '';

    mockData.teachers.forEach(teacher => {
        const teacherCard = document.createElement('div');
        teacherCard.className = 'teacher-card';
        teacherCard.innerHTML = `
            <img src="https://via.placeholder.com/100" alt="${teacher.name}">
            <h3>${teacher.name}</h3>
            <p><strong>${teacher.subject}</strong></p>
            <p>Опыт: ${teacher.experience}</p>
            <p>${teacher.bio}</p>
            <p><i class="fas fa-phone"></i> ${teacher.phone}</p>
        `;
        teachersGrid.appendChild(teacherCard);
    });
}

// Загрузка расписания
function loadSchedule() {
    const scheduleContainer = document.getElementById('scheduleContainer');
    scheduleContainer.innerHTML = '';

    mockData.schedule.forEach(lesson => {
        const scheduleItem = document.createElement('div');
        scheduleItem.className = 'schedule-item';
        scheduleItem.innerHTML = `
            <div>
                <h4>${lesson.course}</h4>
                <p>${lesson.teacher}</p>
            </div>
            <div>
                <strong>${formatDate(lesson.date)}</strong>
                <p>${lesson.time}</p>
            </div>
        `;
        scheduleContainer.appendChild(scheduleItem);
    });
}

// Показать детали курса
function showCourseDetails(courseId) {
    const course = mockData.courses.find(c => c.id === courseId);
    if (!course) return;

    document.getElementById('courseModalTitle').textContent = course.name;
    document.getElementById('courseModalContent').innerHTML = `
        <div class="course-details">
            <p><strong>Предмет:</strong> ${course.subject}</p>
            <p><strong>Преподаватель:</strong> ${course.teacher}</p>
            <p><strong>Стоимость:</strong> ${course.cost.toLocaleString()} руб.</p>
            <p><strong>Период обучения:</strong> ${formatDate(course.startDate)} - ${formatDate(course.endDate)}</p>
            <p><strong>Описание:</strong> ${course.description}</p>
            ${currentUser ? `
                <button class="btn-primary" onclick="enrollInCourse(${course.id})">
                    Записаться на курс
                </button>
            ` : `
                <p>Для записи на курс необходимо <a href="#" onclick="showLogin()">войти в систему</a></p>
            `}
        </div>
    `;
    showModal('courseModal');
}

// Запись на курс
function enrollInCourse(courseId) {
    if (!currentUser) {
        showNotification('Для записи на курс необходимо войти в систему', 'error');
        return;
    }

    // Здесь будет логика записи на курс
    showNotification('Вы успешно записались на курс!');
    closeModal('courseModal');
}

// Показать модальное окно входа
function showLogin() {
    showModal('loginModal');
}

// Показать модальное окно регистрации
function showRegister() {
    showModal('registerModal');
}

// Показать модальное окно
function showModal(modalId) {
    document.getElementById(modalId).style.display = 'block';
}

// Закрыть модальное окно
function closeModal(modalId) {
    document.getElementById(modalId).style.display = 'none';
}

// Вход в систему
document.getElementById('loginForm').addEventListener('submit', function(e) {
    e.preventDefault();
    
    const userType = document.getElementById('userType').value;
    const username = document.getElementById('loginUsername').value;
    const password = document.getElementById('loginPassword').value;

    // Mock аутентификация
    if (username && password) {
        currentUser = {
            id: 1,
            name: userType === 'student' ? 'Иван Иванов' : 'Дмитрий Смирнов',
            type: userType
        };
        
        updateUI();
        closeModal('loginModal');
        showNotification('Вход выполнен успешно!');
    } else {
        showNotification('Неверный логин или пароль', 'error');
    }
});

// Регистрация
document.getElementById('registerForm').addEventListener('submit', function(e) {
    e.preventDefault();
    
    const formData = {
        lastName: document.getElementById('regLastName').value,
        firstName: document.getElementById('regFirstName').value,
        telephone: document.getElementById('regTelephone').value,
        class: document.getElementById('regClass').value,
        targetScore: document.getElementById('regTargetScore').value,
        login: document.getElementById('regLogin').value,
        password: document.getElementById('regPassword').value
    };

    // Mock регистрация
    currentUser = {
        id: Date.now(),
        name: `${formData.firstName} ${formData.lastName}`,
        type: 'student'
    };
    
    updateUI();
    closeModal('registerModal');
    showNotification('Регистрация выполнена успешно!');
});

// Выход из системы
function logout() {
    currentUser = null;
    updateUI();
    showNotification('Вы вышли из системы');
}

// Обновление интерфейса
function updateUI() {
    const navAuth = document.getElementById('navAuth');
    const navUser = document.getElementById('navUser');
    const userName = document.getElementById('userName');

    if (currentUser) {
        navAuth.style.display = 'none';
        navUser.style.display = 'flex';
        userName.textContent = currentUser.name;
    } else {
        navAuth.style.display = 'flex';
        navUser.style.display = 'none';
    }
}

// Проверка авторизации
function checkAuth() {
    // В реальном приложении здесь будет проверка токена/сессии
    updateUI();
}

// Показать уведомление
function showNotification(message, type = 'success') {
    const notification = document.getElementById('notification');
    notification.textContent = message;
    notification.className = `notification ${type}`;
    notification.style.display = 'block';

    setTimeout(() => {
        notification.style.display = 'none';
    }, 3000);
}

// Прокрутка к секции
function scrollToSection(sectionId) {
    document.getElementById(sectionId).scrollIntoView({
        behavior: 'smooth'
    });
}

// Форматирование даты
function formatDate(dateString) {
    const date = new Date(dateString);
    return date.toLocaleDateString('ru-RU');
}

// Настройка обработчиков событий
function setupEventListeners() {
    // Закрытие модальных окон при клике вне их
    window.addEventListener('click', function(e) {
        const modals = document.querySelectorAll('.modal');
        modals.forEach(modal => {
            if (e.target === modal) {
                modal.style.display = 'none';
            }
        });
    });

    // Мобильное меню
    document.getElementById('navToggle').addEventListener('click', function() {
        document.getElementById('navMenu').classList.toggle('active');
    });

    // Плавная прокрутка для навигационных ссылок
    document.querySelectorAll('.nav-link').forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            const targetId = this.getAttribute('href').substring(1);
            scrollToSection(targetId);
            
            // Закрытие мобильного меню
            document.getElementById('navMenu').classList.remove('active');
        });
    });
}