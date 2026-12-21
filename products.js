/**
 * Dữ liệu 6 sản phẩm charm điện thoại & 5 bài viết Blog cho Tiny Beads – Tiệm Xỏ Hạt
 */

const STORE_INFO = {
  name: "Tiny Beads",
  subName: "Tiệm Xỏ Hạt",
  slogan: "Nhỏ xinh từng hạt, gửi trọn yêu thương",
  logo: "images/logo.jpg",
  hotline: "0901470447",
  hotlineDisplay: "0901 470 447",
  address: "180/20/6 An Phú Đông, Thành phố Hồ Chí Minh",
  mapsUrl:
    "https://www.google.com/maps/search/?api=1&query=180%2F20%2F6+An+Ph%C3%BA+%C4%90%C3%B4ng,+Th%C3%A0nh+ph%E1%BB%91+H%E1%BB%93+Ch%C3%AD+Minh",
  mapsEmbedUrl:
    "https://maps.google.com/maps?q=180/20/6%20An%20Ph%C3%BA%20%C4%90%C3%B4ng,%20Th%C3%A0nh%20ph%E1%BB%91%20H%E1%BB%93%20Ch%C3%AD%20Minh&t=&z=16&ie=UTF8&iwloc=&output=embed",
  socials: {
    facebook: "https://www.facebook.com/share/1Gy1fHyvLK/?mibextid=wwXIfr",
    tiktok: "https://www.tiktok.com/@tinybeadstiemxohat?_r=1&_t=ZS-9CKnOZCjcfA",
    youtube: "https://www.youtube.com/@TinyBeads-shopp"
  }
};

