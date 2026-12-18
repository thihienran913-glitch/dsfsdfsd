export type ProjectCategory =
  | 'Tất cả'
  | 'Phần cứng & Dữ liệu'
  | 'Trí tuệ nhân tạo'
  | 'Cộng tác & Sáng tạo'
  | 'An toàn & Liêm chính';

export interface DeliverableAttachment {
  id: string;
  type: 'pdf' | 'image' | 'video';
  label: string;
  fileName: string;
  url?: string;
  previewImage?: string;
  summaryNote: string;
}

export interface ProjectItem {
  id: string;
  index: string;
  code: string;
  assignmentTag: string;
  title: string;
  subtitle: string;
  objective: string;
  processSummary: string;
  category: Exclude<ProjectCategory, 'Tất cả'>;
  year: string;
  readTime: string;
  image?: string;
  isTypographicCard?: boolean;
  attachments: DeliverableAttachment[];
  keyLearnings: {
    label: string;
    value: string;
  }[];
  outcomes: {
    metric: string;
    label: string;
  }[];
}

export interface IntroGoalItem {
  index: string;
  code: string;
  title: string;
  description: string;
}

export interface SummarySkillItem {
  index: string;
  code: string;
  title: string;
  description: string;
  highlight: string;
  schematicMode: 'silence' | 'spatial' | 'autonomous' | 'optics';
}

export const STUDENT_PROFILE = {
  fullName: 'Vũ Minh Khang',
  major: 'Công nghệ Thông tin · Kỹ năng Số & Hệ thống Tương tác',
  hobbies:
    'Thiết kế giao diện tương lai tối giản, nghiên cứu AI tạo sinh, nhiếp ảnh kiến trúc và đọc chuyên khảo công nghệ.',
  learningOrientation:
    'Làm chủ phương pháp khai thác tri thức số có chọn lọc, ứng dụng trí tuệ nhân tạo một cách chủ động và minh bạch, rèn luyện kỹ năng cộng tác trực tuyến để phát triển các sản phẩm công nghệ bền vững.',
  heroImage: '/src/assets/images/endfield_hero_frontier_1797565491348.jpg',
  heroCaption: 'Hồ sơ Học tập Số · Nền tảng Lưu trữ & Trình bày Sản phẩm Cá nhân',
  coordinates: '10.77°N · 106.70°E',
};

export const PORTFOLIO_GOALS: IntroGoalItem[] = [
  {
    index: '01',
    code: 'GOAL-SKILLS',
    title: 'Thể hiện các kỹ năng số đã học',
    description:
      'Hệ thống hóa kiến thức xuyên suốt 6 bài học trọng tâm: từ phần cứng máy tính, khai thác dữ liệu, tổng quan AI đến sáng tạo số và liêm chính học thuật.',
  },
  {
    index: '02',
    code: 'GOAL-ARCHIVE',
    title: 'Lưu trữ sản phẩm cá nhân để dễ dàng truy cập và chia sẻ',
    description:
      'Tập hợp toàn bộ tài liệu PDF, hình ảnh sơ đồ, sản phẩm thiết kế và liên kết video tại một giao diện thống nhất, tra cứu nhanh chóng.',
  },
  {
    index: '03',
    code: 'GOAL-GROWTH',
    title: 'Ghi nhận tiến trình tư duy và phát triển bản thân',
    description:
      'Lưu giữ quá trình thực hiện từng bài tập, những bài học rút ra và thách thức đã vượt qua làm nền tảng cho các học phần chuyên sâu tiếp theo.',
  },
];

export const HERO_METRICS = [
  { value: '06', label: 'Bài tập học phần đã hoàn thành' },
  { value: '03', label: 'Phân khu chuẩn: Giới thiệu · Dự án · Tổng kết' },
  { value: '12+', label: 'Tài liệu PDF, hình ảnh & video đính kèm' },
  { value: '100%', label: 'Tuân thủ trích dẫn & liêm chính học thuật' },
];

export const PROJECT_CATEGORIES: ProjectCategory[] = [
  'Tất cả',
  'Phần cứng & Dữ liệu',
  'Trí tuệ nhân tạo',
  'Cộng tác & Sáng tạo',
  'An toàn & Liêm chính',
];

