// Sözcük bilgisi: sözcük ilişkisi (analoji), çok anlamlılık ve deyim soruları. Hepsi bu uygulama için yazılmış özgün örneklerdir.
// DİKKAT: Soru kimlikleri dizilerdeki sıraya bağlıdır. Var olanın yerini değiştirme, yalnızca sona ekle.

// ---------- Sözcük ilişkisi ----------
// es: ilişki iki yönde de aynıysa true (eş ve zıt anlam). Öbürlerinde ters sıralı çift bir tuzak şık olabilir.
const ILISKI = {
  arac: { ad: 'araç – işlev', x: 'ilk sözcük bir araç, ikincisi o aracın gördüğü iştir', c: [['makas', 'kesmek'], ['kalem', 'yazmak'], ['terazi', 'tartmak'], ['anahtar', 'açmak'], ['iğne', 'dikmek'], ['kürek', 'kazmak'], ['fırça', 'boyamak'], ['çekiç', 'çakmak'], ['testere', 'biçmek'], ['zımba', 'delmek'], ['dürbün', 'gözetlemek'], ['mikser', 'çırpmak'], ['pusula', 'yön bulmak'], ['süzgeç', 'süzmek']] },
  parca: { ad: 'bütün – parça', x: 'ilk sözcük bir bütün, ikincisi o bütünün parçasıdır', c: [['ağaç', 'dal'], ['kitap', 'sayfa'], ['ev', 'oda'], ['bisiklet', 'pedal'], ['el', 'parmak'], ['gemi', 'güverte'], ['şiir', 'dize'], ['roman', 'bölüm'], ['saat', 'akrep'], ['gitar', 'tel'], ['merdiven', 'basamak'], ['kapı', 'menteşe'], ['otomobil', 'direksiyon'], ['kale', 'burç']] },
  tur: { ad: 'tür – üst kavram', x: 'ilk sözcük bir tür, ikincisi onu da içine alan genel kavramdır', c: [['serçe', 'kuş'], ['lale', 'çiçek'], ['elma', 'meyve'], ['keman', 'çalgı'], ['çınar', 'ağaç'], ['alabalık', 'balık'], ['bakır', 'metal'], ['kar', 'yağış'], ['masa', 'mobilya'], ['voleybol', 'spor'], ['mavi', 'renk'], ['buğday', 'tahıl'], ['mercimek', 'baklagil'], ['ıspanak', 'sebze']] },
  es: { ad: 'eş anlam', es: true, x: 'iki sözcük eş anlamlıdır', c: [['yapıt', 'eser'], ['hekim', 'doktor'], ['us', 'akıl'], ['yanıt', 'cevap'], ['sınav', 'imtihan'], ['öykü', 'hikâye'], ['konuk', 'misafir'], ['yoksul', 'fakir'], ['kuşku', 'şüphe'], ['örnek', 'misal'], ['özgür', 'hür'], ['uyarı', 'ikaz'], ['ırmak', 'nehir'], ['çaba', 'gayret']] },
  zit: { ad: 'karşıt anlam', es: true, x: 'iki sözcük karşıt anlamlıdır', c: [['cimri', 'cömert'], ['ucuz', 'pahalı'], ['dar', 'geniş'], ['kalın', 'ince'], ['alçak', 'yüksek'], ['erken', 'geç'], ['eski', 'yeni'], ['kolay', 'zor'], ['sığ', 'derin'], ['kaba', 'nazik'], ['ağır', 'hafif'], ['gizli', 'açık'], ['iyimser', 'kötümser'], ['savaş', 'barış']] },
  meslek: { ad: 'meslek – araç', x: 'ilk sözcük bir meslek sahibi, ikincisi onun işinde kullandığı araçtır', c: [['cerrah', 'neşter'], ['berber', 'ustura'], ['aşçı', 'kepçe'], ['marangoz', 'rende'], ['kasap', 'satır'], ['oduncu', 'balta'], ['bahçıvan', 'tırpan'], ['astronom', 'teleskop'], ['hakem', 'düdük'], ['çoban', 'değnek'], ['dişçi', 'matkap'], ['ressam', 'palet'], ['heykeltıraş', 'keski'], ['balıkçı', 'olta']] },
  ham: { ad: 'ham madde – ürün', x: 'ilk sözcük bir ham madde, ikincisi ondan elde edilen üründür', c: [['üzüm', 'pekmez'], ['süt', 'peynir'], ['buğday', 'un'], ['kil', 'çömlek'], ['pamuk', 'iplik'], ['kum', 'cam'], ['yün', 'kilim'], ['kakao', 'çikolata'], ['deri', 'ayakkabı'], ['odun', 'kömür'], ['kereste', 'mobilya'], ['ipek', 'kumaş'], ['domates', 'salça'], ['pancar', 'şeker']] },
  yer: { ad: 'görevli – çalışma yeri', x: 'ilk sözcük bir görevli, ikincisi onun çalıştığı yerdir', c: [['öğretmen', 'okul'], ['hemşire', 'hastane'], ['hâkim', 'mahkeme'], ['garson', 'lokanta'], ['pilot', 'kokpit'], ['madenci', 'ocak'], ['çiftçi', 'tarla'], ['oyuncu', 'sahne'], ['gardiyan', 'cezaevi'], ['kasiyer', 'market'], ['laborant', 'laboratuvar'], ['cankurtaran', 'plaj'], ['vezne memuru', 'banka'], ['makinist', 'lokomotif']] },
  birim: { ad: 'birim – nicelik', x: 'ilk sözcük bir ölçü birimi, ikincisi onunla ölçülen niceliktir', c: [['metre', 'uzunluk'], ['kilogram', 'kütle'], ['litre', 'hacim'], ['saniye', 'süre'], ['derece', 'sıcaklık'], ['volt', 'gerilim'], ['watt', 'güç'], ['desibel', 'ses şiddeti'], ['dönüm', 'alan'], ['bayt', 'veri'], ['kalori', 'enerji'], ['amper', 'akım'], ['hertz', 'frekans'], ['newton', 'kuvvet']] },
  topluluk: { ad: 'topluluk – üye', x: 'ilk sözcük bir topluluk, ikincisi o topluluğun tek bir üyesidir', c: [['sürü', 'koyun'], ['orkestra', 'müzisyen'], ['takım', 'oyuncu'], ['ordu', 'asker'], ['filo', 'gemi'], ['takımada', 'ada'], ['koro', 'şarkıcı'], ['kervan', 'deve'], ['deste', 'iskambil kâğıdı'], ['demet', 'çiçek'], ['meclis', 'milletvekili'], ['kafile', 'yolcu'], ['sınıf', 'öğrenci'], ['heyet', 'temsilci']] },
  neden: { ad: 'neden – sonuç', x: 'ilk sözcük bir neden, ikincisi onun doğurduğu sonuçtur', c: [['yangın', 'duman'], ['deprem', 'yıkım'], ['kuraklık', 'kıtlık'], ['ihmal', 'kaza'], ['sürtünme', 'ısınma'], ['uykusuzluk', 'yorgunluk'], ['sağanak', 'sel'], ['şaka', 'kahkaha'], ['erozyon', 'çoraklık'], ['enfeksiyon', 'ateş'], ['zehirlenme', 'bulantı'], ['ayaz', 'don'], ['egzersiz', 'kas gelişimi'], ['soğuk', 'titreme']] }
};
const ILISKI_AD = Object.keys(ILISKI);
const cift = p => `${p[0]} – ${p[1]}`;
function iliskiSoru(rel, j, an) {
  const R = ILISKI[rel], kok = R.c[j], r = zar('kn~' + rel + '~' + j);
  for (let deneme = 0; deneme < 40; deneme++) {
    const dogru = R.c[r.sec(R.c.map((_, i) => i).filter(i => i !== j))], dig = r.kar(ILISKI_AD.filter(x => x !== rel)).slice(0, 4);
    const y = dig.map(k => r.sec(ILISKI[k].c)); let tuzak = null;
    if (!R.es && r() < .55) { const t = r.sec(R.c.filter(p => p !== kok && p !== dogru)); tuzak = [t[1], t[0]]; y[0] = tuzak; }
    const sozler = [kok, dogru, ...y].flat();
    if (new Set(sozler).size !== sozler.length) continue; // aynı sözcük iki çiftte geçmesin
    const ac = ` “${cift(kok)}” çiftinde ${R.x}. Aynı ilişki yalnızca “${cift(dogru)}” çiftinde vardır.` + (tuzak ? ` “${cift(tuzak)}” çiftinde sözcüklerin sırası terstir.` : '');
    return { alt: 'Sözcük ilişkisi', q: `“${cift(kok)}” sözcükleri arasındaki anlam ilişkisinin benzeri aşağıdakilerin hangisinde vardır?`, x: ac.trim(), ...sikMetin(zar(an), cift(dogru), y.map(cift)) };
  }
  return null;
}

