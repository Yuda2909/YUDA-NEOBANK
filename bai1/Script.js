// Hàm hiển thị thông báo
function showMessage() {
    alert('Chào má mày');
}
function js_style() {
    let p = document.getElementById("text");
    p.style.color = "red";        // đổi màu chữ
    p.style.fontSize = "30px";    // đổi kích thước chữ
}
function getFormValue() {
    // Lấy giá trị từ ô input
    let firstName = document.getElementById("fname").value;
    let lastName = document.getElementById("lname").value;

    // Hiển thị thông báo
    alert("First Name: " + firstName + "\nLast Name: " + lastName);
}
// Confetti effect
function createConfetti() {
    const confettiPieces = ['🎉', '🎊', '✨', '⭐', '🌟', '💫', '🎈'];
    for (let i = 0; i < 30; i++) {
        const confetti = document.createElement('div');
        confetti.className = 'confetti';
        confetti.innerHTML = confettiPieces[Math.floor(Math.random() * confettiPieces.length)];
        confetti.style.left = Math.random() * window.innerWidth + 'px';
        confetti.style.top = '-20px';
        confetti.style.setProperty('--delay', Math.random() * 0.5 + 's');
        document.body.appendChild(confetti);
        
        setTimeout(() => confetti.remove(), 3000);
    }
}

// Sparkle effect
function createSparkles(x, y) {
    for (let i = 0; i < 5; i++) {
        const sparkle = document.createElement('div');
        sparkle.className = 'sparkle';
        sparkle.innerHTML = '✨';
        sparkle.style.left = x + 'px';
        sparkle.style.top = y + 'px';
        document.body.appendChild(sparkle);
        
        setTimeout(() => sparkle.remove(), 600);
    }
}

// Dark Mode toggle
document.addEventListener('DOMContentLoaded', function() {
    const themeToggle = document.getElementById('themeToggle');
    const body = document.body;
    
    // Load theme preference
    if (localStorage.getItem('theme') === 'dark') {
        body.classList.add('dark-mode');
        themeToggle.innerHTML = '☀️';
    }
    
    themeToggle.addEventListener('click', () => {
        body.classList.toggle('dark-mode');
        const isDark = body.classList.contains('dark-mode');
        localStorage.setItem('theme', isDark ? 'dark' : 'light');
        themeToggle.innerHTML = isDark ? '☀️' : '🌙';
    });
});

