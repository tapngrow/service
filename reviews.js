// Tap N Grow - On-the-Fly Review Engine (Restaurant/Table, Hotel/Room & Cafe)
// ES Module version for index.html (English, Marathi, Hindi + Auto)
// Zero em-dashes, natural human tone

export const REVIEW_POOLS = {
  table: {
    en: {
      o: [
        "Delicious food and warm hospitality.",
        "Had a lovely family dinner here.",
        "Really enjoyed our meal today.",
        "Great place for tasty food.",
        "Very pleasant dining experience.",
        "Loved the food and calm vibe.",
        "Everything tasted fresh and homemade.",
        "One of my favorite eating spots nearby.",
        "Tried this place today and loved it.",
        "Good food with very polite service.",
        "The food was fresh and tasty.",
        "Good ambience and polite staff.",
        "Had a wonderful meal with friends.",
        "Simple, tasty food and comfortable seating.",
        "Had a really good experience here.",
        "Glad I chose this place today.",
        "Really satisfied with the visit.",
        "Very smooth experience overall.",
        "Honestly impressed with how things went.",
        "Comfortable place for lunch or dinner."
      ],
      m: [
        "Every dish arrived hot and had balanced spices.",
        "The tables and washrooms were kept very clean.",
        "Portion sizes are generous for the price.",
        "Staff listens carefully and serves orders quickly.",
        "Even on a busy weekend, waiting time was short.",
        "Both kids and elders enjoyed the menu variety.",
        "Nothing felt overly oily and flavors were consistent.",
        "Seating is comfortable for families and friend groups.",
        "Billing was smooth with easy digital payment.",
        "The starters and main course both tasted great.",
        "Calling the waiter from the table was very easy.",
        "Staff was very helpful and attentive throughout.",
        "Fresh ingredients made every dish stand out.",
        "Pricing feels fair and clear right from the start.",
        "Everything stays neat, clean, and well organized.",
        "They respect your time and respond without delay.",
        "The service felt quick and well managed.",
        "Feels like a genuinely trustworthy local place.",
        "Ordered starters and main course and everything came on time.",
        "Great taste without being too oily or spicy."
      ],
      c: [
        "Will definitely visit again!",
        "Highly recommended for families.",
        "Easily deserves five stars.",
        "Glad to share my feedback here.",
        "Would happily come back again.",
        "Definitely worth checking out.",
        "Solid five stars from my side.",
        "Keep up the great work.",
        "Recommended to friends and family.",
        "Happy to be a regular here.",
        "Really appreciate the honest service.",
        "One of the better places around.",
        "Totally satisfied with the experience.",
        "Thanks to the whole team.",
        "Always a pleasant experience."
      ]
    },
    mr: {
      o: [
        "जेवणाची चव खरोखरच खूप छान होती.",
        "कुटुंबासोबत जेवायला मस्त अनुभव आला.",
        "आज इथले जेवण खूप आवडले.",
        "चविष्ट जेवणासाठी खूप चांगले हॉटेल आहे.",
        "वातावरण एकदम शांत आणि प्रसन्न आहे.",
        "सर्व पदार्थ ताजे आणि घरगुती चवीचे होते.",
        "या भागातील माझे आवडते फॅमिली हॉटेल आहे.",
        "मित्राने सांगितल्यावरून आलो आणि खूप खूश झालो.",
        "स्वच्छता आणि चव दोन्ही छान जपले आहे.",
        "अस्सल चव आणि प्रेमळ आदरातिथ्य मिळाले.",
        "इथला अनुभव मला खूप आवडला.",
        "आज इथे येऊन खूप बरे वाटले.",
        "एकंदरीत सेवेवर मी खूप खूश आहे.",
        "संपूर्ण अनुभव अगदी सुरळीत होता.",
        "खरंच खूप चांगली सेवा अनुभवायला मिळाली.",
        "मित्रांसोबत जेवणाचा छान आनंद घेतला.",
        "दुपारच्या किंवा रात्रीच्या जेवणासाठी उत्तम जागा आहे.",
        "फॅमिली डिनरसाठी खूप चांगले रेस्टॉरंट आहे.",
        "जेवण आणि सर्व्हिस दोन्ही खूप आवडले.",
        "कमी वेळात चांगली सर्व्हिस मिळाली."
      ],
      m: [
        "भाज्या ताज्या होत्या आणि मसाल्याचे प्रमाण अगदी योग्य होते.",
        "हॉटेलमधील टेबल आणि आजूबाजूची जागा एकदम स्वच्छ होती.",
        "दराच्या तुलनेत जेवणाची क्वांटिटी खूप चांगली आहे.",
        "स्टाफ खूप आदराने बोलतो आणि ऑर्डर लवकर आणतो.",
        "गर्दीच्या दिवशीही जास्त वेळ थांबावे लागले नाही.",
        "लहान मुले आणि मोठे दोघांनाही मेनू खूप आवडला.",
        "जेवण जास्त तेलकट नव्हते, त्यामुळे अजिबात त्रास झाला नाही.",
        "फॅमिलीसाठी आरामदायक बैठक व्यवस्था आहे.",
        "बिलिंग अगदी पारदर्शक आणि ऑनलाईन पेमेंट सोपे आहे.",
        "स्टार्टर्सपासून मेन कोर्सपर्यंत सर्वच पदार्थ मस्त होते.",
        "टेबलवरून एका टॅपवर वेटर बोलवण्याची सुविधा खूप सोयीची वाटली.",
        "इथला स्टाफ शांतपणे ऐकून घेतो आणि आदराने वागतो.",
        "सुरुवातीपासूनच दर योग्य आणि स्पष्ट वाटतात.",
        "सर्व जागा स्वच्छ आणि अगदी नीटनेटकी ठेवली जाते.",
        "ग्राहकाच्या वेळेचा आदर करतात आणि लगेच प्रतिसाद देतात.",
        "पाणी आणि इतर गोष्टी मागताच लगेच मिळाल्या.",
        "स्टाफने प्रत्येक गोष्टीची वेळेवर काळजी घेतली.",
        "गर्दी असूनही स्टाफने चांगली सेवा दिली.",
        "हे खरोखरच विश्वासार्ह लोकल ठिकाण वाटले.",
        "प्रत्येक टेबल स्वच्छ होते आणि वेटरचे वागणे खूप चांगले वाटले."
      ],
      c: [
        "पुन्हा नक्कीच येऊ!",
        "कुटुंबासोबत नक्की भेट द्या.",
        "मनापासून ५ स्टार!",
        "माझा अनुभव इथे शेअर करताना आनंद झाला.",
        "पुन्हा नक्कीच इथे यायला आवडेल.",
        "एकदा नक्की भेट देऊन पहा.",
        "माझ्याकडून नक्कीच ५ स्टार.",
        "असेच चांगले काम सुरू ठेवा.",
        "मित्रांना आणि कुटुंबाला नक्की सुचवेन.",
        "पुन्हा नक्कीच सेवा घेईन.",
        "प्रामाणिक सेवेबद्दल मनापासून धन्यवाद.",
        "या भागातील चांगल्या ठिकाणांपैकी एक आहे.",
        "एकूण अनुभवावर पूर्णपणे खूश आहे.",
        "संपूर्ण टीमचे मनापासून आभार.",
        "इथे आल्यावर नेहमी छान वाटते."
      ]
    },
    hi: {
      o: [
        "खाना बहुत स्वादिष्ट और ताजा था।",
        "परिवार के साथ डिनर करके बहुत मजा आया।",
        "आज का खाना वाकई दिल को भा गया।",
        "अच्छे खाने के लिए बहुत बढ़िया जगह है।",
        "रेस्टोरेंट का माहौल शांत और अच्छा लगा।",
        "हर डिश का स्वाद घर जैसा लगा।",
        "इस इलाके में मेरा पसंदीदा फैमिली होटल है।",
        "दोस्त के कहने पर आया था, अनुभव शानदार रहा।",
        "साफ सफाई और स्वाद दोनों बहुत अच्छे हैं।",
        "बढ़िया खाना और बहुत विनम्र स्टाफ है।",
        "यहां का अनुभव मुझे बहुत पसंद आया।",
        "आज यहां आकर वाकई अच्छा लगा।",
        "कुल मिलाकर सर्विस से काफी संतुष्ट हूं।",
        "पूरा अनुभव बहुत आसान और अच्छा रहा।",
        "सच में बहुत अच्छी सेवा देखने को मिली।",
        "दोस्तों के साथ लंच करके अच्छा लगा।",
        "फैमिली डिनर के लिए शानदार रेस्टोरेंट है।",
        "खाना और सर्विस दोनों बहुत अच्छे रहे।",
        "कम समय में बहुत अच्छी सर्विस मिली।",
        "यहां का माहौल बहुत ही सुखद है।"
      ],
      m: [
        "सारी सब्जियां ताजी थीं और मसाले बिल्कुल सही थे।",
        "टेबल और आसपास की जगह बिल्कुल साफ सुथरी थी।",
        "कीमत के हिसाब से खाने की मात्रा काफी अच्छी है।",
        "स्टाफ ध्यान से सुनता है और ऑर्डर जल्दी लाता है।",
        "वीकेंड की भीड़ में भी ज्यादा इंतजार नहीं करना पड़ा।",
        "बच्चों और बड़ों दोनों को मेन्यू पसंद आया।",
        "खाना ज्यादा ऑयली नहीं था और स्वाद लाजवाब था।",
        "बैठने की व्यवस्था आरामदायक और साफ है।",
        "बिलिंग आसान है और ऑनलाइन पेमेंट सुविधा है।",
        "स्टार्टर और मेन कोर्स दोनों बेहतरीन थे।",
        "टेबल से एक टैप में वेटर बुलाना बहुत आसान लगा।",
        "स्टाफ ध्यान से सुनता है और अच्छे से बात करता है।",
        "शुरुआत से ही दाम सही और साफ लगते हैं।",
        "सारी जगह साफ सुथरी और अच्छे से व्यवस्थित रहती है।",
        "ग्राहक के समय की कद्र करते हैं और तुरंत जवाब देते हैं।",
        "पानी और बाकी चीजें मांगते ही तुरंत मिल गईं।",
        "भीड़ होने के बावजूद स्टाफ ने बढ़िया सेवा दी।",
        "हर टेबल साफ थी और व्यवहार बहुत अच्छा लगा।",
        "यह वाकई भरोसेमंद लोकल जगह लगी।",
        "खाने की क्वालिटी और स्वाद एकदम संतुलित था।"
      ],
      c: [
        "दोबारा जरूर आएंगे!",
        "फैमिली के साथ जरूर आएं।",
        "पूरे 5 स्टार!",
        "अपना अनुभव यहां साझा करके अच्छा लगा।",
        "दोबारा यहां आना जरूर पसंद करूंगा।",
        "एक बार जरूर ट्राई करके देखें।",
        "मेरी तरफ से पूरे 5 स्टार।",
        "ऐसे ही अच्छा काम जारी रखें।",
        "दोस्तों और परिवार को जरूर बताऊंगा।",
        "आगे भी यहीं आना चाहूंगा।",
        "ईमानदार सर्विस के लिए धन्यवाद।",
        "इस इलाके की अच्छी जगहों में से एक है।",
        "कुल मिलाकर अनुभव से बहुत खुश हूं।",
        "पूरी टीम का दिल से शुक्रिया।",
        "यहां आकर हमेशा अच्छा लगता है।"
      ]
    }
  },

  room: {
    en: {
      o: [
        "Had a very comfortable stay here.",
        "Clean and peaceful hotel rooms.",
        "Good place to rest with family.",
        "Really liked the neat room setup.",
        "Smooth check-in and polite staff.",
        "Great budget stay in a good spot.",
        "Everything worked well during our stay.",
        "Felt safe and relaxed throughout.",
        "Nice and quiet property for travelers.",
        "Value for money hotel experience.",
        "The room was spacious and smelled fresh.",
        "Warm welcome and quick support from the team.",
        "Had a really good experience here.",
        "Glad I chose this place today.",
        "Really satisfied with the visit.",
        "Very smooth experience overall.",
        "Honestly impressed with how things went.",
        "Comfortable place to rest after a long drive.",
        "Peaceful stay with good room service.",
        "Simple, clean, and well priced rooms."
      ],
      m: [
        "Bed linen was fresh and bathrooms were clean.",
        "Hot water, AC, and Wi-Fi worked properly.",
        "Parking space is safe and easy to access.",
        "Front desk staff helped quickly whenever needed.",
        "Morning breakfast was tasty and served on time.",
        "Corridors stay quiet at night for good sleep.",
        "Location is easy to find from the main road.",
        "Housekeeping keeps everything tidy every day.",
        "Checkout was fast with clear billing.",
        "Good natural light and airy room layout.",
        "Requesting room service from the phone was very easy.",
        "Staff helped quickly with extra pillows and blankets.",
        "Room service was prompt whenever we needed water or towels.",
        "Good hygiene standards in both room and bathroom.",
        "The staff listens patiently and handles everything politely.",
        "Pricing feels fair and clear right from the start.",
        "Everything stays neat, clean, and well organized.",
        "They respect your time and respond without delay.",
        "Liked the quick response whenever we tapped for help.",
        "Feels like a genuinely trustworthy local place."
      ],
      c: [
        "Will book again next time.",
        "Recommended for family trips.",
        "Five stars for cleanliness.",
        "Glad to share my feedback here.",
        "Would happily come back again.",
        "Definitely worth checking out.",
        "Solid five stars from my side.",
        "Keep up the great work.",
        "Recommended to friends and family.",
        "Happy to be a regular here.",
        "Really appreciate the honest service.",
        "One of the better places around.",
        "Totally satisfied with the experience.",
        "Thanks to the whole team.",
        "Always a pleasant experience."
      ]
    },
    mr: {
      o: [
        "इथे राहण्याचा अनुभव खूप आरामदायक होता.",
        "रूम्स एकदम स्वच्छ आणि शांत होत्या.",
        "कुटुंबासोबत सुरक्षित राहण्यासाठी चांगले ठिकाण आहे.",
        "प्रवासाचा सर्व थकवा इथे निघून गेला.",
        "चेक-इन अगदी सोपे झाले आणि स्टाफ नम्र आहे.",
        "योग्य बजेटमध्ये चांगली सुविधा मिळाली.",
        "संपूर्ण वास्तव्यात कोणताही त्रास झाला नाही.",
        "हवेशीर रूम आणि प्रसन्न वातावरण आवडले.",
        "मुख्य रस्त्याजवळ असल्यामुळे शोधायला सोपे आहे.",
        "पैशांचा पूर्ण मोबदला मिळाला.",
        "इथला अनुभव मला खूप आवडला.",
        "आज इथे राहून खूप बरे वाटले.",
        "एकंदरीत सेवेवर मी खूप खूश आहे.",
        "संपूर्ण मुक्काम अगदी सुरळीत झाला.",
        "खरंच खूप चांगली सेवा अनुभवायला मिळाली.",
        "रूममध्ये आल्यावर खूप छान आणि फ्रेश वाटले.",
        "प्रवासानंतर आराम करण्यासाठी हे खूप चांगले हॉटेल आहे.",
        "बजेटमध्ये चांगली रूम आणि फास्ट सर्व्हिस मिळाली.",
        "आरामदायक मुक्कामासाठी उत्तम हॉटेल आहे.",
        "लोकेशन छान आहे आणि सर्व्हिस तत्पर आहे."
      ],
      m: [
        "चादरी ताज्या आणि बाथरूम स्वच्छ होते.",
        "गरम पाणी, एसी आणि वाय-फाय व्यवस्थित चालू होते.",
        "पार्किंगची सोय सुरक्षित आणि पुरेशी आहे.",
        "रिसेप्शनवरील स्टाफ लगेच मदत करतो.",
        "सकाळचा नाश्ता चविष्ट आणि वेळेवर मिळाला.",
        "रात्री कोणताही गोंगाट नसल्यामुळे झोप छान लागली.",
        "जवळच जेवणाची आणि इतर दुकाने आहेत.",
        "रोज स्वच्छता व्यवस्थित केली जाते.",
        "चेक-आउट करताना बिलात पूर्ण स्पष्टता होती.",
        "खोलीत उजेड आणि हवा छान येते.",
        "एका टॅपवर रूम सर्व्हिस मिळण्याची सुविधा खूप आवडली.",
        "जादा उशी आणि ब्लँकेट मागितल्यावर लगेच आणून दिले.",
        "पाणी आणि इतर साहित्य मागताच वेळेवर आले.",
        "वॉशरूममधील स्वच्छता खूप आवडली.",
        "इथला स्टाफ शांतपणे ऐकून घेतो आणि आदराने वागतो.",
        "सुरुवातीपासूनच दर योग्य आणि स्पष्ट वाटतात.",
        "सर्व जागा स्वच्छ आणि अगदी नीटनेटकी ठेवली जाते.",
        "ग्राहकाच्या वेळेचा आदर करतात आणि लगेच प्रतिसाद देतात.",
        "स्टाफने प्रत्येक छोट्या गोष्टीची वेळेवर काळजी घेतली.",
        "हे खरोखरच विश्वासार्ह लोकल ठिकाण वाटले."
      ],
      c: [
        "पुढच्या वेळी नक्की इथेच राहू.",
        "फॅमिलीसाठी नक्की शिफारस करतो.",
        "नक्कीच ५ स्टार!",
        "माझा अनुभव इथे शेअर करताना आनंद झाला.",
        "पुन्हा नक्कीच इथे यायला आवडेल.",
        "एकदा नक्की भेट देऊन पहा.",
        "माझ्याकडून नक्कीच ५ स्टार.",
        "असेच चांगले काम सुरू ठेवा.",
        "मित्रांना आणि कुटुंबाला नक्की सुचवेन.",
        "पुन्हा नक्कीच सेवा घेईन.",
        "प्रामाणिक सेवेबद्दल मनापासून धन्यवाद.",
        "या भागातील चांगल्या ठिकाणांपैकी एक आहे.",
        "एकूण अनुभवावर पूर्णपणे खूश आहे.",
        "संपूर्ण टीमचे मनापासून आभार.",
        "इथे आल्यावर नेहमी छान वाटते."
      ]
    },
    hi: {
      o: [
        "यहां ठहरने का अनुभव बहुत आरामदायक रहा।",
        "कमरे बिल्कुल साफ और शांत थे।",
        "परिवार के साथ रुकने के लिए सुरक्षित जगह है।",
        "सफर की सारी थकान यहां दूर हो गई।",
        "चेक-इन आसान रहा और स्टाफ विनम्र है।",
        "बजट में बहुत अच्छी सुविधा मिल गई।",
        "पूरी स्टे के दौरान कोई परेशानी नहीं हुई।",
        "हवादार कमरे और अच्छा माहौल पसंद आया।",
        "मेन रोड के पास होने से पहुंचना आसान है।",
        "पैसा वसूल होटल अनुभव रहा।",
        "यहां का अनुभव मुझे बहुत पसंद आया।",
        "आज यहां रुककर वाकई अच्छा लगा।",
        "कुल मिलाकर सर्विस से काफी संतुष्ट हूं।",
        "पूरा अनुभव बहुत आसान और अच्छा रहा।",
        "सच में बहुत अच्छी सेवा देखने को मिली।",
        "कमरे में आते ही बहुत फ्रेश और साफ लगा।",
        "लंबे सफर के बाद आराम करने के लिए बढ़िया जगह है।",
        "अच्छे बजट में साफ कमरा और तेज सर्विस मिली।",
        "आरामदायक स्टे के लिए बहुत अच्छा होटल है।",
        "लोकेशन बढ़िया है और स्टाफ तुरंत मदद करता है।"
      ],
      m: [
        "चादरें साफ थीं और बाथरूम भी सुथरे थे।",
        "गर्म पानी, एसी और वाई-फाई ठीक से चल रहे थे।",
        "पार्किंग की व्यवस्था सुरक्षित और अच्छी है।",
        "रिसेप्शन स्टाफ हर काम में तुरंत मदद करता है।",
        "सुबह का नाश्ता स्वादिष्ट और समय पर मिला।",
        "रात में बिल्कुल शोर नहीं था, नींद अच्छी आई।",
        "आसपास खाने और जरूरत की दुकानें मौजूद हैं।",
        "हाउसकीपिंग रोज अच्छे से सफाई करती है।",
        "चेक-आउट तेज था और बिल साफ था।",
        "कमरे में रोशनी और वेंटिलेशन बढ़िया है।",
        "एक टैप पर रूम सर्विस बुलाने की सुविधा बहुत अच्छी लगी।",
        "एक्स्ट्रा तकिया और कंबल मांगते ही तुरंत मिल गए।",
        "पानी और तौलिये समय पर कमरे में आ गए।",
        "वॉशरूम और कमरे दोनों में सफाई का पूरा ध्यान रखा गया है।",
        "स्टाफ ध्यान से सुनता है और अच्छे से बात करता है।",
        "शुरुआत से ही दाम सही और साफ लगते हैं।",
        "सारी जगह साफ सुथरी और अच्छे से व्यवस्थित रहती है।",
        "ग्राहक के समय की कद्र करते हैं और तुरंत जवाब देते हैं।",
        "हर छोटी जरूरत का समय पर ध्यान रखा गया।",
        "यह वाकई भरोसेमंद लोकल जगह लगी।"
      ],
      c: [
        "अगली बार भी यहीं रुकेंगे।",
        "फैमिली ट्रिप के लिए बढ़िया है।",
        "पूरे 5 स्टार!",
        "अपना अनुभव यहां साझा करके अच्छा लगा।",
        "दोबारा यहां आना जरूर पसंद करूंगा।",
        "एक बार जरूर ट्राई करके देखें।",
        "मेरी तरफ से पूरे 5 स्टार।",
        "ऐसे ही अच्छा काम जारी रखें।",
        "दोस्तों और परिवार को जरूर बताऊंगा।",
        "आगे भी यहीं आना चाहूंगा।",
        "ईमानदार सर्विस के लिए धन्यवाद।",
        "इस इलाके की अच्छी जगहों में से एक है।",
        "कुल मिलाकर अनुभव से बहुत खुश हूं।",
        "पूरी टीम का दिल से शुक्रिया।",
        "यहां आकर हमेशा अच्छा लगता है।"
      ]
    }
  },

  cafe: {
    en: {
      o: [
        "Loved the coffee and chill vibe here.",
        "Great cafe to hang out with friends.",
        "Really enjoyed the fast food and drinks.",
        "Freshly prepared snacks and awesome taste.",
        "Cozy cafe with a very pleasant atmosphere.",
        "Had a fun evening at this cafe.",
        "Tasty bites and really refreshing cold coffee.",
        "One of the best cafes around here.",
        "Tried their snacks today and loved everything.",
        "Super chill spot for coffee and quick bites.",
        "Nice music, clean tables, and great food.",
        "Really good place to unwind after work.",
        "Loved every bite of the food we ordered.",
        "Great taste and super quick service.",
        "Had a really nice time here today.",
        "Glad we stopped by this cafe.",
        "Everything looked fresh and tasted amazing.",
        "Perfect hangout spot for friends and couples.",
        "Simple, cozy, and very welcoming cafe.",
        "Really satisfied with the drinks and snacks."
      ],
      m: [
        "The fries, sandwiches, and burgers were hot and crisp.",
        "Cold coffee and shakes were thick and balanced.",
        "Orders arrived quickly without making us wait long.",
        "Seating is comfy and the whole cafe feels super clean.",
        "Prices are very pocket friendly for the quality.",
        "Staff is friendly, smiling, and polite with every order.",
        "Calling staff from the table made ordering effortless.",
        "Portion sizes are generous for quick bites and combos.",
        "Food tasted fresh with good seasoning and sauces.",
        "Loved the lighting and calm background music.",
        "Billing and online payment were smooth and fast.",
        "Nice variety of snacks, pizzas, and cold beverages.",
        "Nothing felt stale and drinks were served chilled.",
        "Easy place to sit, chat, and enjoy good food.",
        "They keep tissues, water, and condiments handy.",
        "Even during evening rush, the service stayed quick.",
        "Good hygiene and neatly maintained counter area.",
        "Every item on the menu felt reasonably priced.",
        "Staff listened carefully to our customization requests.",
        "Great presentation and consistent taste every time."
      ],
      c: [
        "Will definitely visit again!",
        "Highly recommended for coffee lovers.",
        "Easily deserves five stars.",
        "Perfect spot to hang out with friends.",
        "Would happily come back soon.",
        "Definitely worth checking out.",
        "Solid five stars from my side.",
        "Keep up the great vibe.",
        "Recommended to friends and family.",
        "Happy to be a regular here.",
        "Really appreciate the friendly service.",
        "One of the best cafes nearby.",
        "Totally satisfied with the visit.",
        "Thanks to the whole team.",
        "Always a great time here."
      ]
    },
    mr: {
      o: [
        "इथली कॉफी आणि वातावरण खूप मस्त आहे.",
        "मित्रांसोबत बसण्यासाठी उत्तम कॅफे आहे.",
        "इथले फास्ट फूड आणि ड्रिंक्स खूप आवडले.",
        "ताजे स्नॅक्स आणि एकदम भन्नाट चव मिळाली.",
        "शांत, स्वच्छ आणि प्रसन्न वातावरण असलेला कॅफे.",
        "आज मित्रांसोबत इथे मस्त वेळ गेला.",
        "चविष्ट स्नॅक्स आणि थंडगार कोल्ड कॉफी मस्त होती.",
        "या भागातील खूप चांगला कॅफे आहे.",
        "आज इथले पदार्थ ट्राय केले आणि खूप आवडले.",
        "कॉफी आणि गप्पांसाठी एकदम परफेक्ट जागा.",
        "छान म्युझिक, स्वच्छ टेबल आणि मस्त खाणे.",
        "दिवसभराचा थकवा घालवण्यासाठी छान ठिकाण आहे.",
        "आम्ही ऑर्डर केलेले सर्व पदार्थ खूप छान होते.",
        "चव मस्त आहे आणि सर्व्हिस एकदम फास्ट आहे.",
        "इथे येऊन खरोखरच खूप मजा आली.",
        "आज या कॅफेला भेट देऊन खूप बरे वाटले.",
        "सर्व काही ताजे आणि छान सर्व्ह केले होते.",
        "मित्रमैत्रिणी आणि फॅमिलीसाठी उत्तम हँगआउट स्पॉट.",
        "साधे, सुंदर आणि स्वागतार्ह कॅफे आहे.",
        "ड्रिंक्स आणि फास्ट फूड दोन्हीवर पूर्ण खूश आहे."
      ],
      m: [
        "बर्गर, सँडविच आणि फ्रायज गरम व क्रिस्पी होते.",
        "कोल्ड कॉफी आणि शेक्स एकदम छान व योग्य गोड होते.",
        "ऑर्डर लवकर आली, जास्त वेळ वाट पाहावी लागली नाही.",
        "बैठक व्यवस्था आरामदायक आणि कॅफे एकदम स्वच्छ आहे.",
        "क्वालिटीच्या तुलनेत दर खूपच योग्य आहेत.",
        "स्टाफ खूप मैत्रीपूर्ण आणि आदराने बोलतो.",
        "टेबलवरून एका टॅपवर स्टाफ बोलवण्याची सोय खूप आवडली.",
        "स्नॅक्स आणि कॉम्बोजचे प्रमाण खूप चांगले आहे.",
        "सॉसेस आणि मसाल्यांची चव एकदम ताजी वाटली.",
        "इथली लायटिंग आणि हलके म्युझिक खूप छान वाटले.",
        "बिलिंग आणि ऑनलाईन पेमेंट अगदी सोपे झाले.",
        "पिझ्झा, पास्ता आणि थंड पेयांची छान व्हरायटी आहे.",
        "प्रत्येक ड्रिंक योग्य थंड आणि फ्रेश सर्व्ह झाले.",
        "निवांत बसून गप्पा मारण्यासाठी उत्तम जागा आहे.",
        "पाणी, टिश्यू आणि सॉसेस वेळेवर उपलब्ध करून दिले.",
        "संध्याकाळच्या गर्दीतही सर्व्हिस वेगात मिळाली.",
        "किचन आणि आजूबाजूची स्वच्छता खूप चांगली आहे.",
        "मेनूमधील सर्व पदार्थांच्या किमती योग्य आहेत.",
        "स्टाफने आमच्या सूचनेनुसार ऑर्डर व्यवस्थित बनवली.",
        "प्रत्येक पदार्थ दिसायला छान आणि चवीला उत्तम होता."
      ],
      c: [
        "पुन्हा नक्कीच येऊ!",
        "कॉफी प्रेमींसाठी नक्की भेट द्या.",
        "मनापासून ५ स्टार!",
        "मित्रांसोबत नक्की ट्राय करा.",
        "पुन्हा नक्कीच इथे यायला आवडेल.",
        "एकदा नक्की भेट देऊन पहा.",
        "माझ्याकडून नक्कीच ५ स्टार.",
        "असेच चांगले काम सुरू ठेवा.",
        "मित्रांना नक्की सुचवेन.",
        "पुन्हा नक्कीच येईन.",
        "उत्तम सेवेबद्दल मनापासून धन्यवाद.",
        "या भागातील सर्वोत्तम कॅफेपैकी एक आहे.",
        "एकूण अनुभवावर पूर्णपणे खूश आहे.",
        "संपूर्ण टीमचे मनापासून आभार.",
        "इथे आल्यावर नेहमी छान वाटते."
      ]
    },
    hi: {
      o: [
        "यहां की कॉफी और माहौल बहुत पसंद आया।",
        "दोस्तों के साथ बैठने के लिए शानदार कैफे है।",
        "यहां का फास्ट फूड और ड्रिंक्स बहुत अच्छे लगे।",
        "ताजे स्नैक्स और कमाल का स्वाद मिला।",
        "शांत, साफ और आरामदायक माहौल वाला कैफे है।",
        "आज दोस्तों के साथ यहां अच्छा समय बीता।",
        "स्वादिष्ट स्नैक्स और ठंडी कोल्ड कॉफी मस्त थी।",
        "इस इलाके का एक बेहतरीन कैफे है।",
        "आज यहां के स्नैक्स ट्राई किए और बहुत पसंद आए।",
        "कॉफी और गपशप के लिए एकदम परफेक्ट जगह है।",
        "अच्छा म्यूजिक, साफ टेबल और बढ़िया खाना।",
        "शाम को रिलैक्स करने के लिए बहुत अच्छी जगह है।",
        "हमने जो भी ऑर्डर किया, सबका स्वाद लाजवाब था।",
        "स्वाद बढ़िया है और सर्विस काफी तेज है।",
        "आज यहां आकर वाकई बहुत मजा आया।",
        "इस कैफे में आकर बहुत अच्छा लगा।",
        "हर चीज ताजी और अच्छे से परोसी गई थी।",
        "दोस्तों और परिवार के लिए बढ़िया हैंगआउट स्पॉट है।",
        "सिंपल, सुंदर और आरामदायक कैफे है।",
        "ड्रिंक्स और स्नैक्स दोनों से बहुत खुश हूं।"
      ],
      m: [
        "बर्गर, सैंडविच और फ्राइज गर्म और क्रिस्पी थे।",
        "कोल्ड कॉफी और शेक एकदम सही और स्वादिष्ट थे।",
        "ऑर्डर जल्दी मिल गया, ज्यादा इंतजार नहीं करना पड़ा।",
        "बैठने की व्यवस्था आरामदायक है और कैफे बिल्कुल साफ है।",
        "क्वालिटी के हिसाब से दाम बहुत सही हैं।",
        "स्टाफ बहुत मिलनसार और विनम्र है।",
        "टेबल से एक टैप में स्टाफ बुलाना बहुत आसान लगा।",
        "स्नैक्स और कॉम्बो की मात्रा काफी अच्छी है।",
        "सॉस और मसालों का स्वाद बिल्कुल ताजा लगा।",
        "लाइटिंग और हल्का म्यूजिक बहुत अच्छा लगा।",
        "बिलिंग और ऑनलाइन पेमेंट आसान और तेज था।",
        "पिज्जा, पास्ता और कोल्ड ड्रिंक्स की अच्छी वैरायटी है।",
        "हर ड्रिंक ठंडा और ताजा सर्व किया गया।",
        "आराम से बैठकर बातें करने के लिए अच्छी जगह है।",
        "पानी, टिश्यू और सॉस तुरंत उपलब्ध कराए गए।",
        "शाम की भीड़ में भी सर्विस काफी तेज रही।",
        "साफ सफाई और काउंटर मैनेजमेंट बहुत अच्छा है।",
        "मेन्यू के सभी आइटम सही कीमत पर हैं।",
        "स्टाफ ने हमारी पसंद के हिसाब से ऑर्डर अच्छे से बनाया।",
        "प्रेजेंटेशन और स्वाद दोनों हर बार बढ़िया रहते हैं।"
      ],
      c: [
        "दोबारा जरूर आएंगे!",
        "कॉफी लवर्स के लिए बेस्ट जगह है।",
        "पूरे 5 स्टार!",
        "दोस्तों के साथ जरूर ट्राई करें।",
        "दोबारा यहां आना जरूर पसंद करूंगा।",
        "एक बार जरूर ट्राई करके देखें।",
        "मेरी तरफ से पूरे 5 स्टार।",
        "ऐसे ही बढ़िया माहौल बनाए रखें।",
        "दोस्तों को जरूर बताऊंगा।",
        "आगे भी यहीं आना चाहूंगा।",
        "बढ़िया सर्विस के लिए धन्यवाद।",
        "इस इलाके के अच्छे कैफे में से एक है।",
        "कुल मिलाकर अनुभव से बहुत खुश हूं।",
        "पूरी टीम का दिल से शुक्रिया।",
        "यहां आकर हमेशा अच्छा लगता है।"
      ]
    }
  }
};

