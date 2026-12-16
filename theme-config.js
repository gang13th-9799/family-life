/* ===== ตั้งค่าธีมสีของเว็บ Family Life (สำหรับแอดมิน) =====
   แก้ไฟล์นี้ไฟล์เดียว แล้วอัปโหลดขึ้นเว็บ ทุกคนจะเห็นธีมใหม่

   ธีมที่มี: "gold" ทอง, "blue" น้ำเงิน, "emerald" เขียวมรกต,
            "orange" ส้ม, "red" แดง Family Life, "christmas" คริสต์มาส
            พาสเทล: "peach" พีช, "lavender" ลาเวนเดอร์, "sakura" ชมพู

   defaultTheme  = ธีมปกติของเว็บ ใส่ชื่อธีมด้านบน เช่น "gold"
                   หรือวางค่าที่คัดลอกจากปุ่มตั้งค่า (เฟือง มุมขวาบน) > "คัดลอกค่าสี"
                   เช่น defaultTheme: {"primary":"#2050b0", "primary2":"#e0343a",
                        "secondary":"#f5a623", "secondary2":"#2e9e4f", "secondary3":"#3fa9f5", ...},
                   primary / primary2 = สีหลัก 1-2, secondary / secondary2 / secondary3 = สีรอง 1-3
                   highlight / result / emphasis = สีเน้น 3 สี
   events        = ธีมตามโอกาส (theme ใส่ชื่อธีม หรือค่าที่คัดลอกมาก็ได้)
                   ใส่วันเริ่ม-วันจบเป็น "เดือน-วัน" (MM-DD)
                   ช่วงที่อยู่ในวันนั้น ทุกคนจะเห็นธีมนี้ก่อน (ยังกดเปลี่ยนเองได้)
   showEventThemesInPicker = true  ให้ธีมตามโอกาสอยู่ในปุ่มเลือกสีตลอดปี
                             false แสดงเฉพาะช่วงที่ตั้งไว้
*/
window.FL_THEME = {
  defaultTheme: {"primary":"#6cc4f0", "primary2":"#ffb86b", "secondary":"#5fd0b8", "secondary2":"#ff9a7a", "secondary3":"#ffd166", "highlight":"#ffd84a", "result":"#1e9e5a", "emphasis":"#d32f2f", "background":"white"},
  events: [
    { name: "คริสต์มาส", theme: "christmas", from: "12-20", to: "12-31" }
  ],
  showEventThemesInPicker: true
};
