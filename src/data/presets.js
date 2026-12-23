export const tourPresets = [
  {
    id: 'one-day-old-quarter',
    items: [
      { dishId: 'pho-bo', slot: 'morning', noteVi: 'Đi sớm trước 8h, gọi tái nạm + quẩy giòn', noteEn: 'Go before 8 AM, order rare beef & brisket with crispy quẩy' },
      { dishId: 'ca-phe-trung', slot: 'morning', noteVi: 'Ngồi ban công nhìn xuống hồ Gươm', noteEn: 'Grab a balcony seat overlooking Hoan Kiem Lake' },
      { dishId: 'bun-cha', slot: 'lunch', noteVi: 'Gọi thêm 1 phần nem cua bể rán giòn', noteEn: 'Add a side of crispy crab spring rolls' },
      { dishId: 'com-lang-vong', slot: 'afternoon', noteVi: 'Mua cốm gói lá sen ăn kèm chuối tiêu', noteEn: 'Pair lotus-wrapped young green rice with spotted bananas' },
      { dishId: 'cha-ca-la-vong', slot: 'evening', noteVi: 'Thưởng thức nóng tại bàn cùng mắm tôm chanh ớt', noteEn: 'Sizzle tableside with fresh dill and whipped shrimp paste' },
    ],
  },
  {
    id: 'west-lake-afternoon',
    items: [
      { dishId: 'xoi-xeo', slot: 'morning', noteVi: 'Xôi nóng rưới mỡ hành, thêm thịt kho hoặc chả', noteEn: 'Warm turmeric sticky rice with crispy shallots & braised pork' },
      { dishId: 'banh-cuon', slot: 'lunch', noteVi: 'Ăn kèm chả quế thơm và nước mắm ấm', noteEn: 'Enjoy with cinnamon pork sausage and warm dipping sauce' },
      { dishId: 'banh-tom-ho-tay', slot: 'afternoon', noteVi: 'Ngắm hoàng hôn ven đường Thanh Niên', noteEn: 'Crisp lakeside snack along Thanh Nien Road at sunset' },
      { dishId: 'ca-phe-trung', slot: 'evening', noteVi: 'Tráng miệng ấm bụng cuối ngày', noteEn: 'Warm creamy finish to the evening' },
    ],
  },
  {
    id: 'winter-warmth-route',
    items: [
      { dishId: 'xoi-khuc', slot: 'morning', noteVi: 'Mua bánh khúc nóng hổi rắc muối vừng', noteEn: 'Grab piping hot cudweed sticky rice topped with sesame salt' },
      { dishId: 'bun-oc', slot: 'lunch', noteVi: 'Thêm chút ớt chưng cay nồng và rau sống', noteEn: 'Add house-made chili paste and crisp shredded herbs' },
      { dishId: 'banh-duc-nong', slot: 'afternoon', noteVi: 'Thưởng thức bát bánh đúc nóng ngõ Lê Ngọc Hân', noteEn: 'Cozy afternoon bowl in Le Ngoc Han alley' },
      { dishId: 'chao-trai', slot: 'afternoon', noteVi: 'Cháo trai sánh mịn rắc hạt tiêu và quẩy giòn', noteEn: 'Creamy mussel porridge with black pepper and crispy quẩy' },
      { dishId: 'mien-luon', slot: 'evening', noteVi: 'Miến lươn giòn nước dùng đậm đà ấm bụng', noteEn: 'Crispy eel glass noodles in rich simmered eel broth' },
    ],
  },
  {
    id: 'banh-mi-street-snacks',
    items: [
      { dishId: 'banh-mi-pate', slot: 'morning', noteVi: 'Bánh mỳ giòn rụm phết pate gan béo ngậy Phố Huế', noteEn: 'Crisp baguette layered with house liver pâté on Pho Hue' },
      { dishId: 'banh-mi-chao', slot: 'lunch', noteVi: 'Chảo gang xèo xèo trứng ốp, pate và sốt cà chua', noteEn: 'Sizzling cast-iron skillet with sunny egg, pâté & rich sauce' },
      { dishId: 'thit-xien-nuong', slot: 'afternoon', noteVi: 'Thịt xiên nướng than hoa chấm tương ớt ngọt', noteEn: 'Charcoal pork skewers fresh off the street grill' },
      { dishId: 'banh-ran', slot: 'afternoon', noteVi: 'Bánh rán mặn Ô Quan Chưởng & bánh rán mật nóng', noteEn: 'Savory pork-filled & honey-glazed sesame rice balls' },
      { dishId: 'banh-mi-sot-vang', slot: 'evening', noteVi: 'Bánh mỳ chấm sốt vang nóng thơm mùi quế hồi', noteEn: 'Warm spiced beef stew with crusty baguette on a chilly night' },
      { dishId: 'ngo-nuong', slot: 'evening', noteVi: 'Ngô nếp nướng mỡ hành bên bếp than hoa phố cổ', noteEn: 'Grilled sticky corn brushed with scallion oil over glowing embers' },
    ],
  },
];

