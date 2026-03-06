document.addEventListener('DOMContentLoaded', () => {
    const dateInp = document.getElementById('ngayGiaiNgan');
    if(dateInp) dateInp.valueAsDate = new Date();
    capNhatSoTienVay();
});

// --- ACCOUNT LOGIC ---
function dangKy() {
    const u = document.getElementById('regUser').value;
    const p = document.getElementById('regPass').value;
    if(!u || !p) return alert("Vui lòng điền đủ!");

    let users = JSON.parse(localStorage.getItem('users')) || [];
    users.push({user: u, pass: p});
    localStorage.setItem('users', JSON.stringify(users));
    alert("Đăng ký thành công!");
    window.location.href = "login.html";
}

function dangNhap() {
    const u = document.getElementById('loginUser').value;
    const p = document.getElementById('loginPass').value;
    let users = JSON.parse(localStorage.getItem('users')) || [];

    if(users.find(x => x.user === u && x.pass === p)) {
        sessionStorage.setItem('isLogged', 'true');
        window.location.href = "index.html";
    } else {
        alert("Sai tài khoản!");
    }
}

function dangXuat() {
    sessionStorage.clear();
    window.location.href = "login.html";
}

// --- CALCULATION LOGIC ---
function capNhatSoTienVay() {
    const taiSan = parseFloat(document.getElementById('giaTriTaiSan').value) || 0;
    const tyLe = document.getElementById('sliderTyLe').value;
    const soTienVay = (taiSan * tyLe) / 100;

    document.getElementById('labelTyLe').innerText = tyLe;
    document.getElementById('displaySoTienVay').innerText = Math.round(soTienVay).toLocaleString() + " VNĐ";
    document.getElementById('soTienVay').value = soTienVay;
}

function tinhToan() {
    const gocBanDau = parseFloat(document.getElementById('soTienVay').value);
    const thoiGian = parseInt(document.getElementById('thoiGianVay').value);
    const laiNam = parseFloat(document.getElementById('laiSuat').value) / 100;
    const hinhThuc = document.getElementById('hinhThuc').value;
    const ngayDau = new Date(document.getElementById('ngayGiaiNgan').value);

    const laiThang = laiNam / 12;
    const gocHangThang = gocBanDau / thoiGian;
    let html = "";
    let tongLai = 0;

    for (let i = 1; i <= thoiGian; i++) {
        let ngayTra = new Date(ngayDau);
        ngayTra.setMonth(ngayDau.getMonth() + i);
        
        let lai = 0;
        if (hinhThuc === "giamDan") {
            let gocConLai = gocBanDau - (gocHangThang * (i - 1));
            lai = gocConLai * laiThang;
        } else {
            lai = (gocBanDau * laiNam) / 12;
        }

        let tongKy = gocHangThang + lai;
        tongLai += lai;

        html += `<tr>
            <td><b>Kỳ ${i}</b><br><small>${ngayTra.toLocaleDateString('vi-VN')}</small></td>
            <td>${Math.round(gocHangThang).toLocaleString()}</td>
            <td>${Math.round(lai).toLocaleString()}</td>
            <td style="color:var(--primary); font-weight:bold">${Math.round(tongKy).toLocaleString()}</td>
        </tr>`;
    }

    document.getElementById('tableBody').innerHTML = html;
    document.getElementById('summaryLai').innerText = Math.round(tongLai).toLocaleString() + " VNĐ";
    document.getElementById('summaryTong').innerText = Math.round(gocBanDau + tongLai).toLocaleString() + " VNĐ";
}