// Drag and Drop functionality
document.addEventListener('DOMContentLoaded', function() {
    console.log('Trang web đã tải thành công!');
    
    const dragDropArea = document.getElementById('dragDropArea');
    const fileInput = document.getElementById('fileInput');
    const imageGallery = document.getElementById('imageGallery');
    const selectBtn = document.getElementById('selectBtn');
    const carouselContainer = document.getElementById('carouselContainer');
    const carouselDisplay = document.getElementById('carouselDisplay');
    const carouselIndicator = document.getElementById('carouselIndicator');
    const prevBtn = document.getElementById('prevBtn');
    const nextBtn = document.getElementById('nextBtn');
    const playPauseBtn = document.getElementById('playPauseBtn');
    const fullscreenModal = document.getElementById('fullscreenModal');
    const fullscreenImg = document.getElementById('fullscreenImg');
    const modalClose = document.getElementById('modalClose');
    const borderStyleInputs = document.querySelectorAll('input[name="borderStyle"]');
    
    let carouselIndex = 0;
    let isPlaying = false;
    let carouselTimer = null;
    let allImages = [];
    let imageTransforms = {};
    let currentBorderStyle = 'none';
    
    // Prevent default drag behaviors
    ['dragenter', 'dragover', 'dragleave', 'drop'].forEach(eventName => {
        dragDropArea.addEventListener(eventName, preventDefaults, false);
        document.body.addEventListener(eventName, preventDefaults, false);
    });
    
    function preventDefaults(e) {
        e.preventDefault();
        e.stopPropagation();
    }
    
    // Highlight drop area when items are dragged over it
    ['dragenter', 'dragover'].forEach(eventName => {
        dragDropArea.addEventListener(eventName, () => {
            dragDropArea.classList.add('dragover');
        }, false);
    });
    
    ['dragleave', 'drop'].forEach(eventName => {
        dragDropArea.addEventListener(eventName, () => {
            dragDropArea.classList.remove('dragover');
        }, false);
    });
    
    // Handle dropped files
    dragDropArea.addEventListener('drop', handleDrop, false);
    
    // Handle file selection from button
    selectBtn.addEventListener('click', () => {
        fileInput.click();
    });
    
    // Handle file input change
    fileInput.addEventListener('change', (e) => {
        const files = e.target.files;
        processFiles(files);
    });
    
    function handleDrop(e) {
        const dt = e.dataTransfer;
        const files = dt.files;
        processFiles(files);
    }
    
    function processFiles(files) {
        for (let file of files) {
            if (file.type.startsWith('image/')) {
                const reader = new FileReader();
                
                reader.onload = (e) => {
                    const imageData = e.target.result;
                    addImageToGallery(imageData);
                };
                
                reader.readAsDataURL(file);
            }
        }
    }
    
    function addImageToGallery(imageData) {
        const imageItem = document.createElement('div');
        imageItem.className = 'image-item';
        if (currentBorderStyle !== 'none') {
            imageItem.classList.add('border-' + currentBorderStyle);
        }
        imageItem.draggable = true;
        const imgId = 'img-' + Date.now() + '-' + Math.random();
        imageItem.dataset.imgId = imgId;
        
        const img = document.createElement('img');
        img.src = imageData;
        img.dataset.imgId = imgId;
        
        // Add sparkle effect on hover
        imageItem.addEventListener('mouseenter', (e) => {
            createSparkles(e.clientX, e.clientY);
        });
        
        // Double-click fullscreen
        img.addEventListener('dblclick', (e) => {
            fullscreenImg.src = imageData;
            fullscreenImg.style.transform = `rotate(${imageTransforms[imgId]?.rotate || 0}deg) scaleX(${imageTransforms[imgId]?.flipX ? -1 : 1})`;
            fullscreenModal.classList.add('active');
        });
        
        // Favorite button
        const favoriteBtn = document.createElement('button');
        favoriteBtn.className = 'favorite-btn';
        favoriteBtn.innerHTML = '♡';
        favoriteBtn.addEventListener('click', (e) => {
            e.stopPropagation();
            imageItem.classList.toggle('favorited');
            favoriteBtn.innerHTML = imageItem.classList.contains('favorited') ? '❤️' : '♡';
            saveImages();
        });
        
        // Image controls
        const imageControls = document.createElement('div');
        imageControls.className = 'image-controls';
        
        const rotateBtn = document.createElement('button');
        rotateBtn.innerHTML = '🔄';
        rotateBtn.title = 'Xoay';
        rotateBtn.addEventListener('click', (e) => {
            e.stopPropagation();
            if (!imageTransforms[imgId]) imageTransforms[imgId] = { rotate: 0, flipX: false, flipY: false };
            imageTransforms[imgId].rotate = (imageTransforms[imgId].rotate + 90) % 360;
            applyTransforms(img, imageTransforms[imgId]);
            saveImages();
        });
        
        const flipBtn = document.createElement('button');
        flipBtn.innerHTML = '↔️';
        flipBtn.title = 'Lật ngang';
        flipBtn.addEventListener('click', (e) => {
            e.stopPropagation();
            if (!imageTransforms[imgId]) imageTransforms[imgId] = { rotate: 0, flipX: false, flipY: false };
            imageTransforms[imgId].flipX = !imageTransforms[imgId].flipX;
            applyTransforms(img, imageTransforms[imgId]);
            saveImages();
        });
        
        const fullscreenBtn = document.createElement('button');
        fullscreenBtn.innerHTML = '🖥️';
        fullscreenBtn.title = 'Fullscreen';
        fullscreenBtn.addEventListener('click', (e) => {
            e.stopPropagation();
            fullscreenImg.src = imageData;
            fullscreenImg.style.transform = `rotate(${imageTransforms[imgId]?.rotate || 0}deg) scaleX(${imageTransforms[imgId]?.flipX ? -1 : 1})`;
            fullscreenModal.classList.add('active');
        });
        
        const deleteBtn = document.createElement('button');
        deleteBtn.className = 'delete-btn';
        deleteBtn.innerHTML = '✕';
        deleteBtn.addEventListener('click', (e) => {
            e.stopPropagation();
            imageItem.remove();
            delete imageTransforms[imgId];
            updateCarousel();
            saveImages();
        });
        
        imageControls.appendChild(rotateBtn);
        imageControls.appendChild(flipBtn);
        imageControls.appendChild(fullscreenBtn);
        
        imageItem.appendChild(img);
        imageItem.appendChild(favoriteBtn);
        imageItem.appendChild(imageControls);
        imageItem.appendChild(deleteBtn);
        imageGallery.appendChild(imageItem);
        
        // Make images draggable within the gallery
        makeImageDraggable(imageItem);
        
        // Update carousel
        updateCarousel();
        saveImages();
        
        // Trigger confetti effect
        createConfetti();
    }
    
    function applyTransforms(img, transforms) {
        const rotate = transforms.rotate || 0;
        const flipX = transforms.flipX ? -1 : 1;
        img.style.transform = `rotate(${rotate}deg) scaleX(${flipX})`;
    }
    
    let draggedElement = null;
    
    function makeImageDraggable(element) {
        element.addEventListener('dragstart', (e) => {
            draggedElement = element;
            element.style.opacity = '0.5';
        });
        
        element.addEventListener('dragend', (e) => {
            element.style.opacity = '1';
            draggedElement = null;
        });
        
        element.addEventListener('dragover', (e) => {
            e.preventDefault();
        });
        
        element.addEventListener('drop', (e) => {
            e.preventDefault();
            if (draggedElement && draggedElement !== element) {
                swapElements(draggedElement, element);
            }
        });
    }
    
    function swapElements(el1, el2) {
        const temp = document.createElement('div');
        el1.parentNode.insertBefore(temp, el1);
        el2.parentNode.insertBefore(el1, el2);
        temp.parentNode.insertBefore(el2, temp);
        temp.parentNode.removeChild(temp);
        updateCarousel();
    }
    
    // Carousel functions
    function updateCarousel() {
        const images = imageGallery.querySelectorAll('img');
        allImages = Array.from(images);
        
        if (allImages.length === 0) {
            carouselContainer.classList.remove('active');
            stopCarousel();
            return;
        }
        
        carouselContainer.classList.add('active');
        
        if (carouselIndex >= allImages.length) {
            carouselIndex = 0;
        }
        
        displayCarouselImage();
        updateIndicator();
    }
    
    function displayCarouselImage() {
        carouselDisplay.innerHTML = '';
        if (allImages[carouselIndex]) {
            const img = document.createElement('img');
            img.src = allImages[carouselIndex].src;
            carouselDisplay.appendChild(img);
            
            // Add bounce animation
            carouselDisplay.classList.remove('bounce-animation');
            void carouselDisplay.offsetWidth; // Trigger reflow
            carouselDisplay.classList.add('bounce-animation');
        }
    }
    
    function updateIndicator() {
        const total = allImages.length;
        carouselIndicator.textContent = `Hình ${carouselIndex + 1} / ${total}`;
    }
    
    function nextImage() {
        carouselIndex = (carouselIndex + 1) % allImages.length;
        displayCarouselImage();
        updateIndicator();
    }
    
    function prevImage() {
        carouselIndex = (carouselIndex - 1 + allImages.length) % allImages.length;
        displayCarouselImage();
        updateIndicator();
    }
    
    function startCarousel() {
        if (allImages.length === 0) return;
        isPlaying = true;
        playPauseBtn.innerHTML = '⏸️ Dừng';
        playPauseBtn.style.backgroundColor = '#FF6B6B';
        carouselTimer = setInterval(nextImage, 3000);
    }
    
    function stopCarousel() {
        isPlaying = false;
        playPauseBtn.innerHTML = '▶️ Phát';
        playPauseBtn.style.backgroundColor = '#4ECDC4';
        clearInterval(carouselTimer);
    }
    
    // Carousel button events
    prevBtn.addEventListener('click', () => {
        prevImage();
        if (isPlaying) {
            stopCarousel();
        }
    });
    
    nextBtn.addEventListener('click', () => {
        nextImage();
        if (isPlaying) {
            stopCarousel();
        }
    });
    
    playPauseBtn.addEventListener('click', () => {
        if (isPlaying) {
            stopCarousel();
        } else {
            startCarousel();
        }
    });
    
    // Fullscreen modal
    modalClose.addEventListener('click', () => {
        fullscreenModal.classList.remove('active');
    });
    
    fullscreenModal.addEventListener('click', (e) => {
        if (e.target === fullscreenModal) {
            fullscreenModal.classList.remove('active');
        }
    });
    
    // Save/Load images from localStorage
    function saveImages() {
        const images = [];
        imageGallery.querySelectorAll('.image-item').forEach(item => {
            const img = item.querySelector('img');
            const isFavorited = item.classList.contains('favorited');
            const transforms = imageTransforms[item.dataset.imgId] || { rotate: 0, flipX: false, flipY: false };
            images.push({
                src: img.src,
                favorited: isFavorited,
                transforms: transforms
            });
        });
        localStorage.setItem('galleryImages', JSON.stringify(images));
    }
    
    function loadImages() {
        const saved = localStorage.getItem('galleryImages');
        if (saved) {
            try {
                const images = JSON.parse(saved);
                images.forEach(imgData => {
                    const imageItem = document.createElement('div');
                    imageItem.className = 'image-item';
                    imageItem.draggable = true;
                    const imgId = 'img-' + Date.now() + '-' + Math.random();
                    imageItem.dataset.imgId = imgId;
                    
                    const img = document.createElement('img');
                    img.src = imgData.src;
                    img.dataset.imgId = imgId;
                    
                    if (imgData.transforms) {
                        imageTransforms[imgId] = imgData.transforms;
                        applyTransforms(img, imgData.transforms);
                    }
                    
                    // Favorite button
                    const favoriteBtn = document.createElement('button');
                    favoriteBtn.className = 'favorite-btn';
                    favoriteBtn.innerHTML = imgData.favorited ? '❤️' : '♡';
                    if (imgData.favorited) imageItem.classList.add('favorited');
                    favoriteBtn.addEventListener('click', (e) => {
                        e.stopPropagation();
                        imageItem.classList.toggle('favorited');
                        favoriteBtn.innerHTML = imageItem.classList.contains('favorited') ? '❤️' : '♡';
                        saveImages();
                    });
                    
                    // Image controls (same as addImageToGallery)
                    const imageControls = document.createElement('div');
                    imageControls.className = 'image-controls';
                    
                    const rotateBtn = document.createElement('button');
                    rotateBtn.innerHTML = '🔄';
                    rotateBtn.addEventListener('click', (e) => {
                        e.stopPropagation();
                        if (!imageTransforms[imgId]) imageTransforms[imgId] = { rotate: 0, flipX: false };
                        imageTransforms[imgId].rotate = (imageTransforms[imgId].rotate + 90) % 360;
                        applyTransforms(img, imageTransforms[imgId]);
                        saveImages();
                    });
                    
                    const flipBtn = document.createElement('button');
                    flipBtn.innerHTML = '↔️';
                    flipBtn.addEventListener('click', (e) => {
                        e.stopPropagation();
                        if (!imageTransforms[imgId]) imageTransforms[imgId] = { rotate: 0, flipX: false };
                        imageTransforms[imgId].flipX = !imageTransforms[imgId].flipX;
                        applyTransforms(img, imageTransforms[imgId]);
                        saveImages();
                    });
                    
                    const fullscreenBtn = document.createElement('button');
                    fullscreenBtn.innerHTML = '🖥️';
                    fullscreenBtn.addEventListener('click', (e) => {
                        e.stopPropagation();
                        fullscreenImg.src = imgData.src;
                        fullscreenImg.style.transform = `rotate(${imageTransforms[imgId]?.rotate || 0}deg) scaleX(${imageTransforms[imgId]?.flipX ? -1 : 1})`;
                        fullscreenModal.classList.add('active');
                    });
                    
                    const deleteBtn = document.createElement('button');
                    deleteBtn.className = 'delete-btn';
                    deleteBtn.innerHTML = '✕';
                    deleteBtn.addEventListener('click', (e) => {
                        e.stopPropagation();
                        imageItem.remove();
                        delete imageTransforms[imgId];
                        updateCarousel();
                        saveImages();
                    });
                    
                    imageControls.appendChild(rotateBtn);
                    imageControls.appendChild(flipBtn);
                    imageControls.appendChild(fullscreenBtn);
                    
                    imageItem.appendChild(img);
                    imageItem.appendChild(favoriteBtn);
                    imageItem.appendChild(imageControls);
                    imageItem.appendChild(deleteBtn);
                    imageGallery.appendChild(imageItem);
                    
                    makeImageDraggable(imageItem);
                });
                updateCarousel();
            } catch (e) {
                console.log('Error loading images:', e);
            }
        }
    }
    
    // Load images on page load
    loadImages();
    
    // Border style selector
    borderStyleInputs.forEach(input => {
        input.addEventListener('change', (e) => {
            currentBorderStyle = e.target.value;
            
            // Update all current images
            imageGallery.querySelectorAll('.image-item').forEach(item => {
                item.classList.remove('border-gold', 'border-neon', 'border-shadow');
                if (currentBorderStyle !== 'none') {
                    item.classList.add('border-' + currentBorderStyle);
                }
            });
            
            localStorage.setItem('borderStyle', currentBorderStyle);
        });
    });
    
    // Load border style preference
    const savedBorderStyle = localStorage.getItem('borderStyle');
    if (savedBorderStyle) {
        currentBorderStyle = savedBorderStyle;
        document.querySelector(`input[value="${savedBorderStyle}"]`).checked = true;
    }
});

