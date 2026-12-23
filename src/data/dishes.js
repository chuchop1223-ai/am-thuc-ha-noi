import phoBoImg from '../assets/images/pho-bo.jpg';
import bunChaImg from '../assets/images/bun-cha.jpg';
import chaCaImg from '../assets/images/cha-ca.jpg';
import banhCuonImg from '../assets/images/banh-cuon.jpg';
import bunThangImg from '../assets/images/bun-thang.jpg';
import xoiXeoImg from '../assets/images/xoi-xeo.jpg';
import caPheTrungImg from '../assets/images/ca-phe-trung.jpg';
import comLangVongImg from '../assets/images/com-lang-vong.jpg';
import banhTomImg from '../assets/images/banh-tom-ho-tay.jpg';

import banhDucNongImg from '../assets/images/banh-duc-nong.jpg';
import chaoTraiImg from '../assets/images/chao-trai.jpg';
import bunMienNganImg from '../assets/images/bun-mien-ngan.jpg';
import bunOcImg from '../assets/images/bun-oc.jpg';
import mienLuonImg from '../assets/images/mien-luon.jpg';
import xoiKhucImg from '../assets/images/xoi-khuc.jpg';
import xoiGaImg from '../assets/images/xoi-ga.jpg';
import xoiDoXanhImg from '../assets/images/xoi-do-xanh.jpg';
import xoiComHatSenImg from '../assets/images/xoi-com-hat-sen.jpg';

import banhMiPateImg from '../assets/images/banh-mi-pate.jpg';
import banhMiSotVangImg from '../assets/images/banh-mi-sot-vang.jpg';
import banhMiMatOngImg from '../assets/images/banh-mi-mat-ong.jpg';
import banhMiHeoQuayImg from '../assets/images/banh-mi-heo-quay.jpg';
import banhMiChaoImg from '../assets/images/banh-mi-chao.jpg';
import ngoNuongImg from '../assets/images/ngo-nuong.jpg';
import thitXienNuongImg from '../assets/images/thit-xien-nuong.jpg';
import banhRanImg from '../assets/images/banh-ran.jpg';
import nemChuaRanImg from '../assets/images/nem-chua-ran.jpg';

