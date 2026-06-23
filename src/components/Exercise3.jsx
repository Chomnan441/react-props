import React from "react";

// 1. สร้าง Component ย่อยที่เปลี่ยนมารับเนื้อหาผ่าน props.children
function PostCard(props) {
  return (
    <div>
      <h2>Title: {props.title}</h2>
      <img src={props.src} alt="Dog" />
      
      {/* เรียกใช้ props.children ตรงนี้เพื่อแสดงผลเนื้อหาที่ถูกส่งมาตรงกลางแท็ก */}
      <p>Content: {props.children}</p>
      
      <p>Author: {props.author}</p>
    </div>
  );
}

// 2. Component หลักสำหรับนำไป Render ออกหน้าจอ
function Exercise3() {
  const sharedContent = "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Praesent vehicula sollicitudin elit. Sed justo leo, consequat ac tortor a, aliquet ultricies nisi. Vestibulum in volutpat lorem";

  return (
    <div>
      {/* การ์ดใบที่ 1: ส่งข้อความครอบไว้ตรงกลางแท็กเพื่อให้กลายเป็น props.children */}
      <PostCard title="My Lovely Dog" src="https://placedog.net/500" author="John">
        {sharedContent}
      </PostCard>

      {/* การ์ดใบที่ 2: ของ James */}
      <PostCard title="Hello Hoomannnn :D" src="https://placedog.net/500/300" author="James">
        {sharedContent}
      </PostCard>
    </div>
  );
}

export default Exercise3;