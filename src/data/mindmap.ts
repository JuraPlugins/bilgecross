export type Subtopic = {
  id: string;
  title: string;
  focus: string;
  summary: string;
  evidence?: string[];
  terms: string[];
  sampleQuestions: string[];
  mnemonic: string;
};

export type TopicNode = {
  id: string;
  code: string;
  title: string;
  shortTitle: string;
  orbit: {
    top: string;
    left: string;
  };
  accent: string;
  glow: string;
  overview: string;
  examAngle: string;
  memoryHook: string;
  sources: string[];
  subtopics: Subtopic[];
};

export type ConceptCard = {
  id: string;
  topicId: string;
  topicCode: string;
  topicTitle: string;
  topicAccent: string;
  title: string;
  focus: string;
  summary: string;
  terms: string[];
  sampleQuestions: string[];
  mnemonic: string;
  evidence?: string[];
};

export type ComparisonSet = {
  id: string;
  topicId: string;
  topicCode: string;
  topicTitle: string;
  topicAccent: string;
  title: string;
  left: {
    label: string;
    gist: string;
    keywords: string[];
  };
  right: {
    label: string;
    gist: string;
    keywords: string[];
  };
  bridge: string;
  examTrigger: string;
  mnemonic: string;
};

export type ClozeCard = {
  id: string;
  topicId: string;
  topicCode: string;
  topicTitle: string;
  topicAccent: string;
  prompt: string;
  answer: string;
  options: string[];
  explanation: string;
  hint: string;
};

export type WrittenPrompt = {
  id: string;
  topicId: string;
  topicCode: string;
  topicTitle: string;
  topicAccent: string;
  prompt: string;
  checklist: string[];
  idealAnswer: string;
};

export type VideoLesson = {
  id: string;
  topicCode: string;
  title: string;
  focus: string;
  src: string;
};

