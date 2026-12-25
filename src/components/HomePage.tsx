import { chapters, glossaryPage, lessonEntries } from '../data/docsData.ts'
import { glossaryTerms } from '../data/glossaryData.ts'
import { Link } from './Link.tsx'
import { RichText } from './RichText.tsx'

const shortcuts = [
  { to: 'trong-nha-buoi-toi', label: 'Chụp trong nhà buổi tối' },
  { to: 'chan-dung', label: 'Chụp người, xóa phông' },
  { to: 'ngoai-troi/nhap-nhay-4000', label: 'Số 4000 nhấp nháy' },
  { to: 'xu-ly-su-co/rung-mo', label: 'Ảnh bị rung mờ' },
  { to: 'xu-ly-su-co/giam-nhieu', label: 'Ảnh bị rỗ hạt' },
  { to: 'cai-dat-ban-dau/doi-ngon-ngu', label: 'Đổi tiếng Nhật sang tiếng Anh' },
]

export function HomePage() {
  return (
    <div className="content home">
      <header className="page-head">
        <h1>Học chụp ảnh từ đầu với Canon Kiss X6i</h1>
        <p className="lead">
          Sổ tay cho người vừa cầm máy lần đầu. Mọi tên nút, menu và con số đều theo đúng chiếc EOS Kiss X6i (EOS
          650D) và ống kit EF-S 18-55mm f/3.5-5.6 IS II.
        </p>
        <div className="actions">
          <Link to={lessonEntries[0].lesson.slug} className="button button-primary">Học từ bài đầu tiên</Link>
          <Link to="bang-tra-nhanh" className="button">Mở bảng tra nhanh</Link>
        </div>
      </header>

      <section>
        <h2>Gặp từ lạ thì bấm vào</h2>
        <p>
          <RichText text="Chữ gạch chân nét đứt là thuật ngữ, ví dụ [[aperture|khẩu độ]], [[noise|nhiễu hạt]] hay [[av-mode|Av]]. Bấm để xem nghĩa ngay tại chỗ, không phải rời trang." />
        </p>
      </section>

      <section>
        <h2>Đang cần gấp?</h2>
        <ul className="shortcuts">
          {shortcuts.map(({ to, label }) => (
            <li key={to}><Link to={to}>{label}</Link></li>
          ))}
        </ul>
      </section>

      <section>
        <h2>Bảy chương</h2>
        <ol className="chapter-list">
          {chapters.map((chapter) => (
            <li key={chapter.number}>
              <span className="chapter-list-number" aria-hidden="true">{chapter.number}</span>
              <div>
                <h3>{chapter.title}</h3>
                <p>{chapter.description}</p>
                <ul>
                  {chapter.lessons.map((lesson) => (
                    <li key={lesson.slug}><Link to={lesson.slug}>{lesson.navTitle}</Link></li>
                  ))}
                </ul>
              </div>
            </li>
          ))}
          <li>
            <span className="chapter-list-number" aria-hidden="true">{glossaryPage.number}</span>
            <div>
              <h3>{glossaryPage.title}</h3>
              <p>{glossaryPage.description}</p>
              <ul>
                <li><Link to={glossaryPage.slug}>Tra {glossaryTerms.length} thuật ngữ</Link></li>
              </ul>
            </div>
          </li>
        </ol>
      </section>
    </div>
  )
}
