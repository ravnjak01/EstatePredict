import { createContext, useContext, useEffect, useState, type ReactNode } from "react";

export type Language = "en" | "bs";

const translations = {
  en: {
    navHome: "Home",
    navPrediction: "Price prediction",
    getEstimate: "Get estimate",
    brandHome: "EstatePredict home",
    mainNavigation: "Main navigation",
    eyebrow: "Smart property valuation",
    heroTitleStart: "Know your property's",
    heroTitleEnd: "true value.",
    heroLead: "Get an accurate, data-informed price estimate in seconds. Built for buyers, sellers, and professionals.",
    predictPropertyPrice: "Predict property price",
    howItWorks: "How it works",
    estimatedValue: "Estimated value",
    marketTrend: "market trend",
    stepOneTitle: "Enter property details",
    stepOneText: "Add the location, size, rooms, and key features of the property.",
    stepTwoTitle: "We analyze the market",
    stepTwoText: "Our model compares your inputs with relevant property data.",
    stepThreeTitle: "Receive an estimate",
    stepThreeText: "Get a clear price and price-per-square-meter prediction instantly.",
    backHome: "Back to home",
    modernHouse: "Modern house",
    switchLanguage: "Switch language",
    propertyValuation: "Property valuation",
    estimateTitle: "Estimate property price",
    estimateIntro: "Enter the property details below for an instant market estimate.",
    area: "Area",
    areaPlaceholder: "e.g. 85",
    rooms: "Number of rooms",
    roomsPlaceholder: "e.g. 3",
    yearBuilt: "Year built",
    yearPlaceholder: "e.g. 2005",
    condition: "Condition",
    selectCondition: "Select condition",
    newConstruction: "New Construction",
    needsRenovation: "Needs Renovation",
    renovated: "Renovated",
    goodCondition: "Good Condition",
    location: "Location",
    selectLocation: "Select location",
    propertyType: "Property type",
    selectPropertyType: "Select property type",
    hasParking: "Has parking",
    hasLift: "Has lift",
    predicting: "Predicting...",
    predictPrice: "Predict price",
    loadError: "Failed to load locations and property types.",
    predictionError: "Prediction failed.",
    predictionResult: "Prediction result",
    predictedPrice: "Predicted price:",
    pricePerMeter: "Price per m²:",
    account: "Account",
    signIn: "Sign in",
    signOut: "Sign out",
    welcomeBack: "Welcome to EstatePredict",
    authPrompt: "Sign in or create an account to continue. You can also explore as a guest.",
    loginTab: "Log in",
    registerTab: "Create account",
    firstName: "First name",
    lastName: "Last name",
    email: "Email address",
    password: "Password",
    confirmPassword: "Confirm password",
    passwordHint: "At least 8 characters, including uppercase, lowercase, and a number.",
    continueAsGuest: "Continue as guest",
    signingIn: "Signing in...",
    creatingAccount: "Creating account...",
    loginFailed: "We couldn't sign you in. Check your email and password and try again.",
    registerFailed: "We couldn't create your account. Check your details and try again.",
    passwordMismatch: "The passwords do not match.",
    passwordRequirements: "Use at least 8 characters with uppercase, lowercase, and a number.",
    connectionError: "Unable to connect. Please try again.",
    authLoading: "Checking your session...",
    signedInAs: "Signed in as",
    signOutFailed: "Could not end the session with the server. Please try again.",
  },
  bs: {
    navHome: "Početna",
    navPrediction: "Procjena cijene",
    getEstimate: "Dobij procjenu",
    brandHome: "EstatePredict početna",
    mainNavigation: "Glavna navigacija",
    eyebrow: "Pametna procjena nekretnina",
    heroTitleStart: "Saznaj",
    heroTitleEnd: "pravu vrijednost.",
    heroLead: "Dobijte preciznu procjenu cijene zasnovanu na podacima za nekoliko sekundi. Namijenjeno kupcima, prodavcima i profesionalcima.",
    predictPropertyPrice: "Procijeni cijenu nekretnine",
    howItWorks: "Kako radi",
    estimatedValue: "Procijenjena vrijednost",
    marketTrend: "trenda na tržištu",
    stepOneTitle: "Unesite podatke o nekretnini",
    stepOneText: "Dodajte lokaciju, veličinu, broj soba i ključne karakteristike nekretnine.",
    stepTwoTitle: "Analiziramo tržište",
    stepTwoText: "Naš model uspoređuje vaše podatke sa relevantnim podacima o nekretninama.",
    stepThreeTitle: "Dobijte procjenu",
    stepThreeText: "Odmah dobijte jasnu procjenu cijene i cijene po kvadratnom metru.",
    backHome: "Nazad na početnu",
    modernHouse: "Moderna kuća",
    switchLanguage: "Promijeni jezik",
    propertyValuation: "Procjena nekretnine",
    estimateTitle: "Procijeni cijenu nekretnine",
    estimateIntro: "Ispod unesite podatke o nekretnini za trenutnu procjenu.",
    area: "Površina",
    areaPlaceholder: "npr. 85",
    rooms: "Broj soba",
    roomsPlaceholder: "npr. 3",
    yearBuilt: "Godina izgradnje",
    yearPlaceholder: "npr. 2005",
    condition: "Stanje",
    selectCondition: "Odaberite stanje",
    newConstruction: "Novogradnja",
    needsRenovation: "Potrebna renovacija",
    renovated: "Renovirano",
    goodCondition: "Dobro stanje",
    location: "Lokacija",
    selectLocation: "Odaberite lokaciju",
    propertyType: "Vrsta nekretnine",
    selectPropertyType: "Odaberite vrstu",
    hasParking: "Ima parking",
    hasLift: "Ima lift",
    predicting: "Procjenjuje se...",
    predictPrice: "Procijeni cijenu",
    loadError: "Učitavanje lokacija i vrsta nekretnina nije uspjelo.",
    predictionError: "Procjena nije uspjela.",
    predictionResult: "Rezultat procjene",
    predictedPrice: "Procijenjena cijena:",
    pricePerMeter: "Cijena po m²:",
    account: "Nalog",
    signIn: "Prijava",
    signOut: "Odjava",
    welcomeBack: "Dobro došli u EstatePredict",
    authPrompt: "Prijavite se ili napravite nalog za nastavak. Možete nastaviti i kao gost.",
    loginTab: "Prijava",
    registerTab: "Napravi nalog",
    firstName: "Ime",
    lastName: "Prezime",
    email: "Email adresa",
    password: "Lozinka",
    confirmPassword: "Potvrdite lozinku",
    passwordHint: "Najmanje 8 znakova, uključujući veliko i malo slovo te broj.",
    continueAsGuest: "Nastavi kao gost",
    signingIn: "Prijavljivanje...",
    creatingAccount: "Kreiranje naloga...",
    loginFailed: "Prijava nije uspjela. Provjerite email i lozinku pa pokušajte ponovo.",
    registerFailed: "Nalog nije moguće kreirati. Provjerite podatke i pokušajte ponovo.",
    passwordMismatch: "Lozinke se ne podudaraju.",
    passwordRequirements: "Koristite najmanje 8 znakova, veliko i malo slovo te broj.",
    connectionError: "Povezivanje nije uspjelo. Pokušajte ponovo.",
    authLoading: "Provjera sesije...",
    signedInAs: "Prijavljeni ste kao",
    signOutFailed: "Odjava sa servera nije uspjela. Pokušajte ponovo.",
  },
} as const;