export const topicNodes: TopicNode[] = [
  {
    id: "culture-cognition-perception",
    code: "A",
    title: "Culture, Cognition, and Perception",
    shortTitle: "Cognition",
    orbit: { top: "8%", left: "50%" },
    accent: "#ff7a59",
    glow: "rgba(255, 122, 89, 0.32)",
    overview:
      "Bu tema, culture’ın (kültür) insanların dünyayı nasıl gördüğünü, neye dikkat ettiğini, olayları nasıl açıkladığını, bilgiyi nasıl sınıfladığını ve neyi daha iyi hatırladığını şekillendirdiğini anlatır. Week#9 lecture ve Nisbett & Masuda (2003), özellikle analytic cognition (analitik biliş) ile holistic cognition (bütüncül biliş) ayrımını East-West differences (Doğu-Batı farkları) için ana çerçeve olarak sunar.",
    examAngle:
      "Sınavda genelde dikkat, attribution (yükleme), kategorizasyon, linguistic relativity (dilsel görelilik) ve bellek aynı çerçeve içinde bağlanır. Güçlü cevap, 'kültür ne düşündüğümüzü değil, nasıl dikkat edip nasıl organize ettiğimizi de etkiler' fikrini işler.",
    memoryHook:
      "A = Attention, Appraisal, Archive: önce dikkat nereye gider, sonra dünya nasıl yorumlanır, en son ne hafızaya kaydolur.",
    sources: [
      "PSYC 3002_Week#9_0804_Lecture Slides.pdf",
      "Nisbett and Masuda_2003.pdf",
    ],
    subtopics: [
      {
        id: "analytic-vs-holistic",
        title: "Analytic vs. Holistic Cognition",
        focus: "Analitik ve bütüncül işlemleme arasındaki fark",
        summary:
          "Lecture slide’larda analytic cognition (analitik biliş), dikkatini salient object’e (öne çıkan nesne) verip onun özelliklerini, kategorisini ve lineer neden-sonuç ilişkisini arayan tarz olarak tanımlanır. Holistic cognition (bütüncül biliş) ise field or context’e (alan ya da bağlam) bakar; nesneler arası ilişkileri, çoklu etkileri, değişimi ve hatta contradiction’ı (çelişkiyi) daha görünür kılar. Nisbett & Masuda’ya göre Batı eğilimi daha object-focused attention (nesne odaklı dikkat), Doğu Asya eğilimi daha context-focused attention (bağlam odaklı dikkat) üretir.",
        evidence: [
          "Week#9 slide 12: Analytic cognition nesne, özellik ve kurallara; holistic cognition alan, ilişki ve değişime odaklanır.",
          "Nisbett & Masuda (2003): Westerners focal object’a, East Asians broad perceptual field’e yönelir.",
        ],
        terms: [
          "analytic cognition (analitik biliş)",
          "holistic cognition (bütüncül biliş)",
          "context (bağlam)",
        ],
        sampleQuestions: [
          "Analytic cognition ile holistic cognition arasındaki farkı günlük algı örneğiyle açıkla.",
          "Object-focused attention ile context-focused attention neden aynı kültürel bakış açısının uzantısıdır?",
        ],
        mnemonic:
          "Analytic = Ayır, Holistic = Her şeyi birlikte gör.",
      },
      {
        id: "culture-categorization",
        title: "Culture and Categorization",
        focus: "Kültürün sınıflandırma biçimlerine etkisi",
        summary:
          "Culture (kültür), insanların şeyleri ortak kategori üyeliğine göre mi yoksa aralarındaki ilişkiye göre mi gruplayacağını etkileyebilir. Lecture’daki cow-chicken-grass örneği ve makaledeki Chiu bulguları, analytic çizgide taxonomic categorization’ın (taksonomik sınıflandırma) yani 'ikisi de hayvan' mantığının; holistic çizgide relational categorization’ın (ilişkisel sınıflandırma) yani 'inek otu yer' bağlantısının daha baskın olabileceğini gösterir. Makale ayrıca family resemblance (aile benzerliği) üzerinden sınıflandırmanın da Doğu Asya örneklemlerinde daha sık görüldüğünü vurgular.",
        evidence: [
          "Week#9 slide 18: Categorization sadece benzerlik değil, dünyayı örgütleme biçimidir.",
          "Nisbett & Masuda (2003): American children chicken-cow, Chinese children cow-grass eşleştirmeye daha yatkındır.",
        ],
        terms: [
          "categorization (sınıflandırma)",
          "taxonomic (taksonomik)",
          "relational (ilişkisel)",
        ],
        sampleQuestions: [
          "Taxonomic categorization ile relational categorization arasındaki fark nedir?",
        ],
        mnemonic:
          "Kural mı ilişki mi? Sınıflandırmanın ana sorusu budur.",
      },
      {
        id: "linguistic-relativity",
        title: "Linguistic Relativity",
        focus: "Dil ile düşünce arasındaki karşılıklı ilişki",
        summary:
          "Lecture, linguistic relativity’yi (dilsel görelilik) Sapir ve Whorf çizgisinde tanıtır: konuşulan dil, insanların dünyayı nasıl algıladığını, kategorize ettiğini ve düşündüğünü etkileyebilir. Güçlü Whorfçu görüş artık fazla kabul görmese de, zayıf form hâlâ etkilidir; yani dil düşünceyi tamamen belirlemez ama bazı ayrımları daha görünür yapar. Navajo çocuklarının shape’e (şekle) göre sınıflandırmaya daha yatkın olması, renk kategorileri ve spatial orientation (mekânsal yönelim) örnekleri bunun klasik kanıt alanlarıdır.",
        evidence: [
          "Week#9 slide 19: Güçlü Whorf reddedilir, zayıf linguistic relativity etkisini korur.",
          "Week#9 slides 22-23: culture-specific words dilin hangi deneyimleri öne çıkardığını gösterir.",
        ],
        terms: [
          "linguistic relativity (dilsel görelilik)",
          "encoding (kodlama)",
          "labeling (etiketleme)",
        ],
        sampleQuestions: [
          "Linguistic relativity düşünceyi belirler mi, yoksa yönlendirir mi? Açıkla.",
          "Dilsel kategoriler bellek ve dikkat üzerinde nasıl etkili olabilir?",
        ],
        mnemonic:
          "Dil, zihnin gözlüğüdür: dünyayı silmez, ama bazı çizgileri kalınlaştırır.",
      },
      {
        id: "culture-memory",
        title: "Culture and Memory",
        focus: "Kültürün neyin ve nasıl hatırlandığını belirlemesi",
        summary:
          "Lecture’ın bellek slaytı, East-West differences’i analytic-holistic çerçeveyle bağlar. Western / European American örneklemlerinde memory (bellek) daha self-focused memory (benlik odaklı bellek), positive self-enhancement (olumlu benlik güçlendirme) ve unique one-time events (tekil olaylar) etrafında örgütlenebilir. East Asian örneklemlerinde ise other-focused memory (başkası odaklı bellek), roles and relationships (roller ve ilişkiler), self-evaluation (öz değerlendirme) ve social meaning (sosyal anlam) daha görünürdür. Yani kültür sadece neyi hatırladığımızı değil, belleğin hangi işleve hizmet ettiğini de etkiler.",
        evidence: [
          "Week#9 slide 30: Western memory daha self-centered ve specific; East Asian memory daha relational ve social-meaning odaklı.",
          "Week#9 slide 16: Dikkat nereye gidiyorsa sonraki bellek de oradan beslenir.",
        ],
        terms: [
          "self-focused memory (benlik odaklı bellek)",
          "other-focused memory (başkası odaklı bellek)",
          "independent self (bağımsız benlik)",
        ],
        sampleQuestions: [
          "Self-focused memory ile other-focused memory kültürel benlik anlayışlarıyla nasıl ilişkilidir?",
        ],
        mnemonic:
          "Benlik değişirse bellek filtresi de değişir.",
      },
      {
        id: "dialectical-thinking",
        title: "Dialectical Thinking and Conflict Resolution",
        focus: "Çelişkiyi tolere etme ve orta yol üretme",
        summary:
          "Lecture ve Peng & Nisbett hattı, dialectical thinking’i (diyalektik düşünme) contradiction’ın (çelişkinin) birlikte var olabileceğini kabul eden bir akıl yürütme tarzı olarak sunar. Bu yaklaşımda 'middle way' (orta yol), uzlaşma ve changing context’e (değişen bağlam) duyarlılık daha mantıklı görünebilir. Analitik çizgide ise formal logic (biçimsel mantık), consistency (tutarlılık) ve one side must be right (bir tarafın doğru olması gerektiği) baskısı daha yüksektir. Bu fark conflict resolution’da (çatışma çözümü) uzlaşma mı yoksa taraf seçme mi beklendiğini etkiler.",
        evidence: [
          "Week#9 slide 26: Bazı gelenekler formal logic, diğerleri dialectical thinking vurgular.",
          "Nisbett & Masuda (2003): Chinese participants contradictory propositions içinde iki tarafta da doğruluk aramaya daha açıktır.",
        ],
        terms: [
          "dialectical thinking (diyalektik düşünme)",
          "contradiction (çelişki)",
          "conflict resolution (çatışma çözümü)",
        ],
        sampleQuestions: [
          "Dialectical thinking çatışma çözümünü nasıl etkiler?",
          "Çelişki toleransı kültürel düşünme stilleriyle nasıl bağlantılıdır?",
        ],
        mnemonic:
          "Diyalektik zihin 'ya o ya bu' yerine 'ikisi de biraz doğru olabilir' der.",
      },
      {
        id: "attribution-attention",
        title: "Attention, Attribution, and Causal Style",
        focus: "Dikkatin nedensel açıklamayı şekillendirmesi",
        summary:
          "Week#9 lecture’daki Taylor örneği ve Nisbett & Masuda makalesi, attention’ın (dikkat) attribution’ı (yükleme) beslediğini gösterir. Eğer dikkat focal person’a (odak kişiye) giderse açıklama daha dispositional attribution’a (kişilik temelli yükleme) kayabilir; eğer context’e giderse structural barriers (yapısal engeller), ilişkiler ve durum daha görünür olur. Bu yüzden object-focused reasoning daha çok kişiyi suçlama, context-focused reasoning ise koşulları hesaba katma eğilimi yaratabilir.",
        evidence: [
          "Week#9 slides 24-25: Attribution person/object vs. setting/context ayrımıyla anlatılır.",
          "Nisbett & Masuda (2003): Westerners causal attribution’da nesneye, East Asians bağlama daha çok vurgu yapar.",
        ],
        terms: [
          "attention (dikkat)",
          "attribution (yükleme)",
          "context-focused reasoning (bağlam odaklı akıl yürütme)",
        ],
        sampleQuestions: [
          "Attention ile attribution arasındaki ilişkiyi Taylor örneği üzerinden açıkla.",
          "Kültürel dikkat örüntüleri kişiyi suçlama eğilimini nasıl etkileyebilir?",
        ],
        mnemonic:
          "Neye baktığın, neden açıklamanı belirler.",
      },
    ],
  },
  {
    id: "culture-emotion",
    code: "B",
    title: "Culture and Emotion",
    shortTitle: "Emotion",
    orbit: { top: "22%", left: "82%" },
    accent: "#f2b134",
    glow: "rgba(242, 177, 52, 0.3)",
    overview:
      "Bu bölüm, emotion’ın (duygu) sadece biyolojik bir tepki değil; social norms (toplumsal normlar), relationship goals (ilişki hedefleri) ve cultural scripts (kültürel senaryolar) tarafından düzenlenen bir süreç olduğunu vurgular. Week#10 lecture, basic emotions (temel duygular) alanındaki evrensellik iddiasını culture’ın ifade, düzenleme ve yorumlama üzerindeki etkisiyle birlikte kurar.",
    examAngle:
      "Biyopsikososyal model ile display rules (gösterim kuralları) birlikte sorulabilir; ayrıca 'evrensel kapasite var ama kültürel pratik farklı' cümlesini emotion regulation, grief ve decoding örnekleriyle desteklemek yüksek puan getirir.",
    memoryHook:
      "B = Body, Bond, Boundaries: duygu bedende doğar, ilişkide şekillenir, kültürde sınır alır.",
    sources: [
      "PSYC 3002_Week#9_1504_Lecture Slides.pdf",
      "Week#10_Schunk et al._2021.pdf",
    ],
    subtopics: [
      {
        id: "biopsychosocial",
        title: "Biopsychosocial Understanding of Emotion",
        focus: "Duygunun çok katmanlı yapısı",
        summary:
          "Week#10 lecture, emotions’ı (duyguları) kısa süreli biopsychosocial reactions (biyopsikososyal tepkiler) olarak tanımlar. Buna feelings (öznel his), physiological reactions (fizyolojik tepkiler), expressive behaviors (ifade davranışları), action tendencies (eylem eğilimleri) ve cognitive changes (bilişsel değişimler) dahildir. Duygular hızlı bilgi işleme sistemleriyle çalışır ve işlevseldir; bedeni harekete hazırlar, başkalarına durumumuzu bildirir ve social coordination’a (sosyal eşgüdüme) yardım eder. Culture ise hangi olayların emotion elicitation’a (duygu tetiklenmesine) yol açtığını ve bu tepkinin sosyal anlamını şekillendirir.",
        evidence: [
          "Week#10 slides 5-7: Emotion kısa, işlevsel ve biopsychosocial bir tepkidir.",
          "Week#10 slide 19: Culture hem duygunun tetiklenmesini hem sonrasını düzenler.",
        ],
        terms: [
          "biopsychosocial model (biyopsikososyal model)",
          "appraisal (değerlendirme)",
          "social context (sosyal bağlam)",
        ],
        sampleQuestions: [
          "Biopsychosocial model culture and emotion ilişkisinde neden önemlidir?",
        ],
        mnemonic:
          "Duygu = beden + anlam + sosyal sahne.",
      },
      {
        id: "display-rules",
        title: "Emotional Expression and Display Rules",
        focus: "Duygunun ne kadar ve nasıl gösterildiği",
        summary:
          "Display rules (gösterim kuralları), hangi duygunun kimlerin yanında, ne düzeyde ve hangi biçimde ifade edilebileceğini belirleyen kültürel kurallardır. Lecture, culture’ın front-end calibration (neyin duygu doğurduğu) ve back-end calibration (duygu tetiklendikten sonra ne yapıldığı) yarattığını söyler. Bu yüzden hissetmek ile göstermek aynı şey değildir. Kültür deamplification (az gösterme), amplification (çok gösterme), neutralization (nötrleştirme), qualification (bir duyguyu başka duygu ile yumuşatma), masking (saklama) ve simulation (hissedilmeyen duyguyu gösterme) gibi ifade stratejilerini öğretir.",
        evidence: [
          "Week#10 slides 20-21: Front-end/back-end calibration ve display rule türleri verilir.",
          "Week#10 slide 22: DRAI bulguları duygu yönetiminin kültürler arası yaygın norm olduğunu gösterir.",
        ],
        terms: [
          "display rules (gösterim kuralları)",
          "emotional expression (duygusal ifade)",
          "suppression (bastırma)",
        ],
        sampleQuestions: [
          "Display rules evrensel duygu kapasitesini nasıl kültürel hale getirir?",
          "Neden hissetme ve ifade etme her zaman aynı gitmez?",
        ],
        mnemonic:
          "Kalp aynı çarpabilir; yüz her kültürde aynı konuşmaz.",
      },
      {
        id: "individualism-collectivism",
        title: "Individualistic vs. Collectivistic Expression",
        focus: "Duygusal ifadenin kültürel yönelimi",
        summary:
          "Lecture’a göre individualistic cultures (bireyci kültürler), özellikle positive emotions’ın (olumlu duyguların) daha açık ifade edilmesini ve self-expression’ı (kendini ifade etmeyi) daha fazla teşvik edebilir. Collectivistic cultures (kolektivist kültürler) ise emotional control (duygu kontrolü) ve social harmony’yi (sosyal uyumu) korumayı vurgular. Ayrıca socially engaging emotions (ilişkiyi bağlayan duygular) ile socially disengaging emotions (ayrışmayı öne çıkaran duygular) ayrımı da burada önemlidir; kolektivist bağlamlarda guilt, shame, respect, sympathy gibi ilişkiyi düzenleyen duygular daha merkezi olabilir.",
        evidence: [
          "Week#10 slide 23: Collectivistic cultures emotional control, individualistic cultures açık ifade eğilimi gösterir.",
          "Week#10 slide 28: Socially engaging emotions interdependence ile ilişkilendirilir.",
        ],
        terms: [
          "individualism (bireycilik)",
          "collectivism (kolektivizm)",
          "social harmony (sosyal uyum)",
        ],
        sampleQuestions: [
          "Bireyci ve kolektivist bağlamlarda duygu ifadesi hangi sosyal hedeflere hizmet eder?",
        ],
        mnemonic:
          "Bireycilik 'kendimi göster', kolektivizm 'ilişkiyi koru' diye fısıldar.",
      },
      {
        id: "grief-mourning",
        title: "Grief and Mourning",
        focus: "Yasın kültürel örüntüleri",
        summary:
          "Grief (keder) evrensel insan kapasitesine yakın görünse de mourning (yas tutma) açık biçimde kültüre gömülüdür. Lecture, kamuya açık ağlamanın teşvik edilip edilmemesi, kimin nasıl yas tutacağı, profesyonel ağıtçıların rolü ve ölüm ritüellerinin farklılaşması üzerinden bunu gösterir. Yani kayıp karşısındaki temel acı paylaşılabilir; ama acının toplumsal sahnelenişi kültürel olarak örgütlenir.",
        evidence: [
          "Week#10 slide 26: Grief across cultures soruları doğrudan ifade, ritüel ve beklentilere odaklanır.",
        ],
        terms: [
          "grief (keder)",
          "mourning (yas tutma)",
          "ritual (ritüel)",
        ],
        sampleQuestions: [
          "Grief ile mourning arasındaki farkı kültürel açıdan açıkla.",
        ],
        mnemonic:
          "Kayıp kişisel olabilir; yasın dili toplumsaldır.",
      },
      {
        id: "emotion-regulation",
        title: "Emotion Regulation Across Cultures",
        focus: "Duygu düzenleme stratejileri",
        summary:
          "Emotion regulation (duygu düzenleme), reappraisal (yeniden değerlendirme), distraction (dikkat dağıtma), rumination (ruminasyon), savouring (olumlu duyguyu uzatma/tadını çıkarma) ve suppression (bastırma) gibi stratejileri içerir. Schunk et al. bulguları, bazı stratejilerin kültürler arasında benzer biçimde yararlı olduğunu; ama suppression gibi bazı stratejilerin anlamının kültüre göre değiştiğini gösterir. Reappraisal, savouring ve negative emotions’tan distraction daha iyi mental health ile; rumination ve positive emotions’tan distraction ise daha kötü mental health ile ilişkili bulunmuştur. Expressive suppression Germans için daha olumsuzken, negative emotions’ı empathic suppression ile yani başkasını düşünerek bastırmak Japanese katılımcılarda daha uyumlu sonuçlar verebilmiştir.",
        evidence: [
          "Week#10 slide 35: Reappraisal, savouring ve negative distraction daha iyi; rumination daha kötü mental health ile ilişkilidir.",
          "Schunk et al. (2021/2022 print): Expressive suppression Germans için daha olumsuz, empathic suppression of negative emotions Japanese örnekleminde daha uyumludur.",
        ],
        terms: [
          "emotion regulation (duygu düzenleme)",
          "reappraisal (yeniden değerlendirme)",
          "suppression (bastırma)",
        ],
        sampleQuestions: [
          "Emotion regulation stratejileri kültüre göre neden farklı değerlendirilebilir?",
          "Suppression her kültürde aynı derecede olumsuz mudur?",
        ],
        mnemonic:
          "Duyguyu yönetmenin 'doğru yolu' kültürden bağımsız değildir.",
      },
      {
        id: "universality-decoding",
        title: "Universality, Decoding, and Emotional Complexity",
        focus: "Evrensellik ile kültürel yorum arasındaki denge",
        summary:
          "Week#10 lecture, Darwin-Ekman çizgisinde bazı basic emotions’ın (temel duyguların) culture’lar arasında geniş ölçüde tanınabildiğini anlatır. Ancak bu, duyguların tamamen kültürden bağımsız olduğu anlamına gelmez. Culture, decoding emotions’ı (duyguları çözümleme/yorumlama) da etkiler; örneğin insanlar dışa vurulan yüz ifadesini mi yoksa bastırılmış içsel hissi mi daha çok varsayar, bu değişebilir. Lecture ayrıca emotional complexity’nin (duygusal karmaşıklık) East Asian bağlamlarda positive ve negative emotions’ı aynı anda yaşama olasılığını daha görünür kıldığını vurgular.",
        evidence: [
          "Week#10 slides 13-17: Basic emotions için universality çalışmaları anlatılır.",
          "Week#10 slide 27: Americans dış ifadeyi, Japanese ise iç hissi daha yoğun varsayabilir.",
          "Week#10 slide 29: East Asians positive ve negative emotions’ı birlikte deneyimlemeye daha açık olabilir.",
        ],
        terms: [
          "basic emotions (temel duygular)",
          "decoding emotions (duyguları çözümleme)",
          "emotional complexity (duygusal karmaşıklık)",
        ],
        sampleQuestions: [
          "Basic emotions evrensel olabilirken culture neden yine de önemlidir?",
          "Decoding emotions ve emotional complexity kültürel farkları nasıl gösterir?",
        ],
        mnemonic:
          "Yüzler benzer olabilir; yorum ve duygu karışımı kültürle değişir.",
      },
    ],
  },
  {
    id: "culture-social-behavior",
    code: "C",
    title: "Culture and Social Behavior",
    shortTitle: "Social",
    orbit: { top: "52%", left: "90%" },
    accent: "#44c2b5",
    glow: "rgba(68, 194, 181, 0.3)",
    overview:
      "Bu başlık, kültürün partner seçiminden grup ilişkilerine, otoriteye uyumdan çevrimiçi düşmanlık topluluklarına kadar davranışın sosyal yönünü nasıl biçimlendirdiğini inceler. Week#11 lecture, social behavior’ı bireysel tercihlerin ötesinde norms (normlar), institutions (kurumlar), gender meanings (toplumsal cinsiyet anlamları) ve relational ecology (ilişkisel ekoloji) ile açıklar.",
    examAngle:
      "Mate selection, conformity ve intergroup contact tek cevapta birleştirilebilir; çünkü hepsi social norms, belonging ve group boundaries üzerinden işler. Güçlü cevap, culture’ın hem prosocial coordination hem de harmful group dynamics üretebildiğini gösterir.",
    memoryHook:
      "C = Choosing, Conforming, Contacting: kimi seçiyoruz, kime uyuyoruz, kimle temas kuruyoruz?",
    sources: [
      "PSYC 3002_Week#11_2204_Lecture Slides.pdf",
      "zhou-et-al-2024-do-people-from-different-cultures-vary-in-how-much-positive-emotions-resonate-in-day-to-day-social.pdf",
    ],
    subtopics: [
      {
        id: "mate-selection",
        title: "Mate Selection",
        focus: "Partner seçiminde kültürel çerçeve",
        summary:
          "Mate selection (eş seçimi), yalnızca bireysel romantik tercih değildir; family approval (aile onayı), financial stability (maddi istikrar), attraction (çekicilik), shared values (ortak değerler) ve social expectations (toplumsal beklentiler) tarafından şekillenir. Lecture, broad sex differences’in bazı kültürlerde tekrarlandığını; ancak bunların herkes için kural olmadığını vurgular. Aynı zamanda mate selection araştırmalarının önemli bir kısmının heterosexual samples’a (heteroseksüel örneklemlere) dayandığını ve heteronormativity (heteronormativite) taşıdığını özellikle not eder.",
        evidence: [
          "Week#11 slides 4-8: Partner choice love, family approval, financial stability ve attraction gibi ölçütlerle anlatılır.",
          "Week#11 slide 7: Classic mate-selection literature heteronormative research traditions taşır.",
        ],
        terms: [
          "mate selection (eş seçimi)",
          "family expectations (aile beklentileri)",
          "compatibility (uyumluluk)",
        ],
        sampleQuestions: [
          "Culture mate selection süreçlerini hangi mekanizmalarla etkiler?",
        ],
        mnemonic:
          "Partner seçimi sadece 'kimi seviyorum' değil, 'hangi sistem içinde seçiyorum' sorusudur.",
      },
      {
        id: "buss-findings",
        title: "Buss’s Partner Preference Findings",
        focus: "Kültürler arası ortaklıklar ve farklar",
        summary:
          "Lecture’daki Buss çizgisi, bazı partner preference (partner tercihi) örüntülerinin kültürler arasında tekrarlandığını; fakat ağırlıklarının culture tarafından değiştirildiğini savunur. Heterosexual örneklemlerde kadınların financial prospects (maddi gelecek) ve biraz daha older partners’a (daha büyük partnerlere), erkeklerin ise youth (gençlik) ve physical attractiveness’a (fiziksel çekicilik) daha fazla önem verdiği sık rapor edilir. Ama ders slaytı bunun genel trend olduğunu, kültürlerin ayrıca kindness, domestic skills, humor, status ya da openness gibi farklı niteliklere farklı değerler verebildiğini açıkça söyler.",
        evidence: [
          "Week#11 slide 5: 45 ülkede tekrarlanan broad sex differences özetlenir.",
          "Week#11 slide 8: North Americans, Germans, Russians ve Japanese arasında tercih farkları verilir.",
        ],
        terms: [
          "partner preference (partner tercihi)",
          "cross-cultural patterns (kültürler arası örüntüler)",
          "resource value (kaynak değeri)",
        ],
        sampleQuestions: [
          "Buss’ın partner preference bulguları biyoloji ve kültür ilişkisini nasıl gösterir?",
        ],
        mnemonic:
          "Tercihler ortak olabilir; ağırlıkları kültür dağıtır.",
      },
      {
        id: "contact-hypothesis",
        title: "Intergroup Contact Hypothesis",
        focus: "Gruplar arası temasın önyargıyı azaltması",
        summary:
          "Intergroup Contact Hypothesis (Gruplar Arası Temas Hipotezi), uygun koşullarda temasın prejudice’i (önyargıyı) azaltabileceğini öne sürer. Lecture, bunun otomatik bir süreç olmadığını özellikle vurgular: equal status (eşit statü), common goals (ortak hedefler), cooperation (iş birliği) ve support from authorities or norms (otorite ya da norm desteği) gerekir. Bu yüzden sadece grupları yan yana getirmek yetmez; temasın yapısı önemlidir.",
        evidence: [
          "Week#11 slide 38: Contact hypothesis koşulları tek tek listelenir.",
        ],
        terms: [
          "intergroup contact (gruplar arası temas)",
          "prejudice (önyargı)",
          "equal status (eşit statü)",
        ],
        sampleQuestions: [
          "Intergroup Contact Hypothesis’e göre temas her zaman önyargıyı azaltır mı? Şartları açıkla.",
          "Kurumsal destek neden temasın etkisini güçlendirir?",
        ],
        mnemonic:
          "Temas tek başına yetmez; eşitlik ve ortak amaç gerekir.",
      },
      {
        id: "conformity-obedience-compliance",
        title: "Conformity, Obedience, Compliance",
        focus: "Sosyal etkinin üç yüzü",
        summary:
          "Conformity (uyma), real or imagined group pressure’a (gerçek ya da hayali grup baskısına) boyun eğmektir. Compliance (rıza gösterme), kişinin özel inancı değişmese de outwardly going along yani dışarıdan uyum göstermesidir. Obedience (itaat) ise direct commands from authority’ye (otoritenin doğrudan emirlerine) uymaktır. Lecture, Asch ve Milgram örnekleriyle culture’ın bu süreçleri kaldırmadığını ama group structure, ingroup membership ve normların anlamını değiştirerek şiddetini etkilediğini anlatır; bazen conformity zayıflık değil social maturity (sosyal olgunluk) gibi de okunabilir.",
        evidence: [
          "Week#11 slides 17-19: Conformity, compliance ve obedience tanımları ve örnekleri verilir.",
          "Week#11 slide 22: Bond & Smith meta-analizi ortalama conformity rate ve etkileyen koşulları sunar.",
        ],
        terms: [
          "conformity (uyma)",
          "obedience (itaat)",
          "compliance (rıza gösterme)",
        ],
        sampleQuestions: [
          "Conformity, obedience ve compliance arasındaki farkı örnekle karşılaştır.",
        ],
        mnemonic:
          "Gruba uy, otoriteye boyun eğ, ricaya evet de: üç farklı sosyal baskı.",
      },
      {
        id: "online-misogyny",
        title: "Online Misogyny and Incel Communities",
        focus: "Çevrimiçi kültürler ve düşmanlık üretimi",
        summary:
          "Online misogyny (çevrimiçi kadın düşmanlığı) ve incel communities (incel toplulukları), yalnızlık, grievance (mağduriyet anlatısı), romantic rejection (romantik reddedilme), insecure attachment (güvensiz bağlanma) ve misogynistic belief systems (mizojinik inanç sistemleri) ile büyüyebilir. Lecture bu alanı cross-cultural psychology için önemli sayar; çünkü masculinity (erkeklik), humiliation (aşağılama), entitlement (hak iddiası) ve acceptable aggression’ın (kabul edilebilir saldırganlık) anlamı kültürden kültüre değişir. Ayrıca mainstream platforms’un blackpill content’i daha yumuşatılmış biçimde yayabildiğini vurgular; yani zararlı normlar artık fringe forumlarda kalmayabilir.",
        evidence: [
          "Week#11 slide 26: Social influence prosocial olduğu kadar aggression, hatred ve dehumanization da üretebilir.",
          "Week#11 slide 27: Incel spaces grievance, rejection, loneliness ve gender ideology ile ilişkilendirilir.",
        ],
        terms: [
          "misogyny (kadın düşmanlığı)",
          "incel communities (incel toplulukları)",
          "echo chamber (yankı odası)",
        ],
        sampleQuestions: [
          "İncel toplulukları kültür ve sosyal davranış açısından neden incelenmelidir?",
          "Online echo chamber dinamikleri düşmanlığı nasıl besler?",
        ],
        mnemonic:
          "Algoritma yalnız öfkeyi göstermez; onu topluluklaştırabilir.",
      },
      {
        id: "relational-mobility",
        title: "Relational Mobility and Positive Social Connection",
        focus: "İlişki kurma özgürlüğünün sosyal davranışı etkilemesi",
        summary:
          "Relational mobility (ilişkisel hareketlilik), insanların yeni ilişkiler kurma, mevcut ilişkilerden çıkma ve sosyal bağlar arasında hareket etme özgürlüğünü ifade eder. Week#11 lecture ve Zhou et al. makalesi, higher relational mobility’nin (yüksek ilişkisel hareketliliğin) özellikle close relationships’te (yakın ilişkilerde) daha fazla positivity resonance’a (olumlu duygusal rezonansa) zemin hazırlayabildiğini gösterir. U.S. katılımcılar strong ties ile daha yüksek positivity resonance bildirmiş; bu fark kısmen perceived relational mobility ile açıklanmıştır. Bu, culture’ın sadece kiminle bağ kurduğumuzu değil, bağ kalitesini hangi sosyal ekoloji içinde deneyimlediğimizi de belirlediğini gösterir.",
        evidence: [
          "Week#11 slides 36-40: Relational mobility sosyal destek, trust ve intimacy ile ilişkilendirilir.",
          "Zhou et al. (2024): European Americans strong ties ile daha yüksek positivity resonance bildirir; fark kısmen relational mobility ile açıklanır.",
        ],
        terms: [
          "relational mobility (ilişkisel hareketlilik)",
          "positivity resonance (olumlu duygusal rezonans)",
          "strong ties (güçlü bağlar)",
        ],
        sampleQuestions: [
          "Relational mobility kültürel farkları sosyal yakınlık açısından nasıl açıklar?",
          "Zhou et al. çalışması culture and social behavior başlığında neden önemlidir?",
        ],
        mnemonic:
          "İlişki piyasası ne kadar açıksa, bağ kurma stratejileri de o kadar değişir.",
      },
    ],
  },
  {
    id: "culture-health-mental-health",
    code: "D",
    title: "Culture, Health, and Mental Health",
    shortTitle: "Health",
    orbit: { top: "80%", left: "74%" },
    accent: "#6f8cff",
    glow: "rgba(111, 140, 255, 0.3)",
    overview:
      "Bu tema, sağlık ve ruh sağlığının sadece semptom listesiyle değil; cultural meaning systems (kültürel anlam sistemleri), yardım arama normları, tanı pratikleri ve structural conditions (yapısal koşullar) ile anlaşılması gerektiğini savunur. Week#12 lecture, physical health ile mental health’i aynı kültürel çerçeve içinde ele alır: neyin 'iyi sağlık' sayıldığı ve kimin yardıma ihtiyaç duyduğunun kendisi kültürel olarak şekillenir.",
    examAngle:
      "Tanı hataları, stigma, somatization ve help-seeking aynı soruda bağlanabilir. Güçlü cevap, disease-illness-sickness ayrımını kullanır ve especially overpathologizing ile underpathologizing farkını net ayırır.",
    memoryHook:
      "D = Diagnosis, Distress, Delivery: tanı nasıl konuyor, sıkıntı nasıl yaşanıyor, bakım nasıl veriliyor?",
    sources: [
      "PSYC 3002_Week#12_2904_Lecture Slides.pdf",
      "Week#12_Altweck et al._2015.pdf",
    ],
    subtopics: [
      {
        id: "biopsychosocial-health",
        title: "Biopsychosocial Model of Health",
        focus: "Sağlığın çok düzeyli açıklaması",
        summary:
          "Week#12 lecture, biomedical model’i (biyomedikal model) tek başına yeterli görmez; biopsychosocial model of health (sağlığın biyopsikososyal modeli) ile biological, psychological and social factors’ın birlikte çalıştığını vurgular. Ders ayrıca disease (objektif biyolojik bozukluk), illness (öznel hasta hissetme) ve sickness’i (toplumsal olarak hasta kabul edilme) ayırır. Bu ayrım, farklı kültürlerde neden bazı kişilerin kendini hasta hissedip tanı almadan dolaştığını ya da tanısı olduğu halde kendini 'iyi' sayabildiğini anlamamıza yardım eder.",
        evidence: [
          "Week#12 slides 11-12: Biomedical, biopsychosocial ve holistic model ile disease-illness-sickness ayrımı verilir.",
          "Week#12 slide 14: Health ecological-level ve individual-level influences ile üretilir.",
        ],
        terms: [
          "biopsychosocial model (biyopsikososyal model)",
          "illness meaning (hastalık anlamı)",
          "help-seeking (yardım arama)",
        ],
        sampleQuestions: [
          "Biopsychosocial model sağlık davranışlarını kültürle birlikte nasıl açıklar?",
        ],
        mnemonic:
          "Sağlık sadece beden değil; zihin ve toplumla birlikte okunur.",
      },
      {
        id: "culturally-informed-care",
        title: "Culturally Informed Care",
        focus: "Kültürel açıdan duyarlı bakım",
        summary:
          "Culturally informed care (kültürel açıdan bilgili bakım), kişinin sorunu nasıl anladığını, hangi dili kullandığını, family/community roles’u (aile ve topluluk rollerini), stigma kaygısını ve structural barriers’ı (yapısal engelleri) dikkate alan bakımdır. Lecture, bunun group facts ezberlemek değil; stereotype’ten kaçınan, trust (güven) kuran ve gerektiğinde treatment’ı (tedaviyi) uyarlayan bir yaklaşım olduğunu vurgular. Culture is always in the room sözü, terapi odasında sadece client değil toplum ve anlam sistemlerinin de bulunduğunu anlatır.",
        evidence: [
          "Week#12 slides 36-39: Therapeutic triangle ve culturally informed care ilkeleri verilir.",
          "Week#12 slide 39: Language, family, stigma, trust ve structural barriers özellikle vurgulanır.",
        ],
        terms: [
          "culturally informed care (kültürel açıdan bilgili bakım)",
          "cultural competence (kültürel yetkinlik)",
          "patient perspective (hasta perspektifi)",
        ],
        sampleQuestions: [
          "Culturally informed care neden yalnızca çeviri hizmetinden daha fazlasıdır?",
        ],
        mnemonic:
          "İyi bakım semptomu değil, kişiyi ve bağlamını da dinler.",
      },
      {
        id: "diagnosis-pathologizing",
        title: "Culture and Diagnosis",
        focus: "Tanı koymada kültürel kör noktalar",
        summary:
          "Culture and diagnosis konusu, aynı davranışın farklı toplumlarda farklı anlam taşıyabileceğini gösterir. Lecture, extreme universalism, cultural relativism ve moderate universalism arasında özellikle moderate universalism’i en işlevsel çerçeve olarak sunar. Overpathologizing (aşırı patolojikleştirme), kültürel ya da spiritüel olarak anlamlı bir yaşantıyı bozukluk gibi okumaktır; underpathologizing (eksik patolojikleştirme) ise gerçek sıkıntıyı 'just culture' diye küçümsemektir. Category fallacy (kategori yanılgısı) de burada kritiktir: bir kültürde geliştirilen tanı kategorisini başka kültüre düşünmeden yapıştırmak tanısal hata üretir.",
        evidence: [
          "Week#12 slides 23-27: Moderate universalism, classification bias, overpathologizing, underpathologizing ve category fallacy anlatılır.",
          "Week#12 slide 24: DSM, CCMD ve ICD sistemlerinin kültürel sınırlılıkları not edilir.",
        ],
        terms: [
          "diagnosis (tanı)",
          "overpathologizing (aşırı patolojikleştirme)",
          "underpathologizing (eksik patolojikleştirme)",
        ],
        sampleQuestions: [
          "Overpathologizing ile underpathologizing arasındaki fark nedir?",
          "Kültürel bağlamı yok saymak tanı hatasına nasıl yol açar?",
        ],
        mnemonic:
          "Farklı olan her şey bozuk değildir; bozuk olan her şey de kültür diye geçiştirilemez.",
      },
      {
        id: "somatization",
        title: "Somatization",
        focus: "Psikolojik sıkıntının bedensel ifade bulması",
        summary:
          "Somatization (somatizasyon), psychological distress’in (psikolojik sıkıntının) headache, fatigue, dizziness, stomach pain ya da chest tightness gibi physical symptoms (bedensel belirtiler) üzerinden ifade edilmesidir. Lecture, depression globally tanınsa da uniformly expressed olmadığını söyler; bazı kültürlerde sadness’i açıkça söylemektense beden üzerinden konuşmak daha meşru, daha güvenli ya da daha anlaşılır olabilir. Bu yüzden klinisyen yalnızca verbalized sadness (sözel üzüntü ifadesi) beklerse distress’i kaçırabilir.",
        evidence: [
          "Week#12 slide 27: Somatic expressions of distress missed olabilir uyarısı verilir.",
          "Week#12 slide 30: Depression and somatization doğrudan birlikte anlatılır.",
        ],
        terms: [
          "somatization (somatizasyon)",
          "distress (sıkıntı)",
          "symptom expression (belirti ifadesi)",
        ],
        sampleQuestions: [
          "Somatization kültürel bağlamda neden daha sık ya da daha görünür olabilir?",
        ],
        mnemonic:
          "Zihin bazen kültür izin vermediğinde bedenden konuşur.",
      },
      {
        id: "stigma-treatment",
        title: "Stigma and Treatment",
        focus: "Damgalanmanın yardım aramayı engellemesi",
        summary:
          "Stigma (damgalanma), mental health care’e erişimi, treatment uptake’i (tedaviye başvuruyu) ve yardımın anlamını doğrudan etkiler. Lecture’a göre help-seeking’i engelleyen bariyerler arasında shame (utanç), fear of being judged (yargılanma korkusu), family or religious support preference, professionals’a güvensizlik, language barriers, cost ve fear of losing face vardır. Altweck et al. da mental health literacy’nin culture tarafından şekillendiğini ve better symptom recognition’ın professional help desteğini artırdığını gösterir; buna karşılık bazı kültürlerde lay help (aile, arkadaş, spiritüel lider) merkezi kalır ve bazen professional help’e köprü olabilir.",
        evidence: [
          "Week#12 slides 38 ve 44: Stigma, face concerns ve help-seeking bariyerleri açıkça listelenir.",
          "Altweck et al. (2015): Recognition daha güçlü professional help desteğiyle; Indian sample ise lay help ile daha çok ilişkilidir.",
        ],
        terms: [
          "stigma (damgalanma)",
          "treatment uptake (tedaviye başvuru)",
          "family shame (aile utancı)",
        ],
        sampleQuestions: [
          "Stigma tedavi arama davranışını kültürler arasında nasıl etkileyebilir?",
          "Aile ve toplumsal itibar damgalanmayı nasıl güçlendirir?",
        ],
        mnemonic:
          "Damgalanma arttıkça yardım kapısı psikolojik olarak daralır.",
      },
      {
        id: "mental-health-literacy",
        title: "Mental Health Literacy",
        focus: "Belirti tanıma ve kime gidileceğine karar verme",
        summary:
          "Mental health literacy (ruh sağlığı okuryazarlığı), semptomları tanıma, nedenlere dair inançlar geliştirme ve appropriate help’i (uygun yardımı) seçebilme bilgisidir. Altweck et al. makalesi, recognition of symptoms’ın (belirti tanımanın) merkezî değişken olduğunu gösterir: semptomları daha iyi tanıyan kişiler professional help’i daha çok destekler, lay help’i ise farklı biçimde değerlendirir. European American örneklem daha doğru recognition gösterirken, Indian örneklemde lay help-seeking beliefs daha merkezi rol oynar. Bu da distress’i tanımanın ve kime gidileceğine karar vermenin kültürel olarak öğrenildiğini gösterir.",
        evidence: [
          "Week#12 slide 44: European Americans symptoms’ı daha doğru tanımış, lay help Indians için merkezi kalmıştır.",
          "Altweck et al. (2015): Recognition greater endorsement of professional help ve lower endorsement of lay help ile ilişkilidir; ancak cultural model farklılaşır.",
        ],
        terms: [
          "mental health literacy (ruh sagligi okuryazarligi)",
          "lay help (gundelik/cevre yardimi)",
          "professional help (profesyonel yardim)",
        ],
        sampleQuestions: [
          "Mental health literacy neden sadece bilgi değil, kültürel bir yönelim meselesidir?",
          "Altweck et al. çalışması lay help ve professional help ayrımını nasıl gösterir?",
        ],
        mnemonic:
          "Belirtiyi nasıl adlandırdığın, kimi yardım kaynağı olarak gördüğünü belirler.",
      },
    ],
  },
  {
    id: "culture-acculturation",
    code: "E",
    title: "Culture and Acculturation",
    shortTitle: "Acculturation",
    orbit: { top: "82%", left: "28%" },
    accent: "#9c6bff",
    glow: "rgba(156, 107, 255, 0.3)",
    overview:
      "Bu başlık, göç ve kültürel temas sonrasında bireylerin hem kendi kültürleriyle hem yeni toplumla nasıl ilişki kurduğunu inceler. Week#13 lecture, acculturation’ı (kültürleşmeyi) assimilation’dan (asimilasyondan) açıkça ayırır ve süreci identity, belonging, discrimination ve adaptation eksenlerinde ele alır.",
    examAngle:
      "Dört stratejiyi ezberlemek yetmez; integration’ın (entegrasyonun) neden sadece bireysel tercih değil, receiving society, policy ve institutional change meselesi olduğunu açıklamak gerekir. Berry bulgularını discrimination ve adaptation ile bağlamak puan getirir.",
    memoryHook:
      "E = Enter, Engage, Either, Exclude: yeni topluma gir, bağ kur, ayrış ya da dışarıda kal.",
    sources: [
      "PSYC 3002_Week#13_0605_Lecture Slides.pdf",
      "Berry et al._2006_Acculturation, identity, and adaptation.pdf",
    ],
    subtopics: [
      {
        id: "definition-acculturation",
        title: "Definition of Acculturation",
        focus: "Kültürel temas sonrası değişim",
        summary:
          "Acculturation (kültürleşme), farklı kültürel grupların sürekli teması sonrasında ortaya çıkan cultural and psychological change’i (kültürel ve psikolojik değişimi) ifade eder. Lecture, bunun assimilation ile aynı şey olmadığını özellikle vurgular: acculturation broader, bidirectional ve bidimensional bir süreçtir; yalnızca azınlığın dominant culture’a benzemesi değildir. Süreç hem group level’da hem individual level’da yaşanır ve immigrants, refugees, asylum seekers, sojourners, expatriates, Indigenous peoples ve ethnocultural minorities gibi farklı grupları kapsayabilir.",
        evidence: [
          "Week#13 slides 4-7: Acculturation ile assimilation karşılaştırılır ve acculturating groups listelenir.",
          "Berry et al. (2006): Acculturation intercultural contact sonrası cultural and psychological change olarak tanımlanır.",
        ],
        terms: [
          "acculturation (kültürleşme)",
          "cultural contact (kültürel temas)",
          "adaptation (uyum)",
        ],
        sampleQuestions: [
          "Acculturation neden tek yönlü değil, karşılıklı bir süreçtir?",
        ],
        mnemonic:
          "Kültürleşme bir kapıdan geçmek değil, iki taraflı yeniden ayarlanmaktır.",
      },
      {
        id: "berry-strategies",
        title: "Berry’s Four Strategies",
        focus: "Asimilasyon, ayrılma, entegrasyon, marjinalleşme",
        summary:
          "Berry’nin bidimensional modeline göre assimilation (asimilasyon), heritage culture’ı bırakıp new society’ye yönelmektir. Separation (ayrılma), heritage culture’ı korurken larger society ile etkileşimi sınırlamaktır. Integration (entegrasyon), hem cultural maintenance hem participation in new society’yi birlikte sürdürür. Marginalization (marjinalleşme) ise iki tarafa da zayıf bağla ya da forced cultural loss ile karakterize olabilir. Lecture ayrıca bu stratejilerin domain-specific olabileceğini söyler; yani kişi dilde assimilation, ailede separation benzeri örüntüler gösterebilir.",
        evidence: [
          "Week#13 slide 21: Berry’s model tablo halinde dört stratejiyi açıklar.",
          "Week#13 slide 25: Integration en çok tercih edilen, marginalization ise en az tercih edilen örüntü olarak sunulur.",
        ],
        terms: [
          "assimilation (asimilasyon)",
          "separation (ayrılma)",
          "integration (entegrasyon)",
          "marginalization (marjinalleşme)",
        ],
        sampleQuestions: [
          "Berry’nin dört acculturation stratejisini karşılaştır.",
          "Integration neden çoğu zaman en uyumlu strateji olarak görülür?",
        ],
        mnemonic:
          "A-S-I-M: Assimilation, Separation, Integration, Marginalization.",
      },
      {
        id: "successful-integration",
        title: "Conditions for Successful Integration",
        focus: "Başarılı entegrasyonun toplumsal koşulları",
        summary:
          "Successful integration (başarılı entegrasyon), sadece göçmenin niyetiyle olmaz. Receiving society (ev sahibi toplum) acceptance, inclusion ve support sağlamalı; discrimination (ayrımcılık) düşük olmalı ve institutions (kurumlar) multilingual education, representation, work inclusion ve health access gibi alanlarda değişmelidir. Lecture’ın 'receiving societies also change' vurgusu ve Berry makalesinin policy önerileri birlikte düşünüldüğünde, integration çift taraflı bir projedir: newcomer kadar host society de uyumlanmalıdır.",
        evidence: [
          "Week#13 slide 15: Receiving societies also change ifadesi okul, işyeri ve şehirlerin dönüşümünü anlatır.",
          "Berry et al. (2006): Governments ve institutions diversity + inclusion yönünde change göstermelidir; integration en faydalı path’tir.",
        ],
        terms: [
          "recipient society (ev sahibi toplum)",
          "institutional change (kurumsal değişim)",
          "discrimination (ayrımcılık)",
        ],
        sampleQuestions: [
          "Successful integration için neden institutional change gerekir?",
        ],
        mnemonic:
          "Entegrasyon bireyin işi kadar sistemin de sınavıdır.",
      },
      {
        id: "identity-adaptation",
        title: "Identity and Adaptation",
        focus: "Kimlik müzakeresi ve psikolojik uyum",
        summary:
          "Acculturation sürecinde identity (kimlik), sabit bir etiket değil; yeniden müzakere edilen bir yapıdır. Lecture, social identity ve belonging sorularını 'Who am I?', 'Where do I belong?' ve 'Which group sees me as one of them?' üzerinden kurar. Bicultural identity bazen compatible, bazen conflicting yaşanabilir; alternating biculturalism (bağlama göre geçiş) ya da blended biculturalism (iki kültürü sentezleme) görülebilir. Bu kimlik örüntüleri psychological adaptation’ı (iyi hissetme) ve sociocultural adaptation’ı (günlük işlev görme) etkiler.",
        evidence: [
          "Week#13 slides 19-20: Social identity, belonging ve bicultural identity anlatılır.",
          "Berry et al. (2006): Psychological adaptation ve sociocultural adaptation ayrı ama ilişkili iki sonuç alanıdır.",
        ],
        terms: [
          "identity (kimlik)",
          "belonging (aidiyet)",
          "psychological adaptation (psikolojik uyum)",
        ],
        sampleQuestions: [
          "Acculturation sürecinde kimlik neden merkezi bir rol oynar?",
        ],
        mnemonic:
          "Yeni yere uyum, eski benliği silmek değil; benliği yeniden düzenlemektir.",
      },
      {
        id: "discrimination-adaptation",
        title: "Discrimination, Stress, and Adaptation",
        focus: "Ayrımcılığın uyumu bozması",
        summary:
          "Acculturation sadece culture learning değildir; everyday racism (gündelik ırkçılık), accent discrimination, suspicion toward religion ve pressure to fit in gibi deneyimler acculturative stress’i artırabilir. Lecture, host-society reception’ın belirleyici olduğunu açıkça söyler. Berry et al. da perceived discrimination’ın poorer adaptation ile güçlü biçimde bağlantılı olduğunu bulur. Özellikle diffuse ya da marginalization’a yakın örüntülerde psychological ve sociocultural outcomes daha kötüleşebilir.",
        evidence: [
          "Week#13 slides 12 ve 27-29: Host-society reception, exclusion, racism ve displacement bağlamı anlatılır.",
          "Berry et al. (2006): Perceived discrimination poorer psychological and sociocultural adaptation ile güçlü biçimde ilişkilidir.",
        ],
        terms: [
          "acculturative stress (kültürleşme stresi)",
          "discrimination (ayrımcılık)",
          "sociocultural adaptation (sosyokültürel uyum)",
        ],
        sampleQuestions: [
          "Acculturative stress ile discrimination arasındaki ilişkiyi açıkla.",
          "Neden adaptation yalnızca bireysel beceri meselesi değildir?",
        ],
        mnemonic:
          "Kapı açık değilse uyum yalnızca çabayla gelmez.",
      },
    ],
  },
  {
    id: "culture-gender",
    code: "F",
    title: "Culture and Gender",
    shortTitle: "Gender",
    orbit: { top: "48%", left: "8%" },
    accent: "#ff5fa2",
    glow: "rgba(255, 95, 162, 0.28)",
    overview:
      "Bu başlık, gender’ın (toplumsal cinsiyetin) biyolojik farklardan ibaret olmadığını; emek dağılımı, duygu normları, cinsellik, stereotype’lar ve tanısal pratiklerle birlikte kültürel olarak üretildiğini vurgular. Week#14 lecture, gender’ı culture, institutions, social norms ve power relations ile birlikte okur.",
    examAngle:
      "Division of labor ile diagnosis konularını bağlamak etkili olur; çünkü toplumsal rol beklentileri hem yükü hem de belirtilerin okunma biçimini etkiler. Güçlü cevap, 'gender differences are often socially organized, not purely biological' fikrini örneklerle gösterir.",
    memoryHook:
      "F = Family, Feeling, Framing: ev içi iş bölümü, duygu ifadesi ve toplumsal çerçeve.",
    sources: [
      "PSYC 3002_Week#13_1305_Lecture Slides.pdf",
      "Gong et al._2018_Gender differences.pdf",
      "Lomazzi_et_al_2024_-Gender_Role_Attitudes_in_the.pdf",
    ],
    subtopics: [
      {
        id: "division-of-labor",
        title: "Division of Labor",
        focus: "İş bölümü ve toplumsal cinsiyet",
        summary:
          "Division of labor (iş bölümü), paid work ile unpaid care and household work’ün (ücretli iş ile ücretsiz bakım ve ev içi emeğin) nasıl dağıldığını gösterir. Lecture, Eagly’nin Social Role Theory’sini kullanarak gender differences’in sıklıkla provider, protector, leader ve caregiver beklentilerinden üretildiğini anlatır. Toplum erkekleri breadwinner, kadınları caregiver olarak konumlandırdığında çocukluktan itibaren farklı beceriler, sorumluluklar ve davranış normları öğrenilir; bu da work, stress, leisure ve family power üzerinde etkili olur.",
        evidence: [
          "Week#14 slides 18 ve 22-24: Social Role Theory ve division of labor’ın kariyer, finansal bağımsızlık, stres ve aile gücüne etkisi anlatılır.",
          "Week#14 slide 34: Division of labor unpaid care work ile power ilişkisini bağlar.",
        ],
        terms: [
          "division of labor (iş bölümü)",
          "care work (bakım emeği)",
          "gender roles (toplumsal cinsiyet rolleri)",
        ],
        sampleQuestions: [
          "Division of labor kültürel cinsiyet eşitsizliklerini nasıl yeniden üretir?",
        ],
        mnemonic:
          "Ev içi görünmeyen emek, kültürel eşitsizliğin sessiz motorudur.",
      },
      {
        id: "unpaid-work",
        title: "Unpaid Household and Care Work",
        focus: "Görünmeyen emeğin sonuçları",
        summary:
          "Unpaid household and care work (ücretsiz ev ve bakım emeği), çoğu kültürde doğal kadın görevi gibi sunulabilir; oysa zaman, enerji ve ekonomik sonuçları olan gerçek bir emektir. Lecture, women’in birçok toplumda daha çok housework yaptığına, care work’ün undervalued kaldığına ve public/private roles’un eşit dağılmadığına dikkat çeker. Bu görünmez emek leisure time’ı, mental health’i ve economic independence’ı doğrudan etkiler.",
        evidence: [
          "Week#14 slides 22-24: Women do more unpaid household work vurgusu ve labor force participation gap/wage gap ayrımı verilir.",
        ],
        terms: [
          "unpaid work (ücretsiz emek)",
          "household labor (ev içi emek)",
          "invisible labor (görünmez emek)",
        ],
        sampleQuestions: [
          "Unpaid household work neden sadece aile içi mesele değil, kültürel bir psikoloji konusudur?",
        ],
        mnemonic:
          "Ücret almayan emek, değersiz emek değildir.",
      },
      {
        id: "gender-sexuality",
        title: "Gender and Sexuality",
        focus: "Kimlik ve normların kültürel örgütlenmesi",
        summary:
          "Gender and sexuality (toplumsal cinsiyet ve cinsellik), culture’ın hangi kimlikleri ve davranışları respectable, shameful ya da deviant saydığını gösterir. Lecture, chastity, homosexuality, honor ve sexual double standards üzerinden bu alanın family expectations, religion, morality ve hierarchy ile örüldüğünü anlatır. Aynı cinsel davranış bir bağlamda bireysel tercih, başka bağlamda family honor’a tehdit olarak okunabilir; bu da yaptırımları ve görünürlüğü belirler.",
        evidence: [
          "Week#14 slides 19-21: Chastity, homosexuality, honor ve FGM gibi örnekler kültür-siyaset-ahlak bağlantısıyla anlatılır.",
          "Week#14 slide 7: High masculinity cultures’ta stronger sexual double standards görülebilir.",
        ],
        terms: [
          "sexuality (cinsellik)",
          "gender identity (toplumsal cinsiyet kimliği)",
          "normativity (normatiflik)",
        ],
        sampleQuestions: [
          "Culture gender and sexuality alanında görünürlük ve dışlanmayı nasıl etkiler?",
        ],
        mnemonic:
          "Kimliğin kabulü, sadece bireyin cesareti değil toplumun sınırlarıyla ilgilidir.",
      },
      {
        id: "gender-emotion",
        title: "Gender and Emotional Expression",
        focus: "Duyguların cinsiyetlenmesi",
        summary:
          "Toplumsal cinsiyet normları, kimlerin hangi duyguları ifade etmesinin uygun olduğunu belirler. Gong et al. makalesi, gender differences in emotion’ın culturally universal olmadığını gösterir: Chinese women hem positive hem negative pictures için Chinese men’den daha yüksek emotional intensity bildirirken, German women negative duygularda daha yüksek ama positive duygularda daha düşük yoğunluk bildirmiştir. Bu da 'women are more emotional' kalıbının sabit bir biyolojik gerçek değil; culture, age ve norm tightness tarafından şekillenen bir sosyal beklenti olduğunu gösterir.",
        evidence: [
          "Week#14 slide 31: Gong et al. bulguları lecture içinde özetlenir.",
          "Gong et al. (2018): Gender differences in emotion culture and age tarafından modere edilir; Chinese sample’ta norm-consistent pattern daha güçlüdür.",
        ],
        terms: [
          "emotional expression (duygusal ifade)",
          "gender norms (toplumsal cinsiyet normları)",
          "emotional double standard (duygusal çifte standart)",
        ],
        sampleQuestions: [
          "Gender norms duygusal ifade üzerinde nasıl çifte standart yaratabilir?",
        ],
        mnemonic:
          "Aynı duygu, farklı bedende farklı anlam taşır.",
      },
      {
        id: "gender-diagnosis",
        title: "Gender and Mental Health Diagnosis",
        focus: "Tanıda cinsiyet beklentilerinin rolü",
        summary:
          "Gender norms, klinisyenlerin ve toplumun semptomları nasıl okuduğunu etkileyebilir. Lecture, gender conformity’nin mental health üzerindeki yükünü ve özellikle inequality yüksek bağlamlarda norm dışına çıkan kişilerin daha çok stress yaşayabildiğini vurgular. ADHD gender gap örneği de aynı davranış örüntülerinin girls ve boys için farklı eşiklerle yorumlanabileceğini ima eder. Yani diagnosis yalnızca semptom sayımı değil; cultural expectations about obedience, activity, care and emotionality ile de ilgilidir.",
        evidence: [
          "Week#14 slides 27-29: Gender conformity and mental health, ADHD gender gap ve context sensitivity vurgulanır.",
          "Week#14 slide 34: Cross-cultural psychology, kimin punished or expected olduğunu sormayı önerir.",
        ],
        terms: [
          "diagnostic bias (tanısal yanlılık)",
          "gender expectations (cinsiyet beklentileri)",
          "symptom interpretation (semptom yorumu)",
        ],
        sampleQuestions: [
          "Toplumsal cinsiyet normları mental health diagnosis üzerinde nasıl yanlılık üretir?",
          "Aynı semptom neden farklı cinsiyetlerde farklı biçimde yorumlanabilir?",
        ],
        mnemonic:
          "Semptom değişmeden etiket değişebilir; arada normlar vardır.",
      },
      {
        id: "gender-role-attitudes",
        title: "Gender Role Attitudes Across Cultures",
        focus: "Toplumsal cinsiyet tutumlarının kültürel değerlerle ilişkisi",
        summary:
          "Gender role attitudes (toplumsal cinsiyet rolü tutumları), men and women’ın family, work ve society içinde ne yapması gerektiğine dair inançlardır. Lecture ve Lomazzi & Seddig makalesi, bu tutumların sadece bireysel opinion olmadığını; broader cultural values tarafından şekillendiğini vurgular. Traditional attitudes, men as breadwinners ve women as caregivers ayrımını desteklerken; egalitarian attitudes daha esnek ve eşit rolleri destekler. Cross-nationally, hierarchy ve embeddedness güçlü olan bağlamlarda daha traditional attitudes, equality ve individual welfare vurgusu güçlü bağlamlarda ise daha egalitarian attitudes görülür.",
        evidence: [
          "Week#14 slides 26 ve 33: Traditional vs egalitarian gender role ideology ve ülke örnekleri verilir.",
          "Lomazzi & Seddig (2020): Traditional gender role attitudes hierarchy/embeddedness ile; progressive views egalitarianism ile ilişkilidir.",
        ],
        terms: [
          "gender role attitudes (toplumsal cinsiyet rolü tutumları)",
          "egalitarian (eşitlikçi)",
          "traditional gender ideology (geleneksel toplumsal cinsiyet ideolojisi)",
        ],
        sampleQuestions: [
          "Gender role attitudes neden sadece kişisel görüş değil, kültürel değer meselesidir?",
          "Lomazzi & Seddig çalışması gender ideology’yi kültürel değerlerle nasıl ilişkilendirir?",
        ],
        mnemonic:
          "Roller evde başlar ama kültürel değerlerle meşrulaşır.",
      },
    ],
  },
  {
    id: "culture-organizations",
    code: "G",
    title: "Culture and Organizations",
    shortTitle: "Organizations",
    orbit: { top: "16%", left: "18%" },
    accent: "#2dbb6c",
    glow: "rgba(45, 187, 108, 0.28)",
    overview:
      "Bu tema, iş yerlerinde culture’ın yönetim, kalite anlayışı ve liderlik tarzı üzerindeki etkisini inceler. G için klasörde doğrudan lecture deck bulunmadığı için içerik mevcut yerel kaynak olan Klein, Wallis ve Cooke (2013) ile senin verdiğin sınav başlıklarına dayalı biçimde yapılandırıldı; omurga yine Hofstede’s dimensions (Hofstede boyutları), managerial behavior ve leadership styles etrafında kuruldu.",
    examAngle:
      "Boyutları ezberden yazmak yerine, bunların managerial behavior ve leadership styles’a nasıl dönüştüğünü göstermek daha güçlü cevap verir. Culture’ın organization’da yalnızca 'değerler' değil; normlar, coordination ve quality outcomes ürettiğini bağlamak önemli.",
    memoryHook:
      "G = Group goals, Governance, Guidance: ekip hedefleri, yönetim tarzı ve liderlik yönlendirmesi.",
    sources: [
      "KleinWallisCooke-OCIandQuality2013.pdf",
      "David Matsumoto, Linda Juang, Hyisung C. Hwang - Culture and Psychology-Cengage Learning (2022).pdf",
      "John W. Berry... Cross-Cultural Psychology_ Research and Applications...pdf",
    ],
    subtopics: [
      {
        id: "hofstede-dimensions",
        title: "Hofstede’s Dimensions in Organizations",
        focus: "Örgütsel kültür analizinde temel boyutlar",
        summary:
          "Hofstede’s dimensions (Hofstede boyutları) power distance (güç mesafesi), individualism-collectivism (bireycilik-kolektivizm), uncertainty avoidance (belirsizlikten kaçınma) ve masculinity-femininity gibi eksenlerle work settings’i anlamaya yardım eder. Bu çerçeve, employees’ın authority’ye nasıl yaklaştığını, feedback ve participation beklentilerini, conflict management tarzlarını ve managerial behavior’ı yorumlamak için kullanılır. Yani aynı yönetici davranışı, farklı kültürel boyutlarda 'profesyonel', 'sert', 'katılımcı' ya da 'yetersiz' diye okunabilir.",
        evidence: [
          "Bu alt başlık, G konusu için kullanıcı tarafından verilen sınav çerçevesi üzerine kuruldu; klasörde doğrudan organization lecture deck bulunmuyor.",
        ],
        terms: [
          "power distance (güç mesafesi)",
          "uncertainty avoidance (belirsizlikten kaçınma)",
          "individualism (bireycilik)",
        ],
        sampleQuestions: [
          "Hofstede boyutları örgüt içi davranışları nasıl açıklayabilir?",
        ],
        mnemonic:
          "Örgütün iklimini anlamak için güç, birey ve belirsizlik eksenlerine bak.",
      },
      {
        id: "managerial-behavior",
        title: "Managerial Behavior Across Cultures",
        focus: "Yöneticilik davranışının kültüre göre değişmesi",
        summary:
          "Managerial behavior (yönetici davranışı), evrensel tek bir tarzdan oluşmaz. Bazı bağlamlarda net hierarchy ve directive communication güven verirken, başka bağlamlarda employee participation ve consultative decision-making daha etkili görülür. Bu yüzden management effectiveness, yalnızca yöneticinin özelliklerinden değil; davranışının local norms ve expectations ile ne kadar uyumlu olduğundan etkilenir.",
        evidence: [
          "Klein et al. (2013): Leadership behavior organizational culture ile sistematik biçimde ilişkilidir ve effectiveness üzerinde dolaylı etki yaratır.",
        ],
        terms: [
          "managerial behavior (yönetici davranışı)",
          "hierarchy (hiyerarşi)",
          "participation (katılım)",
        ],
        sampleQuestions: [
          "Managerial behavior kültürler arasında neden tek tip olamaz?",
        ],
        mnemonic:
          "İyi yönetici davranışı bağlamdan bağımsız bir şablon değildir.",
      },
      {
        id: "leadership-styles",
        title: "Leadership Styles",
        focus: "Nurturant-task, participative, paternalistic leadership",
        summary:
          "Nurturant-task leadership (besleyici-görev odaklı liderlik), ilişkiyi korurken performance ve task completion’ı sürdürmeye çalışır. Participative leadership (katılımcı liderlik), employee voice, joint decision-making ve ownership üretir. Paternalistic leadership (babacı liderlik) ise protection, care ve authority’yi birlikte taşır; bazı kültürlerde güven verici, bazılarında fazla kontrolcü görülebilir. G başlığında önemli olan, bu stillerin 'iyi-kötü' diye mutlak değil; kültürel beklentilere göre uyumlu ya da uyumsuz olabileceğini görmektir.",
        evidence: [
          "Bu alt başlık kullanıcı tarafından verilen G sınav başlıklarına dayalıdır; yerel article leadership-culture linkini destekler ama bu üç stilin tamamını ayrı ayrı incelemez.",
        ],
        terms: [
          "nurturant-task leadership (besleyici-görev odaklı liderlik)",
          "participative leadership (katılımcı liderlik)",
          "paternalistic leadership (babacı liderlik)",
        ],
        sampleQuestions: [
          "Üç liderlik stilini karşılaştır ve kültürel uygunluk açısından değerlendir.",
          "Paternalistic leadership hangi bağlamlarda olumlu ya da sorunlu görülebilir?",
        ],
        mnemonic:
          "Besle, kat, koru-kontrol et: üç liderlik mantığı.",
      },
      {
        id: "quality-culture",
        title: "Organizational Culture and Quality",
        focus: "Kalite ile kültür arasındaki bağ",
        summary:
          "Organizational culture (örgüt kültürü), quality standards’ın kağıtta mı kaldığını yoksa daily routines’e mi dönüştüğünü belirler. Klein et al. makalesi, constructive cultural norms’un organizational-level quality ile pozitif; defensive norms’un ise negatif ilişkili olduğunu gösterir. Liderlik davranışı constructive norms’u güçlendirirse teamwork, problem solving ve customer focus artabilir; korku, agresif savunuculuk ya da pasif uyum baskınsa hizmet ve ürün kalitesi zarar görebilir.",
        evidence: [
          "Klein et al. (2013): Constructive culture quality of service ile pozitif, defensive cultures negatif ilişkilidir.",
          "Klein et al. (2013): Interaction facilitation, task facilitation ve goal emphasis constructive culture ile ilişkilidir.",
        ],
        terms: [
          "organizational culture (örgüt kültürü)",
          "quality climate (kalite iklimi)",
          "accountability (hesap verebilirlik)",
        ],
        sampleQuestions: [
          "Örgüt kültürü kalite sonuçlarını hangi mekanizmalarla etkiler?",
        ],
        mnemonic:
          "Kalite prosedürde değil, günlük kültürde yaşar.",
      },
      {
        id: "leadership-culture-link",
        title: "Leadership-Culture-Effectiveness Link",
        focus: "Liderliğin kültür üzerinden performansa etkisi",
        summary:
          "Klein, Wallis ve Cooke çalışmasının temel katkısı, leadership styles’ın firm effectiveness’ı doğrudan değil çoğunlukla culture üzerinden etkileyebildiğini göstermesidir. Interaction facilitation, task facilitation ve goal emphasis gibi leadership behaviors constructive culture ile ilişkili bulunmuştur. Bu mantık cross-cultural psychology açısından önemlidir çünkü leadership bir teknikler listesi değil; norm üreten bir sosyal süreçtir. Lider neyi ödüllendirir, neyi tolere eder ve insanları nasıl koordine eder soruları culture’ı günlük olarak üretir.",
        evidence: [
          "Klein et al. (2013): Leadership styles culture type ile, culture type ise firm effectiveness ile ilişkilidir.",
        ],
        terms: [
          "leadership styles (liderlik stilleri)",
          "constructive culture (yapıcı kültür)",
          "firm effectiveness (örgütsel etkililik)",
        ],
        sampleQuestions: [
          "Klein et al. çalışması leadership ile organizational effectiveness arasındaki ilişkiyi nasıl kurar?",
          "Neden liderlik style’ı organization culture üzerinden etkili olabilir?",
        ],
        mnemonic:
          "Lider davranışı norm üretir, normlar da sonucu şekillendirir.",
      },
    ],
  },
];