// ---------- Çok anlamlılık ----------
// k: sözcük, s: [anlam, örnek cümle]. Cümlelerde sözcük __ ile işaretlidir.
const COKANLAM = [
  { k: 'açmak', s: [['kapalı bir şeyi aralamak', 'Odanın havası ağırlaşınca pencereyi __açtı__.'], ['bir işyerini, kurumu hizmete sokmak', 'Belediye mahalleye yeni bir kütüphane __açtı__.'], ['bir konuyu söz arasında ortaya atmak', 'Yemekte tatil konusunu ilk o __açtı__.'], ['çiçeklenmek', 'Bahçedeki güller bu hafta __açtı__.'], ['bir aygıtı çalıştırmak', 'Haberleri izlemek için televizyonu __açtı__.'], ['havanın bulutsuz duruma gelmesi', 'Öğleden sonra hava __açtı__, güneş çıktı.']] },
  { k: 'tutmak', s: [['elle kavramak', 'Kalabalıkta kaybolmasın diye çocuğun elini sıkıca __tuttu__.'], ['bir tutara ulaşmak', 'Market alışverişi beklediğimizden fazla __tuttu__.'], ['kiralamak', 'Yaz için deniz kenarında küçük bir ev __tuttuk__.'], ['gerçekleşmek, doğru çıkmak', 'Dünkü hava tahmini tam __tuttu__.'], ['birinden yana olmak, desteklemek', 'Tartışmalarda hep kardeşini __tutar__.'], ['yazıyla kayda geçirmek', 'Derste önemli yerlerin notunu __tuttu__.']] },
  { k: 'çıkmak', s: [['aşağıdan yukarıya gitmek', 'Merdivenleri koşarak çatıya __çıktı__.'], ['bir yerden dışarıya gitmek', 'Akşam yemeğinden sonra yürüyüşe __çıktı__.'], ['ortaya çıkmak, belirmek', 'Bebeğin ilk dişi __çıktı__.'], ['artmak, yükselmek', 'Kiralar bu yıl iki katına __çıktı__.'], ['yayımlanmak', 'Yazarın yeni kitabı geçen ay __çıktı__.'], ['(leke) temizlenip gitmek', 'Sıcak suyla yıkayınca gömlekteki leke __çıktı__.']] },
  { k: 'düşmek', s: [['dengesini yitirip yere yıkılmak', 'Buzda kayıp sırtüstü __düştü__.'], ['azalmak, alçalmak', 'Gece sıcaklık sıfırın altına __düştü__.'], ['bir yere denk gelmek', 'Sınav yeri evime yakın bir okula __düştü__.'], ['yazıya not olarak eklemek', 'Kitabın kenarına küçük bir not __düştü__.'], ['bir duruma girmek', 'Yanlış haberler yüzünden herkes telaşa __düştü__.']] },
  { k: 'almak', s: [['satın almak', 'Pazardan bir kilo domates __aldı__.'], ['birini yanına katmak', 'Pikniğe kardeşini de __aldı__.'], ['belli bir süre gerektirmek', 'Bu yolculuk yaklaşık üç saat __alır__.'], ['içine sığdırmak', 'Salon iki yüz kişi __alıyor__.'], ['bir derece, sonuç elde etmek', 'Matematik sınavından yüksek bir not __aldı__.']] },
  { k: 'çekmek', s: [['kendine doğru getirmek', 'Kapıyı arkasından sertçe __çekti__.'], ['sıkıntıya katlanmak', 'Gençliğinde çok yokluk __çekti__.'], ['fotoğraf, görüntü almak', 'Gün batımının fotoğrafını __çekti__.'], ['bankadan para almak', 'Bankamatikten biraz para __çekti__.'], ['birine benzemek', 'Gözleri annesine __çekmiş__.'], ['(kumaş) yıkanınca kısalmak', 'Yün kazak ilk yıkamada __çekti__.']] },
  { k: 'kaçmak', s: [['korkup uzaklaşmak', 'Köpeği görünce kedi ağaca __kaçtı__.'], ['bir şeyin içine girmek', 'Rüzgârda gözüme toz __kaçtı__.'], ['(fırsat) elden çıkmak', 'Geç kalınca indirim fırsatı __kaçtı__.'], ['(çorap) ilmekleri çözülmek', 'Çivi takılınca çorabı __kaçtı__.'], ['bir niteliği andırmak', 'Bu boya biraz yeşile __kaçıyor__.']] },
  { k: 'bağlamak', s: [['iple tutturmak', 'Teknesini iskeleye sıkıca __bağladı__.'], ['telefonda birine ulaştırmak', 'Santral beni doğrudan müdüre __bağladı__.'], ['bir sonuca vararak bitirmek', 'Konuşmasını bir teşekkürle __bağladı__.'], ['(meyve) oluşturmak', 'Ağaçlar bu yıl erken meyve __bağladı__.'], ['kendine sevgiyle yakınlaştırmak', 'Sıcak tavırlarıyla herkesi kendine __bağladı__.']] },
  { k: 'kırmak', s: [['parçalara ayırmak', 'Elinden kayan bardağı __kırdı__.'], ['gönlünü incitmek', 'Sert sözleriyle arkadaşını __kırdı__.'], ['bir rekoru aşmak', 'Genç atlet dünya rekorunu __kırdı__.'], ['fiyatı indirmek', 'Satıcı, pazarlık sonunda fiyattan biraz __kırdı__.'], ['yönünü birden değiştirmek', 'Karşıdan gelen arabayı görünce direksiyonu sağa __kırdı__.']] },
  { k: 'yakmak', s: [['ateşe vermek, tutuşturmak', 'Kış gecesi şömineyi __yaktı__.'], ['ışık kaynağını çalıştırmak', 'Karanlık odaya girince lambayı __yaktı__.'], ['(güneş) deriyi kızartmak', 'Öğle güneşi omuzlarını __yaktı__.'], ['türkü, ağıt düzmek', 'Halk ozanı köyünün yıkımına bir ağıt __yaktı__.'], ['birini zor duruma sokmak', 'Yanlış ifadesiyle arkadaşını da __yaktı__.']] },
  { k: 'ağır', s: [['tartıda çok gelen', 'Bu valiz tek başına taşınamayacak kadar __ağır__.'], ['yavaş', 'Trafik nedeniyle araçlar __ağır__ ilerliyordu.'], ['tehlikeli, ciddi', 'Kazada iki kişi __ağır__ yaralandı.'], ['(koku) yoğun ve boğucu', 'Odaya __ağır__ bir parfüm kokusu sinmişti.'], ['(söz) kırıcı, incitici', 'Toplantıda bana çok __ağır__ sözler söyledi.'], ['(yemek) zor sindirilen', 'Kızartmalı akşam yemeği midesine __ağır__ geldi.']] },
  { k: 'sıcak', s: [['ısısı yüksek', 'Çorba çok __sıcak__, biraz soğusun.'], ['içten, samimi', 'Bizi kapıda __sıcak__ bir gülümsemeyle karşıladı.'], ['(haber) yeni, taze', 'Muhabir olay yerinden __sıcak__ gelişmeleri aktardı.'], ['(renk) turuncu, kırmızı tonlarında', 'Salonu turuncu ve kırmızı gibi __sıcak__ renklerle boyadı.'], ['(çatışma) silahlı', 'Bölgede __sıcak__ çatışma riski artıyor.']] },
  { k: 'derin', s: [['dibi yüzeyden uzak', 'Göl sandığımızdan __derin__ çıktı.'], ['(bilgi) kapsamlı', 'Tarih konusunda __derin__ bir bilgisi var.'], ['(uyku) kolay bölünmeyen', 'Yorgunluktan __derin__ bir uykuya daldı.'], ['(duygu) yoğun', 'Bu haber içimde __derin__ bir üzüntü yarattı.'], ['(ses) kalın, tok', 'Sunucunun __derin__ sesi salonu doldurdu.']] },
  { k: 'hafif', s: [['ağırlığı az', 'Bu bisiklet alüminyumdan olduğu için çok __hafif__.'], ['(yemek) kolay sindirilen', 'Akşamları __hafif__ yemekler yemeyi tercih ediyor.'], ['belli belirsiz, az', 'Dışarıda __hafif__ bir rüzgâr esiyor.'], ['ciddiyetsiz', 'Böyle önemli bir konuda __hafif__ davranmamalısın.'], ['(uyku) kolay bölünen', '__Hafif__ uykulu olduğu için en küçük seste uyanır.']] },
  { k: 'tatlı', s: [['şekerli tadı olan', 'Bu karpuz bal gibi __tatlı__.'], ['sevimli, hoş', 'Komşunun __tatlı__ bir kızı var.'], ['(su) tuzsuz, içilebilir', 'Adada __tatlı__ su kaynağı yok.'], ['gönül alıcı, yumuşak', 'Kızgın müşteriyi __tatlı__ sözlerle yatıştırdı.'], ['yemekten sonra yenen şekerli yiyecek', 'Yemekten sonra __tatlı__ olarak sütlaç geldi.']] },
  { k: 'ince', s: [['kalınlığı az', 'Kâğıdı __ince__ şeritler hâlinde kesti.'], ['nazik, düşünceli', 'Hasta olduğumu duyunca çiçek göndermesi çok __ince__ bir davranıştı.'], ['(ses) tiz', 'Çocuğun __ince__ sesi koridorda yankılandı.'], ['ayrıntılı, titiz', 'Bu plan __ince__ bir hesapla hazırlanmış.'], ['(beden) narin, zayıf', 'Uzun boylu, __ince__ yapılı bir adamdı.']] },
  { k: 'kesmek', s: [['parçalara ayırmak', 'Ekmeği bıçakla ince ince __kesti__.'], ['durdurmak', 'Fırtına elektriği bir saatliğine __kesti__.'], ['sözü yarıda bırakmak', 'Konuşurken sürekli sözümü __kesiyor__.'], ['(soğuk) çok üşütmek', 'Sabah rüzgârı insanın iliğine kadar __kesiyordu__.'], ['umudunu yitirmek', 'Doktorlar ondan umudu __kesmişti__.'], ['(ceza) yazmak', 'Trafik polisi hatalı park için ceza __kesti__.']] },
  { k: 'geçmek', s: [['bir yandan öbür yana gitmek', 'Yaya geçidinden karşıya __geçti__.'], ['sınavda başarılı olmak', 'Ehliyet sınavını ilk denemede __geçti__.'], ['(zaman) akıp bitmek', 'Tatil göz açıp kapayıncaya kadar __geçti__.'], ['(ağrı) dinmek', 'İlacı içince baş ağrısı __geçti__.'], ['birini geride bırakmak', 'Son turda rakibini __geçti__.'], ['sözü edilmek', 'Toplantıda senin adın da __geçti__.']] },
  { k: 'dökmek', s: [['akıtıp boşaltmak', 'Bardaktaki suyu saksıya __döktü__.'], ['(yaprak) bırakmak', 'Ağaçlar sonbaharda yapraklarını __döker__.'], ['içindekini anlatmak', 'Uzun zamandır görmediği arkadaşına içini __döktü__.'], ['yazıya geçirmek', 'Aklındaki düşünceleri hemen kâğıda __döktü__.'], ['çok para harcamak', 'Bu eski evin onarımına çok para __döktü__.']] },
  { k: 'oturmak', s: [['bir yere çökmek', 'Yorgunluktan merdivene __oturdu__.'], ['bir yerde yaşamak', 'Yıllardır bu mahallede __oturuyorlar__.'], ['(giysi) üstüne uymak', 'Yeni ceket üzerine tam __oturdu__.'], ['(bir iş) düzene girmek', 'Yeni sistem birkaç haftada __oturdu__.'], ['(zemin) çökmek', 'Eski binanın temeli biraz __oturmuş__.']] },
  { k: 'dolu', s: [['içi boş olmayan', 'Sürahi ağzına kadar su __dolu__.'], ['buz biçiminde yağış', 'Öğleden sonra yağan __dolu__ seralara zarar verdi.'], ['(program) yoğun', 'Bu hafta programım çok __dolu__.'], ['bilgisi geniş', 'Çok __dolu__ bir hocadır, her konuda konuşur.'], ['içinde kırgınlık, öfke biriktirmiş', 'Bana öyle __dolu__ ki küçük bir söz bile patlamasına yeter.']] },
  { k: 'yol', s: [['gidilip gelinen yer', 'Köye giden __yol__ kar yüzünden kapandı.'], ['yöntem, çare', 'Bu sorunu çözmenin başka bir __yolu__ olmalı.'], ['kez, defa', 'Sana bunu kaç __yol__ söyledim!'], ['yolculuk', 'Önümüzde uzun bir __yol__ var, erken yatalım.'], ['uğur, amaç', 'Bilim __yolunda__ bütün ömrünü harcadı.']] },
  { k: 'bitmek', s: [['sona ermek', 'Film gece yarısı __bitti__.'], ['tükenmek', 'Evde şeker __bitmiş__.'], ['(bitki) yetişmek', 'Duvarın dibinde bir gelincik __bitmiş__.'], ['çok yorulmak', 'Bütün gün taşınmaktan __bittim__.'], ['birine çok tutulmak', 'Yeni komşusuna __bitmiş__ durumda.']] }
];
function anlamSoru(w, s, an) {
  const W = COKANLAM[w], T = W.s[s], r = zar('ka~' + w + '~' + s), dig = r.kar(W.s.filter((_, i) => i !== s)).slice(0, 4);
  const c = sikMetin(zar(an), T[1], dig.map(d => d[1]));
  // Açıklama, şıkların ekrandaki sırasına göre yazılır.
  const obur = c.o.map((o, j) => j === c.a ? '' : `${["A'da", "B'de", "C'de", "D'de", "E'de"][j]} ${dig.find(d => d[1] === o)[0]}`).filter(Boolean).join('; ');
  return { alt: 'Çok anlamlılık', q: `Aşağıdaki cümlelerin hangisinde altı çizili sözcük “${T[0]}” anlamında kullanılmıştır?`, x: `${'ABCDE'[c.a]} şıkkında “${W.k}”, ${T[0]} anlamındadır. Öbür şıklarda şu anlamlardadır: ${obur}.`, ...c };
}

