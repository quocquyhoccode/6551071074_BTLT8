let index = 0;
const slideWrapper = document.getElementById('slideWrapper');
const images = document.querySelectorAll('#slideWrapper img');
const total = images.length;
const visible = 5; // hiển thị 5 ảnh
const gap = 10; // khoảng cách giữa các ảnh (px)

function moveSlide(step) {
    index += step;
    if (index < 0) index = total - visible;
    if (index > total - visible) index = 0;
    updateSlide();
}

function updateSlide() {
    const offset = -index * (100 / visible);
    slideWrapper.style.transform = `translateX(calc(${offset}% - ${index * gap}px))`;
}

// Tự động trượt ảnh
setInterval(() => {
    moveSlide(1);
}, 3000);
