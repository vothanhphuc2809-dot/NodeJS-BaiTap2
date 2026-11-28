
const http = require('http');

// Khai báo địa chỉ và cổng server
const hostname = '127.0.0.1';
const port = 3000;

// Tạo HTTP Server
const server = http.createServer((req, res) => {

    // Thiết lập trạng thái và kiểu nội dung trả về
    res.writeHead(200, {
        'Content-Type': 'text/html; charset=utf-8'
    });

    // Nội dung HTML hiển thị trên trình duyệt
    res.end(`
        <!DOCTYPE html>
        <html lang="vi">
        <head>
            <meta charset="UTF-8">
            <title>Thông tin sinh viên</title>
        </head>
        <body>
            <h1>THÔNG TIN SINH VIÊN</h1>
            <p>Họ và tên:VÕ THÀNH PHÚC</p>
            <p>Mã sinh viên:CDCNTT18A22</p>
        </body>
        </html>
    `);
});

// Khởi chạy server tại cổng 3000
server.listen(port, hostname, () => {
    console.log(`Server đang chạy tại http://${hostname}:${port}`);
});