export const dishes = [
  {
    id: 'pho-bo',
    category: 'noodles',
    bestMeals: ['morning', 'evening'],
    image: phoBoImg,
    priceLabel: '50.000đ – 85.000đ',
    avgPrice: 65000,
    nameVi: 'Phở Bò Hà Nội',
    nameEn: 'Hanoi Beef Pho',
    districtVi: 'Phố Bát Đàn · Hoàn Kiếm',
    districtEn: 'Bat Dan St · Hoan Kiem',
    summaryVi:
      'Tinh túy ẩm thực Hà Thành với nước dùng xương bò ninh nhiều giờ trong veo, ngọt thanh cùng thảo quả, hồi quế và bánh phở mềm mượt.',
    summaryEn:
      'Hanoi’s quintessential comfort bowl: crystal-clear beef bone broth infused with charred ginger, star anise, and cardamom over silky flat rice noodles.',
    storyVi:
      'Ra đời đầu thế kỷ XX từ vùng đồng bằng Bắc Bộ và thăng hoa trên từng góc phố Hà Nội, phở bò Hà Nội đề cao sự tinh khiết của nước dùng. Nước phở chuẩn vị không lạm dụng gia vị gắt mà trong vắt, thơm dịu hương gừng nướng, hành khô, quế chi và thảo quả, ăn kèm thịt bò tái đập dập hoặc nạm gầu mềm ngọt.',
    storyEn:
      'Emerging in northern Vietnam in the early 20th century and perfected across Hanoi’s Old Quarter, authentic Hanoi pho prizes clarity and restraint. Slow-simmered marrow bones, charred ginger, star anise, and cinnamon create an aromatic broth served without clutter—just tender beef, scallions, and silky noodles.',
    tagsVi: ['Nước dùng trong', 'Gừng nướng', 'Quẩy giòn'],
    tagsEn: ['Clear Broth', 'Charred Ginger', 'Crispy Quẩy'],
    ingredientsVi: ['Xương ống bò', 'Thịt thăn tái & nạm', 'Bánh phở tươi', 'Thảo quả & Hoa hồi', 'Hành lá, chanh, ớt'],
    ingredientsEn: ['Beef marrow bones', 'Rare tenderloin & brisket', 'Fresh rice noodles', 'Black cardamom & star anise', 'Scallions, lime & chili'],
    flavorProfile: { savory: 5, aroma: 5, freshness: 3, richness: 3 },
    tipVi:
      'Người Hà Nội sành ăn thường nếm một thìa nước dùng nguyên bản trước, sau đó chỉ vắt nhẹ lát chanh và thêm vài lát giấm tỏi chứ ít khi cho tương đen để giữ trọn vị ngọt thanh của xương.',
    tipEn:
      'Taste a spoonful of pure broth first, then add just a squeeze of lime and garlic vinegar—locals rarely add hoisin sauce so the delicate bone broth shines through.',
    eateries: [
      {
        name: 'Phở Gia Truyền Bát Đàn',
        address: '49 Bát Đàn, Hoàn Kiếm, Hà Nội',
        hours: '06:00 – 10:00 & 18:00 – 20:30',
        noteVi: 'Nổi tiếng hàng chục năm, thực khách tự xếp hàng bưng bát.',
        noteEn: 'Decades-old institution where locals queue early for rich, aromatic broth.',
      },
      {
        name: 'Phở Thìn Bờ Hồ',
        address: '61 Đinh Tiên Hoàng, Hoàn Kiếm, Hà Nội',
        hours: '06:30 – 21:30',
        noteVi: 'Nằm trong con ngõ nhỏ cạnh Hồ Gươm, nước dùng thanh nhẹ.',
        noteEn: 'Tucked in a quiet alley beside Hoan Kiem Lake with gentle, clear broth.',
      },
    ],
  },
  {
    id: 'bun-cha',
    category: 'noodles',
    bestMeals: ['lunch'],
    image: bunChaImg,
    priceLabel: '45.000đ – 75.000đ',
    avgPrice: 55000,
    nameVi: 'Bún Chả Hà Nội',
    nameEn: 'Hanoi Charcoal Bun Cha',
    districtVi: 'Phố Hàng Mành · Hoàn Kiếm',
    districtEn: 'Hang Manh St · Hoan Kiem',
    summaryVi:
      'Chả viên và ba chỉ nướng trên than hoa thơm lừng, thả vào bát nước mắm pha ấm vị chua ngọt cùng đu đủ xanh giòn và rau sống.',
    summaryEn:
      'Smoky charcoal-grilled pork patties and caramelized pork belly bathed in warm sweet-tangy fish sauce with pickled papaya, vermicelli, and garden herbs.',
    storyVi:
      'Nhắc đến trưa Hà Nội là nhắc đến làn khói than hoa quyến rũ bay ra từ những hàng bún chả góc phố. Thịt ba chỉ thái mỏng và thịt nạc vai băm nhuyễn ướp nước mắm, hành khô, hạt tiêu rồi kẹp vỉ tre nướng cháy cạnh, ăn cùng bún rối trắng ngần, kinh giới, tía tô và nem cua bể giòn tan.',
    storyEn:
      'No Hanoi lunchtime is complete without charcoal smoke drifting down Old Quarter lanes. Minced pork patties and pork belly slices are marinated with shallots and fish sauce, grilled over glowing embers until caramelized, and dipped alongside fresh herbs and crispy crab spring rolls.',
    tagsVi: ['Than hoa', 'Nước chấm ấm', 'Rau thơm'],
    tagsEn: ['Charcoal-Grilled', 'Warm Dip', 'Fresh Herbs'],
    ingredientsVi: ['Thịt ba chỉ & Nạc vai', 'Bún rối sợi nhỏ', 'Đu đủ xanh & Cà rốt', 'Tía tô, kinh giới, xà lách', 'Nước mắm, tỏi ớt'],
    ingredientsEn: ['Pork belly & shoulder', 'Rice vermicelli', 'Green papaya & carrot pickles', 'Perilla, balm & lettuce', 'Fish sauce, garlic & chili'],
    flavorProfile: { savory: 5, aroma: 5, freshness: 4, richness: 4 },
    tipVi:
      'Gắp một đũa bún, thêm vài lá tía tô và kinh giới nhúng ngập vào bát nước chấm ấm kèm miếng chả nướng nóng hổi; đừng quên gọi thêm 1-2 chiếc nem rán.',
    tipEn:
      'Dip a bite of vermicelli and fragrant perilla leaves straight into the warm savory broth alongside smoky pork, and pair it with a crispy crab spring roll.',
    eateries: [
      {
        name: 'Bún Chả Đắc Kim',
        address: '1 Hàng Mành, Hoàn Kiếm, Hà Nội',
        hours: '09:00 – 20:30',
        noteVi: 'Suất ăn đầy đặn với thịt nướng đậm đà và nem cua bể trứ danh.',
        noteEn: 'Generous portions famous for deeply caramelized pork and crab spring rolls.',
      },
      {
        name: 'Bún Chả Tuyết 34',
        address: '34 Hàng Than, Ba Đình, Hà Nội',
        hours: '08:30 – 17:30',
        noteVi: 'Vị nước chấm cân bằng thanh nhẹ, chả nướng mềm ẩm.',
        noteEn: 'Well-balanced light dipping broth and tender, juicy grilled patties.',
      },
    ],
  },
  {
    id: 'bun-thang',
    category: 'noodles',
    bestMeals: ['morning', 'lunch'],
    image: bunThangImg,
    priceLabel: '50.000đ – 75.000đ',
    avgPrice: 60000,
    nameVi: 'Bún Thang Hà Nội',
    nameEn: 'Hanoi Five-Color Vermicelli Soup',
    districtVi: 'Phố Cầu Gỗ · Hoàn Kiếm',
    districtEn: 'Cau Go St · Hoan Kiem',
    summaryVi:
      'Món ăn cầu kỳ bậc nhất đất Tràng An với sắc vàng trứng tráng, trắng giò lụa, nâu nấm hương, xanh rau răm hòa trong nước dùng tôm khô thanh tao.',
    summaryEn:
      'Hanoi’s most refined noodle soup: jewel-like strands of shredded chicken, paper-thin egg crepe, pork roll, shiitake, and salted egg yolk arranged over dried-shrimp broth.',
    storyVi:
      'Bún thang thể hiện sự khéo léo và tiết kiệm tinh tế của người nội trợ Hà Nội xưa, thường nấu sau dịp Tết từ nhiều nguyên liệu quý. Bát bún như bức tranh ngũ sắc xếp gọn ghẽ trên nền bún sợi mảnh, nước dùng ninh từ xương gà, sá sùng và tôm he khô trong vắt, ngọt dịu.',
    storyEn:
      'Born from traditional post-Tet hospitality, Bun Thang showcases the patience of old Hanoi kitchens. Up to twenty ingredients are julienned to hair-thin precision and set over a fragrant broth simmered from chicken, dried shrimp, and sea worms.',
    tagsVi: ['Ngũ sắc tinh tế', 'Nước dùng tôm khô', 'Rau răm'],
    tagsEn: ['Artful Harmony', 'Dried Shrimp Broth', 'Vietnamese Coriander'],
    ingredientsVi: ['Thịt gà ta xé phay', 'Trứng gà tráng mỏng', 'Giò lụa thái chỉ', 'Nấm hương & Tôm khô', 'Củ cải dầm & Rau răm'],
    ingredientsEn: ['Shredded free-range chicken', 'Paper-thin omelet strips', 'Julienne Vietnamese pork roll', 'Shiitake & dried shrimp', 'Pickled radish & coriander'],
    flavorProfile: { savory: 4, aroma: 5, freshness: 4, richness: 3 },
    tipVi:
      'Một thìa nhỏ mắm tôm và chút tinh dầu cà cuống khuấy nhẹ vào bát bún thang nóng sẽ đánh thức trọn vẹn hương vị cổ truyền.',
    tipEn:
      'Stir in half a spoonful of shrimp paste and fresh chili to unlock the traditional aroma treasured by old Hanoians.',
    eateries: [
      {
        name: 'Bún Thang Bà Đức',
        address: '48 Cầu Gỗ, Hoàn Kiếm, Hà Nội',
        hours: '07:00 – 22:00',
        noteVi: 'Bát bún thang chuẩn mực phố cổ, đầy đặn trứng, giò, thịt gà và nấm hương.',
        noteEn: 'Benchmark Old Quarter Bun Thang with finely shredded toppings and clear broth.',
      },
      {
        name: 'Bún Thang Hàng Hòm',
        address: '29 Hàng Hành, Hoàn Kiếm, Hà Nội',
        hours: '06:30 – 13:30',
        noteVi: 'Quán nhỏ ấm cúng, nước dùng đậm vị tôm khô và củ cải giòn.',
        noteEn: 'Cozy daytime gem celebrated for fragrant dried-shrimp broth and pickled radish.',
      },
    ],
  },
  {
    id: 'bun-mien-ngan',
    category: 'noodles',
    bestMeals: ['lunch', 'evening'],
    image: bunMienNganImg,
    priceLabel: '45.000đ – 75.000đ',
    avgPrice: 55000,
    nameVi: 'Bún Miến Ngan Hà Nội',
    nameEn: 'Hanoi Muscovy Duck & Bamboo Noodle Soup',
    districtVi: 'Phố Hàng Bông · Hoàn Kiếm',
    districtEn: 'Hang Bong St · Hoan Kiem',
    summaryVi:
      'Thịt ngan luộc da giòn thịt ngọt ăn cùng bún hoặc miến dong trong nước dùng măng khô chua dịu, chấm nước mắm tỏi ớt gừng đậm đà.',
    summaryEn:
      'Tender boiled Muscovy duck over rice vermicelli or chewy glass noodles in fragrant dried-bamboo broth, served with punchy ginger-garlic chili fish sauce.',
    storyVi:
      'Từ những hàng quán bình dân đến các con phố ẩm thực lâu đời như Hàng Bông, Lý Nam Đế, bún miến ngan là món ăn chiều lòng cả những người khó tính nhất. Bí quyết nằm ở khâu làm sạch ngan bằng gừng rượu, luộc chín tới để thịt mềm mọng và nồi nước dùng ninh xương ngan cùng măng lưỡi lợn vàng óng.',
    storyEn:
      'A staple from bustling lunchtime corners along Hang Bong and Ly Nam De, this dish balances rich Muscovy duck with earthy sun-dried bamboo shoots simmered until tender. Guests choose bouncy rice vermicelli (bún) or glossy dong-root glass noodles (miến) topped with crisp fried shallots and scallions.',
    tagsVi: ['Măng khô giòn', 'Chấm mắm gừng', 'Thịt ngan ngọt'],
    tagsEn: ['Dried Bamboo', 'Ginger-Garlic Dip', 'Tender Duck'],
    ingredientsVi: ['Thịt ngan cỏ luộc', 'Bún rối hoặc Miến dong', 'Măng khô lưỡi lợn', 'Tiết ngan & Mọc nấm hương', 'Nước mắm gừng tỏi ớt'],
    ingredientsEn: ['Poached Muscovy duck', 'Rice noodles or glass noodles', 'Dried bamboo shoots', 'Pork meatballs & herbs', 'Ginger-garlic chili dip'],
    flavorProfile: { savory: 5, aroma: 4, freshness: 3, richness: 4 },
    tipVi:
      'Nếu thích vị đậm, hãy gọi thêm một đĩa ngan chặt hoặc ngan trộn măng tiết riêng để chấm ngập bát nước mắm tỏi ớt pha sệt đặc trưng của quán.',
    tipEn:
      'Order a side plate of sliced duck with extra ginger-garlic chili sauce, or ask for mixed dry miến ngan (miến trộn) if you want crispier textures.',
    eateries: [
      {
        name: 'Bún Miến Ngan Nhàn',
        address: 'Ngõ Trung Yên, Hàng Bạc, Hoàn Kiếm, Hà Nội',
        hours: '07:00 – 14:00',
        noteVi: 'Quán ngõ cổ nổi tiếng với thịt ngan chắc ngọt và bát măng tiết nóng hổi.',
        noteEn: 'Bustling Old Quarter alley stall loved for juicy duck cuts and rich bamboo broth.',
      },
      {
        name: 'Bún Ngan Khoa',
        address: '59 Hàng Bông, Hoàn Kiếm, Hà Nội',
        hours: '10:30 – 22:30',
        noteVi: 'Phục vụ bún ngan nước, miến trộn và ngan luộc chấm mắm tỏi cực bắt vị.',
        noteEn: 'Popular stop for duck noodle soup, dry mixed glass noodles, and garlic-chili dip.',
      },
    ],
  },
  {
    id: 'bun-oc',
    category: 'noodles',
    bestMeals: ['morning', 'lunch', 'afternoon'],
    image: bunOcImg,
    priceLabel: '40.000đ – 65.000đ',
    avgPrice: 50000,
    nameVi: 'Bún Ốc Hà Nội',
    nameEn: 'Hanoi Snail Vermicelli Soup',
    districtVi: 'Phố Hòe Nhai · Ba Đình',
    districtEn: 'Hoe Nhai St · Ba Dinh',
    summaryVi:
      'Bát bún ốc đỏ au màu cà chua chưng, nước dùng giấm bỗng chua thanh dịu nhẹ, quyện vị ốc mít, ốc nhồi giòn sần sật, đậu phụ rán và ớt chưng.',
    summaryEn:
      'Vibrant tomato-and-fermented-rice-vinegar broth brimming with crisp boiled apple snails, golden fried tofu cubes, delicate vermicelli, fresh perilla, and smoky chili paste.',
    storyVi:
      'Bún ốc mang trọn hồn cốt đồng chiêm Bắc Bộ giữa lòng phố thị Hà Nội. Không cầu kỳ như bún thang, bát bún ốc ngon chỉ cần giấm bỗng nếp cái hoa vàng thơm nức, cà chua xào lên màu tự nhiên và những con ốc luộc khéo vừa chín tới để giữ độ giòn sần sật.',
    storyEn:
      'Rooted in northern rice-paddy traditions, Hanoi’s Bun Oc relies on fragrant fermented rice vinegar (giấm bỗng) for its signature bright tang—never harsh tamarind—paired with plump river snails, fried tofu, and crisp shredded morning glory stems.',
    tagsVi: ['Giấm bỗng thanh', 'Ốc giòn sật', 'Ớt chưng cay'],
    tagsEn: ['Rice Vinegar Tang', 'Crisp Snails', 'Chili Paste'],
    ingredientsVi: ['Ốc nhồi & Ốc mít', 'Giấm bỗng nếp cái', 'Cà chua & Hành hoa', 'Đậu phụ rán vàng', 'Tía tô, kinh giới, hoa chuối'],
    ingredientsEn: ['Freshwater apple snails', 'Fermented rice vinegar', 'Tomatoes & scallions', 'Golden fried tofu', 'Perilla & banana blossom'],
    flavorProfile: { savory: 4, aroma: 5, freshness: 5, richness: 2 },
    tipVi:
      'Chỉ nên cho nửa thìa cà phê ớt chưng tự trưng của quán vì ớt chưng Hà Nội rất thơm nhưng khá cay; mùa hè có thể thử thêm phiên bản bún ốc nguội ăn kèm chén giấm bỗng.',
    tipEn:
      'Start with half a spoon of house chili paste (it packs gentle heat); in warmer months, try classic chilled Bun Oc Nguoi served in a small ceramic cup.',
    eateries: [
      {
        name: 'Bún Ốc Cô Huệ',
        address: '43 Nguyễn Siêu, Hoàn Kiếm, Hà Nội',
        hours: '06:30 – 14:00',
        noteVi: 'Giữ nét bún ốc truyền thống thuần vị giấm bỗng, ốc giòn ngọt và chả ốc.',
        noteEn: 'Preserves pure traditional rice-vinegar broth with plump snails and snail patties.',
      },
      {
        name: 'Bún Ốc Bà Lương',
        address: '64 ngõ 191 Khương Thượng, Đống Đa, Hà Nội',
        hours: '08:00 – 21:00',
        noteVi: 'Nổi tiếng lâu năm với bún ốc chuối đậu và chả ốc lá lốt thơm lừng.',
        noteEn: 'Longtime local favorite famous for snail soup, green banana stew, and grilled snail rolls.',
      },
    ],
  },
  {
    id: 'mien-luon',
    category: 'noodles',
    bestMeals: ['lunch', 'evening'],
    image: mienLuonImg,
    priceLabel: '45.000đ – 75.000đ',
    avgPrice: 55000,
    nameVi: 'Miến Lươn Hà Nội',
    nameEn: 'Hanoi Crispy Eel Glass Noodles',
    districtVi: 'Phố Hàng Điếu · Hoàn Kiếm',
    districtEn: 'Hang Dieu St · Hoan Kiem',
    summaryVi:
      'Sợi miến dong dai mượt thấm đẫm nước dùng xương lươn ninh ngọt sâu, phủ đầy lươn đồng chiên giòn rụm, hành phi vàng và rau răm thơm nồng.',
    summaryEn:
      'Silky dong-root glass noodles steeped in rich simmered eel-bone broth, crowned with shatteringly crisp golden eel strips, crunchy fried shallots, and Vietnamese coriander.',
    storyVi:
      'Trên con phố Hàng Điếu và Chân Cầm tấp nập, miến lươn luôn là món ăn gây thương nhớ vào những ngày trời trở gió. Lươn đồng tươi lọc xương, thái sợi ướp gia vị rồi chiên ngập dầu đến khi giòn tan như bánh đa nhưng vẫn giữ vị ngọt bùi; xương lươn được giã nhỏ ninh lấy nước dùng sánh ngọt tự nhiên.',
    storyEn:
      'Along Hang Dieu and Chan Cam streets, Miến Lươn warms crisp Hanoi evenings. Wild paddy eels are filleted and fried to golden crunch while the simmered bones yield a deep, savory broth poured over resilient arrowroot glass noodles and aromatic rau răm.',
    tagsVi: ['Lươn giòn rụm', 'Miến dong dai', 'Rau răm thơm'],
    tagsEn: ['Crispy Fried Eel', 'Dong Glass Noodles', 'Rau Răm'],
    ingredientsVi: ['Lươn đồng chiên giòn', 'Miến dong Làng So', 'Nước dùng xương lươn', 'Hành phi & Giá đỗ', 'Rau răm & Chanh ớt'],
    ingredientsEn: ['Crispy fried paddy eel', 'Dong-root glass noodles', 'Simmered eel-bone broth', 'Fried shallots & bean sprouts', 'Vietnamese coriander & lime'],
    flavorProfile: { savory: 5, aroma: 5, freshness: 3, richness: 4 },
    tipVi:
      'Bạn có thể gọi miến lươn trộn (ăn khô kèm bát nước dùng riêng) để giữ lươn giòn lâu hơn, hoặc gọi nửa lươn giòn nửa lươn mềm cho tròn vị.',
    tipEn:
      'Try mixed dry eel glass noodles (miến lươn trộn) with broth on the side to keep the fried eel extra crunchy, or order half crispy and half braised soft eel.',
    eateries: [
      {
        name: 'Miến Lươn Đông Thịnh',
        address: '87 Hàng Điếu, Hoàn Kiếm, Hà Nội',
        hours: '06:30 – 22:00',
        noteVi: 'Quán miến lươn gia truyền hơn 30 năm với lươn chiên giòn tan và nước dùng đậm.',
        noteEn: 'Over 30 years of heritage serving crisp eel, eel cháo, and deeply flavorful broth.',
      },
      {
        name: 'Miến Lươn Chân Cầm',
        address: '1 Chân Cầm, Hoàn Kiếm, Hà Nội',
        hours: '07:00 – 21:30',
        noteVi: 'Không gian góc phố cổ bình yên, phục vụ miến nước, miến trộn và súp lươn.',
        noteEn: 'Charming corner spot offering classic eel soup, dry mixed noodles, and eel stew.',
      },
    ],
  },
  {
    id: 'xoi-xeo',
    category: 'xoi',
    bestMeals: ['morning'],
    image: xoiXeoImg,
    priceLabel: '25.000đ – 50.000đ',
    avgPrice: 35000,
    nameVi: 'Xôi Xéo Hà Nội',
    nameEn: 'Turmeric Sticky Rice with Mung Bean',
    districtVi: 'Ngã tư Hàng Bài · Hoàn Kiếm',
    districtEn: 'Hang Bai Corner · Hoan Kiem',
    summaryVi:
      'Hạt nếp cái hoa vàng nhuộm nghệ dẻo bóng, phủ lớp đậu xanh đồ nhuyễn xéo mỏng mịn như tơ, rưới mỡ hành và hành phi thơm lừng.',
    summaryEn:
      'Fragrant turmeric-tinted glutinous rice topped with velvety shaved mung bean paste, glossy scallion oil, crisp fried shallots, and optional braised pork.',
    storyVi:
      'Gói xôi xéo bọc trong lá sen xanh hay lá chuối mộc mạc từ lâu đã là bữa sáng thân thuộc của bao thế hệ học sinh, người lao động Hà Nội. Cái tên "xôi xéo" xuất phát từ động tác tay thoăn thoắt dùng dao sắc xéo từng lát đậu xanh nắm tròn phủ lên mặt xôi nóng hổi.',
    storyEn:
      'Wrapped neatly in fresh lotus or banana leaves, Xoi Xeo has fueled Hanoi mornings for generations. Its name comes from the rhythmic diagonal slicing ("xéo") of firm golden mung bean balls into fluffy ribbons over steaming turmeric rice.',
    tagsVi: ['Gói lá sen', 'Đậu xanh mịn', 'Mỡ hành'],
    tagsEn: ['Lotus-Wrapped', 'Mung Bean Shavings', 'Crispy Shallots'],
    ingredientsVi: ['Gạo nếp cái hoa vàng', 'Nghệ tươi giã vắt nước', 'Đậu xanh đồ nhuyễn', 'Hành phi & Mỡ gà', 'Thịt kho hoặc chả lụa'],
    ingredientsEn: ['Golden heirloom sticky rice', 'Fresh turmeric extract', 'Steamed mung bean paste', 'Fried shallots & rendered fat', 'Braised pork or pork roll'],
    flavorProfile: { savory: 4, aroma: 4, freshness: 2, richness: 5 },
    tipVi:
      'Ăn xôi xéo ngon nhất vào buổi sáng sớm khi gói xôi còn ấm tay, thêm quả trứng ốp lòng đào hoặc miếng thịt kho tàu béo mềm.',
    tipEn:
      'Enjoy early in the morning while the rice is piping hot; add a slice of caramelized braised pork or braised egg for a deeply comforting breakfast.',
    eateries: [
      {
        name: 'Xôi Yến',
        address: '35B Nguyễn Hữu Huân, Hoàn Kiếm, Hà Nội',
        hours: '06:00 – 23:00',
        noteVi: 'Thương hiệu xôi phố cổ lâu năm với đa dạng đồ ăn kèm đậm vị.',
        noteEn: 'Legendary Old Quarter sticky rice house with rich toppings from dawn to late night.',
      },
      {
        name: 'Xôi Cô Mây Hàng Bài',
        address: 'Ngã tư Hàng Bài – Lý Thường Kiệt, Hoàn Kiếm',
        hours: '06:00 – 09:30',
        noteVi: 'Thúng xôi gói lá sen truyền thống giữ trọn độ dẻo bùi tự nhiên.',
        noteEn: 'Authentic morning street basket serving lotus-wrapped Xoi Xeo with silky mung bean.',
      },
    ],
  },
  {
    id: 'xoi-khuc',
    category: 'xoi',
    bestMeals: ['morning', 'evening'],
    image: xoiKhucImg,
    priceLabel: '20.000đ – 35.000đ',
    avgPrice: 25000,
    nameVi: 'Xôi Khúc (Bánh Khúc) Hà Nội',
    nameEn: 'Hanoi Cudweed Sticky Rice Balls',
    districtVi: 'Phố Nguyễn Công Trứ · Hai Bà Trưng',
    districtEn: 'Nguyen Cong Tru St · Hai Ba Trung',
    summaryVi:
      'Lớp áo nếp trắng căng mẩy ôm lấy vỏ lá khúc xanh thơm thảo mộc, nhân đậu xanh bùi mịn và thịt ba chỉ ướp hạt tiêu cay ấm.',
    summaryEn:
      'Steamed glutinous rice spheres encasing aromatic green cudweed-herb dough, savory yellow mung bean paste, and peppery braised pork belly, dusted with sesame salt.',
    storyVi:
      'Tiếng rao "Ai bánh khúc nóng đây!" vang lên trong đêm đông hay sáng sớm ngõ nhỏ đã đi vào ký ức biết bao người Hà Nội. Lá rau khúc hái ngoài đồng giã nhuyễn trộn bột nếp tạo hương thảo mộc riêng biệt không thể trộn lẫn, bọc nhân đậu xanh thịt mỡ hạt tiêu rồi đồ chín trong chõ nếp trắng.',
    storyEn:
      'For decades, street vendors calling out "Hot Bánh Khúc!" down chilly Hanoi lanes have been the soundtrack of winter nights. Wild cudweed leaves are pounded into rice dough around peppered pork belly and mung bean before steaming inside a coat of plump sticky rice.',
    tagsVi: ['Hương lá khúc', 'Nhân thịt tiêu', 'Muối vừng'],
    tagsEn: ['Cudweed Aroma', 'Peppered Pork', 'Sesame Salt'],
    ingredientsVi: ['Gạo nếp cái hoa vàng', 'Lá rau khúc tươi', 'Đậu xanh đồ nhuyễn', 'Thịt ba chỉ ướp tiêu bắc', 'Muối vừng lạc rang'],
    ingredientsEn: ['Glutinous rice coating', 'Fresh cudweed leaves', 'Steamed mung bean filling', 'Black-pepper pork belly', 'Roasted sesame peanut salt'],
    flavorProfile: { savory: 4, aroma: 5, freshness: 3, richness: 4 },
    tipVi:
      'Thưởng thức lúc bánh vừa mở vung chõ còn bốc khói nghi ngút; chấm nhẹ hoặc rắc thêm chút muối vừng lạc rang sẽ làm dậy vị bùi ngậy.',
    tipEn:
      'Best eaten steaming hot straight out of the banana-leaf basket with an extra pinch of crunchy sesame-peanut salt.',
    eateries: [
      {
        name: 'Bánh Khúc Quân',
        address: '35 Cầu Gỗ, Hoàn Kiếm, Hà Nội',
        hours: '06:00 – 23:00',
        noteVi: 'Tiệm bánh khúc nổi tiếng ngay trung tâm phố cổ, nhân đầy đặn thơm mùi tiêu.',
        noteEn: 'Famous Old Quarter shop known for fragrant peppery pork filling and soft sticky rice.',
      },
      {
        name: 'Bánh Khúc Cô Lan',
        address: '69B Nguyễn Công Trứ, Hai Bà Trưng, Hà Nội',
        hours: '06:00 – 22:00',
        noteVi: 'Vỏ bánh dẻo thơm mùi lá khúc đồng quê truyền thống, hạt nếp ráo bóng.',
        noteEn: 'Loved for authentic wild cudweed dough aroma and tender, well-seasoned mung bean.',
      },
    ],
  },
  {
    id: 'xoi-ga',
    category: 'xoi',
    bestMeals: ['morning', 'evening'],
    image: xoiGaImg,
    priceLabel: '35.000đ – 65.000đ',
    avgPrice: 45000,
    nameVi: 'Xôi Gà Hành Phi Phố Cổ',
    nameEn: 'Old Quarter Shredded Chicken Sticky Rice',
    districtVi: 'Phố Nguyễn Hữu Huân · Hoàn Kiếm',
    districtEn: 'Nguyen Huu Huan St · Hoan Kiem',
    summaryVi:
      'Xôi nếp trắng dẻo thơm đồ mỡ gà vàng óng, phủ thịt gà ta xé phay ngọt chắc, rưới nước xốt đậm đà và hành phi giòn rụm.',
    summaryEn:
      'Steamed sticky rice infused with chicken fat, generously crowned with tender shredded free-range chicken, savory soy-shallot glaze, and crispy golden shallots.',
    storyVi:
      'Trong bản đồ các loại xôi Hà Nội, xôi gà hành phi là lựa chọn vừa thanh gọn vừa đủ chất cho cả bữa sáng lẫn bữa khuya. Hạt nếp ngâm kỹ đồ hai lửa để dẻo lâu mà không nát, kết hợp cùng thịt đùi gà ta luộc chín tới, rắc thêm hành tím phi giòn tan và ăn kèm dưa chuột muối chua ngọt.',
    storyEn:
      'Among Hanoi’s diverse sticky rice stalls, shredded chicken xôi stands out for clean savory satisfaction from breakfast through midnight. Twice-steamed rice stays glossy and chewy beneath tender hand-torn chicken and heaps of crackling golden shallots.',
    tagsVi: ['Gà ta xé phay', 'Hành phi vàng', 'Mỡ gà bóng'],
    tagsEn: ['Free-Range Chicken', 'Crispy Shallots', 'Savory Glaze'],
    ingredientsVi: ['Gạo nếp dẻo trắng', 'Thịt đùi gà ta luộc', 'Hành tím phi giòn', 'Nước mắm xốt gà', 'Dưa góp đu đủ cà rốt'],
    ingredientsEn: ['Steamed white sticky rice', 'Tender boiled chicken', 'Crispy golden fried shallots', 'Savory chicken glaze', 'Pickled papaya & cucumber'],
    flavorProfile: { savory: 5, aroma: 4, freshness: 3, richness: 4 },
    tipVi:
      'Ngoài xôi gà xé truyền thống, các hàng xôi phố cổ còn cho phép ghép thêm pate gan béo, chả cốm hay trứng kho để biến tấu thành bát xôi thập cẩm no nê.',
    tipEn:
      'Many Old Quarter stalls let you customize your bowl into Xôi Thập Cẩm with house pâté, green-rice pork patty (chả cốm), or braised egg.',
    eateries: [
      {
        name: 'Xôi Phú Thượng (Xôi Lộc)',
        address: '68 Tạ Hiện, Hoàn Kiếm, Hà Nội',
        hours: '06:30 – 22:30',
        noteVi: 'Gói xôi gà xé, xôi thập cẩm chuẩn làng nghề xôi Phú Thượng nức tiếng.',
        noteEn: 'Crafts traditional Phu Thuong village sticky rice with tender chicken and rich toppings.',
      },
      {
        name: 'Xôi Cát Lâm',
        address: '24B Đường Thành, Hoàn Kiếm, Hà Nội',
        hours: '07:00 – 23:00',
        noteVi: 'Nổi tiếng với xôi gà nấm, xôi xá xíu và xôi pate thập cẩm đậm vị.',
        noteEn: 'Beloved evening spot for mushroom chicken sticky rice, char siu, and savory pâté.',
      },
    ],
  },
  {
    id: 'xoi-do-xanh',
    category: 'xoi',
    bestMeals: ['morning'],
    image: xoiDoXanhImg,
    priceLabel: '20.000đ – 35.000đ',
    avgPrice: 25000,
    nameVi: 'Xôi Đỗ Xanh Muối Vừng',
    nameEn: 'Mung Bean Sticky Rice with Sesame Salt',
    districtVi: 'Chợ Hôm · Phố Huế',
    districtEn: 'Hom Market · Pho Hue',
    summaryVi:
      'Món xôi mộc mạc gói lá chuối xanh với hạt nếp dẻo quyện đậu xanh bùi tơi, rắc muối vừng lạc rang giã dối thơm bùi khó cưỡng.',
    summaryEn:
      'A pure, nostalgic banana-leaf parcel of glutinous rice steamed with fluffy split mung beans and finished with freshly pounded roasted sesame-peanut salt.',
    storyVi:
      'Giữa muôn vàn món xôi nhiều thịt cá ngày nay, gói xôi đỗ xanh muối vừng vẫn giữ nguyên vị trí bình dị trong lòng người Hà Nội. Nếp và đỗ xanh ngâm vừa độ đồ chung cho tới khi hạt nếp trong dẻo ôm lấy hạt đỗ chín bở, ăn cùng muối vừng vàng rang thơm mùi đồng nội.',
    storyEn:
      'Simple yet timeless, Xôi Đỗ Xanh embodies quiet Hanoi mornings before rush hour. Soaked sticky rice and split mung beans steam together into a tender, nutty blend wrapped in banana leaf and crowned with aromatic toasted sesame and crushed peanut salt.',
    tagsVi: ['Mộc mạc thanh đạm', 'Muối vừng thơm', 'Gói lá chuối'],
    tagsEn: ['Pure & Nutty', 'Roasted Sesame Salt', 'Banana Leaf'],
    ingredientsVi: ['Gạo nếp cái hoa vàng', 'Đậu xanh cà vỏ', 'Vừng vàng rang thơm', 'Lạc rang giã dối', 'Dừa nạo sợi (tùy chọn)'],
    ingredientsEn: ['Heirloom glutinous rice', 'Split yellow mung beans', 'Toasted golden sesame', 'Crushed roasted peanuts', 'Optional fresh shredded coconut'],
    flavorProfile: { savory: 3, aroma: 4, freshness: 3, richness: 3 },
    tipVi:
      'Nếu muốn ngọt bùi nhẹ nhàng hơn, bạn có thể xin cô bán hàng rắc thêm chút dừa tươi nạo sợi và đường kính trắng lên mặt gói xôi.',
    tipEn:
      'Ask for a sprinkle of fresh shredded coconut and a touch of sugar on top for a classic sweet-savory Hanoi morning treat.',
    eateries: [
      {
        name: 'Gánh Xôi Sáng Chợ Hôm',
        address: 'Cổng Chợ Hôm, 79 Phố Huế, Hai Bà Trưng, Hà Nội',
        hours: '06:00 – 10:00',
        noteVi: 'Gánh xôi truyền thống đủ loại xôi đỗ xanh, xôi lạc, xôi gấc gói lá chuối.',
        noteEn: 'Traditional morning market baskets serving mung bean, peanut, and gac sticky rice.',
      },
      {
        name: 'Xôi Cô Tuyết Chợ Thành Công',
        address: 'Khu chợ Thành Công, Ba Đình, Hà Nội',
        hours: '06:00 – 10:30',
        noteVi: 'Hạt xôi ráo tơi mà vẫn mềm dẻo, muối vừng tự rang thơm nức.',
        noteEn: 'Fluffy yet tender grains paired with freshly pounded homemade sesame-peanut salt.',
      },
    ],
  },
  {
    id: 'xoi-com-hat-sen',
    category: 'xoi',
    bestMeals: ['morning', 'afternoon'],
    image: xoiComHatSenImg,
    priceLabel: '35.000đ – 60.000đ',
    avgPrice: 45000,
    nameVi: 'Xôi Cốm Hạt Sen Hà Nội',
    nameEn: 'Young Green Rice with Lotus Seed & Coconut',
    districtVi: 'Phố Hàng Than · Ba Đình',
    districtEn: 'Hang Than St · Ba Dinh',
    summaryVi:
      'Cốm non Làng Vòng đồ dẻo mịn trộn cùng đậu xanh nghiền bùi, hạt sen ninh mềm ngọt dịu và sợi dừa non béo thơm gói lá sen.',
    summaryEn:
      'Fragrant emerald young green rice steamed gently with sweet mashed mung bean, tender lotus seeds, and velvety coconut ribbons inside a fresh lotus leaf.',
    storyVi:
      'Vốn là món quý trong mâm cỗ mùa thu và lễ cưới hỏi truyền thống của người Tràng An, xôi cốm hạt sen nâng tầm hạt cốm tươi lên một cung bậc trọn vẹn hơn. Cốm được vẩy nhẹ nước rồi hấp cách thủy cho mềm mượt, trộn đường nhẹ để quyện lấy hạt sen Hồ Tây bùi bùi và dừa tươi giòn sần sật.',
    storyEn:
      'Once reserved for autumn banquets and traditional engagement trays, Xôi Cốm elevates young green rice into a confection of contrasting textures—chewy emerald rice flakes, velvety mung bean, plump West Lake lotus seeds, and fresh coconut strands.',
    tagsVi: ['Mùa thu Hà Nội', 'Hạt sen bùi', 'Dừa non sợi'],
    tagsEn: ['Autumn Heritage', 'Lotus Seeds', 'Shredded Coconut'],
    ingredientsVi: ['Cốm tươi Làng Vòng', 'Hạt sen tươi ninh mềm', 'Đậu xanh đồ tơi', 'Cùi dừa non nạo sợi', 'Lá sen ủ hương'],
    ingredientsEn: ['Fresh young green rice', 'Simmered lotus seeds', 'Fluffy steamed mung bean', 'Young coconut ribbons', 'Fragrant lotus leaf wrap'],
    flavorProfile: { savory: 1, aroma: 5, freshness: 4, richness: 4 },
    tipVi:
      'Thưởng thức xôi cốm hạt sen cùng một ấm trà xanh ướp sen nhấp nháp vào buổi xế chiều sẽ giúp cân bằng vị ngọt béo thanh tao.',
    tipEn:
      'Pair a lotus-wrapped portion with unsweetened lotus-scented green tea in the afternoon to balance its creamy sweetness.',
    eateries: [
      {
        name: 'Xôi Cốm Hàng Than',
        address: '11 Hàng Than, Ba Đình, Hà Nội',
        hours: '07:00 – 20:30',
        noteVi: 'Phố nghề cốm truyền thống với xôi cốm lá sen thơm dẻo, hạt sen bùi ngọt.',
        noteEn: 'Heritage Hang Than street shop renowned for lotus-wrapped sticky green rice.',
      },
      {
        name: 'Cốm Vòng Huy Linh',
        address: 'Ngõ 44 Trần Thái Tông, Cầu Giấy, Hà Nội',
        hours: '07:00 – 21:00',
        noteVi: 'Chế biến từ cốm tươi Mễ Trì – Làng Vòng mỗi ngày, giữ vị thanh tự nhiên.',
        noteEn: 'Made fresh daily with heirloom green rice flakes, lotus seeds, and young coconut.',
      },
    ],
  },
  {
    id: 'cha-ca-la-vong',
    category: 'classics',
    bestMeals: ['lunch', 'evening'],
    image: chaCaImg,
    priceLabel: '160.000đ – 220.000đ',
    avgPrice: 185000,
    nameVi: 'Chả Cá Lã Vọng',
    nameEn: 'La Vong Turmeric Fish',
    districtVi: 'Phố Chả Cá · Hoàn Kiếm',
    districtEn: 'Cha Ca St · Hoan Kiem',
    summaryVi:
      'Cá lăng ướp riềng nghệ nướng sém vàng, đảo nóng trên chảo gang cùng ngập tràn thì là, hành hoa; ăn kèm bún, lạc rang và mắm tôm.',
    summaryEn:
      'Turmeric-and-galangal marinated catfish seared tableside in sizzling oil with heaps of fresh dill and scallions, served with vermicelli, peanuts, and fermented shrimp paste.',
    storyVi:
      'Hơn một thế kỷ trước, gia đình họ Đoàn tại số 14 phố Hàng Sơn đã sáng tạo nên món chả cá đặc biệt đến mức tên phố được đổi thành phố Chả Cá. Cá lăng ít xương, thịt chắc ngọt được tẩm nghệ, riềng, mẻ rồi đặt lên bếp than hoa ngay tại bàn ăn, dậy mùi thì là xanh mướt khó quên.',
    storyEn:
      'Created over a century ago by the Doan family at 14 Hang Son—later renamed Cha Ca Street in its honor—this iconic Hanoi dish pairs firm river catfish marinated in turmeric and galangal with fragrant dill sizzling right at your table.',
    tagsVi: ['Chảo gang', 'Thì là & Nghệ', 'Mắm tôm'],
    tagsEn: ['Sizzling Skillet', 'Dill & Turmeric', 'Shrimp Paste'],
    ingredientsVi: ['Cá lăng tươi', 'Nghệ tươi & Riềng', 'Rau thì là & Hành lá', 'Mắm tôm chanh ớt', 'Bún, lạc rang, bánh đa'],
    ingredientsEn: ['Fresh catfish fillets', 'Turmeric & galangal', 'Fresh dill & scallions', 'Whipped shrimp paste', 'Rice noodles & roasted peanuts'],
    flavorProfile: { savory: 5, aroma: 5, freshness: 3, richness: 4 },
    tipVi:
      'Đánh bông mắm tôm với nước cốt quất hoặc chanh, chút đường và vài giọt mỡ cá nóng trong chảo rồi rưới nhẹ lên bún cùng thật nhiều thì là.',
    tipEn:
      'Whip the fermented shrimp paste with fresh kumquat juice, chili, and a drop of hot sizzling pan oil until frothy, then spoon lightly over noodles and dill.',
    eateries: [
      {
        name: 'Chả Cá Lã Vọng (Nhà cổ họ Đoàn)',
        address: '14 Chả Cá, Hoàn Kiếm, Hà Nội',
        hours: '11:00 – 14:00 & 17:00 – 21:00',
        noteVi: 'Ngôi nhà gỗ cổ lưu giữ hương vị nguyên bản hơn 150 năm.',
        noteEn: 'Historic wooden shophouse preserving the original 150-year-old recipe.',
      },
      {
        name: 'Chả Cá Thăng Long',
        address: '6B Đường Thành, Hoàn Kiếm, Hà Nội',
        hours: '10:30 – 21:30',
        noteVi: 'Không gian phố cổ rộng rãi, cá lăng tươi chắc và phục vụ chu đáo.',
        noteEn: 'Spacious Old Quarter dining room renowned for fresh catfish and crisp garnishes.',
      },
    ],
  },
  {
    id: 'banh-cuon',
    category: 'classics',
    bestMeals: ['morning', 'lunch'],
    image: banhCuonImg,
    priceLabel: '35.000đ – 55.000đ',
    avgPrice: 45000,
    nameVi: 'Bánh Cuốn Thanh Trì',
    nameEn: 'Steamed Hanoi Rice Rolls',
    districtVi: 'Phố Hàng Gà · Hoàn Kiếm',
    districtEn: 'Hang Ga St · Hoan Kiem',
    summaryVi:
      'Lá bánh tráng mỏng tang như lụa từ gạo tám thơm, nhân thịt mộc nhĩ hoặc bánh cuốn chay rắc hành phi vàng rụm, ăn kèm chả quế.',
    summaryEn:
      'Gossamer-thin steamed rice sheets filled with minced pork and wood-ear mushrooms, showered in crisp golden shallots and paired with cinnamon pork sausage.',
    storyVi:
      'Từ làng nghề Thanh Trì ven sông Hồng, bánh cuốn theo gánh hàng đi khắp phố cổ Hà Nội. Người thợ phải khéo tay tráng từng lớp bột gạo ngâm kỹ trên mặt vải căng nồi hơi sao cho bánh mỏng, mịn mà không rách, điểm thêm hành phi tự thắng giòn thơm nức mũi.',
    storyEn:
      'Hailing from Thanh Tri village along the Red River, delicate steamed rice rolls have long graced Hanoi mornings. Skilled cooks spread fermented rice batter over taut steam cloths to create translucent sheets crowned with aromatic homemade fried shallots.',
    tagsVi: ['Mỏng mượt', 'Hành phi giòn', 'Chả quế'],
    tagsEn: ['Silky Thin', 'Crispy Shallots', 'Cinnamon Pork'],
    ingredientsVi: ['Bột gạo tẻ ngâm', 'Thịt nạc băm & Mộc nhĩ', 'Hành tím phi giòn', 'Chả quế Hà Nội', 'Nước mắm pha & Rau thơm'],
    ingredientsEn: ['Aged rice batter', 'Minced pork & wood-ear mushroom', 'Crispy fried shallots', 'Cinnamon pork sausage', 'Sweet fish sauce & herbs'],
    flavorProfile: { savory: 4, aroma: 4, freshness: 4, richness: 2 },
    tipVi:
      'Nếu muốn trải nghiệm nét tinh tế xưa, hãy thử bánh cuốn Thanh Trì nguội không nhân rưới chút tinh dầu cà cuống vào bát nước chấm.',
    tipEn:
      'For classic elegance, order plain unfilled rice sheets with a drop of aromatic ca cuong essence in warm fish sauce alongside warm cinnamon sausage.',
    eateries: [
      {
        name: 'Bánh Cuốn Bà Hoành',
        address: '66 Tô Hiến Thành, Hai Bà Trưng, Hà Nội',
        hours: '06:00 – 20:00',
        noteVi: 'Chuẩn vị bánh cuốn Thanh Trì truyền thống, chả quế cắt dày thơm ngọt.',
        noteEn: 'Classic Thanh Tri style rice rolls paired with generous slabs of cinnamon sausage.',
      },
      {
        name: 'Bánh Cuốn Gia An',
        address: '25 Thái Phiên, Hai Bà Trưng, Hà Nội',
        hours: '06:30 – 21:00',
        noteVi: 'Bánh tráng mỏng nhẹ bằng gạo nguyên chất, nước chấm hầm xương ngọt thanh.',
        noteEn: 'Pure milled rice sheets served with clear bone-simmered dipping broth.',
      },
    ],
  },
  {
    id: 'banh-tom-ho-tay',
    category: 'classics',
    bestMeals: ['afternoon', 'evening'],
    image: banhTomImg,
    priceLabel: '60.000đ – 110.000đ',
    avgPrice: 80000,
    nameVi: 'Bánh Tôm Hồ Tây',
    nameEn: 'West Lake Crispy Shrimp Fritters',
    districtVi: 'Đường Thanh Niên · Tây Hồ',
    districtEn: 'Thanh Nien Rd · Tay Ho',
    summaryVi:
      'Bánh bột mì pha khoai lang bào sợi chiên giòn rụm ôm trọn con tôm đồng đỏ au, cuốn rau sống chấm nước mắm dưa góp chua ngọt.',
    summaryEn:
      'Lacy golden fritters of julienned sweet potato crowned with whole crisp freshwater shrimp, wrapped in fresh herbs and dipped in sweet-tangy pickled papaya sauce.',
    storyVi:
      'Gắn liền với ký ức dạo mát quanh đường Cổ Ngư (nay là đường Thanh Niên) từ những năm 1930, bánh tôm Hồ Tây là món quà chiều vừa dân dã vừa tao nhã. Vị bùi ngọt của khoai lang quyện với tôm giòn tan, ăn cùng xà lách và tía tô giúp cân bằng hoàn hảo.',
    storyEn:
      'Born along breezy Thanh Nien Road between West Lake and Truc Bach Lake in the 1930s, these crisp sweet-potato and shrimp fritters became Hanoi’s beloved lakeside afternoon ritual.',
    tagsVi: ['Chiên giòn rụm', 'Khoai lang sợi', 'Gió Hồ Tây'],
    tagsEn: ['Golden Crisp', 'Sweet Potato', 'Lakeside Snack'],
    ingredientsVi: ['Tôm hồ tươi', 'Khoai lang vàng thái sợi', 'Bột mì & Bột nghệ', 'Xà lách, rau mùi, kinh giới', 'Nước mắm dưa góp đu đủ'],
    ingredientsEn: ['Whole freshwater shrimp', 'Shredded sweet potato', 'Crisp batter & turmeric', 'Lettuce & aromatic herbs', 'Pickled papaya fish sauce'],
    flavorProfile: { savory: 4, aroma: 4, freshness: 4, richness: 4 },
    tipVi:
      'Hãy dùng ngay khi bánh vừa vớt khỏi chảo còn nóng giòn; tách miếng bánh cuốn gọn trong lá xà lách và tía tô trước khi chấm ngập nước mắm.',
    tipEn:
      'Eat immediately while sizzling hot: tuck a piece of crisp fritter inside lettuce and perilla leaves before dipping generously into pickled papaya sauce.',
    eateries: [
      {
        name: 'Nhà hàng Bánh Tôm Hồ Tây',
        address: '1 Đường Thanh Niên, Tây Hồ, Hà Nội',
        hours: '09:00 – 21:30',
        noteVi: 'Địa chỉ biểu tượng bên bờ Hồ Tây gắn với nhiều thế hệ người Hà Nội.',
        noteEn: 'Iconic lakeside landmark overlooking West Lake, steeped in nostalgic memories.',
      },
      {
        name: 'Bánh Tôm Bà Lộc',
        address: '62 ngõ 50 Đặng Thai Mai, Tây Hồ, Hà Nội',
        hours: '10:00 – 21:00',
        noteVi: 'Bánh giòn nhẹ ít dầu, nước chấm chua ngọt hài hòa.',
        noteEn: 'Light, extra-crispy fritters with balanced sweet-tangy dipping sauce.',
      },
    ],
  },
  {
    id: 'banh-duc-nong',
    category: 'classics',
    bestMeals: ['afternoon', 'evening'],
    image: banhDucNongImg,
    priceLabel: '25.000đ – 40.000đ',
    avgPrice: 30000,
    nameVi: 'Bánh Đúc Nóng Hà Nội',
    nameEn: 'Hanoi Warm Savory Rice Pudding',
    districtVi: 'Ngõ 8 Lê Ngọc Hân · Hai Bà Trưng',
    districtEn: 'Le Ngoc Han Alley · Hai Ba Trung',
    summaryVi:
      'Bát bánh đúc dẻo quánh trắng mịn bốc khói, phủ thịt băm xào mộc nhĩ đậm đà, đậu phụ rán giòn, hành phi vàng và chan nước mắm ấm.',
    summaryEn:
      'Velvety steaming rice-tapioca pudding spooned warm with savory minced pork and wood-ear mushrooms, crisp fried tofu, golden shallots, cilantro, and sweet fish sauce.',
    storyVi:
      'Nếu bánh đúc lạc là thức quà nguội của phiên chợ quê thì bánh đúc nóng lại là niềm tự hào riêng có của chiều đông phố thị Hà Nội. Bột gạo tẻ pha chút bột năng khuấy đều tay trên lửa nhỏ cho đến khi sánh dẻo mượt như kem, chan ngập nước mắm xương ấm nóng và nhân thịt mộc nhĩ.',
    storyEn:
      'While cold peanut bánh đúc belongs to countryside markets, piping-hot savory Bánh Đúc Nóng is uniquely Hanoi’s chilly-afternoon comfort. Slow-stirred rice batter turns silky and spoonable under warm bone-infused fish sauce, minced pork, and crunchy shallots.',
    tagsVi: ['Dẻo mịn ấm bụng', 'Thịt băm mộc nhĩ', 'Nước mắm ấm'],
    tagsEn: ['Silky & Warm', 'Pork & Wood-Ear', 'Warm Fish Sauce'],
    ingredientsVi: ['Bột gạo tẻ & Bột năng', 'Thịt nạc băm & Mộc nhĩ', 'Đậu phụ rán giòn', 'Hành khô phi vàng', 'Rau mùi, ớt bột & Nước mắm ấm'],
    ingredientsEn: ['Rice & tapioca batter', 'Minced pork & wood-ear mushroom', 'Crispy fried tofu cubes', 'Golden fried shallots', 'Cilantro & warm fish sauce'],
    flavorProfile: { savory: 4, aroma: 4, freshness: 3, richness: 4 },
    tipVi:
      'Dùng thìa xắn từng miếng bánh đúc dẻo hòa cùng nước mắm ấm, nhân thịt và chút bột ớt, ăn ngay khi còn nóng hổi để bánh giữ được độ sánh mượt.',
    tipEn:
      'Spoon a bit of velvety pudding together with warm broth, pork, and fried tofu in every bite while piping hot so the texture stays silky.',
    eateries: [
      {
        name: 'Bánh Đúc Nóng Bà Nội (Ngõ 8 Lê Ngọc Hân)',
        address: 'Ngõ 8 Lê Ngọc Hân, Hai Bà Trưng, Hà Nội',
        hours: '09:00 – 21:00',
        noteVi: 'Quán bánh đúc nóng nổi tiếng hơn 30 năm trong con ngõ nhỏ, lúc nào cũng tấp nập.',
        noteEn: 'Hanoi’s most famous tucked-away alley stall for over 30 years—creamy, rich, and aromatic.',
      },
      {
        name: 'Bánh Đúc Nóng Trung Tự',
        address: 'Sân C2 Tập thể Trung Tự, Đống Đa, Hà Nội',
        hours: '14:00 – 19:00',
        noteVi: 'Quán quen của nhiều thế hệ học sinh khu tập thể cũ, nhân đầy đặn.',
        noteEn: 'Beloved vintage courtyard stall famed for generous pork-mushroom toppings.',
      },
    ],
  },
  {
    id: 'chao-trai',
    category: 'classics',
    bestMeals: ['afternoon', 'evening'],
    image: chaoTraiImg,
    priceLabel: '25.000đ – 40.000đ',
    avgPrice: 30000,
    nameVi: 'Cháo Trai Hà Nội',
    nameEn: 'Hanoi River Mussel Congee',
    districtVi: 'Phố Trần Xuân Soạn · Hai Bà Trưng',
    districtEn: 'Tran Xuan Soan St · Hai Ba Trung',
    summaryVi:
      'Bát cháo bột gạo xay sánh mịn nấu từ nước luộc trai sông ngọt thanh, điểm trai xào hành thơm, quẩy giòn tan, rau răm và hạt tiêu cay ấm.',
    summaryEn:
      'Creamy ground-rice porridge simmered in sweet river-mussel broth, topped with sautéed mussels, crispy fried dough sticks (quẩy), Vietnamese coriander, and black pepper.',
    storyVi:
      'Khác với cháo nguyên hạt miền Nam, cháo trai Hà Nội truyền thống nấu bằng gạo tẻ xay vỡ mịn hòa cùng nước luộc trai sông trong vắt. Ruột trai làm sạch thái nhỏ xào cùng hành khô và nước mắm cho thơm săn, rắc lên bát cháo nóng bên những khúc quẩy giòn rụm và lá rau răm thái nhỏ.',
    storyEn:
      'Unlike whole-grain congee, authentic Hanoi Cháo Trai is cooked from finely milled rice flour in sweet mussel broth until velvety smooth. Caramelized river mussels, chopped rau răm, cracked pepper, and crispy quẩy make it a quintessential afternoon snack.',
    tagsVi: ['Sánh mịn ngọt thanh', 'Quẩy giòn', 'Rau răm & Tiêu'],
    tagsEn: ['Velvety Smooth', 'Crispy Quẩy', 'Rau Răm & Pepper'],
    ingredientsVi: ['Gạo tẻ xay vỡ', 'Trai sông tươi', 'Quẩy nóng cắt khúc', 'Hành phi & Rau răm', 'Hạt tiêu xay & Ớt bột'],
    ingredientsEn: ['Ground white rice', 'Fresh river mussels', 'Crisp fried dough sticks', 'Fried shallots & rau răm', 'Cracked black pepper & chili'],
    flavorProfile: { savory: 4, aroma: 5, freshness: 3, richness: 3 },
    tipVi:
      'Không nên khuấy tan hết quẩy ngay; hãy ăn từng thìa cháo nóng kèm một miếng quẩy vẫn còn độ giòn rụm, rắc thêm chút hạt tiêu và ớt bột.',
    tipEn:
      'Avoid dunking all the quẩy at once—pair each spoonful of silky hot porridge with a fresh crisp piece of fried dough and a generous pinch of pepper.',
    eateries: [
      {
        name: 'Cháo Trai Trần Xuân Soạn',
        address: '26 Trần Xuân Soạn, Hai Bà Trưng, Hà Nội',
        hours: '11:00 – 21:00',
        noteVi: 'Gánh cháo trai vỉa hè hơn 30 năm, trai xào thơm ngọt và bột cháo sánh mịn.',
        noteEn: 'Over 30 years serving creamy mussel porridge with crisp quẩy right by the sidewalk.',
      },
      {
        name: 'Cháo Trai Nghĩa Tân',
        address: 'A14 Nghĩa Tân, Cầu Giấy, Hà Nội',
        hours: '13:30 – 19:00',
        noteVi: 'Địa chỉ quà chiều quen thuộc với bát cháo đầy ắp thịt trai và ruốc.',
        noteEn: 'Popular afternoon student favorite loaded with sautéed mussels and savory pork floss.',
      },
    ],
  },
  {
    id: 'ca-phe-trung',
    category: 'snacks',
    bestMeals: ['morning', 'afternoon', 'evening'],
    image: caPheTrungImg,
    priceLabel: '35.000đ – 55.000đ',
    avgPrice: 45000,
    nameVi: 'Cà Phê Trứng Phố Cổ',
    nameEn: 'Hanoi Vintage Egg Coffee',
    districtVi: 'Ngõ Nguyễn Hữu Huân · Hoàn Kiếm',
    districtEn: 'Nguyen Huu Huan Alley · Hoan Kiem',
    summaryVi:
      'Lớp kem lòng đỏ trứng gà đánh bông mịn mượt như nhung phủ trên cà phê phin đậm đặc, giữ ấm trong bát nước nóng giữa lòng phố cổ.',
    summaryEn:
      'Rich Vietnamese phin coffee crowned with thick, velvety whipped egg yolk custard, traditionally nestled in a small bowl of hot water inside hidden Old Quarter cafés.',
    storyVi:
      'Sáng tạo bởi cụ Nguyễn Văn Giảng vào năm 1946 khi sữa tươi khan hiếm, cà phê trứng đã trở thành biểu tượng văn hóa cà phê Hà Nội. Tách cà phê nhỏ đặt trong chén nước ấm bên bàn gỗ cũ kỹ mang đến sự giao hòa kỳ diệu giữa vị đắng cà phê rang mộc và vị béo thơm ngọt ngào.',
    storyEn:
      'Invented in 1946 by Nguyen Van Giang as a creative substitute for scarce milk, Hanoi egg coffee marries dark roasted coffee with airy, custardy egg foam—best savored slowly up narrow spiral stairs in quiet Old Quarter courtyards.',
    tagsVi: ['Kem trứng mịn', 'Cà phê phin', 'Ngõ cổ'],
    tagsEn: ['Velvety Foam', 'Phin Brew', 'Hidden Courtyard'],
    ingredientsVi: ['Cà phê Robusta pha phin', 'Lòng đỏ trứng gà tươi', 'Sữa đặc & Mật ong', 'Bột ca cao rắc mặt'],
    ingredientsEn: ['Dark phin-brewed coffee', 'Fresh egg yolks', 'Condensed milk & honey', 'Light cocoa dusting'],
    flavorProfile: { savory: 2, aroma: 5, freshness: 2, richness: 5 },
    tipVi:
      'Đừng khuấy tan hết ngay; hãy dùng thìa nhỏ múc nhẹ lớp kem trứng béo mịn hòa cùng dòng cà phê đắng ấm bên dưới để cảm nhận hai tầng hương vị.',
    tipEn:
      'Resist stirring completely at first—tilt the cup or scoop through the warm custard foam so it blends gently with the dark coffee underneath.',
    eateries: [
      {
        name: 'Cà Phê Giảng',
        address: '39 Nguyễn Hữu Huân, Hoàn Kiếm, Hà Nội',
        hours: '07:00 – 22:00',
        noteVi: 'Nơi khai sinh món cà phê trứng trứ danh từ năm 1946.',
        noteEn: 'The birthplace of Hanoi egg coffee since 1946, hidden down a narrow alley.',
      },
      {
        name: 'Cà Phê Đinh',
        address: 'Tầng 2, 13 Đinh Tiên Hoàng, Hoàn Kiếm, Hà Nội',
        hours: '07:00 – 21:30',
        noteVi: 'Quán nhỏ hoài cổ trên gác cũ với ban công nhìn thẳng ra Hồ Gươm.',
        noteEn: 'Nostalgic second-floor café with a tiny balcony overlooking Hoan Kiem Lake.',
      },
    ],
  },
  {
    id: 'com-lang-vong',
    category: 'snacks',
    bestMeals: ['afternoon'],
    image: comLangVongImg,
    priceLabel: '40.000đ – 80.000đ',
    avgPrice: 55000,
    nameVi: 'Cốm Làng Vòng',
    nameEn: 'Lang Vong Young Green Rice',
    districtVi: 'Làng Vòng · Cầu Giấy / Hàng Than',
    districtEn: 'Vong Village · Hang Than St',
    summaryVi:
      'Hạt nếp non xanh ngọc dẻo thơm hương sữa lúa mới, gói trọn trong lá sen buộc rơm vàng, nhâm nhi cùng chuối tiêu chín và trà sen.',
    summaryEn:
      'Emerald-jade young glutinous rice flakes toasted and pounded by hand, wrapped in fragrant lotus leaves tied with golden straw and savored with ripe egg bananas.',
    storyVi:
      'Thạch Lam từng gọi cốm là "thức quà thanh nhã của đồng quê nội cỏ". Làm từ lúa nếp cái hoa vàng còn ngậm sữa, cốm Làng Vòng giữ trọn màu xanh diệp lục tự nhiên và mùi thơm dịu của lá sen ủ, trở thành nét thơ không thể thiếu mỗi độ thu về.',
    storyEn:
      'Celebrated by Hanoi writer Thach Lam as the purest gift of the countryside, tender green rice grains harvested at peak milk stage are gently roasted, pounded, and nestled in lotus leaves.',
    tagsVi: ['Hương thu Hà Nội', 'Gói lá sen', 'Thanh tao'],
    tagsEn: ['Autumn Icon', 'Lotus Leaf', 'Delicate'],
    ingredientsVi: ['Lúa nếp cái hoa vàng non', 'Lá sen tươi', 'Sợi rơm nếp vàng', 'Chuối tiêu trứng cuốc'],
    ingredientsEn: ['Young heirloom glutinous rice', 'Fresh lotus leaf', 'Golden rice straw', 'Spotted ripe egg bananas'],
    flavorProfile: { savory: 1, aroma: 5, freshness: 5, richness: 2 },
    tipVi:
      'Đừng ăn vội bằng thìa; hãy nhón từng nhúm nhỏ cốm dẻo bằng đầu ngón tay hoặc chấm chuối tiêu chín vào cốm để cảm nhận vị ngọt bùi lan tỏa.',
    tipEn:
      'Eat slowly by pinching small flakes with your fingertips—or dip ripe spotted banana slices into the flakes—paired with hot lotus green tea.',
    eateries: [
      {
        name: 'Cốm Vòng Bà Cận',
        address: '19 ngõ 85 Xuân Thủy, Cầu Giấy, Hà Nội',
        hours: '07:00 – 20:00',
        noteVi: 'Gia đình làm cốm thủ công lâu đời tại chính đất Làng Vòng xưa.',
        noteEn: 'Multigenerational artisan family still crafting hand-pounded cốm in Vong Village.',
      },
      {
        name: 'Bánh Cốm Nguyên Ninh',
        address: '11 Hàng Than, Ba Đình, Hà Nội',
        hours: '07:00 – 21:00',
        noteVi: 'Thương hiệu bánh cốm gia truyền nổi tiếng từ năm 1865 trên phố Hàng Than.',
        noteEn: 'Historic Hang Than pastry house famous for traditional green rice cakes since 1865.',
      },
    ],
  },
  {
    id: 'banh-mi-pate',
    category: 'banhmi',
    bestMeals: ['morning', 'afternoon', 'evening'],
    image: banhMiPateImg,
    priceLabel: '25.000đ – 45.000đ',
    avgPrice: 35000,
    nameVi: 'Bánh Mỳ Pate Hà Nội',
    nameEn: 'Hanoi Classic Pate Baguette',
    districtVi: 'Phố Huế · Lãn Ông · Hoàn Kiếm',
    districtEn: 'Pho Hue · Lan Ong · Hoan Kiem',
    summaryVi:
      'Ổ bánh mỳ vỏ giòn rụm ruột xốp nhẹ phết pate gan béo mịn tự làm, kẹp chả lụa, thịt xá xíu, dưa chuột, rau mùi và tương ớt cay nồng kiểu Bắc.',
    summaryEn:
      'Crackling Hanoi baguette layered with rich house-made pork liver pâté, silky pork roll, roasted char siu, crisp pickled veggies, cilantro, and signature chili sauce.',
    storyVi:
      'Khác với bánh mì nhiều xốt ngọt miền Nam, bánh mỳ pate Hà Nội chinh phục thực khách bằng độ giòn thanh của vỏ bánh nóng vừa ra lò và lớp pate gan heo hấp béo bùi tan ngay đầu lưỡi. Chỉ cần một thìa bơ trứng, vài lát chả lụa, dưa góp và tương ớt chưng đỏ au là đủ tạo nên bữa sáng kinh điển.',
    storyEn:
      'Unlike sweet mayonnaise-heavy styles elsewhere, classic Hanoi Bánh Mỳ Pate lets homemade liver pâté take center stage—spread thick inside a freshly crisped baguette alongside delicate pork roll, crisp cucumber, and punchy Northern chili sauce.',
    tagsVi: ['Pate gan béo mịn', 'Vỏ giòn rụm', 'Tương ớt Bắc'],
    tagsEn: ['Homemade Pâté', 'Crackling Crust', 'Northern Chili'],
    ingredientsVi: ['Bánh mỳ nóng giòn', 'Pate gan heo gia truyền', 'Chả lụa & Thịt xá xíu', 'Dưa chuột, rau mùi, đu đủ góp', 'Bơ tươi & Tương ớt Hà Nội'],
    ingredientsEn: ['Fresh crisp baguette', 'House pork liver pâté', 'Pork roll & char siu', 'Cucumber, pickles & cilantro', 'Whipped butter & chili sauce'],
    flavorProfile: { savory: 5, aroma: 4, freshness: 3, richness: 5 },
    tipVi:
      'Nhờ người bán kẹp lại qua bếp than hoặc lò ép cho vỏ nóng giòn rụm; người Hà Nội thường thích rắc thêm chút hạt tiêu và ruốc bông để tăng vị đậm.',
    tipEn:
      'Ask the vendor to toast the stuffed loaf briefly over charcoal or a press for maximum crunch, and don’t skip the house chili sauce.',
    eateries: [
      {
        name: 'Bánh Mỳ Nguyên Sinh',
        address: '17 Lý Quốc Sư, Hoàn Kiếm, Hà Nội',
        hours: '07:00 – 21:00',
        noteVi: 'Tiệm bánh mỳ kiểu Pháp cổ từ năm 1942 nổi tiếng với pate gan và thịt nguội tự làm.',
        noteEn: 'Historic French-influenced deli dating to 1942, famed for artisanal pâté and cold cuts.',
      },
      {
        name: 'Bánh Mỳ Phố Huế',
        address: '118 Phố Huế, Hai Bà Trưng, Hà Nội',
        hours: '06:30 – 22:00',
        noteVi: 'Pate mềm thơm đậm vị tiêu, vỏ bánh giòn nhẹ đặc trưng Hà Nội.',
        noteEn: 'Beloved neighborhood institution serving peppery pâté in crisp, airy baguettes.',
      },
    ],
  },
  {
    id: 'banh-mi-sot-vang',
    category: 'banhmi',
    bestMeals: ['morning', 'afternoon', 'evening'],
    image: banhMiSotVangImg,
    priceLabel: '40.000đ – 65.000đ',
    avgPrice: 50000,
    nameVi: 'Bánh Mỳ Sốt Vang',
    nameEn: 'Spiced Beef Stew with Baguette',
    districtVi: 'Phố Đình Ngang · Hoàn Kiếm',
    districtEn: 'Dinh Ngang St · Hoan Kiem',
    summaryVi:
      'Bát bò sốt vang ninh mềm với quế hồi, thảo quả, rượu vang và cà chua sánh quyện, bẻ miếng bánh mỳ nóng giòn chấm ngập nước xốt ấm nồng.',
    summaryEn:
      'Slow-braised beef flank simmered in cinnamon, star anise, wine, and tomato gravy, served piping hot for tearing and dunking crisp Hanoi baguette.',
    storyVi:
      'Mang dấu ấn giao thoa ẩm thực Pháp – Việt tại Hà Nội từ thế kỷ XX, sốt vang Hà Nội được ninh từ thịt gân bò hoặc nạm bò cùng ngũ vị hương, quế, hồi, gừng và cà chua đến khi thịt mềm tan mà nước xốt vẫn thanh dịu, không quá gắt. Mùa đông Hà Nội mà có bát sốt vang nghi ngút khói chấm bánh mỳ thì thật khó sánh.',
    storyEn:
      'A quintessential Franco-Vietnamese classic born in Hanoi, Sốt Vang simmers tender beef brisket and tendon with star anise, cinnamon, garlic, and red wine until aromatic—meant to be torn into with crusty warm bread on cool days.',
    tagsVi: ['Ninh quế hồi', 'Thịt gân mềm', 'Chấm bánh mỳ'],
    tagsEn: ['Star Anise Broth', 'Tender Beef', 'Crusty Dip'],
    ingredientsVi: ['Thịt nạm & Gân bò', 'Quế chi, hoa hồi, thảo quả', 'Rượu vang & Cà chua', 'Cà rốt, hành tây, rau mùi', 'Bánh mỳ đặc ruột nướng giòn'],
    ingredientsEn: ['Beef brisket & tendon', 'Cinnamon, star anise & cardamom', 'Red wine & tomato paste', 'Carrot, onion & cilantro', 'Warm crusty baguette'],
    flavorProfile: { savory: 5, aroma: 5, freshness: 2, richness: 4 },
    tipVi:
      'Bát sốt vang ngon nhất khi thêm vài lát rau mùi tươi, hành tây thái mỏng và chút hạt tiêu xay lên trên trước khi chấm bánh mỳ giòn.',
    tipEn:
      'Top the steaming bowl with fresh cilantro, raw onion slivers, and cracked black pepper before dunking warm torn chunks of baguette.',
    eateries: [
      {
        name: 'Bánh Mỳ Trâm',
        address: '30 Đình Ngang, Hoàn Kiếm, Hà Nội',
        hours: '07:30 – 22:30',
        noteVi: 'Quán sốt vang trứ danh phố cổ với thịt bò ninh nhừ, nước xốt sánh thơm hương quế.',
        noteEn: 'Legendary Old Quarter spot celebrated for rich cinnamon-scented beef stew.',
      },
      {
        name: 'Bánh Mỳ Sốt Vang Thái Thịnh',
        address: '35B Thái Thịnh, Đống Đa, Hà Nội',
        hours: '06:30 – 22:00',
        noteVi: 'Bát sốt vang đầy đặn thịt gân và khoai tây mềm, giá bình dân.',
        noteEn: 'Generous neighborhood bowls packed with tender beef tendon and potatoes.',
      },
    ],
  },
  {
    id: 'banh-mi-mat-ong',
    category: 'banhmi',
    bestMeals: ['afternoon', 'evening'],
    image: banhMiMatOngImg,
    priceLabel: '15.000đ – 30.000đ',
    avgPrice: 22000,
    nameVi: 'Bánh Mỳ Nướng Mật Ong',
    nameEn: 'Honey-Butter Grilled Baguette',
    districtVi: 'Ô Quan Chưởng · Hàng Lược',
    districtEn: 'O Quan Chuong · Hang Luoc',
    summaryVi:
      'Bánh mỳ ép dẹt phết bơ mật ong vàng óng nướng trên than hoa thơm nức cả góc phố, giòn rụm ngoài vỏ và ngọt dịu béo bùi bên trong.',
    summaryEn:
      'Pressed baguette slices brushed generously with melted butter and floral honey, charcoal-toasted until caramelized, crisp, and irresistibly fragrant.',
    storyVi:
      'Đi dọc những con phố nhỏ như Hàng Chĩnh, Hàng Lược hay khu vực Ô Quan Chưởng vào buổi chiều tà, mùi bơ quyện mật ong nướng trên bếp than hoa luôn đủ sức níu chân người qua đường. Từng lát bánh mỳ được ép mỏng phết đều xốt bơ mật ong, nướng xém vàng óng, vừa cầm tay vừa nhâm nhi ấm lòng.',
    storyEn:
      'Strolling past O Quan Chuong Gate or Hang Luoc at dusk, the unmistakable perfume of caramelizing honey and butter over glowing charcoal fills the air. Pressed crispy golden slices offer a sweet, crunchy street-side indulgence.',
    tagsVi: ['Bơ mật ong', 'Nướng than hoa', 'Giòn tan'],
    tagsEn: ['Honey Glaze', 'Charcoal-Toasted', 'Golden Crunch'],
    ingredientsVi: ['Bánh mỳ tươi ép dẹt', 'Mật ong hoa nhãn', 'Bơ thơm phết đều', 'Vừng trắng rang (tùy chọn)', 'Chút muối tinh cân vị'],
    ingredientsEn: ['Pressed fresh baguette', 'Wildflower honey', 'Melted salted butter', 'Toasted white sesame', 'Pinch of sea salt'],
    flavorProfile: { savory: 2, aroma: 5, freshness: 2, richness: 5 },
    tipVi:
      'Ngon nhất khi ăn ngay lúc vừa rời vỉ than còn giòn rụm; có thể kết hợp gọi thêm 1 que thịt xiên nướng hoặc cốc trà chanh vỉa hè cho đủ bộ quà chiều.',
    tipEn:
      'Eat right off the grill while the honey glaze crackles; locals often pair it with street iced lemon tea (trà chanh) or a savory pork skewer.',
    eateries: [
      {
        name: 'Bánh Mỳ Mật Ong Hàng Chĩnh',
        address: 'Khu vực Hàng Chĩnh – Ô Quan Chưởng, Hoàn Kiếm',
        hours: '15:00 – 22:30',
        noteVi: 'Quán vỉa hè quen thuộc với bánh mỳ nướng bơ mật ong vàng ruộm, thơm nức.',
        noteEn: 'Evening sidewalk grill famous near Old East Gate for caramelized honey-butter toast.',
      },
      {
        name: 'Bánh Mỳ Nướng Khâm Thiên',
        address: 'Đầu ngõ Chợ Khâm Thiên, Đống Đa, Hà Nội',
        hours: '14:30 – 22:00',
        noteVi: 'Bánh nướng giòn tan đều hai mặt, thường bán kèm thịt xiên và xúc xích nướng.',
        noteEn: 'Crisp double-sided honey-glazed baguette often paired with grilled pork skewers.',
      },
    ],
  },
  {
    id: 'banh-mi-heo-quay',
    category: 'banhmi',
    bestMeals: ['morning', 'lunch', 'evening'],
    image: banhMiHeoQuayImg,
    priceLabel: '30.000đ – 50.000đ',
    avgPrice: 40000,
    nameVi: 'Bánh Mỳ Heo Quay Giòn Bì',
    nameEn: 'Crispy Roast Pork Baguette',
    districtVi: 'Phố Hàng Buồm · Chợ Hôm',
    districtEn: 'Hang Buom St · Hom Market',
    summaryVi:
      'Thịt ba chỉ heo quay da nổ giòn tan, thịt nạc mỡ đan xen thơm mùi ngũ vị hương, kẹp trong bánh mỳ nóng cùng dưa leo, đồ chua và nước xốt thịt quay.',
    summaryEn:
      'Crackling five-spice roasted pork belly layered inside a crisp warm baguette with tangy pickled carrots, cucumber, fresh cilantro, and savory roasting jus.',
    storyVi:
      'Tại các tiệm quay gia truyền quanh khu Hàng Buồm, Hàng Ngang hay chợ Hôm, từng tảng thịt ba chỉ tẩm ướp mắc mật, ngũ vị hương quay vàng ruộm được thái miếng dày dặn kẹp gọn vào ổ bánh mỳ nóng. Điểm nhấn nằm ở phần da heo nổ giòn rôm rốp quyện với thìa nước xốt thịt quay đậm đà rưới nhẹ.',
    storyEn:
      'Inspired by heirloom roast-meat shops around Hang Buom and Hom Market, thick slices of crisp-skinned roasted pork belly infused with five-spice and mac mat leaves are tucked into crisp bread and drizzled with rich savory roasting gravy.',
    tagsVi: ['Da heo giòn bì', 'Xốt thịt quay', 'Ngũ vị hương'],
    tagsEn: ['Crackling Skin', 'Savory Jus', 'Five-Spice'],
    ingredientsVi: ['Thịt ba chỉ heo quay bì giòn', 'Nước xốt thịt quay đậm vị', 'Bánh mỳ nóng giòn', 'Dưa leo, đu đủ & Cà rốt chua', 'Rau mùi & Ớt tươi'],
    ingredientsEn: ['Crispy-skin roasted pork belly', 'Savory roast pork jus', 'Crisp warm baguette', 'Pickled carrot, radish & cucumber', 'Cilantro & fresh chili'],
    flavorProfile: { savory: 5, aroma: 4, freshness: 3, richness: 5 },
    tipVi:
      'Hãy dặn người bán chọn miếng ba chỉ vừa nạc vừa mỡ có phần bì nổ giòn rụm và rưới thêm một chút xốt thịt quay cho ổ bánh đậm đà mà không bị khô.',
    tipEn:
      'Ask for a balanced belly cut with extra crackling skin and an extra spoonful of savory roast jus.',
    eateries: [
      {
        name: 'Bánh Mỳ Heo Quay Hàng Buồm',
        address: '46 Hàng Buồm, Hoàn Kiếm, Hà Nội',
        hours: '07:00 – 21:30',
        noteVi: 'Thịt quay da giòn thơm mùi gia vị truyền thống, kẹp đầy đặn đồ chua.',
        noteEn: 'Traditional Old Quarter roast pork shop delivering crunchy crackling and juicy meat.',
      },
      {
        name: 'Bánh Mỳ Thịt Quay Bạch Mai',
        address: '214 Bạch Mai, Hai Bà Trưng, Hà Nội',
        hours: '06:30 – 21:00',
        noteVi: 'Nước xốt thịt quay đậm sánh kết hợp đồ chua thanh mát.',
        noteEn: 'Popular stop pairing generous roast pork cuts with savory soy-garlic glaze.',
      },
    ],
  },
  {
    id: 'banh-mi-chao',
    category: 'banhmi',
    bestMeals: ['morning', 'lunch', 'evening'],
    image: banhMiChaoImg,
    priceLabel: '45.000đ – 75.000đ',
    avgPrice: 55000,
    nameVi: 'Bánh Mỳ Chảo Cột Điện',
    nameEn: 'Hanoi Sizzling Skillet Baguette',
    districtVi: 'Khu tập thể Nghĩa Tân · Đặng Văn Ngữ',
    districtEn: 'Nghia Tan · Dang Van Ngu',
    summaryVi:
      'Chiếc chảo gang nhỏ xèo xèo nóng hổi với trứng ốp la lòng đào, pate áp chảo, xúc xích, chả cá/xíu mại ngập trong xốt cà chua béo ngậy ăn cùng bánh mỳ.',
    summaryEn:
      'Individual cast-iron skillet bubbling with runny sunny-side eggs, seared pâté, pork sausage, and tangy tomato-butter gravy served alongside crusty baguettes.',
    storyVi:
      'Bánh mỳ chảo là biến tấu sáng tạo gắn liền với ký ức sinh viên Hà Nội từ khu Nghĩa Tân đến Thái Hà, Đặng Văn Ngữ. Thay vì kẹp sẵn trong ổ, mọi nguyên liệu từ trứng ốp, pate gan béo, khoai tây nghiền đến xíu mại được đặt trên chiếc chảo gang nhỏ bưng ra khi dầu vẫn sôi lách tách.',
    storyEn:
      'A beloved Hanoi campus classic from Nghia Tan to Dang Van Ngu, Bánh Mỳ Chảo turns a sandwich inside out—serving runny eggs, seared pâté, sausage, and sweet-savory tomato sauce bubbling in a personal skillet for tearing and dipping.',
    tagsVi: ['Chảo gang xèo xèo', 'Trứng lòng đào', 'Xốt cà chua'],
    tagsEn: ['Sizzling Skillet', 'Runny Egg', 'Rich Gravy'],
    ingredientsVi: ['Trứng gà ốp la lòng đào', 'Pate gan rán xém', 'Xúc xích, chả & Xíu mại', 'Xốt cà chua bơ đậm đà', 'Bánh mỳ & Dưa góp chua ngọt'],
    ingredientsEn: ['Sunny-side up eggs', 'Pan-seared liver pâté', 'Sausage & pork meatball', 'Buttery tomato gravy', 'Warm baguettes & pickles'],
    flavorProfile: { savory: 5, aroma: 4, freshness: 3, richness: 5 },
    tipVi:
      'Dùng dĩa chọc nhẹ lòng đỏ trứng hòa vào phần xốt cà chua và pate trong chảo đang ấm rồi quệt từng miếng bánh mỳ giòn tan.',
    tipEn:
      'Break the runny yolk directly into the bubbling tomato gravy and seared pâté, then mop up every drop with torn baguette.',
    eateries: [
      {
        name: 'Bánh Mỳ Chảo Cột Điện Quán',
        address: '105B C3 Nghĩa Tân, Cầu Giấy, Hà Nội',
        hours: '08:00 – 22:00',
        noteVi: 'Thương hiệu bánh mỳ chảo trứ danh với nước xốt đậm đà và chảo đầy đặn.',
        noteEn: 'Hanoi’s iconic skillet baguette spot known for thick savory gravy and hearty toppings.',
      },
      {
        name: 'Bánh Mỳ Chảo Thái Thịnh',
        address: '104 ngõ 97 Thái Thịnh, Đống Đa, Hà Nội',
        hours: '07:30 – 21:30',
        noteVi: 'Pate tự làm béo thơm cùng khoai tây chiên giòn ăn kèm chảo nóng.',
        noteEn: 'Cozy neighborhood favorite with house-made pâté, crispy fries, and rich tomato sauce.',
      },
    ],
  },
  {
    id: 'ngo-nuong',
    category: 'snacks',
    bestMeals: ['afternoon', 'evening'],
    image: ngoNuongImg,
    priceLabel: '15.000đ – 25.000đ',
    avgPrice: 20000,
    nameVi: 'Ngô Nướng Than Hoa',
    nameEn: 'Charcoal-Grilled Sticky Corn',
    districtVi: 'Cầu Long Biên · Hồ Tây · Nhà Thờ Lớn',
    districtEn: 'Long Bien · West Lake · Cathedral',
    summaryVi:
      'Bắp ngô nếp dẻo nướng trực tiếp trên than hoa hồng rực đến khi hạt sém vàng thơm mùi khói, quét thêm lớp mỡ hành xanh mướt béo thơm.',
    summaryEn:
      'Chewy Vietnamese waxy corn roasted directly over glowing hardwood charcoal until lightly blistered and smoky, brushed with fragrant scallion oil.',
    storyVi:
      'Khi gió heo may hay cái rét đầu đông ùa về, những chậu than hoa đỏ hồng trên cầu Long Biên, ven Hồ Tây hay quanh Nhà Thờ Lớn lại rộn ràng tiếng quạt nan. Bắp ngô nếp non vừa độ nướng chín xém cạnh quyện mùi mỡ hành khiến đôi tay lạnh giá ấm sực ngay tức thì.',
    storyEn:
      'As autumn breezes and winter chills settle over Hanoi, glowing charcoal braziers sprout along Long Bien Bridge and West Lake—hand-fanned to roast chewy waxy corn brushed with savory scallion oil.',
    tagsVi: ['Than hoa ấm áp', 'Ngô nếp dẻo', 'Mỡ hành'],
    tagsEn: ['Charcoal Smoke', 'Chewy Waxy Corn', 'Scallion Oil'],
    ingredientsVi: ['Ngô nếp tươi nguyên bắp', 'Mỡ hành lá phi thơm', 'Chút muối tinh hoặc bơ', 'Khoai lang mật nướng kèm'],
    ingredientsEn: ['Fresh Vietnamese waxy corn', 'Fragrant scallion oil', 'Pinch of sea salt or butter', 'Charcoal-roasted sweet potato'],
    flavorProfile: { savory: 3, aroma: 5, freshness: 3, richness: 3 },
    tipVi:
      'Chọn bắp ngô nếp hạt mẩy vừa tầm (không quá già), nhờ cô bán hàng phết thêm chút mỡ hành sau khi nướng xém cạnh để giữ độ dẻo thơm.',
    tipEn:
      'Pick a medium-young waxy corn cob and ask for an extra brush of warm scallion oil right before taking it off the coals.',
    eateries: [
      {
        name: 'Quán Ngô Khoai Nướng Cầu Long Biên',
        address: 'Dọc lối lên cầu Long Biên / Hàng Đậu, Hoàn Kiếm',
        hours: '17:00 – 23:30',
        noteVi: 'Vừa ăn ngô nướng nóng hổi vừa ngắm ánh đèn cầu Long Biên cổ kính.',
        noteEn: 'Nostalgic evening stalls pairing smoky grilled corn with views of historic Long Bien Bridge.',
      },
      {
        name: 'Ngô Nướng Ven Hồ Tây (Trích Sài)',
        address: 'Đường Trích Sài – Nguyễn Đình Thi, Tây Hồ, Hà Nội',
        hours: '16:30 – 23:00',
        noteVi: 'Ngồi ghế nhựa hóng gió hồ thưởng thức ngô nếp nướng mỡ hành và trà đá.',
        noteEn: 'Breezy lakeside plastic-stool hangout serving hot grilled corn and iced tea.',
      },
    ],
  },
  {
    id: 'thit-xien-nuong',
    category: 'snacks',
    bestMeals: ['afternoon', 'evening'],
    image: thitXienNuongImg,
    priceLabel: '12.000đ – 20.000đ / xiên',
    avgPrice: 30000,
    nameVi: 'Thịt Xiên Nướng Hà Nội',
    nameEn: 'Hanoi Charcoal Pork Skewers',
    districtVi: 'Ngõ Chợ Đồng Xuân · Hoàng Tích Trí',
    districtEn: 'Dong Xuan Alley · Hoang Tich Tri',
    summaryVi:
      'Thịt nạc vai giắt mỡ thái miếng ướp sả, hành tỏi, mật ong và ngũ vị hương xiên que tre nướng than hoa xèo xèo, chấm tương ớt cay ngọt.',
    summaryEn:
      'Juicy pork shoulder marinated in lemongrass, shallots, honey, and five-spice, threaded onto bamboo skewers and grilled over charcoal until smoky and caramelized.',
    storyVi:
      'Từ cổng trường học giờ tan tầm đến ngõ Chợ Đồng Xuân náo nhiệt, thịt xiên nướng là món quà vặt chiều gắn liền với tuổi học trò Hà Nội. Từng xiên thịt nóng hổi có chút mỡ xen nạc mềm thơm, cháy cạnh nhẹ mùi sả và vừng rang, cầm xiên thịt kẹp vào chiếc bánh mỳ nóng thì no ấm cả buổi.',
    storyEn:
      'A beloved after-school ritual from Dong Xuan Market alley to school gates across the city, these smoky caramelized pork skewers smell of charred lemongrass and toasted sesame—delicious on their own or tucked into a warm baguette.',
    tagsVi: ['Sả & Ngũ vị', 'Nướng than xèo', 'Tuổi học trò'],
    tagsEn: ['Lemongrass Spice', 'Charcoal Grill', 'Street Classic'],
    ingredientsVi: ['Thịt nạc vai giắt mỡ', 'Sả băm, hành tỏi & Mật ong', 'Ngũ vị hương & Dầu hào', 'Vừng trắng rang thơm', 'Tương ớt ngọt cay'],
    ingredientsEn: ['Marbled pork shoulder', 'Lemongrass, garlic & honey', 'Five-spice & oyster sauce', 'Toasted white sesame', 'Sweet-spicy chili sauce'],
    flavorProfile: { savory: 5, aroma: 5, freshness: 2, richness: 4 },
    tipVi:
      'Đặt 2–3 que thịt xiên kẹp thẳng vào ổ bánh mỳ giòn rụm kèm ít dưa chuột và tương ớt là có ngay món "bánh mỳ thịt xiên" trứ danh của giới trẻ Hà Thành.',
    tipEn:
      'Slide 2–3 piping hot skewers directly into a crisp mini baguette with chili sauce for the beloved Hanoi student sandwich.',
    eateries: [
      {
        name: 'Thịt Xiên Nướng Hoàng Tích Trí',
        address: '31 Hoàng Tích Trí, Đống Đa, Hà Nội',
        hours: '11:00 – 21:00',
        noteVi: 'Thịt ướp đậm đà, xiên to mềm ngọt và nước chấm tương ớt tự pha cực bắt vị.',
        noteEn: 'Famed for generous, juicy skewers and signature house sweet-chili dipping sauce.',
      },
      {
        name: 'Thịt Xiên Nướng Ngõ Chợ Đồng Xuân',
        address: 'Ngõ Chợ Đồng Xuân, Hoàn Kiếm, Hà Nội',
        hours: '14:00 – 21:30',
        noteVi: 'Quán thịt xiên giữa thiên đường ăn vặt phố cổ, thơm nức hương sả nướng.',
        noteEn: 'Tucked inside Dong Xuan’s bustling food alley, grilling fresh skewers nonstop.',
      },
    ],
  },
  {
    id: 'banh-ran',
    category: 'snacks',
    bestMeals: ['afternoon', 'evening'],
    image: banhRanImg,
    priceLabel: '5.000đ – 12.000đ / chiếc',
    avgPrice: 30000,
    nameVi: 'Bánh Rán Ngọt & Mặn Hà Nội',
    nameEn: 'Hanoi Crispy Glutinous Rice Balls',
    districtVi: 'Ô Quan Chưởng · Lạc Long Quân',
    districtEn: 'O Quan Chuong · Lac Long Quan',
    summaryVi:
      'Món quà chiều giòn tan với bánh rán mặn nhân thịt miến mộc nhĩ chấm nước mắm đu đủ và bánh rán mật, bánh rán đường, bánh rán vừng nhân đậu xanh.',
    summaryEn:
      'Crisp golden rice-flour spheres in Hanoi’s iconic sweet and savory quartet: molasses-glazed, sugar-crusted, sesame-coated mung bean, and savory pork-filled with papaya dip.',
    storyVi:
      'Hiếm nơi nào bánh rán lại phong phú như ở Hà Nội: từ những chiếc bánh rán lúc lắc nhân đậu xanh bọc đường trắng hay mật mía bóng láng bên Ô Quan Chưởng, đến bánh rán mặn to bằng nắm tay nhân thịt băm miến mộc nhĩ rưới nước chấm chua ngọt ấm bụng mỗi chiều thu đông.',
    storyEn:
      'Few cities celebrate fried rice cakes like Hanoi: from rattling sweet "lúc lắc" balls glazed in cane molasses or frosted in crystallized sugar near O Quan Chuong Gate, to plump savory versions stuffed with pork and vermicelli served with pickled papaya dip.',
    tagsVi: ['Mật mía & Đường', 'Bánh rán mặn', 'Quà chiều xưa'],
    tagsEn: ['Molasses & Sugar', 'Savory Pork Fill', 'Afternoon Treat'],
    ingredientsVi: ['Bột gạo nếp & Bột tẻ', 'Đậu xanh sên dẻo (bánh ngọt)', 'Thịt băm, miến, mộc nhĩ (bánh mặn)', 'Mật mía, đường kính & Vừng', 'Nước mắm đu đủ chua ngọt'],
    ingredientsEn: ['Glutinous & rice flour', 'Sweet mung bean paste', 'Minced pork & glass noodles', 'Molasses, sugar & sesame', 'Pickled papaya fish sauce'],
    flavorProfile: { savory: 3, aroma: 4, freshness: 2, richness: 4 },
    tipVi:
      'Hãy thử mỗi loại một chiếc: bánh rán mặn chấm nước mắm đu đủ trước để đỡ ngấy, sau đó tráng miệng bằng chiếc bánh rán mật hoặc bánh rán đường giòn rụm.',
    tipEn:
      'Mix both styles in one order: start with savory pork-filled bánh rán in tangy papaya fish sauce, then finish with warm molasses-glazed sweet balls.',
    eateries: [
      {
        name: 'Bánh Rán Gia Truyền Ô Quan Chưởng',
        address: '1 Hàng Chiếu (cạnh Ô Quan Chưởng), Hoàn Kiếm',
        hours: '07:00 – 18:00',
        noteVi: 'Gánh bánh rán mật, bánh rán đường trứ danh ngay cửa ô cổ hơn 30 năm.',
        noteEn: 'Iconic basket beside the historic East Gate frying glossy molasses and sugar balls for decades.',
      },
      {
        name: 'Bánh Rán Mặn Lạc Long Quân',
        address: 'Ngõ 242 Lạc Long Quân, Tây Hồ, Hà Nội',
        hours: '10:00 – 19:00',
        noteVi: 'Bánh rán mặn vỏ mỏng giòn rụm, nhân thịt miến đầy đặn chấm nước sốt sệt.',
        noteEn: 'Famous for thin, extra-crispy savory rice cakes paired with rich tangy dipping sauce.',
      },
    ],
  },
  {
    id: 'nem-chua-ran',
    category: 'snacks',
    bestMeals: ['afternoon', 'evening'],
    image: nemChuaRanImg,
    priceLabel: '45.000đ – 70.000đ / đĩa',
    avgPrice: 55000,
    nameVi: 'Nem Chua Rán Ngõ Tạm Thương',
    nameEn: 'Hanoi Crispy Fried Pork Rolls',
    districtVi: 'Ngõ Tạm Thương · Hàng Bông',
    districtEn: 'Tam Thuong Alley · Hang Bong',
    summaryVi:
      'Mẹt nem chua tẩm bột chiên giòn vàng ruộm, bên trong dẻo dai ngọt thịt, bày trên lá chuối ăn kèm củ đậu, xoài xanh và tương ớt đặc trưng.',
    summaryEn:
      'Golden breaded pork rolls—crisp outside and tender-chewy within—served on banana-leaf trays alongside cooling jicama slices, green mango, and sweet-chili sauce.',
    storyVi:
      'Nhắc đến con ngõ Tạm Thương dài chưa đầy trăm mét nối phố Hàng Bông – Yên Thái là nhắc ngay đến "thủ phủ" nem chua rán của Hà Nội. Trên những chiếc ghế nhựa thấp bên mẹt lá chuối xanh, đĩa nem nóng giòn ăn cùng củ đậu mát lịm và cốc trà chanh đã trở thành nét văn hóa quà vặt khó thay thế.',
    storyEn:
      'Narrow Tam Thuong Alley off Hang Bong has reigned for decades as Hanoi’s capital of Nem Chua Rán. Perched on low plastic stools around banana-leaf trays of sizzling rolls, crisp jicama, and iced lemon tea is an essential Hanoi evening ritual.',
    tagsVi: ['Ngõ Tạm Thương', 'Vỏ giòn ruột dẻo', 'Củ đậu & Tương ớt'],
    tagsEn: ['Tam Thuong Alley', 'Crisp & Chewy', 'Jicama & Chili'],
    ingredientsVi: ['Nem chua chưa lên men gắt', 'Bột chiên xù vàng giòn', 'Củ đậu & Dưa chuột gọt lát', 'Xoài xanh thái miếng', 'Tương ớt đỏ Hà Nội'],
    ingredientsEn: ['Freshly cured pork rolls', 'Crispy golden panko coating', 'Cool crisp jicama slices', 'Tart green mango', 'Hanoi sweet-chili dipping sauce'],
    flavorProfile: { savory: 4, aroma: 4, freshness: 3, richness: 5 },
    tipVi:
      'Gọi thêm một đĩa khoai tây chiên, củ đậu thái lát và cốc trà chanh hoặc trà đá để cân bằng độ béo ngậy của nem mới rán.',
    tipEn:
      'Order cool sliced jicama (củ đậu) and iced lemon tea on the side to refresh your palate between hot, crispy bites.',
    eateries: [
      {
        name: 'Nem Chua Rán Ngõ Tạm Thương (Số 36)',
        address: '36 Ngõ Tạm Thương, Hàng Bông, Hoàn Kiếm, Hà Nội',
        hours: '10:00 – 23:00',
        noteVi: 'Địa chỉ huyền thoại trong ngõ ăn vặt phố cổ, nem rán khô ráo giòn bên ngoài mềm bên trong.',
        noteEn: 'Legendary Old Quarter alley stall frying dry, crisp-yet-tender rolls on banana-leaf trays.',
      },
      {
        name: 'Nem Chua Rán Bà Già (Ngõ Hàng Chỉ)',
        address: '38 Hàng Bông (ngõ Hàng Chỉ), Hoàn Kiếm, Hà Nội',
        hours: '14:00 – 22:30',
        noteVi: 'Quán nhỏ lâu đời, nổi tiếng với nem chua nướng trên lá chuối và nem chua rán.',
        noteEn: 'Longtime hidden alley gem famed for both charcoal-roasted and crispy fried pork rolls.',
      },
    ],
  },
];