function getAttributes() {
    let link = document.getElementById("somelink");

    let href = link.getAttribute("href");
    let hreflang = link.getAttribute("hreflang");
    let rel = link.getAttribute("rel");
    let target = link.getAttribute("target");

    alert(
        "href: " + href + "\n" +
        "hreflang: " + hreflang + "\n" +
        "rel: " + rel + "\n" +
        "target: " + target
    );
}

function insert_Row() {
    // Lấy bảng theo id
    let table = document.getElementById("sampleTable");

    // Tạo dòng mới ở cuối bảng
    let newRow = table.insertRow();

    // Tạo 2 ô mới trong dòng
    let cell1 = newRow.insertCell(0);
    let cell2 = newRow.insertCell(1);

    // Gán nội dung cho ô
    cell1.innerHTML = "New row cell1";
    cell2.innerHTML = "New row cell2";


}

function changeContent() {
    // Lấy bảng theo id
    let table = document.getElementById("myTable");

    // Lấy tất cả các ô (td) trong bảng
    let cells = table.getElementsByTagName("td");

    // Duyệt qua từng ô và thay đổi nội dung
    for (let i = 0; i < cells.length; i++) {
        cells[i].innerHTML = "Row in table";
    }
}

function createTable(rows, cols) {
    // Lấy bảng theo id
    let table = document.getElementById("myTable");

    // Xóa nội dung cũ (nếu có)
    table.innerHTML = "";

    // Tạo bảng mới với số dòng và số cột
    for (let i = 0; i < rows; i++) {
        let newRow = table.insertRow();
        for (let j = 0; j < cols; j++) {
            let newCell = newRow.insertCell();
            newCell.innerHTML = "Row " + (i+1) + " Col " + (j+1);
        }
    }
}