export const seasonalFoods = [
  {
    id: 'spring',
    badgeVi: 'Mùa Xuân · Tháng 1 – 3',
    badgeEn: 'Spring · Jan – Mar',
    titleVi: 'Mưa phùn giăng lối & Bánh cuốn nóng',
    titleEn: 'Misty Rain & Steaming Rice Rolls',
    descVi:
      'Trong tiết xuân se lạnh lất phất mưa bụi, ngồi bên nồi tráng bánh cuốn nghi ngút khói, chan thìa nước mắm ấm pha chút tinh dầu cà cuống là ký ức dịu dàng nhất của phố cổ.',
    descEn:
      'During crisp spring drizzle, sitting beside steaming cloth steamers for delicate rice rolls dipped in warm fish sauce brings pure Old Quarter warmth.',
    treatsVi: 'Gợi ý: Bánh cuốn Thanh Trì · Bún thang · Xôi xéo nóng',
    treatsEn: 'Must-try: Banh Cuon · Bun Thang · Hot Xoi Xeo',
  },
  {
    id: 'summer',
    badgeVi: 'Mùa Hạ · Tháng 4 – 7',
    badgeEn: 'Summer · Apr – Jul',
    titleVi: 'Nắng vàng ve kêu & Thức quà giải nhiệt',
    titleEn: 'Golden Sun & Breezy Lake Snacks',
    descVi:
      'Chiều hè lộng gió Hồ Tây, đĩa bánh tôm giòn rụm cuốn xà lách xanh mướt, thêm cốc nước sấu ngâm chua thanh hay tào phớ hoa nhài giúp xua tan cái oi ả.',
    descEn:
      'As West Lake breezes blow through summer afternoons, crisp shrimp fritters wrapped in fresh greens and chilled dracontomelon juice offer refreshing balance.',
    treatsVi: 'Gợi ý: Bánh tôm Hồ Tây · Bún chả · Nước sấu đá',
    treatsEn: 'Must-try: West Lake Shrimp Fritters · Bun Cha · Iced Sau',
  },
  {
    id: 'autumn',
    badgeVi: 'Mùa Thu · Tháng 8 – 10',
    badgeEn: 'Autumn · Aug – Oct',
    titleVi: 'Gió heo may & Hương cốm Làng Vòng',
    titleEn: 'Cool Breeze & Fragrant Young Rice',
    descVi:
      'Thu Hà Nội đến rất khẽ qua mùi hoa sữa và những gánh hàng rong gói cốm non trong lá sen buộc rơm vàng. Nhón từng hạt cốm dẻo thơm là chạm vào cả mùa thu Kinh Kỳ.',
    descEn:
      'Hanoi autumn whispers through milk flower blossoms and bamboo baskets carrying emerald young green rice wrapped in lotus leaves tied with golden straw.',
    treatsVi: 'Gợi ý: Cốm Làng Vòng · Chuối tiêu · Trà sen Tây Hồ',
    treatsEn: 'Must-try: Com Lang Vong · Egg Bananas · Lotus Tea',
  },
  {
    id: 'winter',
    badgeVi: 'Mùa Đông · Tháng 11 – 12',
    badgeEn: 'Winter · Nov – Dec',
    titleVi: 'Gió mùa đông bắc & Chảo chả cá xèo thơm',
    titleEn: 'Winter Chill & Sizzling Charcoal Pans',
    descVi:
      'Những tối đông co ro trong áo ấm, tiếng mỡ cá xèo xèo trên bếp than hoa quyện hương thì là nồng nàn và tách cà phê trứng nóng ủ trong bát nước sôi khiến phố cổ ấm sực.',
    descEn:
      'On chilly winter evenings, the sizzle of turmeric fish with dill over glowing charcoal and a cup of warm egg coffee turn old alleys cozy and luminous.',
    treatsVi: 'Gợi ý: Chả cá Lã Vọng · Phở bò · Cà phê trứng nóng',
    treatsEn: 'Must-try: Cha Ca La Vong · Beef Pho · Hot Egg Coffee',
  },
];
