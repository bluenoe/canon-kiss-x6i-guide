import type { Chapter } from '../types.ts'

export const chapter1: Chapter = {
  number: 1,
  title: 'Làm quen Kiss X6i và ống kit 18-55mm',
  description: 'Biết tên và công dụng từng nút, rồi chỉnh vài cài đặt trước khi chụp tấm đầu tiên.',
  lessons: [
    {
      slug: 'dinh-may',
      title: 'Đỉnh máy: các nút bạn dùng nhiều nhất',
      navTitle: 'Đỉnh máy',
      summary:
        'Ngón trỏ tay phải lo gần hết việc ở đây: bật máy, chọn chế độ, đổi thông số và bấm chụp.',
      sections: [
        {
          id: 'tong-quan',
          title: 'Nhìn từ trên xuống',
          blocks: [
            {
              type: 'p',
              text: 'Cầm máy như lúc chụp, ống kính hướng ra trước. Tay cầm nằm bên phải, và mọi nút quan trọng trên đỉnh máy đều gom về phía đó.',
            },
            {
              type: 'figure',
              id: 'camera-top',
              caption: 'Đỉnh máy Kiss X6i nhìn từ phía người chụp. Hình vẽ giản lược, không đúng tỉ lệ.',
            },
            {
              type: 'defs',
              items: [
                {
                  marker: '1',
                  name: 'Nút chụp',
                  text: 'Có hai nấc. **Nhấn nửa chừng** để máy lấy nét và đo sáng, **nhấn hết** để chụp.',
                },
                {
                  marker: '2',
                  name: '[[main-dial|Main Dial]]',
                  text: 'Bánh xe răng cưa ngay sau nút chụp. Xoay để đổi thông số chính của chế độ đang dùng.',
                },
                {
                  marker: '3',
                  name: 'Nút `ISO`',
                  text: 'Nằm ngay sau `Main Dial`. Nhấn một lần rồi xoay bánh xe để chọn [[iso|ISO]].',
                },
                {
                  marker: '4',
                  name: '[[mode-dial|Mode Dial]]',
                  text: 'Vòng xoay lớn có chữ `A+`, `P`, `Tv`, `Av`, `M`. Chọn chế độ chụp ở đây.',
                },
                {
                  marker: '5',
                  name: 'Cần gạt nguồn',
                  text: 'Ba nấc: `OFF` là tắt, `ON` là chụp ảnh, biểu tượng máy quay là quay phim.',
                },
                {
                  marker: '6',
                  name: 'Đèn flash cóc và chân gắn flash rời',
                  text: '[[built-in-flash|Flash cóc]] gập gọn phía trên ống ngắm. Thanh trượt kim loại phía sau để gắn đèn flash rời.',
                },
              ],
            },
          ],
        },
        {
          id: 'hai-banh-xe',
          title: 'Đừng nhầm hai bánh xe',
          blocks: [
            {
              type: 'p',
              text: 'Người mới hay lẫn hai bánh xe này vì cả hai đều xoay được. Cách nhớ: bánh **có chữ** chọn cách chụp, bánh **răng cưa** chọn con số.',
            },
            {
              type: 'table',
              head: ['', '`Mode Dial`', '`Main Dial`'],
              rows: [
                ['Hình dáng', 'To, nằm ngang, in chữ và biểu tượng', 'Nhỏ, dựng dọc, có răng cưa'],
                ['Công dụng', 'Chọn chế độ: `A+`, `P`, `Tv`, `Av`, `M`', 'Tăng giảm số F, tốc độ, ISO'],
                ['Khi nào xoay', 'Vài lần mỗi buổi chụp', 'Gần như trước mỗi tấm'],
                ['Xoay nhầm thì sao', 'Đổi hẳn cách máy hoạt động', 'Chỉ lệch một thông số, xoay lại là xong'],
              ],
            },
            {
              type: 'p',
              text: '`Main Dial` đổi vai theo chế độ. Ở `Av` nó chỉnh [[aperture|khẩu độ]], ở `Tv` và `M` nó chỉnh [[shutter-speed|tốc độ màn trập]].',
            },
          ],
        },
        {
          id: 'can-gat-nguon',
          title: 'Cần gạt nguồn và chế độ quay phim',
          blocks: [
            {
              type: 'p',
              text: 'Trên Kiss X6i, quay phim không nằm trên `Mode Dial` mà nằm ở nấc xa nhất của cần gạt nguồn. Gạt quá tay sang biểu tượng máy quay thì màn hình sáng lên và ống ngắm tối đen.',
            },
            {
              type: 'callout',
              kind: 'warning',
              title: 'Nhìn vào ống ngắm thấy tối đen?',
              text: [
                'Kiểm tra cần gạt nguồn trước. Nếu nó đang ở biểu tượng máy quay, gạt lùi về `ON` là ống ngắm sáng lại.',
                'Nếu cần gạt đã ở `ON` mà vẫn tối, có thể bạn quên tháo nắp ống kính hoặc đang bật chế độ ngắm qua màn hình.',
              ],
            },
          ],
        },
        {
          id: 'nhan-nua-co',
          title: 'Tập nhấn nửa cò',
          blocks: [
            {
              type: 'p',
              text: 'Đây là động tác nền tảng của máy ảnh ống kính rời. Làm sai bước này thì ảnh mờ dù thông số đúng.',
            },
            {
              type: 'steps',
              items: [
                'Đưa máy lên mắt, đặt chủ thể vào [[af-point|điểm lấy nét]].',
                'Nhấn nút chụp xuống **một nửa** và giữ nguyên. Máy lấy nét, kêu bíp, chấm tròn sáng ở góc phải bên dưới ống ngắm.',
                'Đọc nhanh tốc độ và số F hiện dưới đáy ống ngắm.',
                'Nhấn nhẹ xuống hết để chụp. Ấn từ từ, đừng giật tay.',
              ],
            },
            {
              type: 'callout',
              kind: 'tip',
              title: 'Tập 5 phút mỗi ngày',
              text: [
                'Chọn một cái cốc trên bàn, nhấn nửa cò, nghe bíp, thả ra, lặp lại 20 lần. Khi ngón tay tự biết điểm dừng giữa hai nấc, bạn sẽ chụp nhanh hơn hẳn.',
              ],
            },
          ],
        },
      ],
    },
    {
      slug: 'mat-sau',
      title: 'Mặt sau máy: nút Av +/-, nút Q và cụm phím điều hướng',
      navTitle: 'Mặt sau máy',
      summary:
        'Ba thứ cần thuộc ở mặt sau: nút giữ để đổi khẩu và bù sáng, nút mở bảng chỉnh nhanh, và nút chọn điểm lấy nét.',
      sections: [
        {
          id: 'so-do',
          title: 'Sơ đồ mặt sau',
          blocks: [
            {
              type: 'figure',
              id: 'camera-back',
              caption: 'Mặt sau Kiss X6i. Màn hình 3 inch cảm ứng, lật ra và xoay được.',
            },
            {
              type: 'defs',
              items: [
                {
                  marker: '1',
                  name: 'Nút `Av +/-`',
                  text: 'Nút đa năng, **phải nhấn giữ** trong lúc xoay `Main Dial`.',
                },
                {
                  marker: '2',
                  name: 'Nút `Q`',
                  text: 'Mở [[quick-control|Quick Control]], bảng chỉnh nhanh trên màn hình cảm ứng.',
                },
                {
                  marker: '3',
                  name: 'Cụm phím điều hướng và `SET`',
                  text: 'Bốn hướng là bốn lối tắt, `SET` ở giữa để xác nhận.',
                },
                {
                  marker: '4',
                  name: 'Nút chọn điểm lấy nét',
                  text: 'Góc trên cùng bên phải, ngay chỗ ngón cái. Khi xem ảnh, nút này dùng để phóng to.',
                },
                {
                  marker: '5',
                  name: 'Nút khóa sáng (dấu `*`)',
                  text: 'Giữ nguyên mức sáng vừa đo trong lúc bạn bố cục lại khung hình.',
                },
                {
                  marker: '6',
                  name: 'Nút `MENU` và `INFO.`',
                  text: '`MENU` mở cài đặt, `INFO.` đổi kiểu thông tin hiện trên màn hình.',
                },
              ],
            },
          ],
        },
        {
          id: 'nut-av',
          title: 'Nút Av +/-: một nút, hai công dụng',
          blocks: [
            {
              type: 'p',
              text: 'Máy chỉ có một bánh xe chỉnh số, nên Canon dùng nút này để "chuyển vai" cho bánh xe. Công dụng thay đổi theo chế độ đang chụp.',
            },
            {
              type: 'table',
              head: ['Đang ở chế độ', 'Xoay `Main Dial` không', 'Giữ `Av +/-` rồi xoay `Main Dial`'],
              rows: [
                ['`P`', 'Đổi cặp khẩu độ và tốc độ', '[[exposure-compensation|Bù trừ sáng]]'],
                ['`Tv`', 'Đổi tốc độ', 'Bù trừ sáng'],
                ['`Av`', 'Đổi khẩu độ', 'Bù trừ sáng'],
                ['`M`', 'Đổi tốc độ', '**Đổi khẩu độ**'],
              ],
            },
            {
              type: 'steps',
              items: [
                'Dùng ngón cái phải nhấn và **giữ** nút `Av +/-`.',
                'Trong lúc vẫn giữ, dùng ngón trỏ xoay `Main Dial`. Sang trái là tối đi hoặc số F nhỏ lại, sang phải là sáng lên hoặc số F lớn hơn.',
                'Thả nút ra để chốt.',
              ],
            },
            {
              type: 'callout',
              kind: 'warning',
              title: 'Mức bù sáng không tự về 0',
              text: [
                'Bù `-1` cho cảnh biển hôm nay thì ngày mai máy vẫn trừ 1. Chụp xong nhớ kéo vạch về `0`, nếu không cả buổi sau ảnh sẽ tối mà không hiểu vì sao.',
              ],
            },
          ],
        },
        {
          id: 'nut-q',
          title: 'Nút Q: chỉnh nhanh bằng cảm ứng',
          blocks: [
            {
              type: 'p',
              text: 'Nhấn `Q`, màn hình thông số chuyển thành các ô chạm được. Đây là cách dễ nhất cho người mới vì bạn nhìn thấy tên từng mục.',
            },
            {
              type: 'steps',
              items: [
                'Nhấn nút `Q`, hoặc chạm vào biểu tượng `Q` ở góc màn hình.',
                'Chạm vào ô muốn đổi, ví dụ [[white-balance|White Balance]] hoặc [[picture-style|Picture Style]].',
                'Chọn giá trị mới, hoặc xoay `Main Dial` để đổi ngay.',
                'Nhấn nửa cò để thoát và chụp tiếp.',
              ],
            },
            {
              type: 'callout',
              kind: 'tip',
              title: 'Quên nút nào nằm đâu? Nhấn Q',
              text: [
                'ISO, bù trừ sáng, chế độ lấy nét, kiểu ảnh, cân bằng trắng đều có trong bảng này. Nhớ một nút `Q` là đủ cho tuần đầu tiên.',
              ],
            },
          ],
        },
        {
          id: 'phim-dieu-huong',
          title: 'Bốn lối tắt quanh nút SET',
          blocks: [
            {
              type: 'table',
              head: ['Phím', 'Mở ra', 'Dùng khi'],
              rows: [
                ['Lên: `WB`', '[[white-balance|Cân bằng trắng]]', 'Ảnh ngả vàng dưới đèn trong nhà'],
                ['Phải: `AF`', 'Chọn [[one-shot|ONE SHOT]], [[ai-focus|AI FOCUS]], [[ai-servo|AI SERVO]]', 'Chuyển giữa chụp người tĩnh và chụp chuyển động'],
                ['Xuống: Picture Style', '[[picture-style|Kiểu ảnh]]', 'Đổi sang `Portrait` khi chụp người'],
                ['Trái: Drive', 'Chụp từng tấm, chụp liên tiếp, [[self-timer|hẹn giờ]]', 'Chụp nhóm có mặt mình, chụp hành động'],
                ['Giữa: `SET`', 'Xác nhận lựa chọn', 'Sau mỗi lần chọn trong menu'],
              ],
            },
            {
              type: 'p',
              text: 'Các lối tắt này chỉ đầy đủ khi `Mode Dial` ở `P`, `Tv`, `Av` hoặc `M`. Ở `A+` máy tự quyết nên phần lớn bị khóa.',
            },
          ],
        },
        {
          id: 'nut-diem-net',
          title: 'Nút chọn điểm lấy nét',
          blocks: [
            {
              type: 'p',
              text: 'Nút nằm góc trên cùng bên phải, có hình ô vuông với các chấm. Nhấn nút rồi dùng phím điều hướng để đưa [[af-point|điểm lấy nét]] tới đúng chỗ. Cách làm chi tiết có ở bài [Chọn một điểm lấy nét](chon-diem-lay-net).',
            },
          ],
        },
      ],
    },
    {
      slug: 'hong-may-ong-kinh',
      title: 'Hông trái và thân ống kính: flash, AF/MF, chống rung',
      navTitle: 'Hông trái và ống kính',
      summary: 'Một nút bật đèn và hai nút gạt trên ống kính. Gạt nhầm một trong hai là ảnh mờ cả buổi.',
      sections: [
        {
          id: 'vi-tri',
          title: 'Vị trí các nút',
          blocks: [
            {
              type: 'figure',
              id: 'camera-side',
              caption: 'Bên trái máy theo hướng người chụp: nút flash trên thân máy, hai nút gạt trên ống kính.',
            },
            {
              type: 'defs',
              items: [
                { marker: '1', name: 'Nút flash (tia sét)', text: 'Nhấn để bật [[built-in-flash|flash cóc]] lên.' },
                { marker: '2', name: 'Nút gạt `AF / MF`', text: 'Chọn máy tự lấy nét hay bạn tự xoay tay.' },
                { marker: '3', name: 'Nút gạt `STABILIZER`', text: 'Bật hoặc tắt [[stabilizer|chống rung]] trong ống kính.' },
                { marker: '4', name: 'Vòng zoom', text: 'Vòng cao su lớn, in các số 18, 24, 35, 55. Xoay để đổi [[focal-length|tiêu cự]].' },
                { marker: '5', name: 'Vòng lấy nét', text: 'Vòng nhỏ ở đầu ống kính. Chỉ xoay khi đã gạt sang `MF`.' },
              ],
            },
          ],
        },
        {
          id: 'flash-coc',
          title: 'Nút bật flash cóc',
          blocks: [
            {
              type: 'p',
              text: 'Ở `P`, `Tv`, `Av` và `M`, flash không bao giờ tự bật. Bạn muốn dùng thì nhấn nút tia sét, không muốn nữa thì ấn đèn gập xuống bằng tay.',
            },
            {
              type: 'p',
              text: 'Flash cóc yếu nên chỉ có tác dụng ở gần. Bảng dưới là tầm xa tối đa với ống kit, tính từ 1m trở ra.',
            },
            {
              type: 'table',
              head: ['ISO', 'Ở 18mm (`F3.5`)', 'Ở 55mm (`F5.6`)'],
              rows: [
                ['100', '3.7m', '2.3m'],
                ['400', '7.4m', '4.6m'],
                ['800', '10.5m', '6.6m'],
                ['1600', '14.9m', '9.3m'],
              ],
              caption: 'Số liệu theo sách hướng dẫn EOS 650D.',
            },
            {
              type: 'callout',
              kind: 'warning',
              title: 'Tháo loa che nắng trước khi đánh flash',
              text: [
                'Loa che nắng (hood) và ống kính dài chắn mất phần dưới của chùm sáng, để lại vệt bóng đen hình vòng cung ở đáy ảnh. Đứng gần hơn 1m cũng dễ bị như vậy.',
              ],
            },
          ],
        },
        {
          id: 'af-mf',
          title: 'Nút gạt AF / MF',
          blocks: [
            {
              type: 'p',
              text: 'Để ở `AF`, máy [[af|tự lấy nét]] khi bạn nhấn nửa cò. Để ở `MF`, máy bỏ mặc việc [[mf|lấy nét]] cho bạn.',
            },
            {
              type: 'callout',
              kind: 'warning',
              title: 'Lỗi số một của người mới: gạt nhầm sang MF',
              text: [
                '**Dấu hiệu:** nhấn nửa cò mà ống kính im lìm, không có tiếng bíp, ảnh nào cũng mờ nhưng máy vẫn chụp bình thường.',
                '**Cách sửa:** gạt nút bên hông ống kính về `AF`. Nút này nhô ra ngoài nên rất dễ bị chạm khi lấy máy khỏi túi.',
              ],
            },
            {
              type: 'callout',
              kind: 'warning',
              title: 'Đang ở AF thì đừng vặn vòng lấy nét',
              text: ['Trên ống kit này, vòng lấy nét nối thẳng với motor. Cố xoay khi còn ở `AF` có thể làm mòn hoặc hỏng motor.'],
            },
          ],
        },
        {
          id: 'chong-rung',
          title: 'Nút gạt STABILIZER',
          blocks: [
            {
              type: 'p',
              text: 'Cứ để `ON` khi cầm tay. [[stabilizer|Chống rung]] chỉ làm việc khi bạn nhấn nửa cò, nên bạn có thể nghe tiếng rè rất nhẹ và thấy hình trong ống ngắm đứng yên lại.',
            },
            {
              type: 'table',
              head: ['Tình huống', 'Để ở', 'Lý do'],
              rows: [
                ['Cầm tay chụp bình thường', '`ON`', 'Giảm mờ do [[camera-shake|rung tay]]'],
                ['Máy đặt trên chân', '`OFF`', 'Canon cho phép để `ON`, nhưng tắt đi thì đỡ tốn pin'],
                ['Phơi sáng `Bulb` nhiều giây', '`OFF`', 'Chống rung có thể hoạt động sai khi phơi quá lâu'],
              ],
            },
            {
              type: 'callout',
              kind: 'tradeoff',
              title: 'Chống rung không đóng băng được chuyển động',
              text: [
                'IS chỉ bù cho tay bạn. Em bé đang chạy vẫn nhòe ở `1/30` dù IS bật. Muốn đóng băng chủ thể thì phải tăng [[shutter-speed|tốc độ]].',
              ],
            },
          ],
        },
      ],
    },
    {
      slug: 'cai-dat-ban-dau',
      title: 'Cài đặt ban đầu: ngôn ngữ, trần ISO và khử nhiễu',
      navTitle: 'Cài đặt ban đầu',
      summary: 'Mười phút chỉnh một lần, dùng cho cả năm sau. Đặc biệt cần nếu máy của bạn là bản nội địa Nhật.',
      sections: [
        {
          id: 'truoc-khi-vao-menu',
          title: 'Trước khi vào menu',
          blocks: [
            {
              type: 'steps',
              items: [
                'Lắp pin `LP-E8` đã sạc đầy và thẻ nhớ SD.',
                'Gạt nguồn về `ON`.',
                'Xoay [[mode-dial|Mode Dial]] sang `P`.',
                'Nhấn nút `MENU` ở góc trên bên trái mặt sau.',
              ],
            },
            {
              type: 'callout',
              kind: 'warning',
              title: 'Phải ở P, Tv, Av hoặc M',
              text: [
                'Ở `A+` và các chế độ tự động, máy giấu bớt menu. Bạn sẽ không thấy mục `ISO Auto` hay `High ISO speed NR` dù tìm đúng chỗ.',
              ],
            },
            {
              type: 'p',
              text: 'Trong menu, dùng phím **trái phải** để đổi tab, phím **lên xuống** để chọn dòng, `SET` để mở. Bạn cũng có thể chạm thẳng vào màn hình.',
            },
          ],
        },
        {
          id: 'doi-ngon-ngu',
          title: 'Đổi tiếng Nhật sang tiếng Anh',
          blocks: [
            {
              type: 'p',
              text: 'Kiss X6i là tên bán tại Nhật nên máy thường để sẵn tiếng Nhật. Bạn không cần đọc được chữ nào, chỉ cần đếm đúng vị trí.',
            },
            {
              type: 'steps',
              items: [
                'Nhấn `MENU`, bấm phím phải tới tab **cờ lê thứ hai** (biểu tượng cờ lê có hai chấm).',
                'Tìm dòng thứ **sáu** từ trên xuống. Dòng này có biểu tượng khung thoại nhỏ cạnh chữ 言語, nghĩa là `Language`.',
                'Nhấn `SET`, dùng phím điều hướng chọn `English`.',
                'Nhấn `SET` lần nữa. Toàn bộ menu đổi sang tiếng Anh ngay.',
              ],
            },
            {
              type: 'callout',
              kind: 'tip',
              title: 'Nên dùng tiếng Anh',
              text: [
                'Tài liệu này gọi tên menu bằng tiếng Anh, và gần như mọi video hướng dẫn trên mạng cũng vậy. Để tiếng Anh thì tra cứu nhanh hơn.',
              ],
            },
          ],
        },
        {
          id: 'tran-iso',
          title: 'Giới hạn trần ISO Auto ở 1600',
          blocks: [
            {
              type: 'p',
              text: 'Để [[iso-auto|ISO Auto]] tự do, máy có thể đẩy tới 6400 và ảnh sẽ rỗ. Đặt trần `1600` giúp bạn vừa tiện vừa giữ được chất lượng.',
            },
            {
              type: 'steps',
              items: [
                'Nhấn `MENU`, sang tab **máy ảnh màu đỏ thứ ba**.',
                'Chọn `ISO Auto`.',
                'Chọn `Max.:1600`, nhấn `SET`.',
                'Quay ra, nhấn nút `ISO` trên đỉnh máy và chọn `AUTO`.',
              ],
            },
            {
              type: 'callout',
              kind: 'tradeoff',
              title: 'Trần thấp thì tốc độ phải chậm lại',
              text: [
                'Khi ISO chạm trần mà vẫn thiếu sáng, máy ở `Av` sẽ hạ tốc độ. Ảnh bớt [[noise|nhiễu]] nhưng dễ rung. Vào chỗ tối, luôn liếc xem tốc độ có tụt dưới `1/60` không.',
              ],
            },
          ],
        },
        {
          id: 'khu-nhieu',
          title: 'Đặt High ISO speed NR ở Standard',
          blocks: [
            {
              type: 'steps',
              items: [
                'Vẫn ở tab **máy ảnh màu đỏ thứ ba**, chọn `High ISO speed NR`.',
                'Chọn `Standard`, nhấn `SET`.',
              ],
            },
            {
              type: 'table',
              head: ['Mức', 'Kết quả', 'Nên dùng khi'],
              rows: [
                ['`Disable`', 'Không khử, giữ nguyên hạt', 'Chụp [[raw|RAW]] và tự khử nhiễu trên máy tính'],
                ['`Low`', 'Khử nhẹ, chi tiết còn nhiều', 'Chụp ban ngày, ISO thấp'],
                ['`Standard`', 'Cân bằng giữa mịn và chi tiết', '**Khuyên dùng cho mọi tình huống**'],
                ['`High`', 'Mịn nhưng da và tóc dễ bết, chụp liên tiếp chậm đi', 'Hạn chế dùng'],
                ['`Multi Shot`', 'Chụp nhanh 4 tấm rồi ghép thành một ảnh JPEG', 'Cảnh đứng yên trong chỗ tối'],
              ],
            },
          ],
        },
        {
          id: 'kiem-tra-lai',
          title: 'Kiểm tra lại trước khi ra khỏi nhà',
          blocks: [
            {
              type: 'table',
              head: ['Mục', 'Nên để', 'Chỉnh ở đâu'],
              rows: [
                ['Ngôn ngữ', '`English`', 'Tab cờ lê 2'],
                ['`ISO Auto`', '`Max.:1600`', 'Tab máy ảnh 3'],
                ['`High ISO speed NR`', '`Standard`', 'Tab máy ảnh 3'],
                ['Chất lượng ảnh', '`L` mịn nhất ([[jpeg|JPEG]])', 'Tab máy ảnh 1'],
                ['Nút gạt lấy nét', '`AF`', 'Hông ống kính'],
                ['`STABILIZER`', '`ON`', 'Hông ống kính'],
                ['Bù trừ sáng', '`0`', 'Giữ `Av +/-` và xoay'],
                ['`Mode Dial`', '`Av`', 'Đỉnh máy'],
              ],
            },
            {
              type: 'callout',
              kind: 'tip',
              title: 'Ống ngắm mờ dù ảnh chụp ra nét?',
              text: [
                'Xoay núm nhỏ có dấu `+` và `-` cạnh ống ngắm cho tới khi các ô lấy nét và con số bên dưới rõ ràng. Núm này chỉnh theo mắt bạn, không ảnh hưởng tới ảnh.',
              ],
            },
          ],
        },
      ],
    },
  ],
}
