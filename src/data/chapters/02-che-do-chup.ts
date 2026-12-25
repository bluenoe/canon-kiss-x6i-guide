import type { Chapter } from '../types.ts'

export const chapter2: Chapter = {
  number: 2,
  title: 'Các chế độ chụp trên bánh xe',
  description: 'Mỗi chế độ là một cách chia việc giữa bạn và máy. Chọn đúng thì phần còn lại nhẹ hẳn.',
  lessons: [
    {
      slug: 'che-do-tu-dong',
      title: 'A+ và Flash Off: máy lo tất cả',
      navTitle: 'A+ và Flash Off',
      summary: 'Hai chế độ tự động hoàn toàn. Khác nhau đúng một điểm: có cho flash bật hay không.',
      sections: [
        {
          id: 'ai-lo-viec-gi',
          title: 'Ai lo việc gì ở từng chế độ',
          blocks: [
            {
              type: 'figure',
              id: 'mode-dial',
              caption: 'Sáu vị trí cần nhớ trên Mode Dial của Kiss X6i. Các chế độ cảnh khác được lược bỏ.',
            },
            {
              type: 'table',
              head: ['Chế độ', 'Khẩu độ', 'Tốc độ', 'ISO', 'Flash tự bật'],
              rows: [
                ['`A+`', 'Máy', 'Máy', 'Máy', 'Có, khi tối'],
                ['Flash Off', 'Máy', 'Máy', 'Máy', 'Không bao giờ'],
                ['`P`', 'Máy', 'Máy', '**Bạn** hoặc Auto', 'Không'],
                ['`Tv`', 'Máy', '**Bạn**', '**Bạn** hoặc Auto', 'Không'],
                ['`Av`', '**Bạn**', 'Máy', '**Bạn** hoặc Auto', 'Không'],
                ['`M`', '**Bạn**', '**Bạn**', '**Bạn** hoặc Auto', 'Không'],
              ],
            },
            {
              type: 'p',
              text: 'Trên bánh xe còn có `CA`, chân dung, phong cảnh, cận cảnh, thể thao và vài chế độ đêm. Chúng đều là biến thể tự động, dùng vui được nhưng không dạy bạn nhiều. Tài liệu này tập trung vào sáu chế độ trong bảng.',
            },
          ],
        },
        {
          id: 'a-plus',
          title: 'A+ (ô xanh lá)',
          blocks: [
            {
              type: 'p',
              text: '[[a-plus|Scene Intelligent Auto]] nhận diện khung cảnh rồi tự chọn mọi thứ. Trời tối hoặc ngược sáng thì [[built-in-flash|flash cóc]] tự bật lên.',
            },
            {
              type: 'ul',
              items: [
                '**Hợp khi:** nhờ người khác chụp hộ, cần chụp ngay không kịp nghĩ, ngày đầu cầm máy.',
                '**Không hợp khi:** muốn xóa phông theo ý mình, chụp trong bảo tàng, chụp vật di chuyển nhanh.',
              ],
            },
            {
              type: 'callout',
              kind: 'tradeoff',
              title: 'Dễ dùng, đổi lại bạn mất quyền quyết định',
              text: [
                'Ở `A+` bạn không chỉnh được ISO, không [[exposure-compensation|bù trừ sáng]], không chọn được điểm lấy nét. Máy thường nét vào vật gần nhất, đôi khi là cái cốc phía trước chứ không phải người phía sau.',
              ],
            },
          ],
        },
        {
          id: 'flash-off',
          title: 'Flash Off (tia sét gạch chéo)',
          blocks: [
            {
              type: 'p',
              text: '[[flash-off|Flash Off]] hoạt động như `A+` nhưng khóa đèn. Dùng ở bảo tàng, nhà thờ, buổi biểu diễn hay lúc em bé ngủ.',
            },
            {
              type: 'callout',
              kind: 'warning',
              title: 'Coi chừng rung tay',
              text: [
                'Không có flash, máy phải kéo dài thời gian mở màn trập để đủ sáng. Nếu tốc độ trong ống ngắm nhấp nháy, nghĩa là nó đã quá chậm để cầm tay.',
                'Hãy tì khuỷu tay lên bàn, tựa vai vào tường, bật `STABILIZER` và zoom về 18mm. Đọc thêm về [[camera-shake|rung tay]].',
              ],
            },
          ],
        },
      ],
    },
    {
      slug: 'che-do-p-av',
      title: 'P và Av: bắt đầu tự quyết định',
      navTitle: 'P và Av',
      summary: '`P` là bước đệm rời khỏi `A+`. `Av` là chế độ nên dùng cho phần lớn thời gian khi mới học.',
      sections: [
        {
          id: 'che-do-p',
          title: 'P: tự động nhưng nghe lời',
          blocks: [
            {
              type: 'p',
              text: 'Ở [[p-mode|P]], máy chọn cặp khẩu độ và tốc độ. Bạn chỉnh được [[iso|ISO]], bù trừ sáng, màu và điểm lấy nét. Flash chỉ bật khi bạn nhấn nút tia sét.',
            },
            {
              type: 'ul',
              items: [
                'Xoay `Main Dial` để đổi sang cặp khẩu độ và tốc độ khác mà ảnh vẫn sáng như cũ.',
                'Giữ `Av +/-` và xoay để ảnh sáng lên hoặc tối đi.',
                'Nhấn `ISO` để tự đặt độ nhạy sáng.',
              ],
            },
            {
              type: 'callout',
              kind: 'tip',
              title: 'Dùng P trong tuần đầu tiên',
              text: ['Để `P` cùng `ISO AUTO` trần 1600. Mỗi lần chụp, đọc xem máy chọn số F và tốc độ bao nhiêu. Bạn sẽ quen con số trước khi phải tự chọn.'],
            },
          ],
        },
        {
          id: 'che-do-av',
          title: 'Av: chế độ khuyên dùng nhất',
          blocks: [
            {
              type: 'p',
              text: 'Ở [[av-mode|Av]], bạn chọn số F, máy tính tốc độ. Chỉ phải nghĩ về một con số, mà con số đó lại quyết định phông mờ hay nét, thứ dễ thấy nhất trên ảnh.',
            },
            {
              type: 'steps',
              items: [
                'Xoay `Mode Dial` về `Av`.',
                'Xoay `Main Dial`: sang trái số F nhỏ lại, sang phải lớn lên.',
                'Nhấn nửa cò và **đọc tốc độ** máy vừa chọn.',
                'Tốc độ chậm hơn mức an toàn thì mở khẩu to hơn hoặc tăng ISO.',
              ],
            },
            {
              type: 'table',
              head: ['Bạn muốn', 'Xoay về', 'Ghi chú'],
              rows: [
                ['Xóa phông', 'Số F nhỏ nhất ống cho phép', 'Ở 55mm là `F5.6`'],
                ['Ảnh nét đều, ảnh phong cảnh', '`F8` đến `F11`', 'Cần đủ sáng'],
                ['Chụp trong nhà', 'Số F nhỏ nhất', 'Zoom về 18mm để được `F3.5`'],
              ],
            },
          ],
        },
        {
          id: 'so-nhap-nhay',
          title: 'Khi tốc độ nhấp nháy ở Av',
          blocks: [
            {
              type: 'p',
              text: 'Con số nhấp nháy nghĩa là máy đã chạm giới hạn và không thể cho ảnh đủ sáng chuẩn.',
            },
            {
              type: 'table',
              head: ['Thấy gì', 'Nghĩa là', 'Cách xử lý'],
              rows: [
                ['`4000` nhấp nháy', 'Quá sáng', 'Tăng số F, hoặc hạ ISO về 100'],
                ['`30"` nhấp nháy', 'Quá tối', 'Giảm số F, hoặc tăng ISO'],
              ],
            },
          ],
        },
        {
          id: 'flash-o-av',
          title: 'Bật flash ở Av trong chỗ tối',
          blocks: [
            {
              type: 'callout',
              kind: 'warning',
              title: 'Flash sáng mà ảnh vẫn nhòe',
              text: [
                'Ở `Av`, máy vẫn cố thu ánh sáng của phông nền nên tốc độ có thể xuống rất chậm, kể cả khi [[built-in-flash|flash]] đã bật.',
                'Cách nhanh nhất là chuyển sang `P` khi cần đánh flash trong nhà. Hoặc vào `MENU`, tab máy ảnh 1, mục điều khiển flash, đặt `Flash sync. speed in Av mode` thành `1/200-1/60 sec. auto`.',
              ],
            },
          ],
        },
      ],
    },
    {
      slug: 'che-do-tv',
      title: 'Tv: khi tốc độ là quan trọng nhất',
      navTitle: 'Tv',
      summary: 'Bạn khóa tốc độ, máy lo khẩu độ. Dùng để đóng băng chuyển động hoặc để chắc chắn không rung.',
      sections: [
        {
          id: 'khi-nao-dung',
          title: 'Khi nào dùng Tv',
          blocks: [
            {
              type: 'p',
              text: '[[tv-mode|Tv]] là viết tắt của Time value, không liên quan gì tới tivi. Bạn chọn [[shutter-speed|tốc độ]], máy chọn số F phù hợp.',
            },
            {
              type: 'table',
              head: ['Tình huống', 'Tốc độ nên khóa', 'Kết quả'],
              rows: [
                ['Trẻ con, thú cưng chạy nhảy', '`1/500`', 'Đứng hình, thấy rõ nét mặt'],
                ['Xe máy, đá bóng', '`1/1000`', 'Bánh xe và quả bóng gần như đứng yên'],
                ['Người đi bộ', '`1/250`', 'Không nhòe tay chân'],
                ['Lia máy theo xe', '`1/30` đến `1/60`', 'Xe nét, phông thành vệt'],
                ['Thác nước mềm như lụa', '`1/4` đến `1s`', 'Bắt buộc có chân máy'],
              ],
            },
          ],
        },
        {
          id: 'cach-dung',
          title: 'Cách dùng',
          blocks: [
            {
              type: 'steps',
              items: [
                'Xoay `Mode Dial` về `Tv`.',
                'Xoay `Main Dial` để chọn tốc độ. Màn hình ghi `1/500`, còn ống ngắm chỉ ghi `500`.',
                'Đặt [[iso-auto|ISO AUTO]] để máy có thêm chỗ xoay xở.',
                'Nhấn nửa cò, kiểm tra số F **không nhấp nháy** rồi chụp.',
              ],
            },
            {
              type: 'callout',
              kind: 'remember',
              title: 'Phân biệt 60 và 60 có dấu phẩy trên',
              text: ['Trong ống ngắm, `60` là 1/60 giây, còn `1"` là một giây tròn. Thấy dấu `"` thì phải đặt máy lên chân.'],
            },
          ],
        },
        {
          id: 'so-f-nhap-nhay',
          title: 'Khi số F nhấp nháy',
          blocks: [
            {
              type: 'table',
              head: ['Thấy gì', 'Nghĩa là', 'Cách xử lý'],
              rows: [
                ['Số F **nhỏ nhất** nhấp nháy (`3.5` hoặc `5.6`)', 'Ảnh sẽ tối, khẩu đã mở hết cỡ', 'Chọn tốc độ chậm hơn hoặc tăng ISO'],
                ['Số F **lớn nhất** nhấp nháy (`22` trở lên)', 'Ảnh sẽ [[overexposed|cháy sáng]]', 'Chọn tốc độ nhanh hơn hoặc hạ ISO'],
              ],
            },
            {
              type: 'callout',
              kind: 'warning',
              title: 'Tv không cảnh báo bằng cách chặn bạn lại',
              text: [
                'Đặt `1/1000` trong phòng tối, máy vẫn cho chụp và trả về ảnh đen. Ống kit mở tối đa chỉ `F3.5` đến `F5.6` nên lỗi này gặp rất thường xuyên trong nhà.',
              ],
            },
          ],
        },
      ],
    },
    {
      slug: 'che-do-m',
      title: 'M: chỉnh tay và cách đọc thanh đo sáng',
      navTitle: 'M và thanh đo sáng',
      summary: 'Nghe đáng sợ nhưng chỉ có một việc: chỉnh tới khi vạch về `0`, rồi lệch đi nếu bạn muốn.',
      sections: [
        {
          id: 'thanh-do-sang',
          title: 'Đọc thanh đo sáng',
          blocks: [
            {
              type: 'p',
              text: 'Nhấn nửa cò, [[exposure-meter|thanh đo sáng]] hiện dưới đáy ống ngắm và trên màn hình. Vạch nhỏ bên dưới cho biết ảnh sắp chụp sáng hay tối so với mức chuẩn.',
            },
            {
              type: 'figure',
              id: 'meter',
              caption: 'Vạch lệch trái là thiếu sáng, ở giữa là chuẩn, lệch phải là dư sáng.',
            },
            {
              type: 'ul',
              items: [
                'Mỗi số cách nhau 1 [[ev|EV]], tức sáng gấp đôi hoặc tối đi một nửa.',
                'Giữa hai số có 2 vạch nhỏ, mỗi vạch là 1/3 EV.',
                'Màn hình hiện từ `-3` đến `+3`. Trong **ống ngắm** chỉ báo được tới 2 mức mỗi bên, lệch nhiều hơn thì hiện mũi tên ở đầu thanh.',
              ],
            },
          ],
        },
        {
          id: 'quy-trinh',
          title: 'Quy trình chỉnh M trong 4 bước',
          blocks: [
            {
              type: 'steps',
              items: [
                '**Đặt ISO trước.** Ngoài nắng 100, bóng râm 200 đến 400, trong nhà 800 đến 1600.',
                '**Chọn khẩu độ** theo ý đồ: giữ `Av +/-` và xoay `Main Dial`. Muốn mờ phông thì số nhỏ, muốn nét sâu thì `F8`.',
                '**Xoay `Main Dial`** (không giữ nút nào) để đổi tốc độ tới khi vạch về `0`.',
                '**Kiểm tra tốc độ** có đủ nhanh để cầm tay không. Chậm quá thì quay lại tăng ISO.',
              ],
            },
            {
              type: 'callout',
              kind: 'tip',
              title: 'Vạch ở 0 chưa chắc đã đẹp',
              text: [
                'Máy [[metering|đo sáng]] và kéo mọi cảnh về mức trung bình. Chụp áo trắng hay tuyết nên để `+1`, chụp nền đen hay sân khấu nên để `-1`. Xem ảnh vừa chụp rồi chỉnh tiếp.',
              ],
            },
          ],
        },
        {
          id: 'bai-tap',
          title: 'Bài tập: một cái cốc, ba thông số',
          blocks: [
            {
              type: 'p',
              text: 'Đặt một cái cốc cạnh cửa sổ ban ngày, zoom 35mm, ISO 400, chế độ `M`.',
            },
            {
              type: 'steps',
              items: [
                'Đặt `F5.6`, xoay tốc độ tới khi vạch về `0`, chụp tấm thứ nhất.',
                'Giữ nguyên khẩu, tăng tốc độ gấp đôi (ví dụ `1/100` lên `1/200`). Vạch nhảy về `-1`, ảnh tối đi.',
                'Giữ tốc độ mới, tăng ISO lên 800. Vạch về lại `0`, ảnh sáng như tấm đầu.',
              ],
            },
            {
              type: 'p',
              text: 'Bạn vừa tự làm một phép bù trừ trong [[exposure-triangle|tam giác phơi sáng]]. Chương 3 sẽ giải thích kỹ từng cạnh.',
            },
          ],
        },
        {
          id: 'iso-auto-o-m',
          title: 'M đi cùng ISO Auto',
          blocks: [
            {
              type: 'callout',
              kind: 'tradeoff',
              title: 'Tiện hơn nhưng không còn là chỉnh tay hoàn toàn',
              text: [
                'Để `ISO AUTO` ở `M`, bạn khóa khẩu độ và tốc độ, máy tự đổi ISO để ảnh đủ sáng. Rất hợp khi chụp trẻ con chạy ra chạy vào.',
                'Lúc đang học thì nên đặt ISO cố định. Nếu không, bạn xoay tốc độ mà ảnh vẫn sáng như cũ và sẽ khó hiểu chuyện gì đang xảy ra.',
              ],
            },
          ],
        },
      ],
    },
  ],
}
