/**
 * Kiểu dữ liệu cho toàn bộ nội dung tài liệu.
 *
 * Chuỗi `Rich` dùng một cú pháp đánh dấu nhỏ (xem src/lib/markup.ts):
 *   [[iso]] hoặc [[iso|độ nhạy sáng]]    thuật ngữ bấm được, trỏ tới id trong glossaryData.ts
 *   **chữ đậm**
 *   `Av +/-`                              nút bấm, menu hoặc giá trị hiện trên máy
 *   [chữ](slug) hoặc [chữ](slug#mục)      liên kết sang bài khác
 */
export type Rich = string

export type CalloutKind = 'tip' | 'warning' | 'tradeoff' | 'remember'

export type FigureId =
  | 'camera-top'
  | 'camera-back'
  | 'camera-side'
  | 'mode-dial'
  | 'meter'
  | 'triangle'
  | 'aperture'
  | 'shutter-scale'
  | 'iso-scale'
  | 'focal-length'
  | 'crop'
  | 'variable-aperture'
  | 'af-points'
  | 'portrait-distance'
  | 'depth-of-field'

export interface TableBlock {
  type: 'table'
  head: Rich[]
  rows: Rich[][]
  caption?: Rich
}

/** Một bộ thông số gợi ý để cài vào máy. */
export interface RecipeBlock {
  type: 'recipe'
  title: string
  settings: { label: string; value: string; note?: Rich }[]
}

export type Block =
  | { type: 'p'; text: Rich }
  | { type: 'h3'; text: string }
  | { type: 'ul'; items: Rich[] }
  | { type: 'steps'; items: Rich[] }
  /** Danh sách bộ phận/khái niệm. `marker` khớp với số trên hình minh họa. */
  | { type: 'defs'; items: { marker?: string; name: Rich; text: Rich }[] }
  | { type: 'callout'; kind: CalloutKind; title: string; text: Rich[] }
  | { type: 'figure'; id: FigureId; caption: Rich }
  | TableBlock
  | RecipeBlock

export interface Section {
  /** Dùng làm anchor trên URL, duy nhất trong một bài. */
  id: string
  title: string
  blocks: Block[]
}

export interface Lesson {
  /** Dùng làm đường dẫn, duy nhất trên toàn trang. */
  slug: string
  title: string
  /** Tên ngắn trong mục lục bên trái. */
  navTitle: string
  summary: Rich
  sections: Section[]
}

export interface Chapter {
  number: number
  title: string
  /** Một câu mô tả hiện ở trang bắt đầu. */
  description: string
  lessons: Lesson[]
}

export type GlossaryCategory =
  | 'exposure'
  | 'mode'
  | 'focus'
  | 'lens'
  | 'sharpness'
  | 'image'
  | 'flash'
  | 'control'

export type ImpactAspect = 'Sáng / tối' | 'Nét / mờ' | 'Xóa phông' | 'Màu sắc' | 'Nhiễu hạt' | 'Góc nhìn' | 'Thao tác'

export interface GlossaryTerm {
  id: string
  vi: string
  en: string
  /** Chữ hoặc ký hiệu thật sự thấy trên máy, ống kính hay màn hình. */
  onCamera?: string
  category: GlossaryCategory
  definition: Rich
  impacts: { aspect: ImpactAspect; text: Rich }[]
  example: Rich
  related: string[]
  /** Cách gọi khác để tìm kiếm, không hiển thị. */
  aliases?: string[]
}
