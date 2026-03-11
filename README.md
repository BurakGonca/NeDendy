Ne Dendy - Frontend Case Çalışması


KURULUM

Node.js 18+ gereklidir.

Projeyi indirip klasörü zip'ten çıkarın, ardından terminali açın:

npm install
npm run dev

Tarayıcıda http://localhost:5173 adresini açabilirsiniz.

public altında data.csv dosyasının projede mevcut olması gerekiyor.



TEKNİK TERCİHLER

React + Vite kullanıldı.
Projede Tailwind CSS kullanıldı.
CSV okumak için PapaParse, grafik için Recharts, paggination için react-paginate tercih ettim.

Projeyi component'lere böldüm, her component ekranda bir bölgeye karşılık gelmektedir.
SurveyFilter survey_id'ye göre filtreleme yapan dropdown'ı,
StatsCards üstteki duygu kutularını,
SentimentChart duygu dağılımı grafiğini,
LabelCards ise data.csv dosyasındaki her bir satırı/veriyi bir kart olarak gösterir.
CSV okuma mantığını useCsvData adlı custom hook'a ayırdım.


TANITIM

Üstte dropdown içinde anket bazlı filtreleme yapılabiliyor (`survey_id`)
Duygu kutuları tıklanabilir, `sentiment` ve `risk_flag`'e göre kartları filtreliyor
Grafik genel duygu dağılımını gösteriyor
Kartlarda AI'ın ürettiği başlık, açıklama, temalar, etiketler ve diğer bilgiler var
"Öne Çıkanlar" sekmesi AI'ın `should_display=true` işaretlediği yanıtları gösteriyor




data.csv doyası  parametreleri;


`label_id` - Kaydın ID'si 
`tenant_id` - Müşteri/şirket ID'si
`survey_id` - Anket ID'si > dropdown filtresi
`participant_id` - Katılımcı ID'si > 'katılımcı' olarak kartta gösteriliyor
`input_fingerprint` - Teknik hash 
`score` - 0-1 memnuniyet skoru > 'skor' olarak kartta gösteriliyor
`sentiment` - positive/negative/neutral/unknown > duygu kutuları,grafik ve kartlarda gösteriliyor
`summary` - AI özeti > kart için başlık yoksa summary gösteriliyor
`themes` - Konu etiketleri > düz çizgili etiketler olarak kartta gösteriliyor
`tags` - Serbest etiketler > kesikli çizgili etiketler olarak kartta gösteriliyor
`action` - ignore/watch/follow_up/escalate > aksiyon olarak kartta gösteriliyor
`severity` - Sorun ciddiyeti 0-1 > ağırlık olarak kartta gösteriliyor
`confidence` - AI güven skoru 0-1 > güven olarak kartta gösteriliyor
`risk_flag` - t/f risk işareti > risk_flag true olanlar riskli etiketiyle filtreleme yapılabiliyor.
`should_display` - t/f öne çıkar mı >  "Öne Çıkanlar" sekmesi 
`display_label` - AI'ın ürettiği kart başlığı > kart başlığı olarak kartta gösteriliyor
`display_note` - AI'ın ürettiği kart açıklaması > kart açıklaması olarak kartta gösteriliyor
`label_payload` - Ham AI çıktısı 
`evaluated_at` - İşlenme tarihi > ankete ait tarih olarak kartta gösteriliyor




EKSİKLER

Zaman kısıtlaması nedeniyle yapamadıklarım:

Tarih aralığı filtresi , themes - tags bazlı filtrelemeler.