type TranslationKey = keyof typeof translations.en;

interface I18nContextValue {
  language: Language;
  setLanguage: (language: Language) => void;
  t: (key: TranslationKey) => string;
  formatNumber: (value: number) => string;
}

const I18nContext = createContext<I18nContextValue | null>(null);

const getInitialLanguage = (): Language => {
  const saved = localStorage.getItem("estatepredict-language");
  if (saved === "bs" || saved === "en") return saved;
  return navigator.language.toLowerCase().startsWith("bs") ? "bs" : "en";
};

export const I18nProvider = ({ children }: { children: ReactNode }) => {
  const [language, setLanguageState] = useState<Language>(getInitialLanguage);

  useEffect(() => {
    localStorage.setItem("estatepredict-language", language);
    document.documentElement.lang = language;
  }, [language]);

  const setLanguage = (nextLanguage: Language) => setLanguageState(nextLanguage);

  const t = (key: TranslationKey) => translations[language][key];
  const formatNumber = (value: number) =>
    value.toLocaleString(language === "bs" ? "bs-BA" : "en-US");

  return (
    <I18nContext.Provider value={{ language, setLanguage, t, formatNumber }}>
      {children}
    </I18nContext.Provider>
  );
};

export const useTranslation = () => {
  const context = useContext(I18nContext);
  if (!context) throw new Error("useTranslation must be used within I18nProvider");
  return context;
};