export const PROJECTS: ProjectItem[] = [
  {
    id: 'bai-1-may-tinh-ngoai-vi',
    index: '01',
    code: 'BT1 · BÀI 1',
    assignmentTag: 'Bài tập 1 - Bài 1',
    title: 'Bài tập 1 - Bài 1: Máy tính và các thiết bị ngoại vi',
    subtitle:
      'Phân tích cấu trúc phần cứng máy tính, chuẩn giao tiếp và phân loại hệ thống thiết bị ngoại vi phục vụ học tập.',
    objective:
      'Hiểu rõ nguyên lý hoạt động của các thành phần cốt lõi trong máy tính (CPU, RAM, bộ nhớ lưu trữ) và phân biệt chính xác vai trò của từng nhóm thiết bị ngoại vi nhập, xuất và mở rộng kết nối.',
    processSummary:
      'Khảo sát cấu hình trạm làm việc thực tế, tổng hợp 12 thiết bị ngoại vi theo chuẩn kết nối (USB-C, DisplayPort, Thunderbolt, Bluetooth), lập bảng đối chiếu thông số kỹ thuật và hoàn thiện sơ đồ khối luồng dữ liệu.',
    category: 'Phần cứng & Dữ liệu',
    year: '2026',
    readTime: '04 phút đọc',
    image: '/src/assets/images/bai_1_computer_peripherals_1797570357830.jpg',
    attachments: [
      {
        id: 'att-1-pdf',
        type: 'pdf',
        label: 'Báo cáo phân tích phần cứng (PDF)',
        fileName: 'BT1_Bai1_May_tinh_va_Thiet_bi_ngoai_vi.pdf',
        summaryNote:
          'Tài liệu 8 trang trình bày sơ đồ khối CPU – Bộ nhớ – Ngoại vi và bảng so sánh tốc độ truyền tải các cổng kết nối.',
      },
      {
        id: 'att-1-img',
        type: 'image',
        label: 'Hình ảnh sơ đồ kiến trúc thiết bị',
        fileName: 'So_do_ket_noi_ngoai_vi.jpg',
        previewImage:
          '/src/assets/images/bai_1_computer_peripherals_1797570357830.jpg',
        summaryNote:
          'Ảnh minh họa mô hình khối xử lý trung tâm và các cổng giao tiếp ngoại vi.',
      },
    ],
    keyLearnings: [
      { label: 'Nhóm thiết bị khảo sát', value: 'Nhập · Xuất · Lưu trữ · Mạng' },
      { label: 'Chuẩn kết nối chính', value: 'USB4 / Thunderbolt / HDMI 2.1' },
      { label: 'Định dạng sản phẩm', value: 'Báo cáo PDF + Sơ đồ hình ảnh' },
    ],
    outcomes: [
      { metric: '12', label: 'Thiết bị ngoại vi được phân tích chi tiết' },
      { metric: '04', label: 'Nhóm chức năng nhập xuất chuẩn hóa' },
      { metric: '08 tr.', label: 'Dung lượng hồ sơ báo cáo PDF hoàn chỉnh' },
    ],
  },
  {
    id: 'bai-2-khai-thac-du-lieu',
    index: '02',
    code: 'BT2 · BÀI 2',
    assignmentTag: 'Bài tập 2 - Bài 2',
    title: 'Bài tập 2 - Bài 2: Khai thác dữ liệu và thông tin',
    subtitle:
      'Xây dựng truy vấn tìm kiếm nâng cao, kiểm chứng độ tin cậy nguồn tin và chuẩn hóa bảng tổng hợp dữ liệu.',
    objective:
      'Nắm vững kỹ thuật tìm kiếm thông tin chính xác bằng toán tử logic (AND, OR, dấu ngoặc kép, site:), áp dụng bộ tiêu chí đánh giá nguồn tin (CRAAP) và tổ chức dữ liệu phục vụ nghiên cứu.',
    processSummary:
      'Thiết kế bộ từ khóa truy vấn đa tầng trên Google Scholar và thư viện số, đối chiếu 8 tài liệu về công nghệ giáo dục, loại bỏ nguồn thiếu kiểm chứng và tổng hợp bảng trích dẫn khoa học.',
    category: 'Phần cứng & Dữ liệu',
    year: '2026',
    readTime: '05 phút đọc',
    image: '/src/assets/images/bai_2_data_mining_1797570360087.jpg',
    attachments: [
      {
        id: 'att-2-pdf',
        type: 'pdf',
        label: 'Hồ sơ khai thác & kiểm chứng dữ liệu (PDF)',
        fileName: 'BT2_Bai2_Khai_thac_du_lieu_va_thong_tin.pdf',
        summaryNote:
          'Bao gồm nhật ký câu lệnh tìm kiếm Boolean, bảng chấm điểm độ tin cậy 8 nguồn tin theo tiêu chí CRAAP và danh mục tài liệu tham khảo.',
      },
      {
        id: 'att-2-img',
        type: 'image',
        label: 'Hình ảnh sơ đồ luồng lọc thông tin',
        fileName: 'Quy_trinh_kiem_chung_nguon_tin.jpg',
        previewImage: '/src/assets/images/bai_2_data_mining_1797570360087.jpg',
        summaryNote:
          'Trực quan hóa 4 bước từ đặt câu hỏi nghiên cứu đến xác thực và lưu trữ dữ liệu sạch.',
      },
    ],
    keyLearnings: [
      { label: 'Phương pháp lọc', value: 'Toán tử Boolean & Bộ lọc thời gian' },
      { label: 'Khung đánh giá', value: 'CRAAP (Tính thời sự, Tin cậy, Mục đích)' },
      { label: 'Định dạng sản phẩm', value: 'Báo cáo PDF + Bảng dữ liệu' },
    ],
    outcomes: [
      { metric: '08', label: 'Nguồn tài liệu học thuật được thẩm định' },
      { metric: '95%', label: 'Tỷ lệ kết quả tìm kiếm đúng trọng tâm' },
      { metric: '04 bước', label: 'Quy trình chuẩn hóa dữ liệu đầu vào' },
    ],
  },
  {
    id: 'bai-3-tong-quan-ai',
    index: '03',
    code: 'BT2 · BÀI 3',
    assignmentTag: 'Bài tập 2 - Bài 3',
    title: 'Bài tập 2 - Bài 3: Tổng quan về trí tuệ nhân tạo',
    subtitle:
      'Tìm hiểu nền tảng AI, phân biệt Machine Learning – Generative AI và thực hành thiết kế câu lệnh có kiểm soát.',
    objective:
      'Hiểu rõ cơ chế hoạt động của trí tuệ nhân tạo hiện đại, nhận diện cơ hội lẫn hạn chế (ảo giác thông tin, thiên lệch dữ liệu) và vận dụng kỹ thuật Prompt Engineering đúng mục đích học tập.',
    processSummary:
      'Hệ thống hóa các cột mốc phát triển AI, thực hành thiết kế prompt theo cấu trúc Vai trò – Bối cảnh – Nhiệm vụ – Ràng buộc trên 5 bài toán thực tế và kiểm chứng lại toàn bộ kết quả do AI đề xuất.',
    category: 'Trí tuệ nhân tạo',
    year: '2026',
    readTime: '06 phút đọc',
    image: '/src/assets/images/bai_3_artificial_intelligence_1797570360441.jpg',
    attachments: [
      {
        id: 'att-3-pdf',
        type: 'pdf',
        label: 'Chuyên đề Tổng quan AI & Bộ Prompt mẫu (PDF)',
        fileName: 'BT2_Bai3_Tong_quan_ve_tri_tue_nhan_tao.pdf',
        summaryNote:
          'Tổng hợp sơ đồ phân biệt AI / ML / DL / GenAI cùng 5 kịch bản đặt câu lệnh và phân tích đối chứng sai số.',
      },
      {
        id: 'att-3-video',
        type: 'video',
        label: 'Đường link video demo thực hành AI',
        fileName: 'Demo_thuc_hanh_Prompt_Engineering.mp4',
        url: 'https://www.youtube.com/watch?v=aircAruvnKk',
        summaryNote:
          'Video ghi lại quá trình tinh chỉnh câu lệnh và kiểm tra chéo thông tin đầu ra của mô hình ngôn ngữ.',
      },
    ],
    keyLearnings: [
      { label: 'Phân tầng công nghệ', value: 'AI -> Machine Learning -> Deep Learning' },
      { label: 'Kỹ thuật trọng tâm', value: 'Prompt có cấu trúc & Kiểm chứng chéo' },
      { label: 'Định dạng sản phẩm', value: 'Slide PDF + Link Video Demo' },
    ],
    outcomes: [
      { metric: '05', label: 'Tình huống thực hành kiểm chứng mô hình AI' },
      { metric: '3.2x', label: 'Cải thiện độ chính xác đầu ra sau tối ưu prompt' },
      { metric: '01', label: 'Video minh họa quy trình làm việc với AI' },
    ],
  },
  {
    id: 'bai-4-giao-tiep-hop-tac',
    index: '04',
    code: 'BT3 · BÀI 4',
    assignmentTag: 'Bài tập 3 - Bài 4',
    title: 'Bài tập 3 - Bài 4: Giao tiếp và hợp tác trong môi trường số',
    subtitle:
      'Thực hành văn hóa giao tiếp số (Netiquette), quản lý tiến độ nhóm trực tuyến và đồng biên tập tài liệu đám mây.',
    objective:
      'Phát triển năng lực phối hợp nhóm hiệu quả trên nền tảng trực tuyến, tuân thủ chuẩn mực giao tiếp lịch sự, phân quyền tài liệu an toàn và giải quyết xung đột tiến độ từ xa.',
    processSummary:
      'Thiết lập không gian lưu trữ chung và bảng phân công nhiệm vụ theo tuần, tổ chức 3 phiên họp trực tuyến có biên bản rõ ràng, đồng biên tập báo cáo và theo dõi lịch sử phiên bản chỉnh sửa.',
    category: 'Cộng tác & Sáng tạo',
    year: '2026',
    readTime: '05 phút đọc',
    image: '/src/assets/images/bai_4_digital_collaboration_1797570362515.jpg',
    attachments: [
      {
        id: 'att-4-pdf',
        type: 'pdf',
        label: 'Hồ sơ kế hoạch & Biên bản họp nhóm (PDF)',
        fileName: 'BT3_Bai4_Giao_tiep_va_hop_tac_so.pdf',
        summaryNote:
          'Gồm bảng phân công vai trò thành viên, quy ước Netiquette của nhóm và biên bản tổng hợp 3 buổi họp trực tuyến.',
      },
      {
        id: 'att-4-img',
        type: 'image',
        label: 'Hình ảnh bảng điều phối tiến độ nhóm',
        fileName: 'Bang_phan_cong_cong_tac_truc_tuyen.jpg',
        previewImage:
          '/src/assets/images/bai_4_digital_collaboration_1797570362515.jpg',
        summaryNote:
          'Ảnh chụp minh họa cấu trúc phân rã công việc và trạng thái hoàn thành theo từng cột mốc.',
      },
    ],
    keyLearnings: [
      { label: 'Quy tắc ứng xử', value: 'Netiquette & Phản hồi mang tính xây dựng' },
      { label: 'Công cụ phối hợp', value: 'Cloud Docs · Kanban · Họp trực tuyến' },
      { label: 'Định dạng sản phẩm', value: 'Biên bản PDF + Hình ảnh điều phối' },
    ],
    outcomes: [
      { metric: '03', label: 'Phiên họp trực tuyến hoàn tất đúng hạn' },
      { metric: '100%', label: 'Thành viên đồng biên tập & theo dõi phiên bản' },
      { metric: '0', label: 'Xung đột dữ liệu nhờ phân quyền rõ ràng' },
    ],
  },
  {
    id: 'bai-5-sang-tao-noi-dung-so',
    index: '05',
    code: 'BT2 · BÀI 5',
    assignmentTag: 'Bài tập 2 - Bài 5',
    title: 'Bài tập 2 - Bài 5: Sáng tạo nội dung số',
    subtitle:
      'Thiết kế ấn phẩm truyền thông đa phương tiện kết hợp nguyên tắc thị giác, bản quyền số và kể chuyện trực quan.',
    objective:
      'Vận dụng kiến thức về bố cục, phân cấp chữ, phối màu tương phản và giấy phép bản quyền Creative Commons để sản xuất sản phẩm nội dung số hoàn chỉnh (hình ảnh, infographic, video ngắn).',
    processSummary:
      'Lên ý tưởng thông điệp và kịch bản phân cảnh, phác thảo bố cục lưới, thiết kế bộ hình ảnh minh họa thống nhất phong cách công nghệ tối giản và biên tập video thuyết minh kèm phụ đề chuẩn xác.',
    category: 'Cộng tác & Sáng tạo',
    year: '2026',
    readTime: '05 phút đọc',
    image: '/src/assets/images/bai_5_digital_content_1797570361521.jpg',
    attachments: [
      {
        id: 'att-5-img',
        type: 'image',
        label: 'Ấn phẩm đồ họa & Infographic (Hình ảnh)',
        fileName: 'BT2_Bai5_An_pham_sang_tao_so.jpg',
        previewImage: '/src/assets/images/bai_5_digital_content_1797570361521.jpg',
        summaryNote:
          'Sản phẩm thiết kế bố cục tối giản sử dụng tài nguyên mở có ghi nhận nguồn theo giấy phép CC-BY.',
      },
      {
        id: 'att-5-video',
        type: 'video',
        label: 'Đường link video sản phẩm truyền thông',
        fileName: 'Video_ke_chuyen_noi_dung_so.mp4',
        url: 'https://www.youtube.com/watch?v=dQw4w9WgXcQ',
        summaryNote:
          'Video thời lượng 2 phút trình bày thông điệp sáng tạo nội dung số có trách nhiệm.',
      },
    ],
    keyLearnings: [
      { label: 'Nguyên tắc thiết kế', value: 'Lưới căn chỉnh · Tương phản · Nhịp điệu' },
      { label: 'Bản quyền tài nguyên', value: 'Creative Commons (CC0 / CC-BY)' },
      { label: 'Định dạng sản phẩm', value: 'Hình ảnh thiết kế + Link Video' },
    ],
    outcomes: [
      { metric: '02', label: 'Định dạng đa phương tiện (Ảnh + Video)' },
      { metric: '100%', label: 'Tài nguyên hợp lệ bản quyền Creative Commons' },
      { metric: '02 phút', label: 'Thời lượng video biên tập hoàn chỉnh' },
    ],
  },
  {
    id: 'bai-6-an-toan-liem-chinh',
    index: '06',
    code: 'BT4 · BÀI 6',
    assignmentTag: 'Bài tập 4 - Bài 6',
    title: 'Bài tập 4 - Bài 6: An toàn và liêm chính học thuật trong môi trường số',
    subtitle:
      'Bảo mật danh tính số, phòng tránh tấn công lừa đảo và thực hành trích dẫn, minh bạch AI trong nghiên cứu.',
    objective:
      'Trang bị kỹ năng bảo vệ tài khoản, dữ liệu cá nhân trên không gian mạng; hiểu và tuân thủ tuyệt đối nguyên tắc liêm chính học thuật, chống đạo văn và khai báo minh bạch khi dùng công cụ hỗ trợ.',
    processSummary:
      'Thực hiện kiểm toán bảo mật tài khoản cá nhân (2FA, trình quản lý mật khẩu), phân tích 6 dấu hiệu nhận biết email giả mạo (phishing), thực hành trích dẫn chuẩn APA/IEEE và soạn thảo bản tuyên bố liêm chính.',
    category: 'An toàn & Liêm chính',
    year: '2026',
    readTime: '06 phút đọc',
    image: '/src/assets/images/bai_6_academic_integrity_1797570362491.jpg',
    attachments: [
      {
        id: 'att-6-pdf',
        type: 'pdf',
        label: 'Tiểu luận & Bản cam kết liêm chính (PDF)',
        fileName: 'BT4_Bai6_An_toan_va_liem_chinh_hoc_thuat.pdf',
        summaryNote:
          'Trình bày quy trình bảo vệ danh tính số, bảng kiểm tra trích dẫn học thuật và cam kết sử dụng AI minh bạch.',
      },
      {
        id: 'att-6-img',
        type: 'image',
        label: 'Hình ảnh mô hình bảo mật & liêm chính số',
        fileName: 'Mo_hinh_an_toan_so_va_liem_chinh.jpg',
        previewImage:
          '/src/assets/images/bai_6_academic_integrity_1797570362491.jpg',
        summaryNote:
          'Ảnh minh họa 3 lớp lá chắn bảo mật bảo vệ tính toàn vẹn học thuật và dữ liệu cá nhân.',
      },
    ],
    keyLearnings: [
      { label: 'An toàn cá nhân', value: 'Xác thực 2FA · Nhận diện Phishing' },
      { label: 'Liêm chính học thuật', value: 'Trích dẫn chuẩn · Không đạo văn · Minh bạch AI' },
      { label: 'Định dạng sản phẩm', value: 'Tiểu luận PDF + Sơ đồ nguyên tắc' },
    ],
    outcomes: [
      { metric: '03 lớp', label: 'Chuẩn bảo mật tài khoản học tập cá nhân' },
      { metric: '0%', label: 'Lỗi sao chép không trích dẫn trong kiểm tra' },
      { metric: 'APA 7', label: 'Chuẩn trích dẫn áp dụng cho toàn Portfolio' },
    ],
  },
];

