# ♿ Automated Accessibility Testing Script (WCAG 2.1 AA)

**Dự án:** Đánh giá và Tái cấu trúc khả năng tiếp cận (Accessibility) cho giao diện thương mại điện tử Booksaw Template.  
**Thực hiện bởi:** Nguyễn Phú Thọ  
**Học phần:** Đảm bảo chất lượng và Kiểm thử phần mềm  

## 📖 Tổng quan
Kho lưu trữ này chứa mã nguồn kịch bản kiểm thử tự động (Automated Test Script) được xây dựng bằng **Node.js**. Kịch bản sử dụng thư viện **Puppeteer** để giả lập môi trường trình duyệt không giao diện (Headless Browser) và tiêm động cơ **Axe-core** vào hệ thống cây đối tượng tài liệu (DOM) nhằm rà soát và phát hiện các lỗ hổng vi phạm tiêu chuẩn **WCAG 2.1 (cấp độ AA)**.

## 🛠 Công nghệ sử dụng
* **Runtime Environment:** Node.js
* **Automation Framework:** Puppeteer (Google)
* **Accessibility Engine:** @axe-core/puppeteer (Deque Systems)

## 🚀 Hướng dẫn khởi chạy kịch bản

**Bước 1: Cài đặt thư viện** Mở Terminal tại thư mục dự án và chạy lệnh:
```bash
npm install