function randomItem(arr) {
  return arr[Math.floor(Math.random() * arr.length)];
}

export function getReviewCounts(cat) {
  const key = cat === "room" ? "room" : (cat === "cafe" ? "cafe" : "table");
  const data = REVIEW_POOLS[key];
  const countLang = (lang) =>
    data[lang].o.length * data[lang].m.length * data[lang].c.length;
  const en = countLang("en");
  const mr = countLang("mr");
  const hi = countLang("hi");
  return { en, mr, hi, total: en + mr + hi };
}

export function generateOnTheFlyReview(cat, lang = "auto", recentList = []) {
  const key = cat === "room" ? "room" : (cat === "cafe" ? "cafe" : "table");
  const data = REVIEW_POOLS[key];
  const langs = ["en", "mr", "hi"];
  const safeLang = lang === "auto" || !data[lang] ? randomItem(langs) : lang;

  const openers = data[safeLang].o;
  const middles = data[safeLang].m;
  const closers = data[safeLang].c;
  const recentSet = new Set(recentList);

  let candidate = "";
  for (let attempt = 0; attempt < 30; attempt++) {
    const o = randomItem(openers);
    const m = randomItem(middles);
    const c = randomItem(closers);
    const style = Math.floor(Math.random() * 4);

    if (style === 0) candidate = `${o} ${m}`;
    else if (style === 1) candidate = `${m} ${c}`;
    else candidate = `${o} ${m} ${c}`;

    if (!recentSet.has(candidate)) break;
  }
  return candidate.trim();
}