export const SUMMARY_REFLECTION = {
  personalExperience:
    'Quá trình xây dựng trang Portfolio này không chỉ là việc tập hợp 6 bài tập đã hoàn thành vào một nơi, mà là cơ hội để tôi nhìn lại toàn bộ hành trình rèn luyện tư duy số của mình. Từ những bỡ ngỡ khi phân loại phần cứng hay thiết lập câu lệnh tìm kiếm ban đầu, việc tự tay cấu trúc mọi nội dung thành một giao diện công nghệ mạch lạc giúp tôi nhận ra giá trị thực tế của từng kiến thức đã học.',
  topHighlight:
    'Điểm khiến tôi tâm đắc nhất là khả năng biến những bài tập lý thuyết khô khan thành các hồ sơ trực quan, có mục tiêu, quy trình thực hiện và sản phẩm đính kèm rõ ràng — vừa dễ kiểm tra tiến độ cá nhân, vừa sẵn sàng chia sẻ với giảng viên hoặc nhà tuyển dụng chỉ qua một đường dẫn.',
  keyChallenge:
    'Thách thức lớn nhất khi thực hiện là kiểm soát chất lượng thông tin và giữ sự cân bằng giữa việc tận dụng công cụ AI hỗ trợ với tư duy tự chủ. Tôi phải liên tục kiểm chứng chéo nguồn tài liệu, chỉnh sửa câu từ cho đúng chuẩn học thuật và tối ưu cách trình bày để trang web vừa tối giản, có hoạt họa mượt mà nhưng vẫn rõ ràng, dễ đọc.',
};

