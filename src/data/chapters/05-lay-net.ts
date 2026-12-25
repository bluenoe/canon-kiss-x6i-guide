import type { Chapter } from '../types.ts'

export const chapter5: Chapter = {
  number: 5,
  title: 'Lấy nét và 9 điểm AF',
  description: 'Bảo máy nét vào đúng chỗ bạn muốn, thay vì để nó đoán.',
  lessons: [
    {
      slug: 'che-do-lay-net',
      title: 'ONE SHOT, AI SERVO và AI FOCUS',
      navTitle: 'Ba chế độ lấy nét',
      summary: 'Chủ thể đứng yên dùng `ONE SHOT`, chủ thể di chuyển dùng `AI SERVO`. Phần còn lại là chi tiết.',
      sections: [
        {
          id: 'so-sanh',
          title: 'So sánh ba chế độ',
          blocks: [
            {
              type: 'table',
              head: ['', '`ONE SHOT`', '`AI SERVO`', '`AI FOCUS`'],
              rows: [
                ['Cách hoạt động', 'Nét một lần rồi khóa', 'Bám nét liên tục', 'Máy tự chọn một trong hai'],
                ['Dành cho', 'Người đứng yên, đồ vật, phong cảnh', 'Trẻ con chạy, xe, thú cưng', 'Chủ thể lúc đứng lúc chạy'],
                ['Tiếng bíp khi nét', 'Có', 'Không', 'Có, khi đang đứng yên'],
                ['Khóa nét rồi bố cục lại', 'Được', 'Không', 'Không chắc chắn'],
                ['Chưa nét có chụp được không', 'Không, máy từ chối', 'Có, nên dễ ra ảnh mờ', 'Tùy lúc'],
              ],
            },
            {
              type: 'callout',
              kind: 'remember',
              title: 'Nhớ nhanh',
              text: ['Chụp thứ **ngồi yên** thì `ONE SHOT`. Chụp thứ **có thể chạy khỏi khung hình** thì `AI SERVO`.'],
            },
          ],
        },
        {
          id: 'cach-doi',
          title: 'Cách đổi trên Kiss X6i',
          blocks: [
            {
              type: 'steps',
              items: [
                'Kiểm tra nút gạt trên ống kính đang ở `AF`.',
                'Xoay `Mode Dial` về `P`, `Tv`, `Av` hoặc `M`.',
                'Nhấn phím điều hướng **phải** (có chữ `AF`).',
                'Chọn chế độ bằng phím trái phải, nhấn `SET`.',
              ],
            },
          ],
        },
        {
          id: 'one-shot',
          title: 'ONE SHOT: khóa nét rồi bố cục lại',
          blocks: [
            {
              type: 'p',
              text: 'Ở [[one-shot|ONE SHOT]], nét được giữ nguyên chừng nào bạn còn giữ nửa cò. Nhờ vậy bạn có thể lấy nét vào mặt người rồi hơi lia máy để người lệch sang một bên.',
            },
            {
              type: 'callout',
              kind: 'warning',
              title: 'Khóa nét rồi đừng bước tới bước lui',
              text: ['Nét bị khóa theo **khoảng cách**. Bạn hoặc người mẫu nhích tới nửa bước là lệch nét, phải thả nút và lấy nét lại.'],
            },
          ],
        },
        {
          id: 'ai-servo',
          title: 'AI SERVO: giữ nửa cò và bám theo',
          blocks: [
            {
              type: 'steps',
              items: [
                'Chọn điểm lấy nét **giữa**, đây là điểm nhạy nhất.',
                'Đặt tốc độ từ `1/500` trở lên (chế độ `Tv`).',
                'Đưa điểm giữa vào chủ thể, nhấn nửa cò và **giữ suốt** trong lúc lia máy theo.',
                'Bấm hết khi khoảnh khắc đẹp tới. Đổi Drive sang chụp liên tiếp để có nhiều tấm chọn (tối đa khoảng 5 ảnh mỗi giây).',
              ],
            },
            {
              type: 'p',
              text: 'Ở [[ai-servo|AI SERVO]] không có tiếng bíp và chấm báo nét không sáng cố định. Đó là bình thường, vì máy vẫn đang chỉnh nét liên tục.',
            },
          ],
        },
        {
          id: 'ai-focus',
          title: 'AI FOCUS: vì sao không nên để mãi',
          blocks: [
            {
              type: 'p',
              text: '[[ai-focus|AI FOCUS]] nghe như lựa chọn hoàn hảo, nhưng bạn không biết máy đang ở kiểu nào. Lia máy để bố cục lại, máy có thể tưởng chủ thể di chuyển và lấy nét lại vào phông nền.',
            },
            {
              type: 'callout',
              kind: 'tip',
              title: 'Nên để mặc định là ONE SHOT',
              text: ['Phần lớn ảnh hằng ngày là vật tĩnh. Để `ONE SHOT`, khi nào chụp trẻ con hay thú cưng thì chủ động đổi sang `AI SERVO`.'],
            },
          ],
        },
      ],
    },
    {
      slug: 'chon-diem-lay-net',
      title: 'Chọn một điểm lấy nét và đặt vào mắt',
      navTitle: 'Chọn 1 điểm lấy nét',
      summary: 'Thay đổi nhỏ nhưng cho kết quả rõ nhất với ảnh chụp người: tự chọn 1 điểm thay vì để máy chọn trong 9 điểm.',
      sections: [
        {
          id: 'vi-sao',
          title: 'Vì sao không để máy tự chọn 9 điểm',
          blocks: [
            {
              type: 'p',
              text: 'Khi cả 9 [[af-point|điểm]] cùng bật, máy thường nét vào **vật gần nhất**. Vật gần nhất hay là bàn tay, chóp mũi, bó hoa hoặc lan can, hiếm khi là đôi mắt.',
            },
            {
              type: 'figure',
              id: 'af-points',
              caption: 'Chín điểm lấy nét xếp hình thoi. Điểm đỏ đang được chọn và đặt vào mắt người mẫu.',
            },
            {
              type: 'table',
              head: ['', 'Tự động 9 điểm', 'Chọn 1 điểm'],
              rows: [
                ['Ai quyết định chỗ nét', 'Máy đoán', 'Bạn'],
                ['Chụp chân dung', 'Hay nét vào mũi, vai', 'Nét đúng mắt'],
                ['Có vật chắn phía trước', 'Nét vào vật chắn', 'Lách qua được'],
                ['Tốc độ thao tác', 'Nhanh', 'Chậm hơn vài giây lúc đầu'],
              ],
            },
          ],
        },
        {
          id: 'cac-buoc',
          title: 'Chọn 1 điểm trong 4 bước',
          blocks: [
            {
              type: 'steps',
              items: [
                'Để `Mode Dial` ở `P`, `Tv`, `Av` hoặc `M`. Ở `A+` máy không cho chọn.',
                'Nhấn nút **chọn điểm lấy nét** ở góc trên cùng bên phải mặt sau. Nhấn rồi thả ra, không cần giữ.',
                'Nhìn vào ống ngắm hoặc màn hình, dùng phím điều hướng (hoặc xoay `Main Dial`) đưa điểm sáng **đỏ** tới chỗ mong muốn.',
                'Nhấn nửa cò để lấy nét rồi chụp. Điểm này được giữ nguyên cho các tấm sau.',
              ],
            },
            {
              type: 'callout',
              kind: 'tip',
              title: 'Nút SET là phím tắt về giữa',
              text: [
                'Sau khi nhấn nút chọn điểm, bấm `SET` để chuyển qua lại giữa **điểm giữa** và **tự động 9 điểm**. Thấy cả 9 điểm cùng sáng nghĩa là đang ở tự động.',
              ],
            },
          ],
        },
        {
          id: 'dat-vao-mat',
          title: 'Đặt điểm nét vào đúng mắt',
          blocks: [
            {
              type: 'ul',
              items: [
                '**Cầm máy dọc, chụp nửa người:** chọn một trong các điểm nằm phía trên của khung dọc, trùng với vị trí khuôn mặt.',
                '**Người quay nghiêng:** nét vào con mắt **gần ống kính** hơn.',
                '**Người đeo kính:** nét vào gọng kính cạnh mắt, vì mặt kính phản chiếu dễ làm máy nhầm.',
                '**Hai người:** cho hai người đứng cùng một khoảng cách tới máy, nét vào một người và khép khẩu về `F8`.',
              ],
            },
          ],
        },
        {
          id: 'may-khong-net-duoc',
          title: 'Khi máy cứ rà mãi không nét',
          blocks: [
            {
              type: 'p',
              text: 'Hệ thống AF cần thấy sự tương phản. Tường trơn, trời xanh, áo một màu hoặc chỗ quá tối đều làm ống kính chạy ra chạy vào.',
            },
            {
              type: 'table',
              head: ['Nguyên nhân', 'Cách xử lý'],
              rows: [
                ['Bề mặt trơn, một màu', 'Dời điểm nét tới mép áo, đường viền, chữ'],
                ['Quá tối', 'Dùng điểm giữa. Bật flash cóc lên, đèn sẽ nháy trước để hỗ trợ lấy nét trong khoảng 4m'],
                ['Đứng quá gần', 'Ống kit cần cách chủ thể ít nhất khoảng 25cm, tính từ cảm biến. Lùi lại một chút'],
                ['Chụp qua kính, lưới, song sắt', 'Áp sát ống kính vào vật chắn, hoặc gạt sang [[mf|MF]] và xoay tay'],
                ['Không có tiếng động gì', 'Nút gạt đang ở `MF`. Xem lại [Hông trái và ống kính](hong-may-ong-kinh#af-mf)'],
              ],
            },
          ],
        },
        {
          id: 'live-view',
          title: 'Ngắm qua màn hình thì khác',
          blocks: [
            {
              type: 'p',
              text: 'Chín điểm hình thoi chỉ áp dụng khi nhìn qua **ống ngắm**. Khi ngắm bằng màn hình (Live View), máy dùng cách lấy nét khác: bạn chạm thẳng vào mặt người trên màn hình để chọn chỗ nét.',
            },
            {
              type: 'callout',
              kind: 'tradeoff',
              title: 'Màn hình dễ dùng, ống ngắm nhanh hơn',
              text: ['Live View trên dòng máy này lấy nét chậm và tốn pin hơn. Dùng nó khi đặt máy thấp, đưa cao hoặc trên chân máy. Chụp người và chuyển động thì nhìn qua ống ngắm.'],
            },
          ],
        },
      ],
    },
  ],
}
