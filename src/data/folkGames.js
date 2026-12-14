// Tự động nạp toàn bộ tài nguyên ảnh qua Vite bundler (hoạt động ổn định cả dev và production build)
const assetModules = import.meta.glob('../assets/images/*.{jpg,jpeg,png,webp,ico}', {
  eager: true,
  import: 'default',
})

function resolveAsset(filename) {
  const key = `../assets/images/${filename}`
  return assetModules[key] || ''
}

export const folkGames = [
  {
    id: 1,
    backendLabel: 'Bag jumping',
    image: resolveAsset('NBB.jpg'),
    features: ['bag'],
    vi: {
      name: 'Nhảy bao bố',
      region: 'Phổ biến khắp ba miền',
      summary:
        'Trò chơi vận động sôi nổi rèn luyện sức bật, sự khéo léo giữ thăng bằng và tinh thần đồng đội trong các dịp lễ hội, hội trại.',
      preparation: [
        'Bao bố: Chuẩn bị nhiều bao tải lớn, dày và chắc chắn (thường là bao đay hoặc bao tải gạo cỡ lớn) vừa tầm đứng của người chơi.',
        'Sân chơi: Chọn bãi đất phẳng, sân cỏ hoặc sân trường rộng rãi, không có vật cản để đảm bảo an toàn, kẻ rõ vạch xuất phát và vạch đích.',
      ],
      howToPlay: [
        'Tập hợp người chơi: Có thể thi đấu cá nhân hoặc chia đội chạy tiếp sức với số lượng thành viên bằng nhau.',
        'Vào vị trí xuất phát: Mỗi người chơi bước cả hai chân vào trong bao bố, hai tay nắm chắc miệng bao kéo cao ngang hông.',
        'Bắt đầu cuộc đua: Khi có hiệu lệnh xuất phát, người chơi dùng sức bật hai chân nhảy liên tục hướng về phía vạch đích.',
        'Phân định thắng thua: Người chơi (hoặc đội tiếp sức) về tới vạch đích đầu tiên đúng quy cách sẽ giành chiến thắng.',
      ],
      rules: [
        'Người chơi phải giữ hai chân bên trong bao bố suốt chặng đua; nếu tuột khỏi bao phải đứng lại mặc bao vào đúng vị trí đó mới được nhảy tiếp.',
        'Không được xô đẩy hoặc cản trở đường nhảy của đối phương ở làn bên cạnh.',
      ],
      significance: [
        'Nhảy bao bố mang lại bầu không khí vui tươi, rộn rã tiếng cười, đồng thời nâng cao thể lực, sự dẻo dai và gắn kết tập thể.',
      ],
    },
    en: {
      name: 'Bag Jumping',
      region: 'Nationwide Festival Game',
      summary:
        'An energetic sack-hopping race celebrating agility, balance, and cheerful team spirit at school fairs and village festivals.',
      preparation: [
        'Sack Bags: Prepare sturdy large burlap or woven rice bags tall enough to reach the players’ waist.',
        'Play Area: Choose a spacious, flat, obstacle-free grass field or courtyard with clearly marked start and finish lines.',
      ],
      howToPlay: [
        'Gather Players: Players may compete individually or form equal-sized teams for a relay race.',
        'Take Starting Positions: Each participant steps inside a sack and holds the rim firmly with both hands.',
        'Hop to the Finish: At the start signal, players hop forward continuously with both feet toward the finish line.',
        'Winning Condition: The first player or relay team to cross the finish line wins the match.',
      ],
      rules: [
        'Players must keep both feet inside the bag throughout the race; if someone slips out, they must climb back in at that spot before continuing.',
        'Pushing or obstructing neighboring lanes is strictly prohibited.',
      ],
      significance: [
        'Bag Jumping promotes physical fitness, coordination, and joyful camaraderie across communities.',
      ],
    },
  },
  {
    id: 2,
    backendLabel: 'Bay Nui cow racing',
    image: resolveAsset('DBBN.jpg'),
    features: ['oxen-pair', 'yoke'],
    vi: {
      name: 'Đua bò Bảy Núi',
      region: 'Vùng Bảy Núi – An Giang (Lễ hội Sene Dolta)',
      summary:
        'Lễ hội đua bò truyền thống độc đáo của đồng bào Khmer Nam Bộ trên ruộng nước, biểu trưng cho sức mạnh nhà nông và ước vọng mùa màng bội thu.',
      preparation: [
        'Đôi bò đua: Tuyển chọn những cặp bò khỏe mạnh, dẻo dai thuộc giống bò Bảy Núi được chăm sóc và huấn luyện ăn ý.',
        'Đường đua: Khoảnh ruộng bằng phẳng dài khoảng 200m, có lớp nước xăm xắp bùn trơn đặc trưng và được dọn sạch chướng ngại vật.',
        'Trang bị: Mỗi đôi bò được mang ách gỗ cổ truyền nối với chiếc bừa (dàn bừa nhỏ để tài xế đứng điều khiển) kèm roi mây/gậy thúc.',
      ],
      howToPlay: [
        'Bốc thăm chia cặp: Các đôi bò thi đấu theo từng cặp loại trực tiếp (một đôi đi trước, một đôi đi sau ở vòng hô).',
        'Điều khiển đôi bò: Người điều khiển (tài xế) đứng vững trên dàn bừa, vừa giữ thăng bằng vừa điều hướng và thúc bò bứt tốc.',
        'Hô và thả tốc độ: Sau vòng chạy đà theo thể thức, khi vào đoạn nước rút quyết định, tài xế thúc đôi bò phóng hết tốc lực về đích.',
        'Phân định thắng thua: Đôi bò cán đích trước hoặc chạm được vào dàn bừa của đôi phía trước theo đúng luật sẽ chiến thắng.',
      ],
      rules: [
        'Đôi bò phải chạy đúng phạm vi đường đua; nếu chạy tạt ra khỏi biên sẽ bị loại.',
        'Người điều khiển phải đứng vững trên dàn bừa suốt cuộc đua; nếu bị ngã xuống ruộng coi như thua cuộc.',
      ],
      significance: [
        'Là Di sản Văn hóa Phi vật thể Quốc gia, thể hiện đậm nét bản sắc văn hóa đồng bào Khmer vùng Bảy Núi và tình đoàn kết cộng đồng.',
      ],
    },
    en: {
      name: 'Bay Nui Cow Racing',
      region: 'Bay Nui Region – An Giang (Sene Dolta Festival)',
      summary:
        'A thrilling flooded-paddy oxen race of the Khmer people in Southern Vietnam, honoring agricultural vitality and bountiful harvests.',
      preparation: [
        'Racing Oxen: Select strong, well-trained pairs of native Bay Nui cattle synchronized to sprint together.',
        'Race Track: A flat, shallow water-logged rice field approximately 200 meters long, cleared of all hazards.',
        'Equipment: Each pair of oxen wears a wooden yoke harnessed to a narrow wooden harrow platform where the rider stands.',
      ],
      howToPlay: [
        'Pair Matchups: Teams draw lots to compete head-to-head in knockout rounds.',
        'Balance on the Harrow: The handler stands barefoot atop the wooden harrow, steering and urging the oxen forward.',
        'Final Sprint: At the sprint marker, handlers drive their oxen pair at full gallop through splashing water toward the finish.',
        'Win Condition: The pair that crosses the finish line first (or overtakes according to festival rules) advances.',
      ],
      rules: [
        'Oxen pairs must remain within the designated paddy track boundaries.',
        'Handlers must not fall off the wooden harrow platform; falling results in immediate disqualification.',
      ],
      significance: [
        'Recognized as a National Intangible Cultural Heritage, Bay Nui Cow Racing celebrates Khmer cultural identity and communal solidarity.',
      ],
    },
  },
  {
    id: 3,
    backendLabel: 'Blindfolded duck catching',
    image: resolveAsset('BMBV.jpg'),
    features: ['blindfoled', 'duck'],
    vi: {
      name: 'Bịt mắt bắt vịt',
      region: 'Hội làng Bắc Bộ & Trung Bộ',
      summary:
        'Trò chơi hội làng đầy ắp tiếng cười nơi người chơi bịt kín mắt, lắng nghe tiếng vịt kêu và tiếng reo hò để phán đoán phương hướng bắt vịt.',
      preparation: [
        'Vịt thả sân: Chọn những chú vịt khỏe mạnh, nhanh nhẹn để tạo sự kịch tính cho cuộc rượt đuổi.',
        'Khăn bịt mắt: Khăn vải dày, mềm đảm bảo che kín tầm nhìn của người tham gia.',
        'Sân chơi: Quây một vòng rào tre hoặc vòng tròn khán giả rộng rãi, bằng phẳng, an toàn không trơn trượt nguy hiểm.',
      ],
      howToPlay: [
        'Tạo vòng sân: Khán giả và ban tổ chức quây thành vòng tròn lớn giới hạn khu vực di chuyển.',
        'Bịt mắt người chơi: Từ 1 đến 2 người chơi được bịt kín mắt và xoay nhẹ vài vòng ở giữa sân.',
        'Thả vịt vào sân: Vịt được thả vào bên trong vòng vây và tự do di chuyển, phát ra tiếng kêu.',
        'Định hướng & bắt vịt: Người chơi lắng nghe tiếng chân, tiếng kêu của vịt để mò mẫm tiến tới tóm gọn chú vịt trong thời gian quy định.',
      ],
      rules: [
        'Người chơi chỉ được hoạt động bên trong vòng vây và tuyệt đối không được hé khăn nhìn trộm.',
        'Khán giả chỉ đứng ngoài cổ vũ, không được giữ vịt giúp người chơi.',
      ],
      significance: [
        'Rèn luyện thính giác nhạy bén, khả năng định hướng không gian và mang lại niềm vui sảng khoái trong các dịp Tết, lễ hội xuân.',
      ],
    },
    en: {
      name: 'Blindfolded Duck Catching',
      region: 'Northern & Central Village Festivals',
      summary:
        'A lively festival crowd-favorite where blindfolded players rely purely on hearing and quick reflexes to catch a nimble duck inside an arena.',
      preparation: [
        'Ducks: Choose healthy, agile ducks capable of darting quickly around the enclosure.',
        'Blindfolds: Thick, comfortable cloth bands that completely block vision.',
        'Play Arena: An open, flat fenced ring or spectator circle free of sharp obstacles.',
      ],
      howToPlay: [
        'Form the Ring: Spectators and organizers form a secure circular boundary.',
        'Blindfold Participants: One or two players are blindfolded and positioned inside the ring.',
        'Release the Duck: A duck is released into the arena amidst cheers from the crowd.',
        'Listen & Catch: Relying solely on quacks and movement sounds, players track and catch the duck within the allotted time.',
      ],
      rules: [
        'Players must stay inside the ring and are not allowed to peek beneath the blindfold.',
        'Spectators may cheer enthusiastically from outside but cannot physically assist.',
      ],
      significance: [
        'Sharpens spatial awareness, auditory focus, and reflexes while bringing festive laughter to rural celebrations.',
      ],
    },
  },
  {
    id: 4,
    backendLabel: 'Blindfolded pig catching',
    image: resolveAsset('BMBL.jpg'),
    features: ['blindfoled', 'pig'],
    vi: {
      name: 'Bịt mắt bắt heo',
      region: 'Lễ hội xuân & Hội trại dân gian',
      summary:
        'Trò chơi dân gian náo nhiệt thử thách sự nhanh nhẹn, phối hợp khéo léo và phán đoán âm thanh để bắt chú heo con tinh nghịch trong sân quây.',
      preparation: [
        'Heo (lợn) con: Chọn chú heo nhỏ khỏe mạnh, chạy nhanh (hoặc biến tấu đồng đội đóng vai trong trò chơi thiếu nhi).',
        'Khăn bịt mắt: Dải vải tối màu buộc vừa vặn che kín mắt người chơi.',
        'Khu vực quây rào: Sân đất hoặc bãi cỏ bằng phẳng có hàng rào tre/lưới quây tròn an toàn.',
      ],
      howToPlay: [
        'Chuẩn bị vào sân: Người chơi (cá nhân hoặc cặp đồng đội) được kiểm tra khăn bịt mắt trước khi bước vào vòng rào.',
        'Thả heo & phát lệnh: Chú heo nhỏ được thả vào giữa sân; trọng tài thổi còi bắt đầu tính giờ.',
        'Phán đoán & vây bắt: Người chơi lắng nghe tiếng bước chạy của heo để lao tới ôm giữ thành công.',
        'Hoàn thành lượt chơi: Ai bắt và giữ được chú heo trong thời gian ngắn nhất sẽ giành phần thưởng của hội làng.',
      ],
      rules: [
        'Không được kéo hoặc xê dịch khăn bịt mắt trong suốt thời gian thi đấu.',
        'Phải bắt heo nhẹ nhàng, đảm bảo an toàn cho cả người chơi lẫn vật nuôi.',
      ],
      significance: [
        'Biểu trưng cho sự sung túc, no đủ đầu xuân và thắt chặt tinh thần giao lưu vui vẻ giữa các thành viên cộng đồng.',
      ],
    },
    en: {
      name: 'Blindfolded Pig Catching',
      region: 'Spring Festivals & Folk Gatherings',
      summary:
        'An exciting springtime festival game testing agility, teamwork, and sound localization as blindfolded players chase a quick piglet.',
      preparation: [
        'Piglet: A healthy, energetic small pig (or players role-playing in children’s group variations).',
        'Blindfolds: Soft opaque cloth strips to blindfold participants securely.',
        'Fenced Enclosure: A safe, flat grass or dirt paddock enclosed by bamboo fencing.',
      ],
      howToPlay: [
        'Enter the Ring: Individual players or pairs put on blindfolds inside the circular enclosure.',
        'Start Signal: The piglet is placed in the arena and the referee blows the whistle to start the clock.',
        'Track by Sound: Players listen closely for footsteps and squeals to corner and hold the piglet.',
        'Victory: Catching and holding the piglet within the shortest time wins the festival prize.',
      ],
      rules: [
        'Touching or shifting the blindfold during the round leads to disqualification.',
        'Players must handle the animal gently and safely at all times.',
      ],
      significance: [
        'Symbolizes prosperity, abundance, and lively communal bonding during traditional Lunar New Year festivities.',
      ],
    },
  },
  {
    id: 5,
    backendLabel: 'Boat racing',
    image: resolveAsset('DT.jpg'),
    features: ['racing-boat'],
    vi: {
      name: 'Đua thuyền truyền thống',
      region: 'Vùng sông nước & Ven biển Việt Nam',
      summary:
        'Môn thể thao lễ hội hào hùng trên sông nước, thể hiện sức mạnh hiệp đồng của hàng chục tay chèo hòa chung một nhịp trống.',
      preparation: [
        'Thuyền đua: Thuyền gỗ dáng thon dài (thuyền rồng, ghe Ngo hoặc thuyền chài truyền thống) sơn trang trí rực rỡ cùng mái dầm đồng bộ.',
        'Đội hình tay chèo: Mỗi đội gồm người cầm lái, người gõ nhịp/thổi còi và các tay chèo phối hợp nhịp nhàng.',
        'Đường đua sông nước: Đoạn sông hoặc hồ rộng, mặt nước êm, cắm cờ phao phân làn rõ ràng cùng lực lượng cứu hộ đảm bảo an toàn.',
      ],
      howToPlay: [
        'Vào làn xuất phát: Các thuyền đua dàn hàng ngang ngay ngắn trước phao vạch xuất phát.',
        'Hòa nhịp mái chèo: Ngay khi trống lệnh vang lên, người giữ nhịp hô vang để toàn đội quạt mái chèo đồng loạt đẩy thuyền vọt lên.',
        'Vượt tiêu & bứt tốc: Đội thuyền giữ vững hướng lái, phối hợp nhịp thở và sức bền để tăng tốc ở chặng cuối.',
        'Cán đích: Mũi thuyền nào chạm vạch đích hợp lệ đầu tiên sẽ đăng quang ngôi vô địch.',
      ],
      rules: [
        'Các thuyền phải đua đúng làn phao quy định, nghiêm cấm cố tình tạt mũi ép thuyền hoặc va chạm gây lật thuyền đội bạn.',
        'Mọi vận động viên phải tuân thủ quy định an toàn đường thủy của ban tổ chức.',
      ],
      significance: [
        'Tôn vinh văn hóa cư dân sông nước, cầu mưa thuận gió hòa, sóng yên biển lặng và đề cao sức mạnh đoàn kết tập thể.',
      ],
    },
    en: {
      name: 'Boat Racing',
      region: 'Riverine & Coastal Regions of Vietnam',
      summary:
        'A majestic waterborne festival race showcasing synchronized paddling, endurance, and unified community spirit to the beat of drums.',
      preparation: [
        'Racing Boats: Long, streamlined wooden boats (dragon boats, Khmer Ngo boats, or traditional rowing craft) with matching paddles.',
        'Rowing Crew: Teams composed of synchronized paddlers, a helmsman steering at the stern, and a rhythm caller.',
        'Waterway Course: A wide, calm stretch of river or lake marked with buoyed lanes and safety patrol boats.',
      ],
      howToPlay: [
        'Line Up at Start: Competing boats align evenly behind the starting buoys.',
        'Synchronized Strokes: At the drum signal, crews paddle in unison to the rhythm caller’s cadence.',
        'Maintain Course & Sprint: Teams balance endurance and stroke tempo before launching an all-out final sprint.',
        'Cross the Finish: The first boat whose bow legally crosses the finish line claims victory.',
      ],
      rules: [
        'Boats must stay within their assigned lanes and avoid colliding with or obstructing rival crews.',
        'Capsizing or unsportsmanlike interference leads to disqualification.',
      ],
      significance: [
        'Honors Vietnam’s maritime and riverine heritage, praying for calm waters, favorable weather, and collective strength.',
      ],
    },
  },
  {
    id: 6,
    backendLabel: 'Cau leaf pulling',
    image: resolveAsset('Cau-leaf-pulling1.png'),
    features: ['cau-leaf'],
    vi: {
      name: 'Kéo mo cau',
      region: 'Làng quê Việt Nam',
      summary:
        'Trò chơi tuổi thơ mộc mạc gắn liền với vườn cau quê nhà, nơi một bạn nhỏ ngồi trên bẹ mo cau khô để bạn mình hào hứng kéo đi khắp sân.',
      preparation: [
        'Tàu mo cau: Chọn những bẹ mo cau già vừa rụng, bản mo to, dày dặn và còn nguyên phần cuống lá chắc chắn làm tay kéo.',
        'Sân chơi: Sân gạch, đường làng bằng phẳng hoặc bãi cỏ khô ráo để bẹ mo trượt êm và không bị rách.',
      ],
      howToPlay: [
        'Phân vai hoặc chia cặp: Chơi theo từng cặp đôi (một người ngồi trên mo cau, một người cầm cuống lá kéo) hoặc chia nhiều cặp đua với nhau.',
        'Xuất phát: Người ngồi co gọn chân giữ thăng bằng trên phần bẹ mo rộng; người kéo nắm chặt cuống lá chạy về phía trước.',
        'Đổi lượt về đích: Tới điểm quay đầu, hai bạn đổi vị trí cho nhau (người được kéo chuyển sang kéo bạn) rồi chạy về vạch đích.',
        'Chiến thắng: Cặp đôi hoàn thành cả hai lượt đi – về nhanh nhất mà không bị ngã khỏi mo cau là đội thắng cuộc.',
      ],
      rules: [
        'Kéo với tốc độ vừa sức, không giật mạnh đột ngột ở khúc cua làm bạn ngồi trên mo bị ngã.',
        'Người ngồi trên mo không được dùng chân chạy phụ khi đang trên đường trượt.',
      ],
      significance: [
        'Gợi nhớ ký ức tuổi thơ bình dị, nuôi dưỡng tình bạn gắn bó, sẻ chia và ý thức trân trọng những vật liệu tự nhiên quê hương.',
      ],
    },
    en: {
      name: 'Cau Leaf Pulling',
      region: 'Traditional Vietnamese Countryside',
      summary:
        'A nostalgic childhood pastime using fallen areca palm spathes as natural sleds, celebrating friendship, laughter, and rural simplicity.',
      preparation: [
        'Areca Palm Spathe (Mo Cau): Select large, tough, naturally fallen areca palm spathes with an intact sturdy stem handle.',
        'Play Surface: A smooth courtyard, dry grass lawn, or flat village path suitable for gliding.',
      ],
      howToPlay: [
        'Pair Up: Players form pairs—one sits compactly on the broad palm spathe while the partner grips the stem.',
        'Pull Forward: At the start signal, the puller runs forward, gliding their seated teammate smoothly toward the turnaround marker.',
        'Switch Roles: At the halfway marker, teammates swap roles so both share the effort on the return leg.',
        'Win Condition: The first pair to complete both legs safely back to the finish line wins.',
      ],
      rules: [
        'Pull steadily without sharp jerks around corners to prevent the seated rider from tipping over.',
        'The seated player must stay balanced on the spathe rather than running alongside.',
      ],
      significance: [
        'Preserves fond memories of rural Vietnamese childhood, teaching reciprocity, teamwork, and harmony with nature.',
      ],
    },
  },
  {
    id: 7,
    backendLabel: 'Cockfighting',
    image: resolveAsset('CG.jpg'),
    features: ['chicken'],
    vi: {
      name: 'Đá gà dân gian',
      region: 'Hội xuân truyền thống',
      summary:
        'Thú chơi dân gian lâu đời trong các hội xuân cổ truyền, tôn vinh nghệ thuật nuôi dưỡng gà nòi và tinh thần thượng võ.',
      preparation: [
        'Gà nòi (gà chọi): Chọn hai chú gà trống khỏe mạnh, đồng hạng cân và tương đồng về chạng gà.',
        'Sới gà (sân thi đấu): Khoảng sân đất phẳng hình tròn hoặc vuông được quây ranh giới gọn gàng ở sân đình, bãi hội.',
      ],
      howToPlay: [
        'So chạng & ghép cặp: Ban tổ chức kiểm tra cân nặng, thể trạng để ghép hai chú gà ngang sức ngang tài.',
        'Nhập cuộc theo hồ: Mỗi trận chia thành từng hiệp (gọi là hồ, mỗi hồ khoảng 15 phút), giữa các hồ có thời gian nghỉ chăm sóc gà.',
        'Tranh tài: Hai chú gà phô diễn sức bền, sự linh hoạt và các thế né đòn đặc trưng dưới sự giám sát của trọng tài.',
        'Kết thúc trận: Trận đấu khép lại khi một bên bỏ chạy, không còn khả năng thi đấu tiếp hoặc hai chủ gà đồng thuận hòa.',
      ],
      rules: [
        'Chỉ tổ chức trong khuôn khổ biểu diễn văn hóa lễ hội lành mạnh, tuyệt đối không gắn với hành vi cá cược trái phép.',
        'Không sử dụng cựa sắt sắc nhọn gây sát thương tàn bạo trái quy định bảo vệ động vật của lễ hội.',
      ],
      significance: [
        'Phản ánh nét sinh hoạt nông nghiệp lâu đời (từng đi vào tranh dân gian Đông Hồ "Đá gà") và nghề chọn giống gia cầm truyền thống.',
      ],
    },
    en: {
      name: 'Cockfighting',
      region: 'Traditional Spring Village Fairs',
      summary:
        'A historic folk pastime depicted in classic Dong Ho woodblock paintings, showcasing traditional poultry husbandry during spring festivals.',
      preparation: [
        'Roosters: Select two healthy, agile roosters matched fairly by weight and physique.',
        'Arena Ring: A compact, flat earthen ring clearly marked within the festival courtyard.',
      ],
      howToPlay: [
        'Weight Matching: Organizers pair two roosters of equal weight class to ensure a fair contest.',
        'Timed Rounds: Matches proceed in short regulated rounds separated by rest intervals for care and hydration.',
        'Sparring Display: Released in the center, the roosters display agility, footwork, and endurance under referee oversight.',
        'Match Conclusion: The bout concludes as soon as one rooster retreats or is unable to continue.',
      ],
      rules: [
        'Held strictly as a non-gambling cultural demonstration adhering to festival regulations and animal welfare standards.',
        'Artificial sharp metal spurs are prohibited in traditional cultural exhibitions.',
      ],
      significance: [
        'Reflects centuries-old agrarian heritage immortalized in Vietnamese folk art and communal festival gatherings.',
      ],
    },
  },
  {
    id: 8,
    backendLabel: 'Crossbow shooting',
    image: resolveAsset('Crossbow-shooting.jpg'),
    features: ['crossbow'],
    vi: {
      name: 'Bắn nỏ',
      region: 'Tây Bắc, Đông Bắc & Tây Nguyên',
      summary:
        'Môn thể thao dân tộc đặc sắc của đồng bào vùng cao, thể hiện bản lĩnh điềm tĩnh, đôi mắt tinh tường và kỹ nghệ chế tác nỏ gỗ truyền thống.',
      preparation: [
        'Nỏ & tên tre: Chiếc nỏ làm từ gỗ cứng với dây gai/dây mây bền chắc, tên vót bằng tre già cân đối thẳng tắp.',
        'Bia bắn & trường bắn: Dựng bia hồng tâm đồng tâm ở cự ly quy định (15–20m), phía sau bia có vách chắn an toàn tuyệt đối.',
      ],
      howToPlay: [
        'Lên dây & lắp tên: Xạ thủ kéo dây nỏ vào lẫy, đặt mũi tên tre nằm ngay ngắn trên rãnh thân nỏ.',
        'Tư thế ngắm bắn: Thi đấu ở hai tư thế truyền thống là đứng bắn và quỳ bắn theo hiệu lệnh của trọng tài trường bắn.',
        'Bóp lẫy nhả tên: Giữ nhịp thở đều, ngắm chuẩn hồng tâm rồi bóp lẫy dứt khoát đưa tên bay tới bia.',
        'Tính điểm: Tổng điểm sau loạt tên (5 hoặc 10 mũi tên) trên các vòng hồng tâm quyết định xạ thủ xuất sắc nhất.',
      ],
      rules: [
        'Tuyệt đối tuân thủ khẩu lệnh của trọng tài: chỉ lên tên và giương nỏ khi có lệnh, không hướng mũi nỏ sang hai bên.',
        'Không bắn khi khu vực trường bắn phía trước chưa được xác nhận an toàn.',
      ],
      significance: [
        'Gìn giữ kỹ năng truyền thống gắn với lịch sử dựng bản giữ làng của các dân tộc anh em vùng núi Việt Nam.',
      ],
    },
    en: {
      name: 'Crossbow Shooting',
      region: 'Northern Highlands & Central Highlands',
      summary:
        'A prestigious highland ethnic sport demonstrating steady focus, marksmanship, and traditional wooden crossbow craftsmanship.',
      preparation: [
        'Crossbow & Bamboo Bolts: Handcrafted hardwood crossbows strung with durable cord and straight, balanced bamboo arrows.',
        'Shooting Range & Targets: Concentric bullseye targets placed at regulated distances with a secure backstop behind the target line.',
      ],
      howToPlay: [
        'Draw & Load: Archers draw the bowstring onto the trigger notch and seat a bamboo bolt cleanly along the groove.',
        'Stance & Aim: Competitors shoot in regulated standing and kneeling postures on command.',
        'Release: Controlling breathing and sight alignment, archers squeeze the trigger smoothly toward the bullseye.',
        'Scoring: Total points accumulated across the arrow volley determine the champion marksman.',
      ],
      rules: [
        'Archers must strictly obey range commands—never load or aim when anyone is near the target zone.',
        'Crossbows must remain pointed safely downrange at all times.',
      ],
      significance: [
        'Celebrates the craftsmanship, composure, and cultural heritage of Vietnam’s highland ethnic communities.',
      ],
    },
  },
  {
    id: 9,
    backendLabel: 'Push stick',
    image: resolveAsset('Push-stick.jpg'),
    features: ['stick'],
    vi: {
      name: 'Đẩy gậy',
      region: 'Miền núi phía Bắc & Hội khỏe toàn quốc',
      summary:
        'Môn thi đấu đối kháng tay đôi đầy kịch tính, kết hợp thế tấn vững chãi, sức mạnh cơ bắp và chiến thuật giữ trụ để đẩy đối phương ra khỏi vòng tròn.',
      preparation: [
        'Gậy thi đấu: Gậy tre già đặc ruột hoặc gỗ cứng thẳng, nhẵn bóng, dài khoảng 2m, đường kính 4–5cm, sơn hai màu đỏ – trắng phân đôi.',
        'Vòng sân thi đấu: Sân phẳng vẽ vòng tròn đường kính 5m với vạch giới hạn rõ nét.',
      ],
      howToPlay: [
        'Vào thế chuẩn bị: Hai vận động viên cùng hạng cân đứng đối diện ở tâm vòng tròn, mỗi người kẹp chắc một đầu gậy dưới nách và tay nắm thân gậy.',
        'Phát lệnh đấu: Khi trọng tài thổi còi, hai bên hạ thấp trọng tâm, tì chân bám đất đẩy mạnh dọc trục gậy về phía đối phương.',
        'Giành điểm hiệp đấu: Ai đẩy được bàn chân đối phương chạm hoặc bước ra ngoài vạch vòng tròn trước sẽ thắng hiệp đó (đấu 3 hiệp thắng 2).',
      ],
      rules: [
        'Chỉ được dùng lực đẩy dọc theo thân gậy; cấm xoay vặn gậy đột ngột, nhấc bổng đầu gậy hoặc buông tay cố ý gây chấn thương.',
        'Đầu gậy phải luôn kẹp đúng tư thế quy định dưới hõm nách.',
      ],
      significance: [
        'Đề cao tinh thần thượng võ, ý chí kiên cường và trở thành môn thể thao dân tộc chính thức trong các kỳ Hội khỏe, Đại hội Thể thao.',
      ],
    },
    en: {
      name: 'Push Stick',
      region: 'Northern Uplands & National Ethnic Sports',
      summary:
        'A tactical one-on-one contest of footing, core strength, and leverage where two competitors push a wooden pole to force the opponent out of the ring.',
      preparation: [
        'Competition Pole: A smooth, solid hardwood or mature bamboo pole about 2 meters long, painted half red and half white.',
        'Circular Ring: A flat 5-meter-diameter competition circle marked clearly on firm ground.',
      ],
      howToPlay: [
        'Ready Stance: Two weight-matched competitors face each other at the center, tucking their respective end of the pole firmly under one arm.',
        'Engage on Whistle: Lowering their center of gravity, both athletes drive forward through their legs along the pole.',
        'Round Victory: Pushing any part of the opponent’s foot onto or beyond the circle boundary wins the round (best of three rounds).',
      ],
      rules: [
        'Force must be applied steadily along the pole; sudden twisting, lifting the pole tip, or reckless releasing is forbidden.',
        'Both hands and underarm grip must follow official safety posture.',
      ],
      significance: [
        'Embodies chivalrous martial spirit, resilience, and fair play across Vietnam’s ethnic festivals and athletic meets.',
      ],
    },
  },
  {
    id: 10,
    backendLabel: 'Traditional Wrestling',
    image: resolveAsset('Traditional-Wrestling.jpg'),
    features: ['wrestler', 'wrestling-techniques'],
    vi: {
      name: 'Đấu vật cổ truyền',
      region: 'Hội vật Bắc Bộ & Trung Bộ (Mai Động, Liễu Đôi, Sình...)',
      summary:
        'Nét đẹp thượng võ ngàn đời của dân tộc Việt mỗi độ xuân về, nơi các đô vật so tài mưu trí và kỹ thuật biến hóa trong tiếng trống chầu giục giã.',
      preparation: [
        'Sới vật: Sân hình tròn trải cát mịn, thảm cỏ hoặc đệm êm ở trung tâm sân đình để bảo vệ đô vật khi tiếp đất.',
        'Trang phục: Đô vật cởi trần đóng khố truyền thống hai màu khác nhau, đầu có thể quấn khăn để dễ phân biệt.',
      ],
      howToPlay: [
        'Nghi thức xe đài: Trước khi vào keo vật, hai đô vật thực hiện điệu múa "xe đài" uyển chuyển chào thần linh, bô lão và khán giả.',
        'Giao đấu theo tiếng trống: Hai đô vật áp sát, vận dụng các miếng vật cổ truyền (bốc, ngáng, sườn, gồng...) kết hợp sức mạnh và mưu lược.',
        'Thắng tuyệt đối ("lấm lưng trắng bụng"): Đô vật giành chiến thắng khi vật ngã đối phương làm hai vai/lưng chạm sới và bụng ngửa lên trời (hoặc nhấc bổng hai chân đối phương khỏi mặt đất).',
      ],
      rules: [
        'Tuyệt đối cấm các đòn đánh hiểm, bẻ khớp, đấm đá hoặc hành vi phi thể thao gây thương tích.',
        'Đô vật luôn tôn trọng hiệu lệnh trống chầu và quyết định của trọng tài sới vật.',
      ],
      significance: [
        'Biểu tượng rực rỡ của hào khí thượng võ, lòng quả cảm, truyền thống rèn quân giữ nước và cầu chúc năm mới bình an, khỏe mạnh.',
      ],
    },
    en: {
      name: 'Traditional Wrestling',
      region: 'Northern & Central Spring Festivals',
      summary:
        'An ancient symbol of Vietnamese chivalry where loincloth-clad wrestlers open with ceremonial dances and compete with technical throws to booming festival drums.',
      preparation: [
        'Wrestling Ring (Soi Vat): A circular arena cushioned with fine sand, turf, or mats in the village communal courtyard.',
        'Traditional Attire: Wrestlers compete bare-chested wearing traditional colored sashes/loincloths (kho).',
      ],
      howToPlay: [
        'Ceremonial "Xe Dai" Dance: Before grappling, both wrestlers perform a graceful warmup dance honoring village elders and spectators.',
        'Grappling Bout: Accompanied by ceremonial drumbeats, wrestlers apply leverage, sweeps, and classic holds.',
        'Decisive Pin: Victory ("back to the earth, belly to the sky") is achieved by pinning the opponent’s shoulders flat or lifting both feet cleanly off the ground.',
      ],
      rules: [
        'Striking, joint-locking, choking, or any violent foul intended to injure is strictly banned.',
        'Competitors uphold utmost respect toward opponents, elders, and the referee.',
      ],
      significance: [
        'Honors Vietnam’s centuries-old martial ethos, courage, discipline, and wishes for vigor in the new year.',
      ],
    },
  },
  {
    id: 11,
    backendLabel: 'Tug of war',
    image: resolveAsset('KC.jpg'),
    features: ['rope'],
    vi: {
      name: 'Kéo co',
      region: 'Di sản Văn hóa Phi vật thể UNESCO',
      summary:
        'Trò chơi tập thể kinh điển gắn kết hàng chục con người cùng chung nhịp hô, chung thế đứng để kéo sợi dây thừng chiến thắng về phía đội mình.',
      preparation: [
        'Dây kéo: Một sợi dây thừng đay, dây gai lớn hoặc song mây dẻo chắc dài 15–25m, buộc dải lụa đỏ đánh dấu chính giữa tâm dây.',
        'Sân thi đấu: Mặt sân phẳng, độ bám tốt, kẻ một vạch chuẩn ở giữa và hai vạch giới hạn thắng thua cân xứng hai bên.',
      ],
      howToPlay: [
        'Chia đội cân sức: Hai đội có số lượng thành viên tương đương đứng dàn dọc hai đầu dây, xen kẽ hai bên thân dây để giữ cân bằng lực.',
        'Vào thế bám trụ: Dải lụa đỏ đặt ngay trên vạch tâm sân; các thành viên nắm chắc dây, chân tì vững, người hơi ngả đều về sau.',
        'Hợp lực kéo dây: Khi còi lệnh vang lên, cả đội đồng thanh hô nhịp "Một – hai – ba, hò dô ta!" để dồn lực kéo đều đặn.',
        'Phân thắng bại: Đội nào kéo được dải lụa đỏ vượt qua vạch giới hạn phía sân mình trước sẽ thắng hiệp đấu.',
      ],
      rules: [
        'Không được quấn khóa dây vào cổ tay/thân người hoặc ngồi bệt hẳn xuống đất neo dây trái luật.',
        'Không buông dây đột ngột gây ngã hàng loạt cho cả hai đội.',
      ],
      significance: [
        'Nghi lễ và trò chơi Kéo co đã được UNESCO ghi danh là Di sản Văn hóa Phi vật thể Đại diện của Nhân loại (2015), tôn vinh sức mạnh đại đoàn kết.',
      ],
    },
    en: {
      name: 'Tug of War',
      region: 'UNESCO Intangible Cultural Heritage',
      summary:
        'An iconic collective contest inscribed by UNESCO, uniting teams in rhythmic chants and shared footing to pull a crimson-marked rope across the centerline.',
      preparation: [
        'Tug Rope: A thick, durable hemp or rattan rope 15–25 meters long with a red cloth ribbon tied precisely at its midpoint.',
        'Court Markings: A flat ground surface marked with a center line and equidistant victory lines on either side.',
      ],
      howToPlay: [
        'Form Equal Teams: Two balanced teams line up along opposite halves of the rope, alternating sides for stability.',
        'Anchor Stance: With the red ribbon centered over the midline, players grip firmly, plant their feet, and lean back slightly.',
        'Pull in Rhythm: At the whistle, teammates chant in unison to coordinate powerful, synchronized pulls.',
        'Winning Condition: Pulling the center red ribbon past one’s team boundary line secures the round.',
      ],
      rules: [
        'Wrapping or locking the rope around wrists/waists or sitting flat on the ground to anchor is prohibited.',
        'Teams must never release the rope abruptly to ensure everyone’s safety.',
      ],
      significance: [
        'Inscribed by UNESCO in 2015 as Intangible Cultural Heritage of Humanity, celebrating unity, harmony, and agricultural prosperity.',
      ],
    },
  },
  {
    id: 12,
    backendLabel: 'Walking on stilts',
    image: resolveAsset('Walking-on-stilts.jpg'),
    features: ['stilts'],
    vi: {
      name: 'Đi cà kheo',
      region: 'Làng chài ven biển & Vùng cao',
      summary:
        'Trò chơi biểu diễn sự khéo léo và khả năng giữ thăng bằng tuyệt vời trên đôi gậy tre cao lênh khênh, bắt nguồn từ đời sống lao động ngư dân và cư dân miền núi.',
      preparation: [
        'Đôi cà kheo: Hai cây tre già đặc ruột hoặc gỗ chắc cao 1,5–2,5m, gắn hai bàn đạp (khấc đỡ chân) ở độ cao đồng đều và vừa tầm tay nắm.',
        'Sân bãi: Bãi đất phẳng, bãi biển cát chắc hoặc sân hội rộng thoáng không trơn trượt hay vướng dây phía trên.',
      ],
      howToPlay: [
        'Lên cà kheo: Người chơi nắm chắc phần thân tre phía trên, đặt lần lượt hai bàn chân lên bàn đạp và vươn người đứng thăng bằng.',
        'Di chuyển & đua tốc độ: Khi có hiệu lệnh xuất phát, người chơi phối hợp nhịp nhàng tay nâng – chân bước những sải dài đều đặn hướng về đích.',
        'Biểu diễn nâng cao: Ở các lễ hội lớn, nghệ nhân trên cà kheo còn thi đấu bóng đá, múa rồng hoặc kéo lưới đầy điêu luyện.',
      ],
      rules: [
        'Trong suốt chặng đua, nếu bàn chân chạm đất hoặc ngã khỏi cà kheo phải lên lại ngay tại điểm đó (hoặc bị trừ điểm theo thể lệ giải).',
        'Giữ khoảng cách làn đi an toàn để gậy cà kheo không va quệt vào người chơi kế bên.',
      ],
      significance: [
        'Minh chứng sống động cho trí sáng tạo của người Việt biến công cụ lao động vượt bùn lầy, lội biển thành nghệ thuật trình diễn dân gian đặc sắc.',
      ],
    },
    en: {
      name: 'Walking on Stilts',
      region: 'Coastal Fishing Villages & Mountain Villages',
      summary:
        'A captivating test of balance and grace atop tall bamboo stilts, evolving from traditional fishing and muddy-terrain tools into festive performances.',
      preparation: [
        'Wooden/Bamboo Stilts: A matched pair of sturdy mature bamboo poles fitted with secure footrest pegs at equal height.',
        'Race Course: A spacious, firm sand beach or level festival ground clear of overhead or ground hazards.',
      ],
      howToPlay: [
        'Mount the Stilts: Players grip the upper poles firmly, step onto both footrests, and find upright balance.',
        'Stride to the Finish: At the start signal, competitors coordinate hand lifts and steady strides along the track.',
        'Festive Exhibitions: Skilled performers also showcase stilt dancing, net casting, or team games during coastal festivals.',
      ],
      rules: [
        'Players must maintain balance without touching the ground; dismounting requires remounting at the exact spot before continuing.',
        'Competitors must keep safe lateral spacing so stilts never clash.',
      ],
      significance: [
        'Highlights Vietnamese ingenuity in transforming practical coastal and highland tools into joyful communal artistry.',
      ],
    },
  },
]

export function findFolkGameById(id) {
  const numId = Number(id)
  return folkGames.find((g) => g.id === numId) || null
}

export function findFolkGameByPrediction(predictedLabel, minIndexJaccard) {
  if (typeof minIndexJaccard === 'number' && minIndexJaccard >= 0 && minIndexJaccard < folkGames.length) {
    return folkGames[minIndexJaccard]
  }
  if (predictedLabel) {
    const norm = predictedLabel.trim().toLowerCase()
    return folkGames.find((g) => g.backendLabel.toLowerCase() === norm) || null
  }
  return null
}
