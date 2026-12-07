export const visitLabels = {
  zh: { intro:'探索景点', discovery:'发现魅力', kind:'景点类型', contact:'联系', tariff:'开放与购票资料', rating:'Google 评分', ratingSource:'评分资料查阅于', timeQ:'安排多久合适？', hoursQ:'什么时候到比较合适？', pairQ:'还可以顺路去哪一处？', pair:'可把这站与下列景点安排在同一天，分别查看交通和开放信息。', types:['自然景观与步道','寺院与宗教遗址','文化营地','博物馆','公共空间与景点','表演与赛事场馆','市场与百货'] },
  en: { intro:'Explore the site', discovery:'History, setting and experience', kind:'Site type', contact:'Contact', tariff:'Hours and tickets', rating:'Google rating', ratingSource:'Rating source consulted', timeQ:'How long should I allow?', hoursQ:'When should I arrive?', pairQ:'What can I visit on the same outing?', pair:'Pair this stop with the site below. Check travel and entry arrangements for each stop.', types:['Natural site and trail','Monastery and religious heritage','Cultural camp','Museum','Public space and attraction','Performance and sports venue','Market and department store'] },
  ja: { intro:'現地を歩く', discovery:'歴史・景観・体験', kind:'施設の種類', contact:'連絡先', tariff:'開館・チケット案内', rating:'Googleの評価', ratingSource:'評価資料の参照日', timeQ:'どのくらい時間を取りますか？', hoursQ:'何時ごろ着くとよいですか？', pairQ:'同じ日にどこへ立ち寄れますか？', pair:'次の場所と同日に訪問できます。それぞれのアクセスと公開情報を確認しましょう。', types:['自然景観・トレイル','寺院・宗教遺産','文化キャンプ','博物館','公共空間・観光施設','公演・競技会場','市場・百貨店'] },
  ko: { intro:'명소 둘러보기', discovery:'역사·경관·체험', kind:'명소 유형', contact:'연락처', tariff:'운영 시간과 예매 안내', rating:'Google 평점', ratingSource:'평점 자료 조회일', timeQ:'얼마나 시간을 잡으면 좋나요?', hoursQ:'언제 도착하면 좋나요?', pairQ:'같은 날 어디를 함께 볼 수 있나요?', pair:'아래 명소를 같은 날 둘러보세요. 이동과 입장 안내는 각 명소에서 확인하세요.', types:['자연 경관과 탐방로','사원과 종교 유산','문화 캠프','박물관','공공 공간과 명소','공연·경기장','시장과 백화점'] },
  mn: { intro:'Газартай танилцах', discovery:'Түүх, орчин, үзэх зүйлс', kind:'Газрын төрөл', contact:'Холбоо барих', tariff:'Цагийн хуваарь ба тасалбар', rating:'Google үнэлгээ', ratingSource:'Үнэлгээний эх сурвалж үзсэн огноо', timeQ:'Хэдий хугацаа төлөвлөх вэ?', hoursQ:'Хэзээ очвол тохиромжтой вэ?', pairQ:'Тэр өдөр өөр хаана очиж болох вэ?', pair:'Доорх газрыг мөн өдөр үзэж болно. Очих зам, нэвтрэх журмыг тус тусад нь харна уу.', types:['Байгалийн үзэмж, жим','Хийд, шашны өв','Соёлын жуулчны бааз','Музей','Нийтийн талбай, үзэх газар','Тоглолт, тэмцээний талбай','Зах, их дэлгүүр'] },
  ru: { intro:'Знакомство с местом', discovery:'История, облик и особенности', kind:'Тип места', contact:'Контакты', tariff:'Часы работы и билеты', rating:'Оценка Google', ratingSource:'Источник оценки просмотрен', timeQ:'Сколько времени выделить?', hoursQ:'Когда лучше приехать?', pairQ:'Что ещё можно посетить в тот же день?', pair:'Совместите посещение с местом ниже. Проверьте дорогу и порядок входа для каждой остановки.', types:['Природное место и тропа','Монастырь и религиозное наследие','Культурный лагерь','Музей','Общественное пространство','Театр и спортивная площадка','Рынок и универмаг'] },
};

export const dayPair: Record<string, string> = {
 'turtle-rock':'aryabal', aryabal:'turtle-rock', terelj:'turtle-rock', '13th-century':'turtle-rock',
 'monks-cave':'turtle-rock', 'gunjiin-sum':'terelj', gachuurt:'military-museum',
 manzushir:'bogd-khan-mountain', 'bogd-khan-mountain':'zaisan', khustai:'state-department-store', aglag:'gandan',
 'khaanii-khuree':'bogd-palace', 'sukhbaatar-square':'opera-house', 'chinggis-museum':'national-museum',
 'national-museum':'sukhbaatar-square', 'choijin-lama':'sukhbaatar-square', gandan:'zanabazar-museum',
 zaisan:'bogd-palace', 'bogd-palace':'zaisan', 'tumen-ekh':'national-amusement-park',
 'state-department-store':'zanabazar-museum', 'zanabazar-museum':'state-department-store',
 'military-museum':'wrestling-palace', 'opera-house':'sukhbaatar-square', 'drama-theatre':'sukhbaatar-square',
 dambadarjaa:'gandan', narantuul:'international-intellectual-museum', 'wrestling-palace':'military-museum',
 'city-museum':'international-intellectual-museum', 'international-intellectual-museum':'city-museum',
 'national-amusement-park':'choijin-lama', 'mongol-olle-khonkhor':'sukhbaatar-square',
};
