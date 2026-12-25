import type { Chapter } from '../types.ts'

export const chapter3: Chapter = {
  number: 3,
  title: 'Tam giác phơi sáng',
  description: 'Khẩu độ, tốc độ, ISO: ba con số quyết định mọi tấm ảnh, và cách đổi qua đổi lại giữa chúng.',
  lessons: [
    {
      slug: 'khau-do',
      title: 'Khẩu độ: vì sao số F nhỏ thì lỗ mở to',
      navTitle: 'Khẩu độ',
      summary: 'Khẩu độ là độ mở của ống kính. Nó làm hai việc cùng lúc: cho ánh sáng vào và quyết định phông mờ hay nét.',
      sections: [
        {
          id: 'so-f-la-gi',
          title: 'Số F là một phép chia',
          blocks: [
            {
              type: 'p',
              text: 'Bên trong ống kính có các lá thép khép mở như con ngươi mắt. Độ mở đó gọi là [[aperture|khẩu độ]], ghi bằng [[f-stop|số F]].',
            },
            {
              type: 'p',
              text: 'Số F bằng tiêu cự chia cho đường kính lỗ mở. Đường kính nằm ở mẫu số, nên **lỗ càng to thì số F càng nhỏ**. Ở 55mm, `F5.6` là lỗ rộng gần 10mm, còn `F11` chỉ còn 5mm.',
            },
            {
              type: 'figure',
              id: 'aperture',
              caption: 'Cùng một ống kính ở năm mức khẩu. Mỗi bước F4, F5.6, F8, F11 ánh sáng giảm một nửa.',
            },
            {
              type: 'callout',
              kind: 'remember',
              title: 'Nhớ bằng chiếc bánh',
              text: ['Coi số F như mẫu số của phân số. 1/4 cái bánh to hơn 1/8 cái bánh, nên lỗ `F4` to hơn lỗ `F8`.'],
            },
          ],
        },
        {
          id: 'tac-dong',
          title: 'Từng mức F làm gì cho ảnh',
          blocks: [
            {
              type: 'table',
              head: ['Khẩu', 'Ánh sáng', 'Phông nền', 'Dùng cho'],
              rows: [
                ['`F3.5`', 'Nhiều nhất trên ống kit', 'Mờ nhẹ (chỉ có ở 18mm)', 'Trong nhà, quán tối'],
                ['`F4.5`', 'Nhiều', 'Mờ nhẹ', 'Sinh hoạt ở khoảng 35mm'],
                ['`F5.6`', 'Vừa', 'Mờ rõ nhất khi ở 55mm', 'Chân dung bằng ống kit'],
                ['`F8`', 'Ít', 'Khá nét', 'Nhóm đông, phong cảnh, đường phố'],
                ['`F11`', 'Rất ít', 'Nét từ gần tới xa', 'Phong cảnh ban ngày'],
              ],
            },
            {
              type: 'callout',
              kind: 'tradeoff',
              title: 'Mở to thì mất vùng nét',
              text: [
                'Số F nhỏ cho ảnh sáng và [[bokeh|phông mờ]], nhưng [[depth-of-field|vùng nét]] mỏng lại. Chụp hai người đứng trước sau ở khẩu lớn thì một người sẽ mờ.',
              ],
            },
          ],
        },
        {
          id: 'xoa-phong-ong-kit',
          title: 'Vì sao F5.6 lại xóa phông tốt hơn F3.5',
          blocks: [
            {
              type: 'p',
              text: 'Nghe ngược đời nhưng đúng với ống 18-55mm. Độ mờ phông phụ thuộc vào bốn thứ, không chỉ số F:',
            },
            {
              type: 'ul',
              items: [
                '**Số F** càng nhỏ càng mờ.',
                '**[[focal-length|Tiêu cự]]** càng dài càng mờ.',
                '**Bạn đứng càng gần** chủ thể càng mờ.',
                '**Phông càng xa** chủ thể càng mờ.',
              ],
            },
            {
              type: 'p',
              text: 'Zoom lên 55mm, lỗ mở thật rộng gần 10mm. Ở 18mm `F3.5`, lỗ chỉ khoảng 5mm. Vì thế 55mm `F5.6` cho phông mờ hơn hẳn.',
            },
          ],
        },
        {
          id: 'dung-khep-qua',
          title: 'Đừng khép quá F11',
          blocks: [
            {
              type: 'callout',
              kind: 'warning',
              title: 'Khép F16 đến F22 làm ảnh mềm đi',
              text: [
                'Lỗ quá nhỏ khiến ánh sáng bị nhiễu xạ, toàn ảnh kém sắc nét. Tốc độ cũng chậm lại nên dễ rung. Trên Kiss X6i, `F8` đến `F11` là đủ sâu cho gần như mọi cảnh.',
              ],
            },
          ],
        },
      ],
    },
    {
      slug: 'toc-do-man-trap',
      title: 'Tốc độ màn trập: đóng băng hay làm nhòe',
      navTitle: 'Tốc độ màn trập',
      summary: 'Tốc độ quyết định ảnh sắc hay mờ. Học thuộc một quy tắc ở đây là bớt được một nửa số ảnh hỏng.',
      sections: [
        {
          id: 'cac-moc',
          title: 'Các mốc tốc độ cần nhớ',
          blocks: [
            {
              type: 'p',
              text: '[[shutter-speed|Tốc độ màn trập]] là thời gian cảm biến được hứng sáng. Kiss X6i chụp được từ `1/4000` giây tới `30` giây.',
            },
            {
              type: 'figure',
              id: 'shutter-scale',
              caption: 'Từ trái sang phải: nhanh dần, ảnh tối dần và càng dễ đóng băng chuyển động.',
            },
            {
              type: 'table',
              head: ['Tốc độ', 'Đóng băng được', 'Cầm tay'],
              rows: [
                ['`1/1000`', 'Xe chạy, chim bay, nước bắn', 'Thoải mái'],
                ['`1/250`', 'Người đi bộ, trẻ con chơi', 'Thoải mái'],
                ['`1/100`', 'Người đứng nói chuyện', 'An toàn ở mọi mức zoom của ống kit'],
                ['`1/60`', 'Người ngồi yên', 'An toàn từ 18 đến 35mm'],
                ['`1/15`', 'Đồ vật', 'Cần bật IS và tì tay'],
                ['`1s`', 'Không gì cả', 'Phải có chân máy'],
              ],
            },
          ],
        },
        {
          id: 'quy-tac-chong-rung',
          title: 'Quy tắc chống rung tay trên máy crop 1.6x',
          blocks: [
            {
              type: 'p',
              text: 'Zoom càng xa thì cái run của tay càng bị phóng to. [[reciprocal-rule|Quy tắc]] cho Kiss X6i, có tính [[crop-factor|hệ số crop 1.6x]]:',
            },
            {
              type: 'callout',
              kind: 'remember',
              title: 'Tốc độ tối thiểu = 1 / (tiêu cự x 1.6)',
              text: ['Không muốn nhẩm? Nhớ một con số: giữ từ `1/100` trở lên thì cầm tay an toàn trên cả dải zoom của ống kit.'],
            },
            {
              type: 'table',
              head: ['Tiêu cự', 'Nhân 1.6', 'Tốc độ tối thiểu', 'Khi bật IS và đứng vững'],
              rows: [
                ['18mm', '29', '`1/30`', 'khoảng `1/8`'],
                ['24mm', '38', '`1/40`', 'khoảng `1/10`'],
                ['35mm', '56', '`1/60`', 'khoảng `1/15`'],
                ['50mm', '80', '`1/80`', 'khoảng `1/20`'],
                ['55mm', '88', '`1/100`', 'khoảng `1/25`'],
              ],
              caption: 'Cột cuối ước tính thận trọng, coi IS giúp được khoảng 2 stop. Chỉ áp dụng cho vật đứng yên.',
            },
          ],
        },
        {
          id: 'hai-kieu-mo',
          title: 'Hai kiểu mờ, hai cách chữa',
          blocks: [
            {
              type: 'table',
              head: ['', '[[camera-shake|Rung tay]]', '[[motion-blur|Nhòe chuyển động]]'],
              rows: [
                ['Nhận ra bằng', 'Cả ảnh nhòe như nhau', 'Phông nét, riêng chủ thể nhòe'],
                ['Nguyên nhân', 'Tay bạn rung', 'Chủ thể di chuyển'],
                ['Chống rung `IS`', 'Có tác dụng', 'Không có tác dụng'],
                ['Cách chữa', 'Bật IS, tì máy, tăng tốc độ', 'Chỉ có tăng tốc độ'],
              ],
            },
            {
              type: 'callout',
              kind: 'tradeoff',
              title: 'Tăng tốc độ là mất sáng',
              text: ['Từ `1/100` lên `1/200` ảnh tối đi một nửa. Bạn phải bù bằng khẩu to hơn hoặc ISO cao hơn.'],
            },
          ],
        },
      ],
    },
    {
      slug: 'iso',
      title: 'ISO: tăng sáng và cái giá là nhiễu hạt',
      navTitle: 'ISO và nhiễu hạt',
      summary: 'ISO là phương án cuối cùng: chỉ tăng khi khẩu độ và tốc độ đã tới giới hạn.',
      sections: [
        {
          id: 'iso-la-gi',
          title: 'ISO là gì',
          blocks: [
            {
              type: 'p',
              text: '[[iso|ISO]] là mức máy khuếch đại tín hiệu ánh sáng. Tăng gấp đôi ISO thì ảnh sáng gấp đôi, nhưng khuyết điểm cũng bị khuếch đại theo, lộ ra thành [[noise|nhiễu hạt]].',
            },
            {
              type: 'p',
              text: 'Trên Kiss X6i, ISO đi theo từng nấc gấp đôi: 100, 200, 400, 800, 1600, 3200, 6400, 12800. Mỗi nấc đúng bằng 1 [[stop|stop]].',
            },
          ],
        },
        {
          id: 'muc-iso',
          title: 'Mức nào dùng được trên Kiss X6i',
          blocks: [
            {
              type: 'figure',
              id: 'iso-scale',
              caption: 'Ba vùng ISO trên cảm biến 18MP của Kiss X6i. Mật độ chấm minh họa mức nhiễu.',
            },
            {
              type: 'table',
              head: ['ISO', 'Chất lượng', 'Dùng khi'],
              rows: [
                ['`100` – `200`', 'Sạch nhất', 'Ngoài trời, có nắng, máy trên chân'],
                ['`400` – `800`', 'An toàn, phóng to mới thấy hạt', 'Bóng râm, cạnh cửa sổ, trong nhà sáng'],
                ['`1600`', 'Chấp nhận được, đăng mạng vẫn đẹp', 'Trong nhà buổi tối'],
                ['`3200` – `6400`', 'Rỗ rõ, mất chi tiết tóc và da', 'Chỉ khi thà có ảnh còn hơn không'],
                ['`12800`', 'Rất rỗ, màu loang', 'Tránh'],
              ],
              caption: 'Đánh giá theo kinh nghiệm chung với dòng cảm biến này. Mức chịu được tùy mắt mỗi người.',
            },
            {
              type: 'callout',
              kind: 'tradeoff',
              title: 'Ảnh rỗ vẫn hơn ảnh nhòe',
              text: [
                'Nhiễu hạt có thể giảm bằng phần mềm. Ảnh nhòe thì không cứu được. Phải chọn một trong hai, hãy tăng ISO.',
              ],
            },
          ],
        },
        {
          id: 'hai-loi-hay-gap',
          title: 'Hai lỗi hay gặp với ISO',
          blocks: [
            {
              type: 'callout',
              kind: 'warning',
              title: 'Quên hạ ISO sau buổi tối',
              text: ['Tối qua chụp tiệc ở ISO 1600, sáng nay ra biển vẫn 1600: ảnh vừa rỗ vừa cháy. Mỗi lần bật máy, nhìn ISO đầu tiên.'],
            },
            {
              type: 'callout',
              kind: 'warning',
              title: 'Chụp tối để giữ ISO thấp rồi kéo sáng sau',
              text: ['Kéo sáng một tấm JPEG tối làm hạt nổi lên còn tệ hơn chụp đủ sáng ở ISO cao ngay từ đầu.'],
            },
          ],
        },
        {
          id: 'nen-de-the-nao',
          title: 'Người mới nên để thế nào',
          blocks: [
            {
              type: 'ul',
              items: [
                '**Mặc định:** [[iso-auto|ISO AUTO]] với trần `1600`, như đã cài ở [Cài đặt ban đầu](cai-dat-ban-dau#tran-iso).',
                '**Máy đặt trên chân:** chỉnh tay về `100`, vì không còn lo rung.',
                '**Quá tối, trần 1600 không đủ:** bật flash cóc trước khi nghĩ tới `3200`.',
              ],
            },
          ],
        },
      ],
    },
    {
      slug: 'quy-tac-bu-tru',
      title: 'Quy tắc bù trừ: đổi một, bù một',
      navTitle: 'Bù trừ 3 thông số',
      summary: 'Ba thông số quy đổi được cho nhau. Hiểu bảng quy đổi này là bạn chụp được ở mọi điều kiện sáng.',
      sections: [
        {
          id: 'mot-stop',
          title: 'Một stop bằng một stop',
          blocks: [
            {
              type: 'figure',
              id: 'triangle',
              caption: 'Mỗi cạnh vừa đổi độ sáng, vừa có một tác dụng phụ riêng.',
            },
            {
              type: 'p',
              text: '[[stop|Stop]] là đơn vị chung của cả ba. Sáng thêm 1 stop ở cạnh này thì bớt 1 stop ở cạnh kia, ảnh giữ nguyên độ sáng.',
            },
            {
              type: 'table',
              head: ['Muốn sáng thêm 1 stop', 'Đổi từ', 'Sang', 'Tác dụng phụ'],
              rows: [
                ['Mở khẩu', '`F8`', '`F5.6`', 'Phông mờ hơn, vùng nét mỏng lại'],
                ['Giảm tốc độ', '`1/200`', '`1/100`', 'Dễ nhòe hơn'],
                ['Tăng ISO', '`400`', '`800`', 'Nhiều hạt hơn'],
              ],
            },
          ],
        },
        {
          id: 'cung-do-sang',
          title: 'Bốn cách ra cùng một độ sáng',
          blocks: [
            {
              type: 'table',
              head: ['Khẩu', 'Tốc độ', 'ISO', 'Hợp với'],
              rows: [
                ['`F5.6`', '`1/200`', '`400`', 'Chân dung ngoài trời râm'],
                ['`F5.6`', '`1/800`', '`1600`', 'Trẻ con chạy'],
                ['`F8`', '`1/100`', '`400`', 'Nhóm bạn đứng hai hàng'],
                ['`F11`', '`1/13`', '`100`', 'Phong cảnh, máy trên chân'],
              ],
              caption: 'Bốn tấm sáng gần như nhau nhưng nhìn rất khác nhau. Chọn bộ nào là do ý đồ của bạn.',
            },
          ],
        },
        {
          id: 'cham-gioi-han',
          title: 'Khi một thông số chạm giới hạn',
          blocks: [
            {
              type: 'p',
              text: 'Máy và ống kính nào cũng có trần và sàn. Với Kiss X6i và ống kit, đây là các giới hạn bạn sẽ gặp và lối ra:',
            },
            {
              type: 'table',
              head: ['Chạm giới hạn', 'Vì sao', 'Bù bằng cách'],
              rows: [
                ['Khẩu không mở thêm được (`F5.6` ở 55mm)', 'Cấu tạo ống kit', 'Zoom về 18–24mm để được `F3.5–4`, rồi mới tăng ISO'],
                ['Tốc độ không chậm thêm được', 'Dưới mức an toàn là rung', 'Tăng ISO tới 1600, hoặc tì máy, hoặc bật flash'],
                ['ISO đã 1600 mà vẫn tối', 'Lên nữa là rỗ', 'Thêm ánh sáng: lại gần đèn, cửa sổ, dùng flash cóc'],
                ['Tốc độ nhấp nháy `4000`', 'Quá sáng', 'Hạ ISO về 100, rồi khép khẩu'],
                ['ISO đã 100 mà vẫn cháy', 'Không hạ thêm được', 'Tăng tốc độ, khép khẩu tới `F11`'],
              ],
            },
          ],
        },
        {
          id: 'thu-tu-uu-tien',
          title: 'Thứ tự suy nghĩ khi thiếu sáng',
          blocks: [
            {
              type: 'steps',
              items: [
                '**Mở khẩu** hết cỡ. Đây là cách rẻ nhất.',
                '**Hạ tốc độ** xuống sát mức an toàn: `1/60` khi chụp rộng, `1/100` khi zoom 55mm.',
                '**Tăng ISO** dần tới 1600.',
                '**Thêm ánh sáng** nếu ba bước trên vẫn chưa đủ.',
              ],
            },
            {
              type: 'callout',
              kind: 'remember',
              title: 'Câu thần chú',
              text: ['Khẩu trước, tốc sau, ISO chót, hết cách thì bật đèn.'],
            },
          ],
        },
      ],
    },
  ],
}
