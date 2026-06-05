import { Clock, TrendingUp } from 'lucide-react';
import './NewsFeed.css';

const mockNews = [
  {
    id: 1,
    title: "Cảnh báo ùn tắc nghiêm trọng tại ngã tư Sở do thi công cống thoát nước",
    excerpt: "Sáng nay, hàng ngàn phương tiện kẹt cứng tại khu vực ngã tư Sở. Lực lượng chức năng đang tích cực phân luồng...",
    image: "https://images.unsplash.com/photo-1554223090-7e482851df45?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
    category: "Tình hình giao thông",
    time: "2 giờ trước",
    trending: true
  },
  {
    id: 2,
    title: "Bộ GTVT đề xuất thay đổi mức phạt lỗi vượt đèn đỏ",
    excerpt: "Dự thảo mới nhất của Bộ Giao thông Vận tải đề xuất tăng mức phạt đối với hành vi cố tình vượt đèn đỏ...",
    image: "https://images.unsplash.com/photo-1623884814988-12c823ea4d70?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
    category: "Luật mới",
    time: "4 giờ trước",
    trending: false
  },
  {
    id: 3,
    title: "Tai nạn liên hoàn trên cao tốc Long Thành - Dầu Giây",
    excerpt: "Vào khoảng 15h chiều nay, một vụ tai nạn liên hoàn giữa 3 xe ô tô đã xảy ra khiến giao thông tê liệt...",
    image: "https://images.unsplash.com/photo-1541899481282-d53bffe3c35d?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
    category: "Tin nóng",
    time: "5 giờ trước",
    trending: true
  },
  {
    id: 4,
    title: "Triển khai hệ thống camera phạt nguội mới tại 50 nút giao",
    excerpt: "Từ đầu tháng sau, thành phố sẽ đưa vào hoạt động thêm 50 cụm camera giám sát, hỗ trợ xử lý vi phạm...",
    image: "https://images.unsplash.com/photo-1558227691-41ea78d1f631?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
    category: "Công nghệ",
    time: "1 ngày trước",
    trending: false
  }
];

export default function NewsFeed() {
  return (
    <main className="container news-feed">
      <div className="news-header">
        <h2>Tin tức nổi bật</h2>
        <div className="news-filters">
          <button className="active">Mới nhất</button>
          <button>Nhiều người đọc</button>
        </div>
      </div>
      
      <div className="news-grid">
        {mockNews.map((news, index) => (
          <article key={news.id} className={`news-card ${index === 0 ? 'featured' : ''}`}>
            <div className="news-image-wrapper">
              <img src={news.image} alt={news.title} className="news-image" />
              <span className="news-category">{news.category}</span>
            </div>
            <div className="news-content">
              {news.trending && (
                <div className="trending-badge">
                  <TrendingUp size={14} />
                  <span>Đang hot</span>
                </div>
              )}
              <h3 className="news-title">{news.title}</h3>
              <p className="news-excerpt">{news.excerpt}</p>
              <div className="news-meta">
                <Clock size={14} />
                <span>{news.time}</span>
              </div>
            </div>
          </article>
        ))}
      </div>
    </main>
  );
}