export const SUMMARY_SKILLS: SummarySkillItem[] = [
  {
    index: '01',
    code: 'SKILL-DATA',
    title: 'Khai thác & Thẩm định Thông tin Số',
    description:
      'Biết cách dùng truy vấn nâng cao để tìm đúng tài liệu học thuật, kiểm tra độ uy tín của nguồn tin trước khi trích dẫn vào báo cáo.',
    highlight: 'Từ tìm kiếm cảm tính sang truy vấn có chiến lược',
    schematicMode: 'silence',
  },
  {
    index: '02',
    code: 'SKILL-AI',
    title: 'Ứng dụng AI Có Kiểm soát & Tư duy Phản biện',
    description:
      'Hiểu giới hạn của trí tuệ nhân tạo, viết câu lệnh có cấu trúc rõ ràng và luôn kiểm chứng lại dữ liệu do AI sinh ra.',
    highlight: 'AI là công cụ hỗ trợ, con người chịu trách nhiệm cuối cùng',
    schematicMode: 'spatial',
  },
  {
    index: '03',
    code: 'SKILL-COOP',
    title: 'Giao tiếp, Hợp tác & Sáng tạo Nội dung Số',
    description:
      'Phối hợp nhịp nhàng trên công cụ đám mây, tôn trọng văn hóa ứng xử mạng và thiết kế ấn phẩm đa phương tiện đúng bản quyền.',
    highlight: 'Làm việc nhóm minh bạch & sản phẩm truyền thông chuẩn mực',
    schematicMode: 'autonomous',
  },
  {
    index: '04',
    code: 'SKILL-ETHICS',
    title: 'An toàn Thông tin & Liêm chính Học thuật',
    description:
      'Chủ động bảo vệ tài khoản bằng xác thực đa yếu tố, phòng tránh rủi ro mạng và giữ vững trung thực trong trích dẫn khoa học.',
    highlight: 'Nền tảng đạo đức nghề nghiệp trong môi trường số',
    schematicMode: 'optics',
  },
];