const PRODUCTS = [
  {
    code: "TB01",
    name: "Dây đeo điện thoại hạt cườm dâu tây",
    price: 15000,
    style: "sweet",
    styleLabel: "Ngọt ngào đỏ – hồng",
    featured: true,
    badge: "Nổi bật",
    image: "images/tb01.jpg",
    shopeeUrl: "https://vn.shp.ee/8MR6GFZc",
    shortDesc:
      "Dây charm tông đỏ dâu nổi bật phối nơ hồng trong, hạt dâu đỏ, ngôi sao và hoa trắng viền đỏ đáng yêu.",
    description:
      "Mẫu dây đeo điện thoại hạt cườm dâu tây (TB01) mang sắc đỏ dâu tươi tắn kết hợp hạt nơ hồng, ngôi sao đỏ trong, hạt hình hoa trắng viền đỏ, các hạt dâu nhỏ và chuông đỏ xinh xắn. Dễ phối cùng ốp lưng trong suốt hoặc ốp màu sáng để tạo điểm nhấn nổi bật cho điện thoại."
  },
  {
    code: "TB02",
    name: "Dây đeo điện thoại hạt nhựa đính charm nơ ngôi sao màu pastel phong cách Hàn Quốc đáng yêu",
    price: 15000,
    style: "pastel",
    styleLabel: "Pastel xanh – tím",
    featured: true,
    badge: "Yêu thích",
    image: "images/tb02.jpg",
    shopeeUrl: "https://vn.shp.ee/H4i9K5JK",
    shortDesc:
      "Phối hai chiếc nơ xanh mint và trắng ánh ngọc cùng ngôi sao pastel, hạt tím nhạt và charm mèo hồng.",
    description:
      "Mẫu dây đeo điện thoại đính charm nơ ngôi sao màu pastel (TB02) mang phong cách Hàn Quốc dịu mắt với hai chiếc nơ ánh ngọc, hạt ngôi sao pastel, hạt mặt oval tím – trắng và điểm nhấn bé mèo hồng nhỏ xinh. Phù hợp với những bạn thích gam màu nhẹ nhàng, nữ tính."
  },
  {
    code: "TB03",
    name: "Móc khoá đeo điện thoại dễ thương màu hồng",
    price: 15000,
    style: "sweet",
    styleLabel: "Ngọt ngào đỏ – hồng",
    featured: true,
    badge: "Bán chạy",
    image: "images/tb03.jpg",
    shopeeUrl: "https://vn.shp.ee/AcMPr5sG",
    shortDesc:
      "Tông hồng pha lê trong trẻo kết hợp nơ hồng, hạt bướm, trái tim ánh xà cừ, cherry và dâu đỏ.",
    description:
      "Mẫu móc khoá đeo điện thoại màu hồng dễ thương (TB03) nổi bật với các hạt trong suốt màu hồng ngọt ngào, phối nơ hồng, bướm nhỏ, ngôi sao, trái tim hồng ánh xà cừ cùng điểm nhấn trái dâu và cherry đỏ. Rất hợp phong cách tiểu thư nhẹ nhàng."
  },
  {
    code: "TB04",
    name: "💜 DÂY TREO ĐIỆN THOẠI HẠT TÍM LAVENDER & TRÁI TIM NGỌC TRAI 💜",
    price: 15000,
    style: "pastel",
    styleLabel: "Pastel xanh – tím",
    featured: false,
    badge: "Hàn Quốc",
    image: "images/tb04.jpg",
    shopeeUrl: "https://vn.shp.ee/KK6imxic",
    shortDesc:
      "Sắc tím lavender mơ mộng kết hợp hạt trái tim tím, trái tim trắng ánh xà cừ và ngôi sao trong suốt.",
    description:
      "Mẫu dây treo điện thoại hạt tím lavender & trái tim ngọc trai (TB04) dành riêng cho tín đồ màu tím pastel. Dây charm kết hợp hài hòa giữa hạt trái tim tím, trái tim trắng ánh ngọc trai, hạt oval tím và ngôi sao pha lê trong trẻo, tinh tế."
  },
  {
    code: "TB05",
    name: "🩵 DÂY TREO ĐIỆN THOẠI HOA XANH LEN & HẠT PASTEL 🩵",
    price: 15000,
    style: "colorful",
    styleLabel: "Đáng yêu đa sắc",
    featured: false,
    badge: "Cá tính",
    image: "images/tb05.jpg",
    shopeeUrl: "https://vn.shp.ee/BVYpgxaK",
    shortDesc:
      "Khung bông hoa xanh baby phối chuỗi hạt tròn pastel nhiều màu tươi vui và thẻ trái tim xanh FOR EVER.",
    description:
      "Mẫu dây treo điện thoại hoa xanh len & hạt pastel (TB05) mang phong cách trẻ trung, năng động với khung hoa xanh baby, các hạt tròn tông pastel rực rỡ (hồng, vàng, xanh, tím, kem) đi kèm thẻ trái tim xanh chữ FOR EVER cực dễ thương."
  },
  {
    code: "TB06",
    name: "Móc khoá đeo điện thoại màu xanh ngọc",
    price: 15000,
    style: "pastel",
    styleLabel: "Pastel xanh – tím",
    featured: true,
    badge: "Mới về",
    image: "images/tb06.jpg",
    shopeeUrl: "https://vn.shp.ee/RWnmfZ8Y",
    shortDesc:
      "Gam xanh ngọc dịu mát phối trái tim ánh cầu vồng, hạt kẹo trong, ngôi sao xà cừ và bé thỏ xanh xinh xắn.",
    description:
      "Mẫu móc khoá đeo điện thoại màu xanh ngọc (TB06) ngập tràn sắc xanh dịu mát đặc trưng của Tiny Beads, kết hợp hạt oval xanh ngọc, trái tim ánh xà cừ, viên kẹo trong suốt, ngôi sao lấp lánh và charm thỏ xanh dễ thương."
  }
];