export const conceptCards: ConceptCard[] = topicNodes.flatMap((topic) =>
  topic.subtopics.map((subtopic) => ({
    id: subtopic.id,
    topicId: topic.id,
    topicCode: topic.code,
    topicTitle: topic.title,
    topicAccent: topic.accent,
    title: subtopic.title,
    focus: subtopic.focus,
    summary: subtopic.summary,
    terms: subtopic.terms,
    sampleQuestions: subtopic.sampleQuestions,
    mnemonic: subtopic.mnemonic,
    evidence: subtopic.evidence,
  })),
);

export const comparisonSets: ComparisonSet[] = [
  {
    id: "analytic-holistic",
    topicId: "culture-cognition-perception",
    topicCode: "A",
    topicTitle: "Culture, Cognition, and Perception",
    topicAccent: "#ff7a59",
    title: "Analytic vs. Holistic Cognition",
    left: {
      label: "Analytic Cognition",
      gist: "Nesneye, özelliğe, kategoriye ve lineer nedenselliğe odaklanır.",
      keywords: ["object-focused", "rules", "categories", "single cause"],
    },
    right: {
      label: "Holistic Cognition",
      gist: "Bağlama, ilişkilere, çoklu etkilere ve değişime odaklanır.",
      keywords: ["context-focused", "relations", "field", "change"],
    },
    bridge:
      "İkisi de dünyayı anlamaya çalışır ama biri nesneyi ayırır, diğeri resmi birlikte okur.",
    examTrigger:
      "Dikkat, attribution, categorization ve memory sorularında bu ayrım çoğu zaman arka plandaki ana çerçevedir.",
    mnemonic: "Analytic ayırır, holistic bağlar.",
  },
  {
    id: "taxonomic-relational",
    topicId: "culture-cognition-perception",
    topicCode: "A",
    topicTitle: "Culture, Cognition, and Perception",
    topicAccent: "#ff7a59",
    title: "Taxonomic vs. Relational Categorization",
    left: {
      label: "Taxonomic",
      gist: "Benzer kategori üyeliğine göre gruplayarak sınıflandırır.",
      keywords: ["same class", "shared feature", "animal-animal", "rule"],
    },
    right: {
      label: "Relational",
      gist: "Öğeler arasındaki işlevsel veya bağlamsal ilişkiye göre gruplayarak sınıflandırır.",
      keywords: ["functional tie", "cow-grass", "interaction", "context"],
    },
    bridge:
      "İkisi de sınıflandırma yapar; fark, benzerlik mi yoksa ilişki mi temel alınır sorusundadır.",
    examTrigger:
      "Cow-chicken-grass örneği gelirse anahtar soru: kategori üyeliği mi, ilişki mi?",
    mnemonic: "Taxonomic tür sorar, relational bağ sorar.",
  },
  {
    id: "self-other-memory",
    topicId: "culture-cognition-perception",
    topicCode: "A",
    topicTitle: "Culture, Cognition, and Perception",
    topicAccent: "#ff7a59",
    title: "Self-Focused vs. Other-Focused Memory",
    left: {
      label: "Self-Focused Memory",
      gist: "Kişinin kendi deneyimi, benzersizliği ve kişisel anlamı daha belirgindir.",
      keywords: ["independent self", "unique events", "self-enhancement", "personal recall"],
    },
    right: {
      label: "Other-Focused Memory",
      gist: "Roller, ilişkiler ve sosyal anlam daha belirgindir.",
      keywords: ["relationships", "roles", "social meaning", "interdependent self"],
    },
    bridge:
      "Bellek sadece kayıt değildir; benlik anlayışının neyi öne çıkaracağını da yansıtır.",
    examTrigger:
      "Culture and memory sorularında bellek farkını mutlaka benlik anlayışıyla bağla.",
    mnemonic: "Benlik değişirse bellek filtresi değişir.",
  },
  {
    id: "display-rules-expression",
    topicId: "culture-emotion",
    topicCode: "B",
    topicTitle: "Culture and Emotion",
    topicAccent: "#f2b134",
    title: "Feeling vs. Display Rules",
    left: {
      label: "Feeling",
      gist: "Duygunun öznel ve fizyolojik yaşantı kısmıdır.",
      keywords: ["internal state", "subjective", "physiology", "experience"],
    },
    right: {
      label: "Display Rules",
      gist: "Duygunun sosyal olarak nasıl, ne kadar ve kimin yanında gösterileceğini düzenler.",
      keywords: ["expression norms", "amplify", "suppress", "social audience"],
    },
    bridge:
      "İnsan bir duyguyu hissedebilir ama kültür o duygunun görünür yüzünü farklı biçimde düzenler.",
    examTrigger:
      "Sınavda evrensel emotion kapasitesi ile cultural difference birlikte sorulursa bu ayrım çok iş görür.",
    mnemonic: "Kalp hisseder, kültür gösterir.",
  },
  {
    id: "conformity-compliance-obedience",
    topicId: "culture-social-behavior",
    topicCode: "C",
    topicTitle: "Culture and Social Behavior",
    topicAccent: "#5f8df7",
    title: "Conformity vs. Compliance vs. Obedience",
    left: {
      label: "Conformity",
      gist: "Grubun normuna uyum sağlamak için davranışı değiştirmedir.",
      keywords: ["group norm", "fit in", "peer pressure", "implicit pressure"],
    },
    right: {
      label: "Compliance / Obedience",
      gist: "Compliance bir isteğe uyma, obedience ise otorite emrine boyun eğmedir.",
      keywords: ["request", "authority", "explicit demand", "power hierarchy"],
    },
    bridge:
      "Üçü de sosyal etkiye girer ama baskının kaynağı farklıdır: grup normu, istek ya da otorite.",
    examTrigger:
      "Bu üçlü en çok karışan kavram setlerinden biridir; cevapta baskının kimden geldiğini belirt.",
    mnemonic: "Norm = conformity, request = compliance, authority = obedience.",
  },
  {
    id: "disease-illness-sickness",
    topicId: "culture-health-mental-health",
    topicCode: "D",
    topicTitle: "Culture, Health, and Mental Health",
    topicAccent: "#39b58f",
    title: "Disease vs. Illness vs. Sickness",
    left: {
      label: "Disease / Illness",
      gist: "Disease biyomedikal bozukluğu, illness kişinin yaşadığı öznel rahatsızlık deneyimini anlatır.",
      keywords: ["pathology", "biology", "subjective suffering", "symptom experience"],
    },
    right: {
      label: "Sickness",
      gist: "Toplumun o duruma verdiği sosyal anlamı ve hasta rolünü anlatır.",
      keywords: ["social label", "role", "cultural meaning", "public response"],
    },
    bridge:
      "Sağlık sadece bedensel bozukluk değil; öznel deneyim ve toplumsal yorum da işin içindedir.",
    examTrigger:
      "Biopsychosocial model sorularında bu üçlü sağlık anlayışının neden kültürle genişlediğini gösterir.",
    mnemonic: "Disease bedende, illness kişide, sickness toplumda görünür.",
  },
  {
    id: "assimilation-integration",
    topicId: "culture-acculturation",
    topicCode: "E",
    topicTitle: "Culture and Acculturation",
    topicAccent: "#c55cff",
    title: "Assimilation vs. Integration",
    left: {
      label: "Assimilation",
      gist: "Kişi kendi heritage culture bağını zayıflatıp receiving culture içine karışır.",
      keywords: ["drop origin", "join host", "single orientation", "cultural replacement"],
    },
    right: {
      label: "Integration",
      gist: "Kişi hem heritage culture ile bağını korur hem de yeni toplumla ilişki kurar.",
      keywords: ["dual engagement", "maintain origin", "participate host", "bicultural"],
    },
    bridge:
      "İkisi de yeni topluma uyumla ilgilidir ama biri tek yönlü erime, diğeri çift yönlü bağ kurmadır.",
    examTrigger:
      "Berry sorularında en kritik fark: kendi kültürü korunuyor mu, yeni toplumla temas var mı?",
    mnemonic: "Assimilation siler, integration birleştirir.",
  },
  {
    id: "sex-gender",
    topicId: "culture-gender",
    topicCode: "F",
    topicTitle: "Culture and Gender",
    topicAccent: "#e85d75",
    title: "Sex vs. Gender",
    left: {
      label: "Sex",
      gist: "Biyolojik özellikler, anatomy ve physiology boyutuyla ilgilidir.",
      keywords: ["biology", "anatomy", "chromosomes", "physiology"],
    },
    right: {
      label: "Gender",
      gist: "Toplumsal roller, beklentiler, kimlik ve kültürel anlam boyutuyla ilgilidir.",
      keywords: ["roles", "identity", "expectations", "social meaning"],
    },
    bridge:
      "İkisi bağlantılı olabilir ama aynı şey değildir; kültürel analiz daha çok gender düzenine bakar.",
    examTrigger:
      "Division of labor, emotional expression ve diagnosis bias sorularında biyoloji ile kültürel rolü ayırmak gerekir.",
    mnemonic: "Sex beden, gender düzen.",
  },
  {
    id: "participative-paternalistic",
    topicId: "culture-organizations",
    topicCode: "G",
    topicTitle: "Culture and Organizations",
    topicAccent: "#7d6ef2",
    title: "Participative vs. Paternalistic Leadership",
    left: {
      label: "Participative Leadership",
      gist: "Karar sürecine çalışanları dahil eden ve fikir paylaşımını teşvik eden liderliktir.",
      keywords: ["shared input", "voice", "involvement", "consultation"],
    },
    right: {
      label: "Paternalistic Leadership",
      gist: "Koruyucu ama hiyerarşik bir liderliktir; lider rehberlik eder ve karşılığında sadakat bekler.",
      keywords: ["authority", "care", "hierarchy", "loyalty"],
    },
    bridge:
      "İkisi de etkili olabilir ama kültürel beklenti, otorite algısı ve ilişki normları hangi stilin uyumlu görüneceğini değiştirir.",
    examTrigger:
      "Leadership style sorularında kültürel uyum ve çalışan beklentisi birlikte açıklanmalıdır.",
    mnemonic: "Participative paylaşır, paternalistic korur ve yönetir.",
  },
];