function removecolor() {
    // Lấy danh sách select
    let select = document.getElementById("colorSelect");

    // Lấy index của option đang được chọn
    let selectedIndex = select.selectedIndex;

    // Nếu có chọn option thì xóa
    if (selectedIndex !== -1) {
        select.remove(selectedIndex);
    }
}

function displayImage() {
    // Danh sách hình ảnh
    let images = [
        {
            url: "http://farm4.staticflickr.com/3691/11268502654_f28f05966c_m.jpg",
            width: "240",
            height: "160"
        },
        {
            url: "http://farm1.staticflickr.com/33/45336904_1aef569b30_n.jpg",
            width: "320",
            height: "195"
        },
        {
            url: "http://farm6.staticflickr.com/5211/5384592886_80a512e2c9.jpg",
            width: "500",
            height: "343"
        }
    ];

    // Chọn ngẫu nhiên một hình
    let randomIndex = Math.floor(Math.random() * images.length);
    let selectedImage = images[randomIndex];

    // Hiển thị hình
    let imgTag = document.getElementById("myImage");
    imgTag.src = selectedImage.url;
    imgTag.width = selectedImage.width;
    imgTag.height = selectedImage.height;
}

function showWindowSize() {
    let width = window.innerWidth;
    let height = window.innerHeight;
    document.getElementById("sizeInfo").innerText = 
        "Chiều rộng: " + width + "px, Chiều cao: " + height + "px";
}

// Gọi hàm khi load trang
showWindowSize();

// Gọi lại hàm mỗi khi resize cửa sổ
window.onresize = showWindowSize;




const express = require("express");
const fetch = require("node-fetch");
const app = express();

app.get("/api", async (req, res) => {
  const response = await fetch("http://hipsterjesus.com/api/?type=hipster-centric&paras=3");
  const data = await response.json();
  res.json(data);
});

app.listen(3000, () => console.log("Server chạy ở http://localhost:3000"));

fetch("https://cors-anywhere.herokuapp.com/http://hipsterjesus.com/api/?type=hipster-centric&paras=3")
  .then(res => res.json())
  .then(data => {
    document.getElementById("ajax").innerText = data.text;
  });

  function fetch_api() {
    fetch("http://localhost:3000/api")
        .then(res => res.json())
        .then(data => {
            document.getElementById("ajax").innerText = data.text;
        })
        .catch(err => console.error("Có lỗi xảy ra:", err));
}