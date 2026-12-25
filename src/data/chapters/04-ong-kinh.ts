import type { Chapter } from '../types.ts'

export const chapter4: Chapter = {
  number: 4,
  title: 'Ống kính, tiêu cự và hệ số crop 1.6x',
  description: 'Hiểu các con số in trên ống kính, và biết khi nào ống kit thật sự không còn đủ.',
  lessons: [
    {
      slug: 'tieu-cu-crop',
      title: 'Tiêu cự và hệ số crop 1.6x',
      navTitle: 'Tiêu cự và crop',
      summary: 'Con số mm trên vòng zoom cho biết khung hình rộng hay hẹp, và ảnh hưởng tới cả gương mặt người trong ảnh.',
      sections: [
        {
          id: 'tieu-cu',
          title: 'Tiêu cự là độ rộng của khung hình',
          blocks: [
            {
              type: 'p',
              text: '[[focal-length|Tiêu cự]] tính bằng mm. Số nhỏ thì nhìn rộng, lấy được nhiều cảnh. Số lớn thì nhìn hẹp, kéo chủ thể lại gần.',
            },
            {
              type: 'figure',
              id: 'focal-length',
              caption: 'Đứng yên một chỗ, mỗi khung là phần cảnh mà Kiss X6i ghi được ở tiêu cự đó.',
            },
            {
              type: 'table',
              head: ['Tiêu cự', 'Tương đương Full-frame', 'Cảm giác', 'Hay dùng để chụp'],
              rows: [
                ['`18mm`', '29mm', 'Rộng', 'Phong cảnh, cả căn phòng, nhóm đông'],
                ['`24mm`', '38mm', 'Hơi rộng', 'Đường phố, du lịch, quán cà phê'],
                ['`35mm`', '56mm', 'Gần giống mắt nhìn', 'Đời thường, món ăn, người và bối cảnh'],
                ['`50mm`', '80mm', 'Hơi gần', 'Chân dung nửa người'],
                ['`55mm`', '88mm', 'Gần', 'Chân dung, chi tiết'],
                ['`85mm`', '136mm', 'Rất gần', 'Chân dung cận mặt, sân khấu (ống kit không có)'],
              ],
            },
          ],
        },
        {
          id: 'he-so-crop',
          title: 'Hệ số crop 1.6x nói đơn giản',
          blocks: [
            {
              type: 'p',
              text: 'Cảm biến [[aps-c|APS-C]] của Kiss X6i nhỏ hơn cảm biến [[full-frame|Full-frame]]. Cùng một ống kính, máy của bạn chỉ thu được phần giữa của hình, nên trông như đã zoom thêm.',
            },
            {
              type: 'figure',
              id: 'crop',
              caption: 'Khung ngoài là Full-frame, khung trong là phần Kiss X6i ghi lại với cùng một ống kính.',
            },
            {
              type: 'callout',
              kind: 'remember',
              title: 'Góc nhìn tương đương = tiêu cự x 1.6',
              text: [
                'Ống 50mm trên Kiss X6i nhìn hẹp như ống 80mm trên máy Full-frame. Bản thân ống kính vẫn là 50mm, chỉ có [[crop-factor|phần hình bị cắt]] là khác.',
              ],
            },
            {
              type: 'p',
              text: 'Bạn cần con số này trong đúng hai việc: đọc bài hướng dẫn viết cho máy Full-frame, và tính [tốc độ chống rung tay](toc-do-man-trap#quy-tac-chong-rung). Còn lại cứ nhìn qua ống ngắm mà bố cục.',
            },
          ],
        },
        {
          id: 'meo-mat',
          title: 'Vì sao 18mm làm méo mặt',
          blocks: [
            {
              type: 'p',
              text: 'Ở 18mm, muốn mặt người đầy khung bạn phải đứng rất sát. Khi đó mũi gần ống kính hơn tai nhiều lần nên trông to bất thường. Đó là [[perspective|méo phối cảnh]], do khoảng cách chứ không phải lỗi ống kính.',
            },
            {
              type: 'callout',
              kind: 'tip',
              title: 'Lùi lại rồi zoom vào',
              text: ['Chụp người thì đứng cách ít nhất 1.5 đến 2m và zoom 50–55mm. Mặt sẽ thon và đúng tỉ lệ.'],
            },
            {
              type: 'callout',
              kind: 'warning',
              title: 'Chụp nhóm ở 18mm: đừng để ai đứng sát mép',
              text: ['Người ở mép khung góc rộng bị kéo giãn ngang. Chừa khoảng trống hai bên hoặc zoom lên khoảng 24–35mm rồi lùi xa hơn.'],
            },
          ],
        },
      ],
    },
    {
      slug: 'ong-hai-khau',
      title: 'Ống hai khẩu: vì sao zoom lên thì F bị khóa ở 5.6',
      navTitle: 'Ống hai khẩu F3.5–5.6',
      summary: 'Bạn để F3.5, xoay zoom, máy tự nhảy sang F5.6. Máy không hỏng, đây là cách ống kit được thiết kế.',
      sections: [
        {
          id: 'doc-ten-ong-kinh',
          title: 'Đọc tên ống kính',
          blocks: [
            {
              type: 'p',
              text: 'Quanh mặt trước ống kính in dòng `EF-S 18-55mm 1:3.5-5.6 IS II`. Mỗi phần có nghĩa riêng:',
            },
            {
              type: 'table',
              head: ['Ký hiệu', 'Nghĩa là'],
              rows: [
                ['`EF-S`', 'Ngàm dành riêng cho máy Canon cảm biến [[aps-c|APS-C]]. Lắp theo chấm vuông trắng.'],
                ['`18-55mm`', 'Dải tiêu cự, từ rộng tới gần'],
                ['`1:3.5-5.6`', 'Khẩu lớn nhất là `F3.5` ở 18mm và `F5.6` ở 55mm'],
                ['`IS`', 'Có [[stabilizer|chống rung]]'],
                ['`II`', 'Phiên bản thứ hai'],
              ],
            },
          ],
        },
        {
          id: 'vi-sao',
          title: 'Vì sao khẩu bị khóa khi zoom',
          blocks: [
            {
              type: 'p',
              text: 'Số F bằng tiêu cự chia cho đường kính lỗ mở. Ở 18mm, `F3.5` chỉ cần lỗ khoảng 5mm. Ở 55mm, muốn giữ `F3.5` thì lỗ phải rộng gần 16mm.',
            },
            {
              type: 'p',
              text: 'Ống kit nhỏ, nhẹ và rẻ nên chỉ mở được gần 10mm ở đầu 55mm, tức `F5.6`. Ống zoom giữ được khẩu lớn suốt dải như 17-55mm `F2.8` có tồn tại, nhưng to, nặng và đắt hơn nhiều.',
            },
            {
              type: 'figure',
              id: 'variable-aperture',
              caption: 'Khẩu lớn nhất của ống 18-55mm IS II theo từng đoạn zoom.',
            },
            {
              type: 'table',
              head: ['Đoạn zoom', 'Khẩu lớn nhất', 'Ánh sáng so với 18mm'],
              rows: [
                ['18–23mm', '`F3.5`', '100%'],
                ['24–28mm', '`F4`', 'khoảng 77%'],
                ['29–38mm', '`F4.5`', 'khoảng 60%'],
                ['39–46mm', '`F5`', 'khoảng 49%'],
                ['47–55mm', '`F5.6`', 'khoảng 39%'],
              ],
              caption: 'Các đoạn zoom theo số đo của The Digital Picture. Canon chỉ công bố hai đầu F3.5 và F5.6.',
            },
          ],
        },
        {
          id: 'he-qua',
          title: 'Điều này ảnh hưởng gì khi chụp',
          blocks: [
            {
              type: 'ul',
              items: [
                '**Trong nhà tối:** zoom về 18–24mm rồi bước lại gần. Bạn được nhiều sáng gấp hơn hai lần so với đứng xa zoom 55mm.',
                '**Chân dung:** vẫn dùng 55mm `F5.6`, vì tiêu cự dài xóa phông tốt hơn dù khẩu nhỏ hơn.',
                '**Chế độ `M`:** đặt `F3.5` ở 18mm rồi zoom, máy tự khép về `F5.6` nên ảnh tối đi hơn 1 stop. Để `F5.6` ngay từ đầu nếu bạn sẽ zoom qua lại.',
              ],
            },
            {
              type: 'callout',
              kind: 'tradeoff',
              title: 'Một ống làm được nhiều việc, đổi lại là thiếu sáng',
              text: ['Ống kit linh hoạt và nhẹ. Cái giá là [[variable-aperture|khẩu nhỏ dần khi zoom]], nên trong nhà bạn phải dựa vào ISO nhiều hơn.'],
            },
          ],
        },
      ],
    },
    {
      slug: 'zoom-hay-fix',
      title: 'Zoom 18-55mm hay fix 50mm: khi nào nên nâng cấp',
      navTitle: 'Ống zoom và ống fix',
      summary: 'Ống fix 50mm f/1.8 là món mua thêm phổ biến nhất. Nó giỏi hai việc, và bất tiện ở một việc.',
      sections: [
        {
          id: 'so-sanh',
          title: 'So sánh trực tiếp',
          blocks: [
            {
              type: 'table',
              head: ['', 'Kit 18-55mm f/3.5-5.6 IS II', 'Canon EF 50mm f/1.8 STM'],
              rows: [
                ['Loại', '[[zoom-lens|Zoom]]', '[[prime-lens|Fix]], không zoom được'],
                ['Góc nhìn trên Kiss X6i', 'Từ 29mm đến 88mm tương đương', 'Cố định 80mm tương đương'],
                ['Khẩu lớn nhất ở 50mm', '`F5.6`', '`F1.8`'],
                ['Thu sáng ở 50mm', 'Mốc so sánh', 'Nhiều hơn gần 10 lần'],
                ['Xóa phông', 'Vừa phải, cần xếp đặt', 'Mạnh, dễ đạt được'],
                ['Chống rung IS', 'Có', 'Không'],
                ['Chụp trong phòng hẹp', 'Tốt ở 18mm', 'Khó, phải lùi xa'],
                ['Hợp nhất với', 'Du lịch, gia đình, học nghề', 'Chân dung, thiếu sáng, chi tiết'],
              ],
            },
          ],
        },
        {
          id: 'loi-ich-f18',
          title: 'Gần 10 lần ánh sáng nghĩa là gì',
          blocks: [
            {
              type: 'p',
              text: 'Trong cùng một căn phòng, ở 50mm và `1/100`, ống kit `F5.6` cần ISO 3200 thì ống fix `F1.8` chỉ cần khoảng ISO 400 là dư. Ảnh từ [[noise|rỗ rõ]] thành sạch.',
            },
            {
              type: 'callout',
              kind: 'tradeoff',
              title: 'Mở F1.8 thì rất dễ lệch nét',
              text: [
                'Chụp cận mặt ở `F1.8`, [[depth-of-field|vùng nét]] chỉ dày cỡ một hai centimet: nét mắt trái, mờ mắt phải. Mới dùng thì nên bắt đầu ở `F2.8`.',
              ],
            },
          ],
        },
        {
          id: 'khi-nao-nang-cap',
          title: 'Khi nào nên mua',
          blocks: [
            {
              type: 'table',
              head: ['Nên mua ống 50mm nếu', 'Khoan mua nếu'],
              rows: [
                ['Bạn hay chụp chân dung và thấy phông chưa đủ mờ', 'Bạn chủ yếu chụp phong cảnh hoặc nhóm đông'],
                ['Bạn thường xuyên phải lên ISO 3200 trong nhà', 'Ảnh mờ vì rung tay hoặc sai điểm nét'],
                ['Xem lại thấy đa số ảnh chụp ở 50–55mm', 'Phòng bạn chụp hẹp dưới 3m'],
              ],
            },
            {
              type: 'callout',
              kind: 'tip',
              title: 'Thử trước khi mua, không tốn đồng nào',
              text: [
                'Zoom ống kit lên 50mm và không động vào vòng zoom suốt một ngày. Nếu bạn thấy ổn với việc phải bước tới bước lui, ống fix 50mm hợp với bạn.',
                'Nếu thấy chật quá, xem thử ống Canon EF-S 24mm f/2.8 STM. Góc nhìn của nó dễ dùng trong nhà hơn.',
              ],
            },
          ],
        },
      ],
    },
  ],
}