export const clozeCards: ClozeCard[] = [
  {
    id: "cloze-analytic",
    topicId: "culture-cognition-perception",
    topicCode: "A",
    topicTitle: "Culture, Cognition, and Perception",
    topicAccent: "#ff7a59",
    prompt:
      "Object-focused attention ve tekil neden arayışı daha çok ______ cognition ile ilişkilidir.",
    answer: "analytic",
    options: ["analytic", "holistic", "integration", "display"],
    explanation:
      "Analytic cognition nesneye, özelliğe ve lineer nedenselliğe odaklanır.",
    hint: "Nesneyi ayıran düşünme tarzını hatırla.",
  },
  {
    id: "cloze-holistic",
    topicId: "culture-cognition-perception",
    topicCode: "A",
    topicTitle: "Culture, Cognition, and Perception",
    topicAccent: "#ff7a59",
    prompt:
      "İlişkiler, bağlam ve değişim vurgusu daha çok ______ cognition ile ilişkilidir.",
    answer: "holistic",
    options: ["holistic", "analytic", "obedience", "gender"],
    explanation:
      "Holistic cognition alanı, ilişkileri ve çoklu etkiyi birlikte okur.",
    hint: "Resmi birlikte gören yaklaşımı düşün.",
  },
  {
    id: "cloze-context-focused",
    topicId: "culture-cognition-perception",
    topicCode: "A",
    topicTitle: "Culture, Cognition, and Perception",
    topicAccent: "#ff7a59",
    prompt:
      "Bağlama odaklanan dikkat tarzına ______-focused attention denir.",
    answer: "context",
    options: ["context", "object", "display", "social"],
    explanation:
      "Context-focused attention, alanı ve ilişkileri birlikte fark etmeye eğilimlidir.",
    hint: "Nesne değil çevre vurgusu var.",
  },
  {
    id: "cloze-object-focused",
    topicId: "culture-cognition-perception",
    topicCode: "A",
    topicTitle: "Culture, Cognition, and Perception",
    topicAccent: "#ff7a59",
    prompt:
      "Salient object üzerine yoğunlaşan dikkat tarzına ______-focused attention denir.",
    answer: "object",
    options: ["object", "context", "dialectical", "integration"],
    explanation:
      "Object-focused attention öne çıkan nesneyi geri plandan ayırarak işler.",
    hint: "Odak doğrudan nesnenin kendisinde.",
  },
  {
    id: "cloze-taxonomic",
    topicId: "culture-cognition-perception",
    topicCode: "A",
    topicTitle: "Culture, Cognition, and Perception",
    topicAccent: "#ff7a59",
    prompt:
      "Aynı kategori üyeliğine göre sınıflandırma yapmaya ______ categorization denir.",
    answer: "taxonomic",
    options: ["taxonomic", "relational", "dialectical", "other-focused"],
    explanation:
      "Taxonomic categorization, ortak sınıf veya ortak özellik üzerinden gruplar.",
    hint: "Kural ve kategori mantığını düşün.",
  },
  {
    id: "cloze-relational",
    topicId: "culture-cognition-perception",
    topicCode: "A",
    topicTitle: "Culture, Cognition, and Perception",
    topicAccent: "#ff7a59",
    prompt:
      "Öğeler arasındaki işleve veya bağa göre sınıflandırma yapmaya ______ categorization denir.",
    answer: "relational",
    options: ["relational", "taxonomic", "analytic", "independent"],
    explanation:
      "Relational categorization, benzerlikten çok öğeler arası bağı merkeze alır.",
    hint: "İnek otu yer tipi bağlantı.",
  },
  {
    id: "cloze-linguistic-relativity",
    topicId: "culture-cognition-perception",
    topicCode: "A",
    topicTitle: "Culture, Cognition, and Perception",
    topicAccent: "#ff7a59",
    prompt:
      "Dilin düşünceyi tamamen belirlemese de yönlendirebildiğini savunan yaklaşıma linguistic ______ denir.",
    answer: "relativity",
    options: ["relativity", "suppression", "integration", "compliance"],
    explanation:
      "Linguistic relativity, dilin bazı ayrımları daha görünür kılabildiğini söyler.",
    hint: "Sapir-Whorf hattını hatırla.",
  },
  {
    id: "cloze-self-focused-memory",
    topicId: "culture-cognition-perception",
    topicCode: "A",
    topicTitle: "Culture, Cognition, and Perception",
    topicAccent: "#ff7a59",
    prompt:
      "Benlik, benzersizlik ve kişisel deneyim vurgulu bellek biçimine ______-focused memory denir.",
    answer: "self",
    options: ["self", "other", "social", "host"],
    explanation:
      "Self-focused memory, independent self ile daha uyumlu bir bellek örüntüsüdür.",
    hint: "Odak kişinin kendisinde.",
  },
  {
    id: "cloze-other-focused-memory",
    topicId: "culture-cognition-perception",
    topicCode: "A",
    topicTitle: "Culture, Cognition, and Perception",
    topicAccent: "#ff7a59",
    prompt:
      "Roller, ilişkiler ve sosyal anlamı öne çıkaran bellek biçimine ______-focused memory denir.",
    answer: "other",
    options: ["other", "self", "analytic", "dispositional"],
    explanation:
      "Other-focused memory daha ilişkisel ve sosyal anlamlı olayları öne çıkarır.",
    hint: "Ben değil başkaları ve ilişkiler.",
  },
  {
    id: "cloze-dialectical",
    topicId: "culture-cognition-perception",
    topicCode: "A",
    topicTitle: "Culture, Cognition, and Perception",
    topicAccent: "#ff7a59",
    prompt:
      "Çelişkilerin birlikte var olabileceğini kabul eden düşünme tarzına ______ thinking denir.",
    answer: "dialectical",
    options: ["dialectical", "taxonomic", "conformity", "reappraisal"],
    explanation:
      "Dialectical thinking orta yol, değişim ve çelişki toleransını vurgular.",
    hint: "Ya o ya bu yerine ikisi de olabilir mantığı.",
  },
  {
    id: "cloze-attribution",
    topicId: "culture-cognition-perception",
    topicCode: "A",
    topicTitle: "Culture, Cognition, and Perception",
    topicAccent: "#ff7a59",
    prompt:
      "Davranışın nedenini kişiye ya da duruma bağlama sürecine ______ denir.",
    answer: "attribution",
    options: ["attribution", "somatization", "acculturation", "display"],
    explanation:
      "Attribution, dikkat örüntüleriyle birlikte kişiyi mi bağlamı mı öne çıkaracağını etkiler.",
    hint: "Neden açıklaması yapıyorsun.",
  },
  {
    id: "cloze-display-rules",
    topicId: "culture-emotion",
    topicCode: "B",
    topicTitle: "Culture and Emotion",
    topicAccent: "#f2b134",
    prompt:
      "Duygunun kimlerin yanında ne kadar gösterileceğini düzenleyen kültürel kurallara ______ rules denir.",
    answer: "display",
    options: ["display", "memory", "paternalistic", "taxonomic"],
    explanation:
      "Display rules, emotion ifadesinin sosyal görünür kısmını düzenler.",
    hint: "Duygunun dışa gösterilme kuralları.",
  },
  {
    id: "cloze-biopsychosocial",
    topicId: "culture-emotion",
    topicCode: "B",
    topicTitle: "Culture and Emotion",
    topicAccent: "#f2b134",
    prompt:
      "Duyguyu beden, zihin ve sosyal bağlamla birlikte açıklayan modele ______ model denir.",
    answer: "biopsychosocial",
    options: ["biopsychosocial", "taxonomic", "paternalistic", "dialectical"],
    explanation:
      "Biopsychosocial model, emotion'ı çok katmanlı ve işlevsel bir tepki olarak okur.",
    hint: "Bio + psycho + social birleşimi.",
  },
  {
    id: "cloze-appraisal",
    topicId: "culture-emotion",
    topicCode: "B",
    topicTitle: "Culture and Emotion",
    topicAccent: "#f2b134",
    prompt:
      "Bir olayın bizim için ne anlama geldiğini değerlendirip duyguya yön veren sürece ______ denir.",
    answer: "appraisal",
    options: ["appraisal", "obedience", "illness", "integration"],
    explanation:
      "Appraisal, emotion'ın nasıl oluşacağını etkileyen yorumlama basamağıdır.",
    hint: "Olayı zihinsel olarak değerlendirmek.",
  },
  {
    id: "cloze-suppression",
    topicId: "culture-emotion",
    topicCode: "B",
    topicTitle: "Culture and Emotion",
    topicAccent: "#f2b134",
    prompt:
      "Duyguyu ifade etmemek ya da görünür kısmını bastırmak için kullanılan stratejiye expressive ______ denir.",
    answer: "suppression",
    options: ["suppression", "savouring", "relativity", "sickness"],
    explanation:
      "Suppression, display rules bağlamında duygu görünürlüğünü azaltabilir.",
    hint: "Bastırma stratejisi.",
  },
  {
    id: "cloze-reappraisal",
    topicId: "culture-emotion",
    topicCode: "B",
    topicTitle: "Culture and Emotion",
    topicAccent: "#f2b134",
    prompt:
      "Bir durumu yeniden yorumlayarak duyguyu düzenleme stratejisine ______ denir.",
    answer: "reappraisal",
    options: ["reappraisal", "rumination", "obedience", "marginalization"],
    explanation:
      "Reappraisal, olayı farklı çerçeveleyerek emotion regulation sağlar.",
    hint: "Yeniden değerlendirme.",
  },
  {
    id: "cloze-rumination",
    topicId: "culture-emotion",
    topicCode: "B",
    topicTitle: "Culture and Emotion",
    topicAccent: "#f2b134",
    prompt:
      "Olumsuz duyguyu tekrar tekrar zihinde döndürmeye ______ denir.",
    answer: "rumination",
    options: ["rumination", "reappraisal", "participative", "taxonomic"],
    explanation:
      "Rumination genelde daha kötü mental health sonuçlarıyla ilişkilendirilir.",
    hint: "Geviş getirmek gibi aynı düşünceyi tekrar etmek.",
  },
  {
    id: "cloze-savouring",
    topicId: "culture-emotion",
    topicCode: "B",
    topicTitle: "Culture and Emotion",
    topicAccent: "#f2b134",
    prompt:
      "Olumlu duyguyu uzatıp tadını çıkarma stratejisine ______ denir.",
    answer: "savouring",
    options: ["savouring", "suppression", "separation", "illness"],
    explanation:
      "Savouring, pozitif emotion regulation stratejilerinden biridir.",
    hint: "Olumlu duygunun tadını çıkarma.",
  },
  {
    id: "cloze-grief",
    topicId: "culture-emotion",
    topicCode: "B",
    topicTitle: "Culture and Emotion",
    topicAccent: "#f2b134",
    prompt:
      "Kayıp sonrası yas ve derin duygusal tepkiyi anlatan kavram ______ olarak adlandırılır.",
    answer: "grief",
    options: ["grief", "display", "integration", "field"],
    explanation:
      "Grief ve mourning kültüre göre farklı ritüel ve ifade kurallarıyla yaşanabilir.",
    hint: "Yas duygusu.",
  },
  {
    id: "cloze-mourning",
    topicId: "culture-emotion",
    topicCode: "B",
    topicTitle: "Culture and Emotion",
    topicAccent: "#f2b134",
    prompt:
      "Yasın kültürel ve sosyal olarak dışa vurulan ritüel tarafına ______ denir.",
    answer: "mourning",
    options: ["mourning", "grief", "conformity", "diagnosis"],
    explanation:
      "Mourning, grief'in toplumsal olarak görünür ve ritüelleşmiş tarafıdır.",
    hint: "Yasın sosyal pratiği.",
  },
  {
    id: "cloze-collectivistic-expression",
    topicId: "culture-emotion",
    topicCode: "B",
    topicTitle: "Culture and Emotion",
    topicAccent: "#f2b134",
    prompt:
      "İlişki uyumunu korumak için duygu ifadesini daha çok düzenleyen örüntü genelde ______ cultures ile ilişkilidir.",
    answer: "collectivistic",
    options: ["collectivistic", "individualistic", "analytic", "taxonomic"],
    explanation:
      "Collectivistic contexts, emotion ifadesini relation goals ile daha sık bağlar.",
    hint: "Grup ve ilişki uyumu yüksek.",
  },
  {
    id: "cloze-individualistic-expression",
    topicId: "culture-emotion",
    topicCode: "B",
    topicTitle: "Culture and Emotion",
    topicAccent: "#f2b134",
    prompt:
      "Kişisel özgünlük ve içsel durumu açıkça ifade etme vurgusu daha çok ______ cultures ile ilişkilidir.",
    answer: "individualistic",
    options: ["individualistic", "collectivistic", "paternalistic", "somatization"],
    explanation:
      "Individualistic contexts daha doğrudan emotion expression normları taşıyabilir.",
    hint: "Birey ve özgünlük vurgusu.",
  },
  {
    id: "cloze-conformity",
    topicId: "culture-social-behavior",
    topicCode: "C",
    topicTitle: "Culture and Social Behavior",
    topicAccent: "#5f8df7",
    prompt:
      "Grubun normuna uyum sağlamak için davranışı değiştirmeye ______ denir.",
    answer: "conformity",
    options: ["conformity", "obedience", "sickness", "integration"],
    explanation:
      "Conformity, baskının grup normundan geldiği sosyal etki biçimidir.",
    hint: "Norma uyma davranışı.",
  },
  {
    id: "cloze-obedience",
    topicId: "culture-social-behavior",
    topicCode: "C",
    topicTitle: "Culture and Social Behavior",
    topicAccent: "#5f8df7",
    prompt:
      "Bir otorite figürünün emrine boyun eğme davranışına ______ denir.",
    answer: "obedience",
    options: ["obedience", "conformity", "analytic", "gender"],
    explanation:
      "Obedience, talebin kaynağı bir authority olduğunda kullanılır.",
    hint: "Otorite emrine uyma.",
  },
  {
    id: "cloze-compliance",
    topicId: "culture-social-behavior",
    topicCode: "C",
    topicTitle: "Culture and Social Behavior",
    topicAccent: "#5f8df7",
    prompt:
      "Birinin açık isteğine uyma davranışına ______ denir.",
    answer: "compliance",
    options: ["compliance", "conformity", "obedience", "somatization"],
    explanation:
      "Compliance, otorite emrinden değil request düzeyindeki talepten doğar.",
    hint: "İstek üzerine uyma.",
  },
  {
    id: "cloze-contact-hypothesis",
    topicId: "culture-social-behavior",
    topicCode: "C",
    topicTitle: "Culture and Social Behavior",
    topicAccent: "#5f8df7",
    prompt:
      "Uygun koşullarda gruplar arası temasın önyargıyı azaltabileceğini savunan görüşe Intergroup Contact ______ denir.",
    answer: "Hypothesis",
    options: ["Hypothesis", "Regulation", "Model", "Script"],
    explanation:
      "Intergroup Contact Hypothesis, olumlu temasın ilişkileri iyileştirebileceğini söyler.",
    hint: "Temas teorisinin adı.",
  },
  {
    id: "cloze-mate-selection",
    topicId: "culture-social-behavior",
    topicCode: "C",
    topicTitle: "Culture and Social Behavior",
    topicAccent: "#5f8df7",
    prompt:
      "Eş seçimi süreçlerini anlatan başlık literature'da ______ selection olarak geçer.",
    answer: "mate",
    options: ["mate", "host", "emotion", "field"],
    explanation:
      "Mate selection kültürün partner tercihlerine nasıl yön verdiğini inceler.",
    hint: "Partner seçimi.",
  },
  {
    id: "cloze-buss",
    topicId: "culture-social-behavior",
    topicCode: "C",
    topicTitle: "Culture and Social Behavior",
    topicAccent: "#5f8df7",
    prompt:
      "Partner preferences alanındaki ünlü kültürlerarası bulgular en çok ______ ile ilişkilendirilir.",
    answer: "Buss",
    options: ["Buss", "Berry", "Hofstede", "Schunk"],
    explanation:
      "Buss, partner preference farklılıklarını ve benzerliklerini kültürlerarası ölçekte incelemiştir.",
    hint: "Partner tercihi çalışmaları denince akla gelen soyad.",
  },
  {
    id: "cloze-relational-mobility",
    topicId: "culture-social-behavior",
    topicCode: "C",
    topicTitle: "Culture and Social Behavior",
    topicAccent: "#5f8df7",
    prompt:
      "İnsanların yeni ilişki kurup eskilerini bırakma esnekliğine ______ mobility denir.",
    answer: "relational",
    options: ["relational", "dialectical", "cultural", "taxonomic"],
    explanation:
      "Relational mobility, sosyal ekolojinin ilişki dinamiklerini nasıl şekillendirdiğini anlatır.",
    hint: "İlişki kurma serbestliği.",
  },
  {
    id: "cloze-incel",
    topicId: "culture-social-behavior",
    topicCode: "C",
    topicTitle: "Culture and Social Behavior",
    topicAccent: "#5f8df7",
    prompt:
      "Online misogyny bağlamında tartışılan topluluklardan biri ______ communities olarak anılır.",
    answer: "incel",
    options: ["incel", "display", "host", "grief"],
    explanation:
      "Incel communities, cinsiyet, reddedilme ve çevrimiçi radikalleşme tartışmalarında incelenir.",
    hint: "Involuntary celibate kısaltması.",
  },
  {
    id: "cloze-positivity-resonance",
    topicId: "culture-social-behavior",
    topicCode: "C",
    topicTitle: "Culture and Social Behavior",
    topicAccent: "#5f8df7",
    prompt:
      "Yakın ilişkilerde paylaşılan olumlu duygusal senkroni için ______ resonance ifadesi kullanılır.",
    answer: "positivity",
    options: ["positivity", "authority", "illness", "savouring"],
    explanation:
      "Positivity resonance, sıcak ve karşılıklı olumlu bağ anlarını vurgular.",
    hint: "Olumlu titreşim.",
  },
  {
    id: "cloze-group-norm",
    topicId: "culture-social-behavior",
    topicCode: "C",
    topicTitle: "Culture and Social Behavior",
    topicAccent: "#5f8df7",
    prompt:
      "Conformity'de baskının temel kaynağı authority değil grup ______ olur.",
    answer: "norm",
    options: ["norm", "illness", "memory", "care"],
    explanation:
      "Conformity, peer/group norm baskısıyla davranışın ayarlanmasıdır.",
    hint: "Grubun kuralı.",
  },
  {
    id: "cloze-authority",
    topicId: "culture-social-behavior",
    topicCode: "C",
    topicTitle: "Culture and Social Behavior",
    topicAccent: "#5f8df7",
    prompt:
      "Obedience'de talebin kaynağı grup normu değil bir ______ figürüdür.",
    answer: "authority",
    options: ["authority", "relation", "category", "host"],
    explanation:
      "Obedience, power hierarchy içindeki authority talebiyle ilgilidir.",
    hint: "Güç sahibi figür.",
  },
  {
    id: "cloze-somatization",
    topicId: "culture-health-mental-health",
    topicCode: "D",
    topicTitle: "Culture, Health, and Mental Health",
    topicAccent: "#39b58f",
    prompt:
      "Psikolojik sıkıntının daha çok bedensel semptomlar üzerinden yaşanmasına ______ denir.",
    answer: "somatization",
    options: ["somatization", "integration", "display", "participative"],
    explanation:
      "Somatization, distress'in bedensel belirtiler diliyle ifade edilmesidir.",
    hint: "Soma = beden çağrışımını kullan.",
  },
  {
    id: "cloze-biomedicine",
    topicId: "culture-health-mental-health",
    topicCode: "D",
    topicTitle: "Culture, Health, and Mental Health",
    topicAccent: "#39b58f",
    prompt:
      "Sağlığı daha çok organik bozukluk ve pathology üzerinden okuyan yaklaşım ______ model olarak bilinir.",
    answer: "biomedical",
    options: ["biomedical", "biopsychosocial", "dialectical", "acculturative"],
    explanation:
      "Biomedical model, sosyal anlam ve öznel deneyimi daha sınırlı dikkate alır.",
    hint: "Tıbbi ve biyolojik ağırlıklı model.",
  },
  {
    id: "cloze-biopsychosocial-health",
    topicId: "culture-health-mental-health",
    topicCode: "D",
    topicTitle: "Culture, Health, and Mental Health",
    topicAccent: "#39b58f",
    prompt:
      "Sağlığı beden, zihin ve sosyal bağlamın etkileşimiyle açıklayan yaklaşım ______ modeldir.",
    answer: "biopsychosocial",
    options: ["biopsychosocial", "taxonomic", "relational", "formal"],
    explanation:
      "Bu model culture ve health bağlantısını kurmak için temel çerçevedir.",
    hint: "Üç katmanlı sağlık modeli.",
  },
  {
    id: "cloze-disease",
    topicId: "culture-health-mental-health",
    topicCode: "D",
    topicTitle: "Culture, Health, and Mental Health",
    topicAccent: "#39b58f",
    prompt:
      "Biyomedikal bozukluğun kendisine disease-illness-sickness ayrımında ______ denir.",
    answer: "disease",
    options: ["disease", "illness", "sickness", "display"],
    explanation:
      "Disease daha çok pathology ve biological dysfunction boyutunu anlatır.",
    hint: "Bedendeki bozukluk.",
  },
  {
    id: "cloze-illness",
    topicId: "culture-health-mental-health",
    topicCode: "D",
    topicTitle: "Culture, Health, and Mental Health",
    topicAccent: "#39b58f",
    prompt:
      "Kişinin öznel rahatsızlık ve semptom yaşantısına disease-illness-sickness ayrımında ______ denir.",
    answer: "illness",
    options: ["illness", "disease", "sickness", "obedience"],
    explanation:
      "Illness, hastalığın kişi tarafından yaşanan ve hissedilen tarafıdır.",
    hint: "Öznel deneyim.",
  },
  {
    id: "cloze-sickness",
    topicId: "culture-health-mental-health",
    topicCode: "D",
    topicTitle: "Culture, Health, and Mental Health",
    topicAccent: "#39b58f",
    prompt:
      "Toplumun bir duruma verdiği sosyal anlam ve hasta rolü boyutuna ______ denir.",
    answer: "sickness",
    options: ["sickness", "illness", "disease", "mourning"],
    explanation:
      "Sickness, sağlık durumunun toplumsal etiketi ve sosyal konumudur.",
    hint: "Toplum tarafı.",
  },
  {
    id: "cloze-stigma",
    topicId: "culture-health-mental-health",
    topicCode: "D",
    topicTitle: "Culture, Health, and Mental Health",
    topicAccent: "#39b58f",
    prompt:
      "Mental health treatment aramayı zorlaştıran damgalama sürecine ______ denir.",
    answer: "stigma",
    options: ["stigma", "reappraisal", "integration", "compliance"],
    explanation:
      "Stigma tedavi arama, açıklama ve yardım alma süreçlerini baltalayabilir.",
    hint: "Damga ve dışlanma.",
  },
  {
    id: "cloze-overpathologizing",
    topicId: "culture-health-mental-health",
    topicCode: "D",
    topicTitle: "Culture, Health, and Mental Health",
    topicAccent: "#39b58f",
    prompt:
      "Normal kültürel davranışları gereğinden fazla bozukluk olarak yorumlamaya over______izing denir.",
    answer: "patholog",
    options: ["patholog", "relativ", "social", "emotion"],
    explanation:
      "Overpathologizing, culturally normative davranışları yanlış biçimde patolojik sayabilir.",
    hint: "Aşırı patolojiye çevirme.",
  },
  {
    id: "cloze-underpathologizing",
    topicId: "culture-health-mental-health",
    topicCode: "D",
    topicTitle: "Culture, Health, and Mental Health",
    topicAccent: "#39b58f",
    prompt:
      "Gerçek bir sorunu kültürel diye küçümseyip gözden kaçırmaya under______izing denir.",
    answer: "patholog",
    options: ["patholog", "display", "authority", "host"],
    explanation:
      "Underpathologizing, klinik ciddiyeti yetersiz fark etme riskidir.",
    hint: "Az patolojikleştirme.",
  },
  {
    id: "cloze-mental-health-literacy",
    topicId: "culture-health-mental-health",
    topicCode: "D",
    topicTitle: "Culture, Health, and Mental Health",
    topicAccent: "#39b58f",
    prompt:
      "Semptomları tanıma ve uygun yardım yolunu bilmeye mental health ______ denir.",
    answer: "literacy",
    options: ["literacy", "mobility", "resonance", "suppression"],
    explanation:
      "Mental health literacy, yardım arama ve semptom recognition açısından önemlidir.",
    hint: "Okuryazarlık kavramı.",
  },
  {
    id: "cloze-integration",
    topicId: "culture-acculturation",
    topicCode: "E",
    topicTitle: "Culture and Acculturation",
    topicAccent: "#c55cff",
    prompt:
      "Kişinin hem kendi heritage culture bağını koruyup hem yeni toplumla ilişki kurmasına Berry ______ der.",
    answer: "integration",
    options: ["integration", "assimilation", "illness", "holistic"],
    explanation:
      "Integration, çift yönlü bağ kurma stratejisidir ve çoğu zaman en uyumlu örüntü sayılır.",
    hint: "İki tarafı bir arada tutan strateji.",
  },
  {
    id: "cloze-assimilation",
    topicId: "culture-acculturation",
    topicCode: "E",
    topicTitle: "Culture and Acculturation",
    topicAccent: "#c55cff",
    prompt:
      "Kişinin kendi kültürel bağını zayıflatıp receiving culture içine karışmasına ______ denir.",
    answer: "assimilation",
    options: ["assimilation", "integration", "conformity", "display"],
    explanation:
      "Assimilation, heritage culture bağının geri plana düştüğü daha tek yönlü bir uyum örüntüsüdür.",
    hint: "Kendi kökenini silikleştiren strateji.",
  },
  {
    id: "cloze-acculturation",
    topicId: "culture-acculturation",
    topicCode: "E",
    topicTitle: "Culture and Acculturation",
    topicAccent: "#c55cff",
    prompt:
      "Kültürler arası sürekli temas sonrası psikolojik ve davranışsal değişim sürecine ______ denir.",
    answer: "acculturation",
    options: ["acculturation", "categorization", "mourning", "compliance"],
    explanation:
      "Acculturation, göç ve kültürler arası temas sonrası uyum süreçlerini kapsar.",
    hint: "Kültürle uyum süreci.",
  },
  {
    id: "cloze-separation",
    topicId: "culture-acculturation",
    topicCode: "E",
    topicTitle: "Culture and Acculturation",
    topicAccent: "#c55cff",
    prompt:
      "Kişinin kendi kültürünü koruyup yeni toplumla temas kurmaktan kaçındığı stratejiye ______ denir.",
    answer: "separation",
    options: ["separation", "integration", "assimilation", "savouring"],
    explanation:
      "Separation, heritage culture bağını korurken host society ile düşük temas içerir.",
    hint: "Ayrı kalma stratejisi.",
  },
  {
    id: "cloze-marginalization",
    topicId: "culture-acculturation",
    topicCode: "E",
    topicTitle: "Culture and Acculturation",
    topicAccent: "#c55cff",
    prompt:
      "Hem kendi kültürüyle hem yeni toplumla düşük bağ kurulan örüntüye ______ denir.",
    answer: "marginalization",
    options: ["marginalization", "integration", "obedience", "field"],
    explanation:
      "Marginalization, çoğu zaman en zayıf uyum örüntülerinden biri olarak görülür.",
    hint: "İki tarafta da kenarda kalma.",
  },
  {
    id: "cloze-heritage",
    topicId: "culture-acculturation",
    topicCode: "E",
    topicTitle: "Culture and Acculturation",
    topicAccent: "#c55cff",
    prompt:
      "Kişinin köken kültürü için Berry literatüründe sıkça kullanılan ifade ______ culture'dır.",
    answer: "heritage",
    options: ["heritage", "display", "sickness", "formal"],
    explanation:
      "Heritage culture, kişinin geldiği ve bağını sürdürdüğü kültürel arka planı anlatır.",
    hint: "Köken ve miras anlamı.",
  },
  {
    id: "cloze-receiving",
    topicId: "culture-acculturation",
    topicCode: "E",
    topicTitle: "Culture and Acculturation",
    topicAccent: "#c55cff",
    prompt:
      "Göçmenin içine girdiği yeni toplumsal bağlam için ______ society ifadesi kullanılır.",
    answer: "receiving",
    options: ["receiving", "grieving", "analytic", "constructive"],
    explanation:
      "Receiving society, acculturation'ın diğer tarafıdır; değişim sadece göçmende olmaz.",
    hint: "Yeni toplumu alan taraf.",
  },
  {
    id: "cloze-adaptation",
    topicId: "culture-acculturation",
    topicCode: "E",
    topicTitle: "Culture and Acculturation",
    topicAccent: "#c55cff",
    prompt:
      "Yeni kültürel bağlama uyum sağlama sonuçları için sık kullanılan genel kavram ______'dır.",
    answer: "adaptation",
    options: ["adaptation", "suppression", "obedience", "categorization"],
    explanation:
      "Adaptation, psikolojik ve sosyokültürel uyum çıktılarıyla ilgilidir.",
    hint: "Uyum sağlama sonucu.",
  },
  {
    id: "cloze-discrimination",
    topicId: "culture-acculturation",
    topicCode: "E",
    topicTitle: "Culture and Acculturation",
    topicAccent: "#c55cff",
    prompt:
      "Acculturative stress'i artırabilen dışlayıcı sosyal süreçlerden biri ______'dır.",
    answer: "discrimination",
    options: ["discrimination", "savouring", "analytic", "illness"],
    explanation:
      "Discrimination, uyum sürecini zorlaştıran önemli sosyal risk faktörüdür.",
    hint: "Ayrımcılık.",
  },
  {
    id: "cloze-identity",
    topicId: "culture-acculturation",
    topicCode: "E",
    topicTitle: "Culture and Acculturation",
    topicAccent: "#c55cff",
    prompt:
      "Kişinin kendini hangi kültürel aidiyetlerle tanımladığı boyut ______ ile ilgilidir.",
    answer: "identity",
    options: ["identity", "authority", "grief", "taxonomic"],
    explanation:
      "Acculturation sadece davranış değil cultural identity düzeyinde de işler.",
    hint: "Ben kimim sorusu.",
  },
  {
    id: "cloze-institutional-change",
    topicId: "culture-acculturation",
    topicCode: "E",
    topicTitle: "Culture and Acculturation",
    topicAccent: "#c55cff",
    prompt:
      "Başarılı integration için sadece birey değil toplum ve kurumlar da ______ change göstermelidir.",
    answer: "institutional",
    options: ["institutional", "emotional", "hostile", "taxonomic"],
    explanation:
      "Integration recipient society ve institutions tarafında da düzenleme gerektirir.",
    hint: "Kurum düzeyindeki değişim.",
  },
  {
    id: "cloze-gender",
    topicId: "culture-gender",
    topicCode: "F",
    topicTitle: "Culture and Gender",
    topicAccent: "#e85d75",
    prompt:
      "Toplumsal roller, beklentiler ve kimlikle ilgili kavrama biyolojik sex değil ______ denir.",
    answer: "gender",
    options: ["gender", "sex", "disease", "analytic"],
    explanation:
      "Gender, toplumsal anlam ve rol düzenini anlatır; sex ise biyolojik boyuta işaret eder.",
    hint: "Toplumsal rol tarafı.",
  },
  {
    id: "cloze-sex",
    topicId: "culture-gender",
    topicCode: "F",
    topicTitle: "Culture and Gender",
    topicAccent: "#e85d75",
    prompt:
      "Anatomy ve physiology ile ilgili biyolojik kategoriye ______ denir.",
    answer: "sex",
    options: ["sex", "gender", "stigma", "display"],
    explanation:
      "Sex biyolojik boyutu, gender ise toplumsal rol ve anlam boyutunu anlatır.",
    hint: "Beden ve biyoloji.",
  },
  {
    id: "cloze-division-of-labor",
    topicId: "culture-gender",
    topicCode: "F",
    topicTitle: "Culture and Gender",
    topicAccent: "#e85d75",
    prompt:
      "Ev içi ve ücretli işlerin cinsiyete göre dağılımını anlatan başlık ______ of labor olarak bilinir.",
    answer: "division",
    options: ["division", "display", "culture", "regulation"],
    explanation:
      "Division of labor, gendered work allocation tartışmalarının merkezindedir.",
    hint: "İş bölümü.",
  },
  {
    id: "cloze-unpaid-care",
    topicId: "culture-gender",
    topicCode: "F",
    topicTitle: "Culture and Gender",
    topicAccent: "#e85d75",
    prompt:
      "Ücret almadan yapılan household ve bakım emeği için ______ care work ifadesi kullanılır.",
    answer: "unpaid",
    options: ["unpaid", "integrated", "relational", "formal"],
    explanation:
      "Unpaid care work, toplumsal cinsiyet eşitsizliğinde temel göstergelerden biridir.",
    hint: "Ücret alınmayan bakım emeği.",
  },
  {
    id: "cloze-sexuality",
    topicId: "culture-gender",
    topicCode: "F",
    topicTitle: "Culture and Gender",
    topicAccent: "#e85d75",
    prompt:
      "Arzu, yönelim ve cinsel kimlik boyutları gender başlığında ______ ile birlikte tartışılır.",
    answer: "sexuality",
    options: ["sexuality", "obedience", "illness", "field"],
    explanation:
      "Gender and sexuality, kültürel normlar ve beklentilerle birlikte değerlendirilir.",
    hint: "Cinsellik boyutu.",
  },
  {
    id: "cloze-gender-role-attitudes",
    topicId: "culture-gender",
    topicCode: "F",
    topicTitle: "Culture and Gender",
    topicAccent: "#e85d75",
    prompt:
      "Kadın ve erkeğin ne yapması gerektiğine dair inançlara gender role ______ denir.",
    answer: "attitudes",
    options: ["attitudes", "resonance", "pathology", "relativity"],
    explanation:
      "Gender role attitudes kültürel değerlerle ve toplumsal eşitlikle bağlantılıdır.",
    hint: "Tutumlar kelimesi.",
  },
  {
    id: "cloze-diagnosis-bias",
    topicId: "culture-gender",
    topicCode: "F",
    topicTitle: "Culture and Gender",
    topicAccent: "#e85d75",
    prompt:
      "Mental health etiketlerinin cinsiyete göre farklı yorumlanması ______ bias olarak düşünülebilir.",
    answer: "diagnosis",
    options: ["diagnosis", "heritage", "mourning", "single"],
    explanation:
      "Gendered diagnosis bias, aynı semptomların farklı etiketlenmesine yol açabilir.",
    hint: "Tanılama önyargısı.",
  },
  {
    id: "cloze-emotional-expression-gender",
    topicId: "culture-gender",
    topicCode: "F",
    topicTitle: "Culture and Gender",
    topicAccent: "#e85d75",
    prompt:
      "Gender ve emotion ilişkisinde kültür, hangi duygunun kim tarafından nasıl ifade edileceğini ______ eder.",
    answer: "shape",
    options: ["shape", "erase", "obey", "merge"],
    explanation:
      "Gendered emotional expression evrensel değil; kültürel normlarca şekillenir.",
    hint: "Şekillendirme fiili.",
  },
  {
    id: "cloze-household-work",
    topicId: "culture-gender",
    topicCode: "F",
    topicTitle: "Culture and Gender",
    topicAccent: "#e85d75",
    prompt:
      "Temizlik, yemek ve ev düzeni gibi görünmeyen emek türleri çoğu tartışmada unpaid ______ work altında toplanır.",
    answer: "household",
    options: ["household", "display", "receiving", "focal"],
    explanation:
      "Unpaid household work, care work ile birlikte gender inequality başlığında ele alınır.",
    hint: "Ev içi iş kelimesi.",
  },
  {
    id: "cloze-gender-diagnosis",
    topicId: "culture-gender",
    topicCode: "F",
    topicTitle: "Culture and Gender",
    topicAccent: "#e85d75",
    prompt:
      "Bazı bozuklukların kadınlarda veya erkeklerde daha çok görülüyor sanılması cultural and gender ______ ile ilişkilidir.",
    answer: "diagnosis",
    options: ["diagnosis", "mobility", "grief", "identity"],
    explanation:
      "Tanı süreçleri toplumsal cinsiyet beklentilerinden etkilenebilir.",
    hint: "Tanılama kelimesi yine öne çıkıyor.",
  },
  {
    id: "cloze-paternalistic",
    topicId: "culture-organizations",
    topicCode: "G",
    topicTitle: "Culture and Organizations",
    topicAccent: "#7d6ef2",
    prompt:
      "Koruyucu ama hiyerarşik, sadakat bekleyen liderlik tarzına ______ leadership denir.",
    answer: "paternalistic",
    options: ["paternalistic", "participative", "taxonomic", "somatization"],
    explanation:
      "Paternalistic leadership care ve authority'yi birlikte taşır.",
    hint: "Koruyan ama üstten yöneten liderlik.",
  },
  {
    id: "cloze-hofstede",
    topicId: "culture-organizations",
    topicCode: "G",
    topicTitle: "Culture and Organizations",
    topicAccent: "#7d6ef2",
    prompt:
      "Örgütlerde kültür boyutları denince en çok ______ dimensions çerçevesi anılır.",
    answer: "Hofstede",
    options: ["Hofstede", "Buss", "Berry", "Altweck"],
    explanation:
      "Hofstede, organizational culture ve work values alanında çok kullanılan bir çerçevedir.",
    hint: "Kültür boyutları soyadı.",
  },
  {
    id: "cloze-participative",
    topicId: "culture-organizations",
    topicCode: "G",
    topicTitle: "Culture and Organizations",
    topicAccent: "#7d6ef2",
    prompt:
      "Çalışanları karar sürecine dahil eden liderlik tarzına ______ leadership denir.",
    answer: "participative",
    options: ["participative", "paternalistic", "analytic", "obedience"],
    explanation:
      "Participative leadership voice ve consultation üzerinde yükselir.",
    hint: "Katılımcı liderlik.",
  },
  {
    id: "cloze-constructive-culture",
    topicId: "culture-organizations",
    topicCode: "G",
    topicTitle: "Culture and Organizations",
    topicAccent: "#7d6ef2",
    prompt:
      "Klein ve arkadaşlarının kalite ve etkililikle ilişkilendirdiği olumlu örüntü ______ culture olarak anılır.",
    answer: "constructive",
    options: ["constructive", "dialectical", "marginal", "collectivistic"],
    explanation:
      "Constructive culture, etkili liderlik ve olumlu organizational outcomes ile bağlantılıdır.",
    hint: "Yapıcı kültür.",
  },
  {
    id: "cloze-managerial-behavior",
    topicId: "culture-organizations",
    topicCode: "G",
    topicTitle: "Culture and Organizations",
    topicAccent: "#7d6ef2",
    prompt:
      "Yöneticilerin farklı kültürlerde nasıl davrandığını anlatan başlık managerial ______ olarak özetlenebilir.",
    answer: "behavior",
    options: ["behavior", "memory", "mourning", "relativity"],
    explanation:
      "Managerial behavior kültürel normlara göre farklı liderlik ve karar pratikleri gösterebilir.",
    hint: "Davranış kelimesi.",
  },
  {
    id: "cloze-nurturant-task",
    topicId: "culture-organizations",
    topicCode: "G",
    topicTitle: "Culture and Organizations",
    topicAccent: "#7d6ef2",
    prompt:
      "Hem ilişkiyi besleyen hem görevi sürdüren liderlik stiline ______-task leadership denir.",
    answer: "nurturant",
    options: ["nurturant", "sickness", "heritage", "display"],
    explanation:
      "Nurturant-task leadership bakım ve görev yönünü bir araya getirir.",
    hint: "Besleyici liderlik.",
  },
  {
    id: "cloze-firm-effectiveness",
    topicId: "culture-organizations",
    topicCode: "G",
    topicTitle: "Culture and Organizations",
    topicAccent: "#7d6ef2",
    prompt:
      "Liderlik ve kültürün bağlandığı örgütsel çıktı başlıklarından biri firm ______ olarak geçer.",
    answer: "effectiveness",
    options: ["effectiveness", "suppression", "categorization", "identity"],
    explanation:
      "Firm effectiveness, culture type ve leadership style ile ilişkilendirilebilir.",
    hint: "Etkililik sonucu.",
  },
  {
    id: "cloze-quality",
    topicId: "culture-organizations",
    topicCode: "G",
    topicTitle: "Culture and Organizations",
    topicAccent: "#7d6ef2",
    prompt:
      "Organizational culture ile ilişkilendirilen temel sonuç alanlarından biri ______ outcomes'tur.",
    answer: "quality",
    options: ["quality", "grief", "obedience", "heritage"],
    explanation:
      "Klein, Wallis ve Cooke çizgisinde culture ile quality outcomes bağlantısı önemlidir.",
    hint: "Kalite sonucu.",
  },
  {
    id: "cloze-loyalty",
    topicId: "culture-organizations",
    topicCode: "G",
    topicTitle: "Culture and Organizations",
    topicAccent: "#7d6ef2",
    prompt:
      "Paternalistic leadership, koruyuculuk karşılığında çalışanlardan ______ bekler.",
    answer: "loyalty",
    options: ["loyalty", "mourning", "distraction", "shape"],
    explanation:
      "Bu liderlik tarzı care ile hierarchy'yi birleştirir ve sadakat beklentisi taşır.",
    hint: "Sadakat.",
  },
  {
    id: "cloze-leadership-styles",
    topicId: "culture-organizations",
    topicCode: "G",
    topicTitle: "Culture and Organizations",
    topicAccent: "#7d6ef2",
    prompt:
      "Participative, paternalistic ve nurturant-task örnekleri farklı leadership ______ olarak değerlendirilir.",
    answer: "styles",
    options: ["styles", "lenses", "memories", "norms"],
    explanation:
      "Leadership styles, culture ile uyumlu ya da uyumsuz biçimde algılanabilir.",
    hint: "Stil çoğulu.",
  },
  {
    id: "cloze-organizational-culture",
    topicId: "culture-organizations",
    topicCode: "G",
    topicTitle: "Culture and Organizations",
    topicAccent: "#7d6ef2",
    prompt:
      "Liderin ödüllendirdiği ve tolere ettiği normlar zamanla organizational ______ oluşturur.",
    answer: "culture",
    options: ["culture", "grief", "biology", "assimilation"],
    explanation:
      "Leadership günlük norm üretimi üzerinden organizational culture'ı şekillendirir.",
    hint: "Örgüt kültürü.",
  },
];

