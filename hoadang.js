document.addEventListener('DOMContentLoaded', () => {
    const container = document.getElementById('container');

    const lanternImages = [
        "./img/longDen1.png",
        "./img/longDen2.png",
        "./img/longDen3.png",
        "./img/longDen4.png",
        "./img/longDen5.png",
    ];

    function createFallingLantern() {
        const img = document.createElement('img');
        img.src = lanternImages[Math.floor(Math.random() * lanternImages.length)];
        img.classList.add('lantern');

        // 🎯 Xuất hiện ngẫu nhiên trên toàn màn hình ngang
        img.style.left = `${Math.random() * window.innerWidth}px`;

        // 🕊️ Bắt đầu hơi trên mép trên
        img.style.top = `-${Math.random() * 100}px`;

        // ⏱️ Thời gian rơi (8–14s)
        img.style.setProperty('--fall-time', `${8 + Math.random() * 6}s`);

        // 🌬️ Tạo hướng gió ngẫu nhiên (trái hoặc phải)
        img.style.setProperty('--wind-x1', `${Math.random() < 0.5 ? '-' : ''}${5 + Math.random() * 10}px`);
        img.style.setProperty('--wind-x2', `${Math.random() < 0.5 ? '-' : ''}${10 + Math.random() * 20}px`);
        img.style.setProperty('--wind-x3', `${Math.random() < 0.5 ? '-' : ''}${5 + Math.random() * 10}px`);
        img.style.setProperty('--wind-x4', `${Math.random() < 0.5 ? '-' : ''}${8 + Math.random() * 15}px`);

        // 🌕 Kích thước và độ sáng ngẫu nhiên
        const size = 100 + Math.random() * 60;
        img.style.width = `${size}px`;
        img.style.filter = `brightness(${0.8 + Math.random() * 0.5})`;

        container.appendChild(img);
        img.addEventListener('animationend', () => img.remove());
    }




    // 🕯️ Tạo hoa đăng nhỏ cố định ngẫu nhiên
    function createFixedLanterns() {
        // 🌸 Ngẫu nhiên số lượng từ 40 đến 60
        const count = Math.floor(40 + Math.random() * 21);

        for (let i = 0; i < count; i++) {
            const img = document.createElement('img');
            img.src = lanternImages[Math.floor(Math.random() * lanternImages.length)];
            img.classList.add('fixed-lantern');

            // 🎯 Vị trí hoàn toàn ngẫu nhiên trên màn hình
            const x = Math.random() * window.innerWidth * 0.95;
            const y = Math.random() * window.innerHeight * 0.9;

            img.style.left = `${x}px`;
            img.style.top = `${y}px`;

            // 🌕 Biên độ kích thước rộng hơn (20px → 90px)
            const size = 20 + Math.random() * 70;
            img.style.width = `${size}px`;

            // 🌈 Thêm hiệu ứng mờ khác nhau để tạo chiều sâu
            const blur = Math.random() < 0.3 ? 'blur(1px)' : 'none';
            img.style.filter = `${blur} brightness(${0.8 + Math.random() * 0.4})`;

            container.appendChild(img);
        }
    }




    // Gọi hàm tạo hiệu ứng
    createFixedLanterns(); // 🌟 hoa đăng treo
    // 🌕 Gọi một lần ngay khi trang vừa load
    createFallingLantern();

    // Sau đó cứ mỗi 300ms tạo thêm một hoa đăng mới
    setInterval(createFallingLantern, 300);
});



