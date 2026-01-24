import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';

const resources = {
  en: {
    translation: {
      nav: {
        home: 'Home',
        showcase: 'Showcase',
        recentWorks: 'Recent Works',
        getEstimate: 'Get Estimate',
        contact: 'Contact',
      },
      hero: {
        brand: 'Auralights',
        tagline: 'Light Up Your Life',
        description: 'Premium custom neon lighting solutions that transform spaces into stunning visual experiences. Crafted with precision, designed with passion.',
        cta: 'Get Estimate',
        explore: 'Explore Gallery',
      },
      showcase: {
        title: 'Neon Light Collection',
        subtitle: 'Discover our premium range of custom neon designs',
        viewAll: 'View All Designs',
      },
      recentWorks: {
        title: 'Recent Works',
        subtitle: 'Crafted with precision and light',
        viewProject: 'View Project',
      },
      estimate: {
        title: 'Get Your Estimate',
        subtitle: 'Design your perfect neon sign and get an instant quote',
        form: {
          name: 'Your Name',
          phone: 'Phone Number',
          neonText: 'Neon Text',
          color: 'Neon Color',
          length: 'Length (meters)',
          breadth: 'Breadth (meters)',
        },
        colors: {
          green: 'Neon Green',
          orange: 'Neon Orange',
          red: 'Neon Red',
          blue: 'Neon Blue',
          pink: 'Neon Pink',
          yellow: 'Neon Yellow',
          white: 'Pure White',
        },
        calculation: {
          area: 'Total Area',
          rate: 'Rate per sq.m',
          estimated: 'Estimated Cost',
        },
        preview: 'AI Preview',
        generating: 'Generating preview...',
        requestEstimate: 'Request Estimate via WhatsApp',
        validation: {
          nameRequired: 'Name is required',
          phoneRequired: 'Phone number is required',
          phoneInvalid: 'Please enter a valid phone number',
          textRequired: 'Neon text is required',
          lengthRequired: 'Length is required',
          breadthRequired: 'Breadth is required',
        },
      },
      footer: {
        tagline: 'Illuminating dreams, one neon at a time',
        contact: 'Contact Us',
        followUs: 'Follow Us',
        copyright: '© 2024 Auralights. All rights reserved.',
      },
      common: {
        loading: 'Loading...',
        error: 'Something went wrong',
        close: 'Close',
      },
    },
  },
  te: {
    translation: {
      nav: {
        home: 'హోమ్',
        showcase: 'షోకేస్',
        recentWorks: 'ఇటీవలి పనులు',
        getEstimate: 'అంచనా పొందండి',
        contact: 'సంప్రదించండి',
      },
      hero: {
        brand: 'ఆరాలైట్స్',
        tagline: 'మీ జీవితాన్ని వెలిగించండి',
        description: 'ప్రీమియం కస్టమ్ నియాన్ లైటింగ్ సొల్యూషన్స్ స్థలాలను అద్భుతమైన దృశ్య అనుభవాలుగా మారుస్తాయి. ఖచ్చితత్వంతో రూపొందించబడింది, అభిరుచితో రూపొందించబడింది.',
        cta: 'అంచనా పొందండి',
        explore: 'గ్యాలరీ అన్వేషించండి',
      },
      showcase: {
        title: 'నియాన్ లైట్ కలెక్షన్',
        subtitle: 'మా ప్రీమియం కస్టమ్ నియాన్ డిజైన్‌లను కనుగొనండి',
        viewAll: 'అన్ని డిజైన్‌లను చూడండి',
      },
      recentWorks: {
        title: 'ఇటీవలి పనులు',
        subtitle: 'ఖచ్చితత్వం మరియు కాంతితో రూపొందించబడింది',
        viewProject: 'ప్రాజెక్ట్ చూడండి',
      },
      estimate: {
        title: 'మీ అంచనా పొందండి',
        subtitle: 'మీ ఖచ్చితమైన నియాన్ సైన్‌ను రూపొందించండి మరియు తక్షణ కోట్ పొందండి',
        form: {
          name: 'మీ పేరు',
          phone: 'ఫోన్ నంబర్',
          neonText: 'నియాన్ టెక్స్ట్',
          color: 'నియాన్ రంగు',
          length: 'పొడవు (మీటర్లు)',
          breadth: 'వెడల్పు (మీటర్లు)',
        },
        colors: {
          green: 'నియాన్ గ్రీన్',
          orange: 'నియాన్ ఆరెంజ్',
          red: 'నియాన్ రెడ్',
          blue: 'నియాన్ బ్లూ',
          pink: 'నియాన్ పింక్',
          yellow: 'నియాన్ ఎల్లో',
          white: 'ప్యూర్ వైట్',
        },
        calculation: {
          area: 'మొత్తం విస్తీర్ణం',
          rate: 'చ.మీ. రేటు',
          estimated: 'అంచనా ధర',
        },
        preview: 'AI ప్రివ్యూ',
        generating: 'ప్రివ్యూ రూపొందిస్తోంది...',
        requestEstimate: 'WhatsApp ద్వారా అంచనా అభ్యర్థించండి',
        validation: {
          nameRequired: 'పేరు అవసరం',
          phoneRequired: 'ఫోన్ నంబర్ అవసరం',
          phoneInvalid: 'దయచేసి చెల్లుబాటు అయ్యే ఫోన్ నంబర్ నమోదు చేయండి',
          textRequired: 'నియాన్ టెక్స్ట్ అవసరం',
          lengthRequired: 'పొడవు అవసరం',
          breadthRequired: 'వెడల్పు అవసరం',
        },
      },
      footer: {
        tagline: 'కలలను ప్రకాశింపజేస్తూ, ఒక నియాన్ వంతున',
        contact: 'మమ్మల్ని సంప్రదించండి',
        followUs: 'మమ్మల్ని అనుసరించండి',
        copyright: '© 2024 ఆరాలైట్స్. అన్ని హక్కులు రిజర్వ్ చేయబడ్డాయి.',
      },
      common: {
        loading: 'లోడ్ అవుతోంది...',
        error: 'ఏదో తప్పు జరిగింది',
        close: 'మూసివేయి',
      },
    },
  },
  hi: {
    translation: {
      nav: {
        home: 'होम',
        showcase: 'शोकेस',
        recentWorks: 'हालिया काम',
        getEstimate: 'अनुमान प्राप्त करें',
        contact: 'संपर्क करें',
      },
      hero: {
        brand: 'ऑरालाइट्स',
        tagline: 'अपनी जिंदगी रोशन करें',
        description: 'प्रीमियम कस्टम नियॉन लाइटिंग सॉल्यूशंस जो स्थानों को अद्भुत दृश्य अनुभवों में बदल देते हैं। सटीकता के साथ निर्मित, जुनून के साथ डिज़ाइन किया गया।',
        cta: 'अनुमान प्राप्त करें',
        explore: 'गैलरी देखें',
      },
      showcase: {
        title: 'नियॉन लाइट कलेक्शन',
        subtitle: 'हमारे प्रीमियम कस्टम नियॉन डिज़ाइन खोजें',
        viewAll: 'सभी डिज़ाइन देखें',
      },
      recentWorks: {
        title: 'हालिया काम',
        subtitle: 'सटीकता और प्रकाश के साथ निर्मित',
        viewProject: 'प्रोजेक्ट देखें',
      },
      estimate: {
        title: 'अपना अनुमान प्राप्त करें',
        subtitle: 'अपना परफेक्ट नियॉन साइन डिज़ाइन करें और तुरंत कोट प्राप्त करें',
        form: {
          name: 'आपका नाम',
          phone: 'फोन नंबर',
          neonText: 'नियॉन टेक्स्ट',
          color: 'नियॉन रंग',
          length: 'लंबाई (मीटर)',
          breadth: 'चौड़ाई (मीटर)',
        },
        colors: {
          green: 'नियॉन ग्रीन',
          orange: 'नियॉन ऑरेंज',
          red: 'नियॉन रेड',
          blue: 'नियॉन ब्लू',
          pink: 'नियॉन पिंक',
          yellow: 'नियॉन येलो',
          white: 'प्योर व्हाइट',
        },
        calculation: {
          area: 'कुल क्षेत्रफल',
          rate: 'प्रति वर्ग मी. दर',
          estimated: 'अनुमानित लागत',
        },
        preview: 'AI प्रीव्यू',
        generating: 'प्रीव्यू बना रहे हैं...',
        requestEstimate: 'WhatsApp पर अनुमान अनुरोध करें',
        validation: {
          nameRequired: 'नाम आवश्यक है',
          phoneRequired: 'फोन नंबर आवश्यक है',
          phoneInvalid: 'कृपया एक वैध फोन नंबर दर्ज करें',
          textRequired: 'नियॉन टेक्स्ट आवश्यक है',
          lengthRequired: 'लंबाई आवश्यक है',
          breadthRequired: 'चौड़ाई आवश्यक है',
        },
      },
      footer: {
        tagline: 'सपनों को रोशन करना, एक नियॉन करके',
        contact: 'संपर्क करें',
        followUs: 'हमें फॉलो करें',
        copyright: '© 2024 ऑरालाइट्स। सर्वाधिकार सुरक्षित।',
      },
      common: {
        loading: 'लोड हो रहा है...',
        error: 'कुछ गलत हो गया',
        close: 'बंद करें',
      },
    },
  },
};

i18n
  .use(initReactI18next)
  .init({
    resources,
    lng: 'en',
    fallbackLng: 'en',
    interpolation: {
      escapeValue: false,
    },
  });

export default i18n;
