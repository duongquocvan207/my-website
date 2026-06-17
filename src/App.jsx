import { useState } from 'react'
import rentalHero from './assets/rental_hero.png'
import rentalVilla from './assets/rental_villa.png'
import rentalApartment from './assets/rental_apartment.png'
import rentalPenthouse from './assets/rental_penthouse.png'
import './App.css'

const initialProperties = [
  {
    id: 1,
    title: 'Biệt Thự Sương Mù Da Lat',
    type: 'Villa',
    city: 'Đà Lạt',
    priceVal: 25000000,
    priceStr: '25.000.000đ/tháng',
    image: rentalVilla,
    beds: 3,
    baths: 3,
    area: 180,
    rating: 4.9,
    reviews: 12,
    desc: 'Biệt thự phong cách cabin hiện đại ẩn mình giữa đồi thông xanh mát và sương mù lãng mạn tại Đà Lạt.',
  },
  {
    id: 2,
    title: 'Căn Hộ Panorama Studio',
    type: 'Căn hộ',
    city: 'TP. HCM',
    priceVal: 12000000,
    priceStr: '12.000.000đ/tháng',
    image: rentalApartment,
    beds: 1,
    baths: 1,
    area: 55,
    rating: 4.8,
    reviews: 24,
    desc: 'Căn hộ Studio thiết kế tối giản, ngập tràn ánh sáng tự nhiên với ô cửa kính lớn ngắm trọn vẹn bình minh thành phố.',
  },
  {
    id: 3,
    title: 'Penthouse Riverview Sai Gon',
    type: 'Penthouse',
    city: 'TP. HCM',
    priceVal: 45000000,
    priceStr: '45.000.000đ/tháng',
    image: rentalPenthouse,
    beds: 4,
    baths: 4,
    area: 280,
    rating: 5.0,
    reviews: 8,
    desc: 'Penthouse siêu sang tầng cao nhất sở hữu ban công rộng lớn hướng sông, bể sục plunge pool ngoài trời cực đỉnh.',
  },
]

