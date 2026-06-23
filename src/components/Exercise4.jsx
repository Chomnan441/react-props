import React from "react";

// 1. Component หลาน (ตัวในสุด) ทำหน้าที่แสดงผลชื่อที่ส่งมาทาง Props
function DisplayName(props) {
  return <div>Name: {props.name}</div>;
}

// 2. Component ลูก (ตัวกลาง) รับ Props มาจากพ่อ แล้วส่งต่อให้หลาน
function UserProfile(props) {
  return (
    <div>
      <DisplayName name={props.name} />
    </div>
  );
}

// 3. Component หลัก (ตัวพ่อ) ส่งข้อมูลตั้งต้นลงไป
function Exercise4() {
  return (
    <div>
      {/* ส่งชื่อ "John" ลงไปตามที่ Test ต้องการตรวจจับข้อความ */}
      <UserProfile name="John" />
    </div>
  );
}

export default Exercise4;