export const writtenPrompts: WrittenPrompt[] = [
  {
    id: "written-a",
    topicId: "culture-cognition-perception",
    topicCode: "A",
    topicTitle: "Culture, Cognition, and Perception",
    topicAccent: "#ff7a59",
    prompt:
      "Analytic cognition ile holistic cognition arasındaki farkı dikkat ve attribution üzerinden 3-4 cümleyle açıkla.",
    checklist: [
      "analytic = object-focused",
      "holistic = context-focused",
      "attribution bağlantısı",
      "kültürel örnek veya East-West farkı",
    ],
    idealAnswer:
      "Analytic cognition daha çok nesneye ve onun özelliklerine odaklanır; bu yüzden object-focused attention ve dispositional attribution ile ilişkilidir. Holistic cognition ise bağlama, ilişkilere ve çoklu etkilere bakar; bu nedenle context-focused attention ve durumsal açıklamalar daha görünür olur. East-West farklılıkları bu iki dikkat ve yorumlama tarzını destekleyen klasik çerçevedir.",
  },
  {
    id: "written-b",
    topicId: "culture-emotion",
    topicCode: "B",
    topicTitle: "Culture and Emotion",
    topicAccent: "#f2b134",
    prompt:
      "Display rules neden culture and emotion konusunun merkezindedir? 3-4 cümleyle açıkla.",
    checklist: [
      "hissetmek ile göstermek ayrımı",
      "social norms",
      "expression regulation",
      "kültürler arası fark",
    ],
    idealAnswer:
      "Display rules merkezidir çünkü insanlar aynı duyguyu hissedebilse de onu her kültürde aynı biçimde göstermez. Kültür, hangi duygunun kimin yanında ne kadar görünür olacağını social norms üzerinden düzenler. Bu yüzden emotion capacity evrensel olsa bile expression ve regulation kültürel olarak farklılaşır.",
  },
  {
    id: "written-c",
    topicId: "culture-social-behavior",
    topicCode: "C",
    topicTitle: "Culture and Social Behavior",
    topicAccent: "#5f8df7",
    prompt:
      "Conformity, compliance ve obedience arasındaki farkı kısa bir sınav cevabı gibi açıkla.",
    checklist: [
      "üç kavramı ayır",
      "baskının kaynağını söyle",
      "group norm vs request vs authority",
    ],
    idealAnswer:
      "Üçü de social influence örneğidir ama baskının kaynağı farklıdır. Conformity, grup normuna uyum sağlamak için davranışı değiştirmedir. Compliance, bir isteğe uyma; obedience ise bir authority figürünün emrine boyun eğmedir.",
  },
  {
    id: "written-d",
    topicId: "culture-health-mental-health",
    topicCode: "D",
    topicTitle: "Culture, Health, and Mental Health",
    topicAccent: "#39b58f",
    prompt:
      "Disease, illness ve sickness ayrımının culture and health açısından neden önemli olduğunu açıkla.",
    checklist: [
      "biyomedikal boyut",
      "öznel deneyim",
      "sosyal anlam",
      "biopsychosocial bağ",
    ],
    idealAnswer:
      "Bu ayrım önemlidir çünkü sağlık sadece bedendeki bozukluktan ibaret değildir. Disease biyomedikal bozukluğu, illness kişinin yaşadığı öznel rahatsızlık deneyimini, sickness ise toplumun o duruma verdiği sosyal anlamı anlatır. Bu üçlü, culture and health alanında neden biopsychosocial bir yaklaşım gerektiğini açık gösterir.",
  },
  {
    id: "written-e",
    topicId: "culture-acculturation",
    topicCode: "E",
    topicTitle: "Culture and Acculturation",
    topicAccent: "#c55cff",
    prompt:
      "Berry’ye göre integration neden çoğu zaman en başarılı acculturation stratejisi sayılır?",
    checklist: [
      "heritage culture korunur",
      "host society ile temas",
      "çift yönlü uyum",
      "adaptation bağlantısı",
    ],
    idealAnswer:
      "Integration çoğu zaman en başarılı strateji sayılır çünkü kişi hem heritage culture bağını korur hem de receiving society ile ilişki kurar. Bu çift yönlü bağlılık hem psikolojik hem sosyokültürel adaptation için daha güçlü bir zemin oluşturur. Ayrıca integration sadece bireyin değil toplum ve kurumların da değişime açık olmasını gerektirir.",
  },
  {
    id: "written-f",
    topicId: "culture-gender",
    topicCode: "F",
    topicTitle: "Culture and Gender",
    topicAccent: "#e85d75",
    prompt:
      "Sex ile gender farkını ve bunun kültürel analiz için neden önemli olduğunu açıkla.",
    checklist: [
      "sex = biology",
      "gender = social roles/meaning",
      "culture bağlantısı",
      "örnek alan",
    ],
    idealAnswer:
      "Sex biyolojik özelliklerle, gender ise toplumsal roller, beklentiler ve anlamlarla ilgilidir. Bu fark önemlidir çünkü kültürel analiz çoğu zaman insanların biyolojisinden çok, onlardan ne beklendiğiyle ilgilenir. Division of labor, emotional expression ve diagnosis bias gibi başlıklarda bu ayrım özellikle kritiktir.",
  },
  {
    id: "written-g",
    topicId: "culture-organizations",
    topicCode: "G",
    topicTitle: "Culture and Organizations",
    topicAccent: "#7d6ef2",
    prompt:
      "Leadership style ile organizational culture arasındaki ilişkiyi kısa bir cevapla açıkla.",
    checklist: [
      "lider norm üretir",
      "culture sonucu etkiler",
      "participative/paternalistic örneği",
      "effectiveness bağlantısı",
    ],
    idealAnswer:
      "Leadership style organizational culture ile yakından ilişkilidir çünkü lider neyi ödüllendirdiği ve neyi tolere ettiği üzerinden günlük norm üretir. Bu normlar zamanla culture’ı şekillendirir ve culture da quality ile effectiveness gibi sonuçları etkiler. Bu yüzden participative ya da paternalistic gibi stiller farklı kültürel bağlamlarda farklı derecede uyumlu görünebilir.",
  },
];

