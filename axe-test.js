const puppeteer = require('puppeteer');
const { AxePuppeteer } = require('@axe-core/puppeteer');
const fs = require('fs');

(async () => {
    console.log('====================================================');
    console.log('🚀 KHỞI ĐỘNG HỆ THỐNG KIỂM THỬ TỰ ĐỘNG ACCESSIBILITY');
    console.log('====================================================');
    
    // 1. Khởi tạo trình duyệt ẩn (Headless Browser)
    const browser = await puppeteer.launch({ headless: "new" });
    const page = await browser.newPage();

    // 2. Thiết lập đường dẫn tới giao diện cần test (Sửa lại port nếu cần)
    const testUrl = 'http://127.0.0.1:5500/index.html'; 
    console.log(`\n🌐 Đang truy cập môi trường test: ${testUrl}`);
    
    try {
        await page.goto(testUrl, { waitUntil: 'networkidle2' });
        console.log('✅ Truy cập thành công. Cây DOM đã sẵn sàng.');

        // 3. Tiêm động cơ Axe-core vào trang để rà soát
        console.log('\n🔍 Đang tiêm động cơ Axe-core và đối chiếu tiêu chuẩn WCAG 2.1 AA...');
        const results = await new AxePuppeteer(page)
            .withTags(['wcag2a', 'wcag2aa']) // Chỉ lấy chuẩn A và AA
            .analyze();

        console.log(`\n❌ Quá trình quét hoàn tất! Phát hiện: ${results.violations.length} nhóm mã lỗi vi phạm.`);

        // 4. Trích xuất và lưu báo cáo ra file JSON
        const reportFile = 'accessibility-report.json';
        fs.writeFileSync(reportFile, JSON.stringify(results.violations, null, 2));
        console.log(`📄 Đã xuất báo cáo kỹ thuật chi tiết ra file: ${reportFile}`);

    } catch (error) {
        console.error('⚠️ Lỗi kết nối: Vui lòng đảm bảo bạn đã bật Live Server (127.0.0.1:5500) cho file index.html');
    }

    // 5. Đóng trình duyệt
    await browser.close();
    console.log('\n🛑 Kết thúc phiên kiểm thử.');
})();