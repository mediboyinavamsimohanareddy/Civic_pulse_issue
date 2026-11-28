import React, { createContext, useContext, useState, useEffect } from 'react';

const translations = {
  EN: {
    home: 'Home',
    civicMap: 'Civic Map',
    communityIssues: 'Community Issues',
    login: 'Login',
    register: 'Register',
    overview: 'Overview',
    reportAnIssue: 'Report an Issue',
    myReports: 'My Reports',
    adminDashboard: 'Admin Dashboard',
    allIssues: 'All Issues',
    duplicateReports: 'Duplicate Reports',
    analytics: 'Analytics',
    signOut: 'Sign Out',
    welcomeHero: 'Smarter Cities Start With Every Citizen.',
    heroSubtext: 'CivicPulse combines Gemini AI visual analysis, precise geospatial mapping, and a transparent Civic Impact Score engine to turn citizen reports into swift municipal actions.',
    reportIssueNow: 'Report an Issue Now',
    exploreMap: 'Explore Civic Map',
    totalIssuesReported: 'Total Issues Reported',
    resolvedIssues: 'Resolved Issues',
    activeInspections: 'Active Inspections',
    participatingCitizens: 'Participating Citizens',
    pulseBotHeader: 'PulseBot AI Assistant',
    pulseBotSubtext: 'Online • Instant Guidance'
  },
  HI: {
    home: 'होम',
    civicMap: 'नागरिक मानचित्र',
    communityIssues: 'सामुदायिक मुद्दे',
    login: 'लॉग इन',
    register: 'पंजीकरण',
    overview: 'अवलोकन',
    reportAnIssue: 'समस्या की रिपोर्ट करें',
    myReports: 'मेरी रिपोर्ट',
    adminDashboard: 'एडमिन डैशबोर्ड',
    allIssues: 'सभी मुद्दे',
    duplicateReports: 'डुप्लिकेट रिपोर्ट',
    analytics: 'विश्लेषण',
    signOut: 'साइन आउट',
    welcomeHero: 'स्मार्ट शहरों की शुरुआत हर नागरिक से होती है।',
    heroSubtext: 'सिविकपल्स जेमिनी एआई दृश्य विश्लेषण, सटीक भू-स्थानिक मैपिंग और पारदर्शी प्रभाव स्कोर का उपयोग करता है।',
    reportIssueNow: 'अभी रिपोर्ट दर्ज करें',
    exploreMap: 'मानचित्र देखें',
    totalIssuesReported: 'कुल रिपोर्ट की गई समस्याएं',
    resolvedIssues: 'हल किए गए मुद्दे',
    activeInspections: 'सक्रिय निरीक्षण',
    participatingCitizens: 'भाग लेने वाले नागरिक',
    pulseBotHeader: 'पल्सबॉट एआई सहायक',
    pulseBotSubtext: 'ऑनलाइन • त्वरित मार्गदर्शन'
  },
  TE: {
    home: 'హోమ్',
    civicMap: 'సివిక్ మ్యాప్',
    communityIssues: 'కమ్యూనిటీ సమస్యలు',
    login: 'లాగిన్',
    register: 'రిజిస్టర్',
    overview: 'అవలోకనం',
    reportAnIssue: 'సమస్యను నివేదించండి',
    myReports: 'నా నివేదికలు',
    adminDashboard: 'అడ్మిన్ డాష్‌బోర్డ్',
    allIssues: 'అన్ని సమస్యలు',
    duplicateReports: 'డూప్లికేట్ నివేదికలు',
    analytics: 'విశ్లేషణలు',
    signOut: 'సైన్ అవుట్',
    welcomeHero: 'స్మార్ట్ నగరాలు ప్రతి పౌరుడితోనే ప్రారంభమవుతాయి.',
    heroSubtext: 'సివిక్ పల్స్ జెమిని AI విశ్లేషణ, ఖచ్చితమైన మ్యాపింగ్ మరియు స్పష్టమైన ఇంపాక్ట్ స్కోర్‌ను ఉపయోగిస్తుంది.',
    reportIssueNow: 'ఇప్పుడే సమస్యను నివేదించండి',
    exploreMap: 'మ్యాప్‌ను పరిశీలించండి',
    totalIssuesReported: 'మొత్తం నమోదు చేసిన సమస్యలు',
    resolvedIssues: 'పరిష్కరించబడిన సమస్యలు',
    activeInspections: 'పరిశీలనలో ఉన్నవి',
    participatingCitizens: 'పాల్గొంటున్న పౌరులు',
    pulseBotHeader: 'పల్స్ బాట్ AI సహాయకుడు',
    pulseBotSubtext: 'ఆన్‌లైన్ • తక్షణ మార్గదర్శకత్వం'
  }
};

const LanguageContext = createContext();

export const LanguageProvider = ({ children }) => {
  const [language, setLanguage] = useState(() => {
    return localStorage.getItem('civicpulse_lang') || 'EN';
  });

  useEffect(() => {
    localStorage.setItem('civicpulse_lang', language);
  }, [language]);

  const t = (key) => {
    return translations[language]?.[key] || translations['EN']?.[key] || key;
  };

  return (
    <LanguageContext.Provider value={{ language, setLanguage, t }}>
      {children}
    </LanguageContext.Provider>
  );
};

export const useLanguage = () => {
  const context = useContext(LanguageContext);
  if (!context) {
    return {
      language: 'EN',
      setLanguage: () => {},
      t: (key) => key
    };
  }
  return context;
};