// ---------- Deyimler ----------
// [deyim, anlamı, cümle]
const DEYIM = [
  ['ağzı kulaklarına varmak', 'çok sevinmek', 'Bursu kazandığını duyunca __ağzı kulaklarına vardı__.'],
  ['ayağını denk almak', 'dikkatli ve tedbirli davranmak', 'Yeni müdür çok titizmiş, bundan sonra __ayağını denk al__.'],
  ['burnu havada olmak', 'kendini beğenmiş olmak, kibirlenmek', 'Ödül aldığından beri __burnu havada__, kimseyi beğenmiyor.'],
  ['çam devirmek', 'farkında olmadan kırıcı bir söz söylemek', 'Ev sahibine yaşını sorarak yine __çam devirdi__.'],
  ['dili tutulmak', 'şaşkınlık ya da heyecandan konuşamamak', 'Sahnede kalabalığı görünce __dili tutuldu__.'],
  ['eli açık olmak', 'cömert olmak', 'Dedemin __eli açıktır__, kapısına geleni boş çevirmez.'],
  ['gözden düşmek', 'değerini, itibarını yitirmek', 'Verdiği sözleri tutmayınca patronunun __gözünden düştü__.'],
  ['göz yummak', 'görmezden gelmek, hoş görmek', 'Öğretmen küçük hatalara __göz yumdu__.'],
  ['ipe un sermek', 'bir işi yapmamak için bahaneler uydurmak', 'Taşınmada yardım isteyince yine __ipe un serdi__.'],
  ['kulak asmamak', 'söyleneni önemsememek', 'Uyarılarıma hiç __kulak asmadı__.'],
  ['dört gözle beklemek', 'büyük bir özlemle beklemek', 'Yaz tatilini __dört gözle bekliyor__.'],
  ['etekleri tutuşmak', 'çok telaşlanmak', 'Uçağın kalkmasına az kaldığını görünce __etekleri tutuştu__.'],
  ['kılı kırk yarmak', 'bir işi en ince ayrıntısına kadar titizlikle yapmak', 'Raporu hazırlarken __kılı kırk yardı__.'],
  ['pireyi deve yapmak', 'küçük bir şeyi çok büyütmek', 'Küçücük bir gecikmeyi __pireyi deve yaparak__ anlattı.'],
  ['tepesi atmak', 'birden öfkelenmek', 'Yalan söylendiğini anlayınca __tepesi attı__.'],
  ['yüzü kızarmak', 'utanmak', 'Herkesin önünde övülünce __yüzü kızardı__.'],
  ['ağzı sıkı olmak', 'sır saklamasını bilmek', 'Ona güvenebilirsin, __ağzı sıkıdır__.'],
  ['el üstünde tutmak', 'çok değer verip saygı göstermek', 'Köylüler okullarına gelen öğretmeni __el üstünde tuttu__.'],
  ['gözü tutmak', 'beğenmek', 'Vitrindeki mavi ceket __gözünü tuttu__.'],
  ['kafa tutmak', 'karşı gelmek, boyun eğmemek', 'Haksız bulduğu karara açıkça __kafa tuttu__.'],
  ['ateş pahası', 'çok pahalı', 'Mevsim başında çilek __ateş pahasıydı__.'],
  ['eli kulağında', 'olmak üzere, çok yakın', 'Bahar __eli kulağında__, ağaçlar tomurcuklandı.'],
  ['gözden geçirmek', 'baştan sona kabaca incelemek', 'Göndermeden önce metni bir kez daha __gözden geçirdi__.'],
  ['hesaba katmak', 'göz önünde bulundurmak', 'Planı yaparken trafiği de __hesaba katmalıydık__.'],
  ['kulak kabartmak', 'belli etmeden dinlemeye çalışmak', 'Yan masadaki konuşmaya __kulak kabarttı__.'],
  ['ağzından kaçırmak', 'söylememesi gereken bir şeyi istemeden söylemek', 'Sürpriz partiyi __ağzından kaçırdı__.'],
  ['içine sinmek', 'gönlü razı olmak', 'Kararı verdi ama bir türlü __içine sinmedi__.'],
  ['yol göstermek', 'ne yapılacağını öğretip yönlendirmek', 'Deneyimli meslektaşı ona ilk yılında __yol gösterdi__.'],
  ['ağır basmak', 'daha etkili olup üstün gelmek', 'Tartışmada onun gerekçeleri __ağır bastı__.'],
  ['baş göstermek', 'ortaya çıkmak, belirmek', 'Kuraklık yüzünden bölgede su sorunu __baş gösterdi__.'],
  ['el atmak', 'bir işe girişip ilgilenmeye başlamak', 'Belediye sonunda yıkık köprüye __el attı__.'],
  ['dalga geçmek', 'alay etmek', 'Arkadaşının aksanıyla __dalga geçmesi__ hiç hoş değildi.'],
  ['gün yüzü görmemek', 'hep sıkıntı içinde yaşamak', 'Savaş yıllarında o köyde kimse __gün yüzü görmedi__.'],
  ['ipliği pazara çıkmak', 'gizli kötü yanları ortaya çıkmak', 'Sahte belgeler bulununca __ipliği pazara çıktı__.'],
  ['kan ter içinde kalmak', 'çok yorulup terlemek', 'Yokuşu bisikletle çıkınca __kan ter içinde kaldı__.'],
  ['sözünü tutmak', 'verdiği sözü yerine getirmek', 'Söylediği gün borcunu ödeyerek __sözünü tuttu__.'],
  ['göze girmek', 'beğeni ve güven kazanmak', 'Çalışkanlığıyla kısa sürede müdürün __gözüne girdi__.'],
  ['ağzını aramak', 'birinin düşüncesini dolaylı yoldan öğrenmeye çalışmak', 'Ne hediye istediğini anlamak için kardeşinin __ağzını aradı__.'],
  ['bel bağlamak', 'birine ya da bir şeye güvenip umut bağlamak', 'Bu işte senin desteğine __bel bağladım__.'],
  ['canına tak etmek', 'artık dayanamaz duruma gelmek', 'Sürekli gürültüden __canına tak etti__, sonunda taşındı.'],
  ['çenesi düşmek', 'çok konuşur olmak', 'Yaşlandıkça __çenesi düştü__, saatlerce anlatıyor.'],
  ['gözü açık', 'uyanık, kolay aldatılmayan', 'Çok __gözü açık__ biridir, kolay kolay kandırılmaz.'],
  ['hapı yutmak', 'kötü bir duruma düşmek', 'Son soruyu da yapamazsam __hapı yuttum__.'],
  ['nabzına göre şerbet vermek', 'herkese hoşuna gidecek biçimde davranmak', 'Herkesin __nabzına göre şerbet vererek__ işini yürütüyor.'],
  ['ortaya koymak', 'açıkça göstermek, sunmak', 'Araştırma sorunun nedenlerini açıkça __ortaya koydu__.'],
  ['üstüne alınmak', 'genel bir sözü kendisi için söylenmiş saymak', 'Genel bir eleştiriydi ama o __üstüne alındı__.'],
  ['vakit öldürmek', 'zamanı boşuna geçirmek', 'Treni beklerken vitrinlere bakarak __vakit öldürdü__.'],
  ['yüz vermek', 'aşırı hoşgörüyle şımartmak', 'Çocuklara bu kadar __yüz verirsen__ sözünü dinlemezler.'],
  ['aklı başına gelmek', 'yanlışını anlayıp doğru düşünmeye başlamak', 'Ceza alınca __aklı başına geldi__, artık dikkatli sürüyor.'],
  ['el ele vermek', 'birlikte çalışıp yardımlaşmak', 'Mahalleli __el ele verip__ parkı temizledi.'],
  ['göz boyamak', 'aldatıcı biçimde iyi görünmeye çalışmak', 'Bu süslü reklamlar yalnızca __göz boyamak__ için yapılmış.'],
  ['kafa yormak', 'bir konu üzerinde çok düşünmek', 'Bu bulmaca için saatlerce __kafa yordu__.'],
  ['sinek avlamak', 'işsiz kalmak, müşterisi olmamak', 'Kış gelince sahildeki dükkânlar __sinek avlıyor__.'],
  ['taş çatlasa', 'en çok, en fazla', 'Buradan istasyona yürüyerek __taş çatlasa__ on dakika sürer.'],
  ['üstünde durmak', 'önem verip ayrıntılı ele almak', 'Konuşmacı özellikle bu konunun __üstünde durdu__.'],
  ['ağız birliği etmek', 'aynı şeyi söylemek için önceden anlaşmak', 'Tanıklar __ağız birliği etmiş__ gibi aynı sözleri tekrarladı.'],
  ['ayak uydurmak', 'yeni bir duruma uyum sağlamak', 'Yeni kentteki yaşama çabucak __ayak uydurdu__.'],
  ['dişini sıkmak', 'zorluğa sabırla katlanmak', 'Sınavlar bitene kadar biraz daha __dişini sık__.'],
  ['gözünü budaktan sakınmamak', 'tehlikeden çekinmemek', 'Kurtarma ekibi __gözünü budaktan sakınmadan__ enkaza girdi.'],
  ['kulağına küpe olmak', 'yaşadığından ders alıp unutmamak', 'Bu olay onun __kulağına küpe oldu__.'],
  ['postu kurtarmak', 'büyük bir tehlikeden güçlükle kurtulmak', 'Son anda yetişen yardım sayesinde __postu kurtardı__.'],
  ['son sözü söylemek', 'kesin kararı vermek', 'Uzun tartışmanın ardından başkan __son sözü söyledi__.'],
  ['eteğindeki taşları dökmek', 'içinde biriktirdiklerini söyleyip rahatlamak', 'Toplantıda uzun zamandır sustuğu konuları anlatarak __eteğindeki taşları döktü__.'],
  ['ağzının payını vermek', 'haksız söze sert ve yerinde karşılık vermek', 'Haksız suçlamalarına karşılık __ağzının payını verdi__.'],
  ['burun kıvırmak', 'beğenmeyip küçümsemek', 'Sunulan teklife __burun kıvırdı__.'],
  ['kökünü kazımak', 'tamamen yok etmek', 'Bu hastalığın __kökünü kazımak__ için aşı kampanyası başlatıldı.']
];
function deyimSoru(i, an) {
  const D = DEYIM[i], r = zar('kd~' + i);
  return { alt: 'Deyimler', kok: D[2], q: 'Bu cümlede altı çizili deyim hangi anlamda kullanılmıştır?', x: `“${D[0]}”: ${D[1]}.`, ...sikMetin(zar(an), D[1], r.kar(DEYIM.filter((_, j) => j !== i)).slice(0, 4).map(d => d[1])) };
}

// Bütün sözcük bilgisi soru kimlikleri
const KELIME = [
  ...ILISKI_AD.flatMap(k => ILISKI[k].c.map((_, j) => `kn~${k}~${j}`)),
  ...COKANLAM.flatMap((w, i) => w.s.map((_, j) => `ka~${i}~${j}`)),
  ...DEYIM.map((_, i) => `kd~${i}`)
];
function kelimeSoru(id, an) {
  const [k, a, b] = id.split('~');
  const s = k === 'kn' ? (ILISKI[a] && ILISKI[a].c[+b] ? iliskiSoru(a, +b, an) : null) : k === 'ka' ? (COKANLAM[+a] && COKANLAM[+a].s[+b] ? anlamSoru(+a, +b, an) : null) : k === 'kd' && DEYIM[+a] ? deyimSoru(+a, an) : null;
  return s && { konu: 'kel', ...s };
}