export const videoLessons: VideoLesson[] = [
  {
    id: "video-a",
    topicCode: "A",
    title: "Kültür Merceği",
    focus: "Culture, Cognition, and Perception",
    src: "/videos/kultur-mercegi.mp4",
  },
  {
    id: "video-b",
    topicCode: "B",
    title: "Duyguların Kültür Anatomisi",
    focus: "Culture and Emotion",
    src: "/videos/duygularin-kultur-anatomisi.mp4",
  },
  {
    id: "video-c",
    topicCode: "C",
    title: "Eş Seçimi, İtaat, Önyargı",
    focus: "Culture and Social Behavior",
    src: "/videos/es-secimi-itaat-onyargi.mp4",
  },
  {
    id: "video-d",
    topicCode: "D",
    title: "Görünmez Güçler",
    focus: "Culture, Health, and Mental Health",
    src: "/videos/gorunmez-gucler.mp4",
  },
  {
    id: "video-e-f",
    topicCode: "E/F",
    title: "Kültürleşme ve Cinsiyet",
    focus: "Culture and Acculturation / Culture and Gender",
    src: "/videos/kulturlesme-ve-cinsiyet.mp4",
  },
  {
    id: "video-overview",
    topicCode: "Genel",
    title: "Kültür ve Psikoloji",
    focus: "Genel ders tekrarı",
    src: "/videos/kultur-ve-psikoloji.mp4",
  },
];