const BLOG_POSTS = [
  {
    slug: "cach-phoi-charm-dien-thoai-xinh-xan",
    title: "Cách phối charm điện thoại xinh xắn cho từng loại ốp lưng",
    category: "Mẹo phối đồ",
    readTime: "3 phút đọc",
    image: "images/tb01.jpg",
    excerpt:
      "Gợi ý chọn charm điện thoại hài hòa với ốp trong suốt, ốp trơn pastel hay ốp họa tiết để chiếc điện thoại luôn nổi bật.",
    relatedCodes: ["TB01", "TB03"],
    content: [
      "Một chiếc charm điện thoại nhỏ xinh có thể thay đổi hoàn toàn diện mạo chiếc điện thoại quen thuộc hằng ngày. Chỉ cần chọn đúng màu dây charm hợp với ốp lưng, tổng thể sẽ trông tinh tế và gọn mắt hơn rất nhiều.",
      "Với ốp lưng trong suốt (clear case): Đây là kiểu ốp dễ phối nhất. Bạn có thể chọn các mẫu nổi bật như tông đỏ dâu (TB01) hoặc hồng pha lê dâu cherry (TB03) để màu hạt hiện rõ trên nền máy.",
      "Với ốp lưng màu trơn pastel (kem, trắng sữa, xanh nhạt, tím nhạt): Hãy ưu tiên phối cùng tông (tone-sur-tone) như ốp xanh nhạt đi cùng charm xanh baby (TB06), hoặc ốp kem đi cùng charm nơ pastel (TB02) để tạo cảm giác dịu mắt chuẩn phong cách Hàn Quốc.",
      "Mẹo nhỏ khi chụp ảnh gương: Hãy để dây charm thả tự nhiên sang một bên cạnh viền ốp để các hạt nơ, ngôi sao và trái tim bắt sáng đẹp nhất."
    ]
  },
  {
    slug: "xu-huong-phu-kien-handmade",
    title: "Xu hướng phụ kiện handmade phong cách Hàn Quốc pastel",
    category: "Xu hướng",
    readTime: "4 phút đọc",
    image: "images/tb02.jpg",
    excerpt:
      "Vì sao charm điện thoại xỏ hạt tông pastel, hạt trong suốt và hình nơ – trái tim – ngôi sao lại được giới trẻ yêu thích?",
    relatedCodes: ["TB02", "TB06"],
    content: [
      "Trong những năm gần đây, phong cách phụ kiện handmade mang hơi hướng Hàn Quốc với gam màu pastel dịu nhẹ đang trở thành lựa chọn yêu thích của học sinh, sinh viên và nhân viên văn phòng.",
      "Điểm thu hút của phụ kiện xỏ hạt nằm ở sự phối hợp linh hoạt giữa nhiều kiểu hạt: hạt trong suốt bắt sáng, hạt ánh xà cừ nhẹ, hình chiếc nơ, ngôi sao, trái tim hay các hình thú nhỏ đáng yêu.",
      "Không chỉ giúp trang trí điện thoại thêm sinh động, dây charm còn hỗ trợ cầm nắm chắc tay hơn khi di chuyển, chụp ảnh hoặc lấy điện thoại ra từ túi xách.",
      "Với mức giá nhẹ nhàng như 15.000đ tại Tiny Beads, bạn hoàn toàn có thể thay đổi nhiều mẫu charm khác nhau theo từng bộ trang phục hay tâm trạng mỗi tuần."
    ]
  },
  {
    slug: "cach-bao-quan-charm-dien-thoai",
    title: "Cách bảo quản charm điện thoại luôn sáng đẹp và bền lâu",
    category: "Bảo quản",
    readTime: "3 phút đọc",
    image: "images/tb04.jpg",
    excerpt:
      "Những lưu ý đơn giản giúp dây xỏ chắc chắn, hạt không bị trầy xước và giữ được độ trong sáng như mới.",
    relatedCodes: ["TB04", "TB06"],
    content: [
      "Charm điện thoại là phụ kiện được cầm nắm mỗi ngày nên nếu biết cách bảo quản nhẹ nhàng, dây charm của bạn sẽ giữ được độ bóng đẹp rất lâu.",
      "1. Tránh giật mạnh hoặc treo toàn bộ sức nặng điện thoại chỉ bằng một đầu dây mảnh: Khi đeo cổ tay, bạn nên giữ thêm thân máy lúc chạy nhảy hoặc bỏ vào balo nhiều đồ nặng.",
      "2. Hạn chế tiếp xúc với hóa chất mạnh: Tránh xịt nước hoa, cồn đậm đặc hoặc nước rửa tay dính trực tiếp lên các hạt phủ ánh xà cừ hay chi tiết kim loại.",
      "3. Lau nhẹ định kỳ: Khi hạt bám bụi hoặc mồ hôi tay, chỉ cần dùng khăn giấy mềm hoặc khăn lau kính ẩm nhẹ lau qua rồi để khô tự nhiên ở nơi thoáng mát."
    ]
  },
  {
    slug: "goi-y-chon-charm-lam-qua-tang",
    title: "Gợi ý chọn charm điện thoại làm quà tặng nhỏ xinh cho bạn bè",
    category: "Quà tặng",
    readTime: "3 phút đọc",
    image: "images/tb03.jpg",
    excerpt:
      "Những món quà nhỏ gọn, thiết thực và đầy màu sắc pastel phù hợp tặng bạn thân, chị em gái hoặc đồng nghiệp.",
    relatedCodes: ["TB03", "TB05"],
    content: [
      "Đôi khi một món quà không cần quá đắt tiền mà chỉ cần đúng sở thích và mang lại niềm vui mỗi khi người nhận cầm điện thoại lên sử dụng.",
      "Tặng cô bạn thích sự ngọt ngào, nữ tính: Các mẫu charm tông hồng pha lê (TB03) hoặc đỏ dâu nơ hồng (TB01) luôn dễ ghi điểm ngay từ cái nhìn đầu tiên.",
      "Tặng bạn thân năng động, vui vẻ: Mẫu charm hoa xanh pastel đa sắc (TB05) với dòng chữ FOR EVER cực kỳ phù hợp làm quà tình bạn hoặc mua theo cặp đôi bạn thân.",
      "Tặng người thích sự nhẹ nhàng, tối giản: Charm tím lavender trái tim (TB04) hoặc xanh baby thỏ ánh xà cừ (TB06) mang lại cảm giác thanh lịch, dễ dùng hằng ngày."
    ]
  },
  {
    slug: "cach-phoi-mau-charm-theo-phong-cach-ca-nhan",
    title: "Cách phối màu charm theo phong cách cá nhân của riêng bạn",
    category: "Phong cách",
    readTime: "4 phút đọc",
    image: "images/tb05.jpg",
    excerpt:
      "Bạn thuộc team ngọt ngào, dịu dàng hay năng động? Xem ngay bảng gợi ý chọn màu charm đúng chất riêng.",
    relatedCodes: ["TB05", "TB04"],
    content: [
      "Mỗi bảng màu charm điện thoại đều kể một câu chuyện phong cách riêng. Chọn đúng tông màu yêu thích sẽ giúp phụ kiện của bạn ăn nhập với tủ đồ hằng ngày.",
      "Phong cách ngọt ngào – nổi bật: Tông đỏ dâu (TB01) và hồng dâu cherry (TB03) hợp với váy sáng màu, áo cardigan kem hoặc phong cách Y2K dễ thương.",
      "Phong cách dịu dàng – Hàn Quốc: Tông tím lavender (TB04), xanh mint pastel (TB02) và xanh baby (TB06) rất dễ kết hợp cùng trang phục đi học, đi làm hằng ngày như sơ mi trắng, áo thun trơn.",
      "Phong cách tươi vui – năng động: Tông pastel cầu vồng kết hợp hoa xanh baby (TB05) tạo điểm nhấn trẻ trung cho những buổi đi chơi, dạo phố hay chụp ảnh check-in quán cà phê."
    ]
  }
];