function App() {
  // Bộ lọc tìm kiếm
  const [filterCity, setFilterCity] = useState('Tất cả')
  const [filterPrice, setFilterPrice] = useState('Tất cả')
  const [filterType, setFilterType] = useState('Tất cả')

  // Form liên hệ
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    propertyId: '',
    message: '',
  })
  const [submitSuccess, setSubmitSuccess] = useState(false)

  // Lọc danh sách bất động sản
  const filteredProperties = initialProperties.filter((item) => {
    // Lọc theo thành phố
    if (filterCity !== 'Tất cả' && item.city !== filterCity) return false

    // Lọc theo loại phòng
    if (filterType !== 'Tất cả' && item.type !== filterType) return false

    // Lọc theo giá
    if (filterPrice !== 'Tất cả') {
      if (filterPrice === 'Dưới 15 triệu' && item.priceVal >= 15000000) return false
      if (filterPrice === '15 - 30 triệu' && (item.priceVal < 15000000 || item.priceVal > 30000000)) return false
      if (filterPrice === 'Trên 30 triệu' && item.priceVal <= 30000000) return false
    }

    return true
  })

  const handleInputChange = (e) => {
    const { name, value } = e.target
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }))
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    if (!formData.name || !formData.phone) {
      alert('Vui lòng nhập đầy đủ họ tên và số điện thoại!')
      return
    }
    setSubmitSuccess(true)
    // Reset form sau 3 giây
    setTimeout(() => {
      setSubmitSuccess(false)
      setFormData({
        name: '',
        phone: '',
        propertyId: '',
        message: '',
      })
    }, 4000)
  }

  return (
    <div className="app-container">
      {/* 1. Header / Navigation */}
      <header className="navbar">
        <div className="nav-container">
          <div className="logo">
            <span className="logo-accent">Luxe</span>Stay
          </div>
          <nav className="nav-links">
            <a href="#home">Trang chủ</a>
            <a href="#properties">Danh sách nhà</a>
            <a href="#amenities">Tiện ích</a>
            <a href="#contact">Liên hệ</a>
          </nav>
          <a href="#contact" className="btn btn-primary nav-btn">
            Tư vấn ngay
          </a>
        </div>
      </header>

      {/* 2. Hero Section */}
      <section id="home" className="hero-section" style={{ backgroundImage: `linear-gradient(to bottom, rgba(8, 6, 13, 0.4), rgba(8, 6, 13, 0.85)), url(${rentalHero})` }}>
        <div className="hero-content">
          <span className="badge">Dịch vụ cho thuê nhà cao cấp</span>
          <h1>Tìm Kiếm Không Gian Sống Lý Tưởng</h1>
          <p className="hero-subtitle">
            Hệ thống căn hộ studio, biệt thự nghỉ dưỡng và penthouse sang trọng hàng đầu Việt Nam. Nơi kiến tạo trải nghiệm sống xứng tầm.
          </p>

          {/* Search/Filter Bar */}
          <div className="filter-bar">
            <div className="filter-group">
              <label>Địa điểm</label>
              <select value={filterCity} onChange={(e) => setFilterCity(e.target.value)}>
                <option value="Tất cả">Tất cả khu vực</option>
                <option value="Đà Lạt">Đà Lạt</option>
                <option value="TP. HCM">TP. Hồ Chí Minh</option>
              </select>
            </div>
            
            <div className="filter-group">
              <label>Mức giá thuê</label>
              <select value={filterPrice} onChange={(e) => setFilterPrice(e.target.value)}>
                <option value="Tất cả">Tất cả mức giá</option>
                <option value="Dưới 15 triệu">Dưới 15 triệu</option>
                <option value="15 - 30 triệu">15 - 30 triệu</option>
                <option value="Trên 30 triệu">Trên 30 triệu</option>
              </select>
            </div>

            <div className="filter-group">
              <label>Loại hình</label>
              <select value={filterType} onChange={(e) => setFilterType(e.target.value)}>
                <option value="Tất cả">Tất cả loại phòng</option>
                <option value="Căn hộ">Căn hộ Studio</option>
                <option value="Villa">Biệt thự biệt lập</option>
                <option value="Penthouse">Penthouse sang trọng</option>
              </select>
            </div>

            <button className="btn btn-primary btn-search" onClick={() => {
              setFilterCity('Tất cả');
              setFilterPrice('Tất cả');
              setFilterType('Tất cả');
            }}>
              Đặt lại bộ lọc
            </button>
          </div>
        </div>
      </section>

      {/* 3. Featured Properties */}
      <section id="properties" className="section properties-section">
        <div className="section-header">
          <h2>Nhà Cho Thuê Nổi Bật</h2>
          <p>Danh sách các căn hộ, biệt thự được săn đón nhiều nhất</p>
        </div>

        {filteredProperties.length > 0 ? (
          <div className="properties-grid">
            {filteredProperties.map((property) => (
              <div key={property.id} className="property-card">
                <div className="property-image-wrapper">
                  <img src={property.image} alt={property.title} className="property-image" />
                  <span className="property-tag">{property.type}</span>
                </div>
                <div className="property-info">
                  <div className="property-meta-top">
                    <span className="property-location">
                      <i className="icon-map-pin">📍</i> {property.city}
                    </span>
                    <span className="property-rating">
                      ⭐ {property.rating.toFixed(1)} ({property.reviews})
                    </span>
                  </div>
                  <h3>{property.title}</h3>
                  <p className="property-desc">{property.desc}</p>
                  
                  <div className="property-specs">
                    <span>🛏️ {property.beds} phòng ngủ</span>
                    <span>🛁 {property.baths} phòng tắm</span>
                    <span>📐 {property.area} m²</span>
                  </div>

                  <div className="property-footer">
                    <span className="property-price">{property.priceStr}</span>
                    <a 
                      href="#contact" 
                      className="btn btn-secondary btn-sm"
                      onClick={() => setFormData(prev => ({ ...prev, propertyId: property.title }))}
                    >
                      Liên hệ ngay
                    </a>
                  </div>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="no-results">
            <p>Không tìm thấy căn nhà nào phù hợp với bộ lọc đã chọn.</p>
            <button className="btn btn-secondary btn-sm" onClick={() => {
              setFilterCity('Tất cả');
              setFilterPrice('Tất cả');
              setFilterType('Tất cả');
            }}>
              Hiển thị tất cả
            </button>
          </div>
        )}
      </section>

      {/* 4. Amenities Section */}
      <section id="amenities" className="section amenities-section">
        <div className="section-header">
          <h2>Đặc Quyền Tại LuxeStay</h2>
          <p>Chúng tôi mang tới những giá trị vượt trội, tạo cảm giác thư giãn như ở nhà</p>
        </div>

        <div className="amenities-grid">
          <div className="amenity-card">
            <span className="amenity-icon">💎</span>
            <h3>Thiết Kế Đẳng Cấp</h3>
            <p>100% căn hộ, villa được tuyển lựa kỹ càng, thiết kế nội thất hiện đại cao cấp.</p>
          </div>
          <div className="amenity-card">
            <span className="amenity-icon">📶</span>
            <h3>Trang Bị Đầy Đủ</h3>
            <p>Mạng Wi-Fi tốc độ cao, smart TV, hệ thống bếp hiện đại chuẩn châu Âu.</p>
          </div>
          <div className="amenity-card">
            <span className="amenity-icon">🔒</span>
            <h3>An Ninh 24/7</h3>
            <p>Tọa lạc tại các khu vực an ninh cao cấp, có bảo vệ, khóa thông minh thẻ từ.</p>
          </div>
          <div className="amenity-card">
            <span className="amenity-icon">📞</span>
            <h3>Hỗ Trợ Nhanh Chóng</h3>
            <p>Đội ngũ chăm sóc khách hàng túc trực 24/7 giải quyết mọi phát sinh trong quá trình thuê.</p>
          </div>
        </div>
      </section>

      {/* 5. Contact & Booking Form */}
      <section id="contact" className="section contact-section">
        <div className="contact-grid">
          <div className="contact-info">
            <h2>Nhận Tư Vấn Trực Tiếp</h2>
            <p className="contact-desc">
              Bạn quan tâm đến một căn hộ hoặc biệt thự cụ thể? Đừng ngần ngại để lại thông tin, đội ngũ tư vấn chuyên nghiệp của LuxeStay sẽ liên hệ lại trong vòng 15 phút.
            </p>
            <div className="contact-methods">
              <div className="method-item">
                <span className="method-icon">📞</span>
                <div>
                  <h4>Hotline hỗ trợ 24/7</h4>
                  <p>1900 6789 (miễn phí)</p>
                </div>
              </div>
              <div className="method-item">
                <span className="method-icon">✉️</span>
                <div>
                  <h4>Email liên hệ</h4>
                  <p>contact@luxestay.vn</p>
                </div>
              </div>
            </div>
          </div>

          <div className="contact-card-form">
            {submitSuccess ? (
              <div className="success-toast">
                <div className="success-icon">✓</div>
                <h3>Gửi thông tin thành công!</h3>
                <p>Cảm ơn bạn đã lựa chọn LuxeStay. Chúng tôi sẽ gọi lại cho bạn ngay lập tức.</p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="contact-form">
                <div className="form-group">
                  <label htmlFor="name">Họ và tên *</label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    placeholder="Nhập họ và tên của bạn"
                    value={formData.name}
                    onChange={handleInputChange}
                    required
                  />
                </div>

                <div className="form-group">
                  <label htmlFor="phone">Số điện thoại *</label>
                  <input
                    type="tel"
                    id="phone"
                    name="phone"
                    placeholder="Nhập số điện thoại liên hệ"
                    value={formData.phone}
                    onChange={handleInputChange}
                    required
                  />
                </div>

                <div className="form-group">
                  <label htmlFor="propertyId">Nhà cần tư vấn (Không bắt buộc)</label>
                  <select
                    id="propertyId"
                    name="propertyId"
                    value={formData.propertyId}
                    onChange={handleInputChange}
                  >
                    <option value="">-- Chọn căn nhà bạn quan tâm --</option>
                    {initialProperties.map((p) => (
                      <option key={p.id} value={p.title}>
                        {p.title} ({p.type})
                      </option>
                    ))}
                  </select>
                </div>

                <div className="form-group">
                  <label htmlFor="message">Lời nhắn của bạn</label>
                  <textarea
                    id="message"
                    name="message"
                    rows="3"
                    placeholder="Ví dụ: Tôi muốn xem nhà vào ngày mai..."
                    value={formData.message}
                    onChange={handleInputChange}
                  ></textarea>
                </div>

                <button type="submit" className="btn btn-primary btn-block">
                  Đăng ký tư vấn miễn phí
                </button>
              </form>
            )}
          </div>
        </div>
      </section>

      {/* 6. Footer */}
      <footer className="footer">
        <div className="footer-container">
          <div className="footer-brand">
            <div className="logo">
              <span className="logo-accent">Luxe</span>Stay
            </div>
            <p>Trải nghiệm sống đỉnh cao tại các biệt thự và căn hộ cho thuê hàng đầu.</p>
          </div>
          <div className="footer-links-group">
            <h4>Khám phá</h4>
            <a href="#properties">Biệt thự Đà Lạt</a>
            <a href="#properties">Căn hộ Sài Gòn</a>
            <a href="#properties">Penthouse ven sông</a>
          </div>
          <div className="footer-links-group">
            <h4>Bản quyền</h4>
            <p>© 2026 LuxeStay. Thiết kế và phát triển bởi duongquocvan207.</p>
            <p>Được host an toàn trên GitHub Pages.</p>
          </div>
        </div>
      </footer>
    </div>
  )
}

export default App
