# Sổ tay chụp ảnh Canon Kiss X6i

Trang tài liệu tiếng Việt cho người mới học chụp ảnh, lấy Canon EOS Kiss X6i (650D) và ống kit EF-S 18-55mm f/3.5-5.6 IS II làm chuẩn. Không cần backend.

## Chạy

```
npm install
npm run dev       # http://localhost:5173
npm run build     # kiểm tra kiểu, kiểm tra nội dung, rồi xuất ra dist/
npm run preview   # xem thử bản build
```

Thư mục `dist/` đặt được lên mọi hosting tĩnh, kể cả trong thư mục con.

## Sửa nội dung

| Muốn | Sửa ở |
| --- | --- |
| Thêm hoặc sửa bài | `src/data/chapters/*.ts` |
| Thêm chương, đổi thứ tự | `src/data/docsData.ts` |
| Thêm thuật ngữ | `src/data/glossaryData.ts` |
| Thêm hình minh họa | `src/components/figures/` và `FigureId` trong `src/data/types.ts` |

Mục lục, tìm kiếm, nút Bài trước / Bài tiếp theo đều tự sinh từ dữ liệu.

Đánh dấu trong câu:

```
[[iso|độ nhạy sáng]]        thuật ngữ bấm được
**chữ đậm**
`Av +/-`                    nút, menu, giá trị trên máy
[xem bài ISO](iso#muc-iso)  liên kết tới bài và mục
```

`npm run check:content` báo lỗi nếu thuật ngữ hoặc liên kết trỏ sai, id bị trùng, hay bảng lệch cột.

## Nguồn thông số

- Sách hướng dẫn Canon EOS 650D: nút, menu, cảnh báo nhấp nháy, tầm flash, tốc độ đồng bộ.
- The Digital Picture: khẩu lớn nhất của ống 18-55mm IS II theo từng đoạn zoom.
- Mức ISO dùng được và bộ thông số gợi ý là kinh nghiệm chung, không phải số liệu của Canon.
