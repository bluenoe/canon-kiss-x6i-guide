import type { Chapter } from '../types.ts'

export const chapter6: Chapter = {
  number: 6,
  title: 'Cẩm nang thực chiến theo bối cảnh',
  description: 'Bộ thông số để cài ngay vào máy, kèm lý do và cách chỉnh khi ảnh chưa ưng.',
  lessons: [
    {
      slug: 'bang-tra-nhanh',
      title: 'Bảng tra nhanh cho mọi bối cảnh',
      navTitle: 'Bảng tra nhanh',
      summary: 'Tìm đúng dòng, cài vào máy, chụp thử một tấm rồi chỉnh. Trang này in ra giấy được để bỏ vào túi máy.',
      sections: [
        {
          id: 'bang-tong',
          title: 'Một bảng cho tất cả',
          blocks: [
            {
              type: 'table',
              head: ['Bối cảnh', 'Chế độ', 'Zoom', 'Khẩu', 'Tốc độ cần đạt', 'ISO'],
              rows: [
                ['[Ngoài trời nắng gắt](ngoai-troi#nang-gat)', '`Av`', 'Tùy ý', '`F8`', '`1/250` trở lên', '`100`'],
                ['[Bóng râm](ngoai-troi#bong-ram)', '`Av`', 'Tùy ý', '`F5.6`', '`1/125` trở lên', '`200–400`'],
                ['[Trong nhà buổi tối](trong-nha-buoi-toi)', '`Av`', '18–35mm', '`F3.5–4.5`', '`1/60` – `1/100`', '`400–1600`'],
                ['[Chân dung](chan-dung)', '`Av`', '50–55mm', '`F5.6`', '`1/125` trở lên', '`100–800`'],
                ['[Phong cảnh](phong-canh-nhom#phong-canh)', '`Av`', '18–24mm', '`F8–F11`', '`1/60` trở lên', '`100–200`'],
                ['[Nhóm đông người](phong-canh-nhom#nhom-dong)', '`Av`', '24–35mm', '`F8`', '`1/125` trở lên', '`100–800`'],
                ['Trẻ con, thú cưng chạy', '`Tv`', 'Tùy ý', 'Máy chọn', '`1/500`', '`AUTO`'],
              ],
              caption: 'Đây là điểm xuất phát, không phải đáp án cố định. Chụp thử rồi chỉnh tiếp.',
            },
          ],
        },
        {
          id: 'truoc-khi-bam',
          title: 'Bốn giây trước khi bấm máy',
          blocks: [
            {
              type: 'steps',
              items: [
                '**ISO** có đúng với chỗ này không?',
                '**Số F** có hợp ý đồ không: mờ phông hay nét đều?',
                '**Tốc độ** khi nhấn nửa cò có đủ nhanh không?',
                '**Điểm nét** có nằm đúng mắt hoặc chủ thể không?',
              ],
            },
          ],
        },
        {
          id: 'quy-tac-nho',
          title: 'Những con số nên thuộc',
          blocks: [
            {
              type: 'table',
              head: ['Nhớ', 'Để làm gì'],
              rows: [
                ['`1/100`', 'Cầm tay an toàn trên cả dải zoom ống kit'],
                ['`F8`', 'Nét đều, dùng cho nhóm và phong cảnh'],
                ['`F5.6` ở 55mm', 'Xóa phông mạnh nhất của ống kit'],
                ['`ISO 1600`', 'Trần nên giữ trên Kiss X6i'],
                ['`1/200`', 'Tốc độ nhanh nhất khi dùng flash cóc'],
                ['`-1`', 'Bù sáng khi trời hoặc áo trắng bị cháy'],
              ],
            },
          ],
        },
      ],
    },
    {
      slug: 'ngoai-troi',
      title: 'Ngoài trời ban ngày: nắng gắt và bóng râm',
      navTitle: 'Ngoài trời ban ngày',
      summary: 'Ánh sáng dư dả nên thông số dễ. Cái khó là bóng gắt trên mặt và bầu trời bị cháy trắng.',
      sections: [
        {
          id: 'nang-gat',
          title: 'Nắng gắt',
          blocks: [
            {
              type: 'recipe',
              title: 'Cài đặt gợi ý khi nắng gắt',
              settings: [
                { label: 'Chế độ', value: 'Av' },
                { label: 'Khẩu độ', value: 'F8', note: 'Chụp người thì F5.6' },
                { label: 'ISO', value: '100' },
                { label: 'Tốc độ', value: '1/250 – 1/500', note: 'Máy tự tính' },
                { label: 'Bù sáng', value: '0 đến -1' },
                { label: 'White Balance', value: 'AWB' },
              ],
            },
            {
              type: 'ul',
              items: [
                '**Tránh 11h đến 14h** khi chụp người. Nắng đứng bóng tạo quầng đen dưới mắt.',
                '**Đưa người vào chỗ râm** gần đó, hoặc cho người quay lưng về phía mặt trời.',
                '**Người quay lưng ra nắng thì mặt tối:** nhấn nút tia sét để [[fill-flash|đánh flash bù]], đứng trong khoảng 2m.',
              ],
            },
            {
              type: 'callout',
              kind: 'warning',
              title: 'Flash ngoài nắng dễ cháy ảnh',
              text: [
                'Bật flash là tốc độ bị khóa tối đa ở [[flash-sync|1/200]]. Nếu `200` nhấp nháy trong ống ngắm thì khép khẩu về `F8` đến `F11` và giữ ISO 100.',
              ],
            },
          ],
        },
        {
          id: 'nhap-nhay-4000',
          title: 'Tốc độ nhấp nháy ở 4000',
          blocks: [
            {
              type: 'p',
              text: 'Kiss X6i chụp nhanh nhất là `1/4000`. Số `4000` nhấp nháy nghĩa là máy muốn nhanh hơn nữa mà không được, ảnh sẽ [[overexposed|cháy sáng]].',
            },
            {
              type: 'steps',
              items: [
                '**Xem lại ISO.** Chín trên mười lần là do quên hạ ISO từ tối hôm trước. Đưa về `100`.',
                '**Khép khẩu** từ `F3.5` hoặc `F5.6` lên `F8`.',
                'Vẫn nhấp nháy thì khép tới `F11`, hoặc chuyển vào chỗ râm.',
              ],
            },
            {
              type: 'p',
              text: 'Ví dụ: nắng gắt, `F5.6`, ISO 800 cần khoảng `1/6400` nên máy chịu thua. Hạ về ISO 100, tốc độ chỉ còn khoảng `1/800`, thoải mái.',
            },
          ],
        },
        {
          id: 'bong-ram',
          title: 'Bóng râm và trời nhiều mây',
          blocks: [
            {
              type: 'p',
              text: 'Đây là ánh sáng đẹp nhất để chụp người: mềm, đều, không có bóng gắt.',
            },
            {
              type: 'recipe',
              title: 'Cài đặt gợi ý trong bóng râm',
              settings: [
                { label: 'Chế độ', value: 'Av' },
                { label: 'Khẩu độ', value: 'F5.6' },
                { label: 'ISO', value: '200 – 400' },
                { label: 'Tốc độ', value: '1/125 trở lên' },
                { label: 'Bù sáng', value: '0 đến +1/3' },
                { label: 'White Balance', value: 'Shade', note: 'Hoặc Cloudy, nếu ảnh ngả xanh' },
              ],
            },
            {
              type: 'callout',
              kind: 'tip',
              title: 'Tránh phông sáng chói',
              text: [
                'Người đứng trong râm mà phía sau là đường nắng thì phông sẽ trắng xóa. Đổi góc đứng để phía sau cũng là bóng râm, cây hoặc tường.',
              ],
            },
          ],
        },
      ],
    },
    {
      slug: 'trong-nha-buoi-toi',
      title: 'Trong nhà buổi tối: đủ sáng, đủ nét, không rỗ',
      navTitle: 'Trong nhà buổi tối',
      summary: 'Bối cảnh khó nhất với ống kit. Bí quyết là zoom về góc rộng và giữ ba con số trong khoảng cho phép.',
      sections: [
        {
          id: 'cong-thuc',
          title: 'Công thức cân bằng',
          blocks: [
            {
              type: 'recipe',
              title: 'Cài đặt gợi ý trong nhà buổi tối',
              settings: [
                { label: 'Chế độ', value: 'Av' },
                { label: 'Zoom', value: '18 – 35mm' },
                { label: 'Khẩu độ', value: 'F3.5 – F4.5', note: 'Số nhỏ nhất ống cho phép' },
                { label: 'Tốc độ', value: '1/60 – 1/100' },
                { label: 'ISO', value: '400 – 1600' },
                { label: 'Chống rung', value: 'ON' },
              ],
            },
            {
              type: 'steps',
              items: [
                '**Zoom về 18–24mm và bước lại gần.** Riêng việc này đã cho bạn thêm khoảng 1 stop ánh sáng.',
                '**Mở khẩu hết cỡ**, xoay `Main Dial` sang trái tới khi dừng.',
                '**Để `ISO AUTO`** với trần 1600.',
                '**Nhấn nửa cò, đọc tốc độ.** Từ `1/60` trở lên thì chụp, thấp hơn thì tìm thêm ánh sáng.',
              ],
            },
          ],
        },
        {
          id: 'zoom-lam-hong-anh',
          title: 'Vì sao zoom 55mm trong nhà lại hỏng ảnh',
          blocks: [
            {
              type: 'p',
              text: 'Cùng một phòng khách, cùng ánh đèn, chỉ khác mức zoom:',
            },
            {
              type: 'table',
              head: ['', 'Zoom 18mm, đứng gần', 'Zoom 55mm, đứng xa'],
              rows: [
                ['Khẩu lớn nhất', '`F3.5`', '`F5.6`'],
                ['Tốc độ an toàn', '`1/60`', '`1/100`'],
                ['ISO cần có', '`800`', 'khoảng `3200`'],
                ['Kết quả', 'Sạch, sáng', '[[noise|Rỗ]] rõ'],
              ],
            },
          ],
        },
        {
          id: 'them-anh-sang',
          title: 'Thêm ánh sáng mà không cần mua gì',
          blocks: [
            {
              type: 'ul',
              items: [
                'Bật hết đèn trong phòng, mở cả đèn bếp và đèn bàn.',
                'Cho người ngồi **quay mặt về phía** đèn, cách khoảng 1 đến 2m.',
                'Tì khuỷu tay lên bàn hoặc tựa vai vào tường để chụp được ở `1/30` khi người ngồi yên.',
                'Bảo mọi người giữ yên một nhịp trước khi bấm.',
              ],
            },
          ],
        },
        {
          id: 'dung-flash-coc',
          title: 'Dùng flash cóc cho tự nhiên',
          blocks: [
            {
              type: 'steps',
              items: [
                'Chuyển sang `P`, nhấn nút tia sét để bật [[built-in-flash|flash cóc]].',
                'Đặt ISO `400` đến `800` để phông nền không đen kịt.',
                'Đứng cách người chụp 1.5 đến 3m, tránh để người đứng sát tường.',
                'Ảnh bị bệt trắng thì nhấn `Q`, giảm mức bù sáng flash về `-1`.',
              ],
            },
            {
              type: 'callout',
              kind: 'tip',
              title: 'Làm mềm flash bằng khăn giấy',
              text: ['Che một lớp khăn giấy trắng mỏng trước đèn, bóng đổ sẽ dịu đi thấy rõ. Đổi lại đèn yếu hơn, nên đứng gần thêm một chút.'],
            },
            {
              type: 'callout',
              kind: 'tip',
              title: 'Bớt mắt đỏ',
              text: ['Vào `MENU`, tab máy ảnh 1, bật `Red-eye reduc.` thành `Enable`. Bật thêm đèn phòng cũng giúp giảm [[red-eye|mắt đỏ]].'],
            },
          ],
        },
        {
          id: 'mau-vang',
          title: 'Ảnh ngả vàng dưới đèn trong nhà',
          blocks: [
            {
              type: 'p',
              text: 'Nhấn phím `WB` và đổi [[white-balance|cân bằng trắng]] theo loại đèn. Đèn vàng ấm chọn `Tungsten light`, đèn tuýp trắng chọn `White fluorescent light`. Muốn giữ không khí ấm cúng thì cứ để `AWB`.',
            },
          ],
        },
      ],
    },
    {
      slug: 'chan-dung',
      title: 'Chụp người: chân dung đẹp nhất với ống kit',
      navTitle: 'Chân dung',
      summary: 'Ống kit vẫn xóa phông được nếu bạn sắp xếp đúng khoảng cách. Vị trí đứng quan trọng hơn thông số.',
      sections: [
        {
          id: 'cai-dat',
          title: 'Cài đặt máy',
          blocks: [
            {
              type: 'recipe',
              title: 'Cài đặt gợi ý cho chân dung',
              settings: [
                { label: 'Chế độ', value: 'Av' },
                { label: 'Zoom', value: '50 – 55mm' },
                { label: 'Khẩu độ', value: 'F5.6', note: 'Nhỏ nhất ở mức zoom này' },
                { label: 'Tốc độ', value: '1/125 trở lên' },
                { label: 'ISO', value: '100 – 800' },
                { label: 'Lấy nét', value: 'ONE SHOT', note: '1 điểm, đặt vào mắt' },
                { label: 'Picture Style', value: 'P (Portrait)' },
              ],
            },
          ],
        },
        {
          id: 'khoang-cach',
          title: 'Ba khoảng cách tạo nên phông mờ',
          blocks: [
            {
              type: 'figure',
              id: 'portrait-distance',
              caption: 'Bạn đứng gần mẫu, mẫu đứng xa phông. Tỉ lệ này quyết định độ mờ.',
            },
            {
              type: 'steps',
              items: [
                '**Zoom 55mm** trước, rồi mới di chuyển chân để bố cục.',
                '**Bạn cách mẫu 1.5 đến 2m**, lấy từ ngực hoặc thắt lưng trở lên. Càng gần phông càng mờ.',
                '**Mẫu cách phông 2 đến 3m trở lên.** Đừng để mẫu tựa lưng vào tường.',
                '**Chọn phông có chiều sâu:** hàng cây, dãy đèn, con hẻm. Tường phẳng thì mờ cũng không đẹp.',
              ],
            },
            {
              type: 'callout',
              kind: 'tradeoff',
              title: 'Chụp toàn thân thì khó xóa phông',
              text: ['Muốn lấy cả người bạn phải lùi xa, phông sẽ nét dần lên. Với ống kit, ảnh nửa người hoặc cận mặt mới cho [[bokeh|phông mờ]] rõ.'],
            },
          ],
        },
        {
          id: 'lay-net-vao-mat',
          title: 'Lấy nét vào mắt',
          blocks: [
            {
              type: 'p',
              text: 'Người xem luôn nhìn vào mắt trước. Mắt nét thì cả tấm ảnh trông nét. Chọn [1 điểm lấy nét](chon-diem-lay-net#cac-buoc), đặt lên con mắt gần máy nhất, nhấn nửa cò, nghe bíp rồi chụp.',
            },
          ],
        },
        {
          id: 'picture-style',
          title: 'Đổi Picture Style sang Portrait',
          blocks: [
            {
              type: 'steps',
              items: [
                'Nhấn phím điều hướng **xuống**, hoặc nhấn `Q` rồi chạm ô [[picture-style|Picture Style]].',
                'Chọn `P` (`Portrait`), nhấn `SET`.',
              ],
            },
            {
              type: 'p',
              text: 'Kiểu này cho da hồng hào và nét mềm hơn `Standard`. Nhớ đổi về `Auto` hoặc `Standard` khi chụp thứ khác.',
            },
            {
              type: 'callout',
              kind: 'warning',
              title: 'Hai chữ P khác nhau',
              text: ['Chữ `P` trong Picture Style là Portrait (chân dung). Chữ `P` trên `Mode Dial` là Program (chế độ chụp). Chụp chân dung thì bánh xe vẫn để ở `Av`.'],
            },
          ],
        },
        {
          id: 'meo-hay',
          title: 'Mẹo để người mẫu đẹp hơn',
          blocks: [
            {
              type: 'ul',
              items: [
                'Đặt máy ngang tầm mắt người mẫu. Chụp trẻ con thì ngồi xuống.',
                'Cho người mẫu xoay vai nghiêng khoảng 45 độ, mặt quay lại nhìn máy.',
                'Tìm ánh sáng từ một bên: cạnh cửa sổ, dưới mái hiên, dưới tán cây.',
                'Chụp nhiều tấm, vì chớp mắt là chuyện thường.',
              ],
            },
          ],
        },
      ],
    },
    {
      slug: 'phong-canh-nhom',
      title: 'Phong cảnh và nhóm đông: nét từ trước ra sau',
      navTitle: 'Phong cảnh và nhóm',
      summary: 'Hai tình huống khác nhau nhưng cần cùng một thứ: vùng nét dày. Câu trả lời là `F8` đến `F11`.',
      sections: [
        {
          id: 'phong-canh',
          title: 'Phong cảnh',
          blocks: [
            {
              type: 'recipe',
              title: 'Cài đặt gợi ý cho phong cảnh',
              settings: [
                { label: 'Chế độ', value: 'Av' },
                { label: 'Zoom', value: '18 – 24mm' },
                { label: 'Khẩu độ', value: 'F8 – F11' },
                { label: 'ISO', value: '100 – 200' },
                { label: 'Tốc độ', value: '1/60 trở lên', note: 'Chậm hơn thì dùng chân máy' },
                { label: 'Picture Style', value: 'L (Landscape)' },
              ],
            },
            {
              type: 'figure',
              id: 'depth-of-field',
              caption: 'Vùng tô màu là vùng nét. Khép khẩu làm vùng này dày lên cả về phía trước lẫn phía sau.',
            },
            {
              type: 'ul',
              items: [
                '**Lấy nét vào vật cách khoảng 2 đến 3m** ở 18mm `F8`. Từ hơn 1m tới chân trời đều đủ nét.',
                '**Trời trắng bệch thì bù `-1`**, hoặc chờ sáng sớm và chiều muộn.',
                '**Thêm tiền cảnh:** một tảng đá, bông hoa, con thuyền để ảnh có chiều sâu.',
                '**Giữ đường chân trời thẳng.** Bật lưới trong Live View nếu hay bị nghiêng.',
              ],
            },
          ],
        },
        {
          id: 'chan-may',
          title: 'Khi máy đặt trên chân',
          blocks: [
            {
              type: 'steps',
              items: [
                'ISO về `100`, khẩu `F8` đến `F11`, tốc độ chậm bao nhiêu cũng được.',
                'Gạt [[stabilizer|STABILIZER]] về `OFF`.',
                'Đặt [[self-timer|hẹn giờ 2 giây]] để máy hết rung do ngón tay.',
              ],
            },
          ],
        },
        {
          id: 'nhom-dong',
          title: 'Nhóm đông người',
          blocks: [
            {
              type: 'recipe',
              title: 'Cài đặt gợi ý cho ảnh nhóm',
              settings: [
                { label: 'Chế độ', value: 'Av' },
                { label: 'Zoom', value: '24 – 35mm' },
                { label: 'Khẩu độ', value: 'F8', note: 'Một hàng thì F5.6 là đủ' },
                { label: 'Tốc độ', value: '1/125 trở lên' },
                { label: 'ISO', value: '100 – 800' },
                { label: 'Lấy nét', value: 'ONE SHOT', note: '1 điểm' },
              ],
            },
            {
              type: 'ul',
              items: [
                '**Xếp hàng càng ít càng tốt**, các hàng đứng sát nhau.',
                '**Lấy nét vào mặt người ở hàng đầu** nếu có hai hàng, hoặc hàng giữa nếu có ba hàng.',
                '**Đừng để ai sát mép khung** ở 18mm, mặt sẽ bị kéo giãn.',
                '**Chụp ít nhất 5 tấm.** Nhóm càng đông càng chắc chắn có người nhắm mắt.',
              ],
            },
            {
              type: 'callout',
              kind: 'tradeoff',
              title: 'Nhóm đông trong nhà buổi tối',
              text: [
                '`F8` trong nhà sẽ đẩy ISO lên quá cao. Xếp mọi người thành **một hàng**, mở `F4` đến `F5.6`, bật thêm đèn và dùng flash nếu đứng trong khoảng 4m.',
              ],
            },
          ],
        },
      ],
    },
    {
      slug: 'xu-ly-su-co',
      title: 'Xử lý sự cố nhanh: cháy sáng, rung mờ, rỗ hạt',
      navTitle: 'Xử lý sự cố nhanh',
      summary: 'Nhìn ảnh vừa chụp, tìm triệu chứng, làm theo cách chữa.',
      sections: [
        {
          id: 'bang-chan-doan',
          title: 'Bảng chẩn đoán',
          blocks: [
            {
              type: 'table',
              head: ['Triệu chứng', 'Nguyên nhân thường gặp', 'Chữa ngay'],
              rows: [
                ['Trắng xóa, mất chi tiết', 'Máy đo sáng nhầm, ISO còn cao', 'Bù `-1`, xem lại ISO'],
                ['Tối đen', 'Mức bù sáng còn ở số âm, ngược sáng', 'Đưa bù về `0` hoặc `+1`, bật flash bù'],
                ['Cả ảnh nhòe', '[[camera-shake|Rung tay]]', 'Tốc độ từ `1/100`, bật IS'],
                ['Chỉ người nhòe', '[[motion-blur|Chủ thể di chuyển]]', 'Tốc độ từ `1/250` đến `1/500`'],
                ['Phông nét, người mờ', 'Sai điểm lấy nét', 'Chọn 1 điểm, đặt vào mắt'],
                ['Ảnh nào cũng mờ', 'Nút gạt đang ở `MF`', 'Gạt về `AF`'],
                ['Lấm tấm hạt', 'ISO quá cao', 'Xem [4 bước giảm nhiễu](#giam-nhieu)'],
                ['Ngả vàng hoặc xanh', 'Sai cân bằng trắng', 'Đổi `WB` theo loại đèn'],
                ['Bấm mà máy không chụp', 'Chưa lấy được nét, hoặc thẻ đầy', 'Dời điểm nét, kiểm tra thẻ và pin'],
              ],
            },
          ],
        },
        {
          id: 'chay-sang',
          title: 'Ảnh bị cháy sáng',
          blocks: [
            {
              type: 'steps',
              items: [
                'Ở `P`, `Av` hoặc `Tv`: giữ nút [[av-button|Av +/-]] và xoay `Main Dial` sang trái tới `-1`.',
                'Chụp lại. Vẫn cháy thì xuống `-2`.',
                'Xem lại [[histogram|biểu đồ sáng]]: cột không còn dồn sát mép phải là được.',
                'Chụp xong nhớ đưa về `0`.',
              ],
            },
            {
              type: 'p',
              text: 'Ở `M` không có bù sáng. Bạn tăng tốc độ, khép khẩu hoặc hạ ISO tới khi vạch lệch về phía `-1`.',
            },
          ],
        },
        {
          id: 'rung-mo',
          title: 'Ảnh bị rung mờ',
          blocks: [
            {
              type: 'steps',
              items: [
                'Kiểm tra `STABILIZER` đang ở `ON` và nút lấy nét ở `AF`.',
                'Tăng tốc độ lên ít nhất `1/100`: ở `Av` thì mở khẩu hoặc tăng ISO, ở `Tv` thì xoay thẳng tốc độ.',
                'Zoom ngắn lại. 18mm chịu rung tốt hơn 55mm khoảng ba lần.',
                'Sửa tư thế: khuỷu tay ép sát người, tay trái đỡ **dưới** ống kính, thở ra rồi bấm nhẹ.',
              ],
            },
          ],
        },
        {
          id: 'giam-nhieu',
          title: 'Ảnh bị rỗ: 4 bước giảm nhiễu',
          blocks: [
            {
              type: 'steps',
              items: [
                '**Mở khẩu hết cỡ và zoom về góc rộng.** `F3.5` ở 18mm cho gấp hơn hai lần ánh sáng của `F5.6` ở 55mm.',
                '**Hạ tốc độ xuống sát mức an toàn.** Người ngồi yên thì `1/60` là đủ, không cần `1/200`.',
                '**Thêm ánh sáng tại chỗ.** Lại gần đèn hoặc cửa sổ, tì máy lên bàn, bật thêm đèn.',
                '**Hạ ISO về 1600 hoặc thấp hơn**, để `High ISO speed NR` ở `Standard`, và chụp đủ sáng ngay từ đầu thay vì kéo sáng sau.',
              ],
            },
            {
              type: 'callout',
              kind: 'tip',
              title: 'Mẹo flash cóc: từ ISO 3200 xuống 400',
              text: [
                'Khi bốn bước trên vẫn chưa đủ, chuyển sang `P`, bật [[built-in-flash|flash cóc]] và đặt ISO `400`. Đứng cách chủ thể 1.5 đến 3m.',
                'Ảnh sạch hẳn vì đèn đã lo phần sáng. Che thêm một lớp khăn giấy mỏng để ánh sáng bớt gắt.',
              ],
            },
          ],
        },
      ],
    },
  ],
}
