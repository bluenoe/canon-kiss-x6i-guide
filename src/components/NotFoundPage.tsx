import { Link } from './Link.tsx'

export function NotFoundPage() {
  return (
    <div className="content">
      <header className="page-head">
        <h1>Không tìm thấy trang này</h1>
        <p className="lead">Đường dẫn có thể đã đổi hoặc bị gõ sai. Bạn tìm lại từ mục lục nhé.</p>
        <div className="actions">
          <Link to="" className="button button-primary">Về trang bắt đầu</Link>
        </div>
      </header>
    </div>
  )
}
