export const CLUSTERS = [
  {
    k: "A",
    t: "Rekrytointi & Osaajahankinta",
    ctx: "Hankinta, esikarsinta, ATS-työnkulut, haastattelut, suosittelijat, tarjoukset, sopimukset ja työnantajabrändi.",
  },
  {
    k: "B",
    t: "Perehdytys · Lähtöprosessi · Elinkaari",
    ctx: "Esiperehdytyksestä lähtöön: tunnusten provisiointi, koulutusten seuranta, työtodistukset ja tunnusten purku.",
  },
  {
    k: "C",
    t: "Palkanlaskenta · Korvaukset · Edut · Kulut",
    ctx: "Tulorekisteri, TyEL, Verohallinto, päivärahat, luontoisedut ja palkka-avoimuus tekevät klusterista euroissa nopeasti mitattavan.",
  },
  {
    k: "D",
    t: "Työaika · Läsnäolo · Poissaolot · Henkilöstö",
    ctx: "Työaika, vuorot, lomat, sairauspoissaolot, Kela ja työterveys. Runsaasti sääntöperusteista automaatiota.",
  },
  {
    k: "E",
    t: "Suoritus · Oppiminen · Sitoutuminen · Viestintä",
    ctx: "Kehityskeskustelut, OKR:t, palaute, oppiminen, osaaminen ja sisäinen viestintä. Ihminen pysyy päätöksissä mukana.",
  },
  {
    k: "F",
    t: "Compliance · Ops · Analytiikka · Työterveys · Dokumentit",
    ctx: "Dokumentit, säilytysajat, HR-palvelu, raportointi, työterveys, YT ja CSRD. Suomalainen sääntely on osa tuotetta.",
  },
];

const defaults = {
  A: {
    tools: ["ATS", "LLM", "Teams/Slack", "Workflow"],
    fin: ["GDPR", "Yhdenvertaisuuslaki"],
  },
  B: {
    tools: ["HRIS", "Entra ID", "Visma Sign", "Workflow"],
    fin: ["Työsopimuslaki", "GDPR"],
  },
  C: {
    tools: ["Palkanlaskenta", "Verohallinto", "Rules engine", "BI"],
    fin: ["Tulorekisteri", "TES", "Verohallinto"],
  },
  D: {
    tools: ["Työajanseuranta", "HRIS", "Rules engine", "Kela"],
    fin: ["Työaikalaki", "TES", "GDPR"],
  },
  E: {
    tools: ["HRIS", "LLM", "LMS", "People analytics"],
    fin: ["GDPR", "Yhteistoimintalaki"],
  },
  F: {
    tools: ["M-Files", "SharePoint", "RAG", "Workflow"],
    fin: ["GDPR", "TES", "Yhteistoimintalaki"],
  },
};

function makeProcess(c, n, t, s, overrides = {}) {
  const base = defaults[c] || { tools: ["Workflow"], fin: [] };
  return {
    c,
    n,
    t,
    s,
    what:
      overrides.what ||
      `Automatisoi prosessin "${t}" suomalaisen HR-ympäristön, järjestelmäintegraatioiden ja sääntelyn reunaehdoilla.`,
    why:
      overrides.why ||
      (s >= 9
        ? "Korkea pisteytys, koska prosessi on pääosin sääntö- tai työnkulkupohjainen ja markkinalla on kypsiä työkaluja."
        : s >= 7
          ? "Hyvä automaatiokohde, mutta onnistuminen vaatii asiakkaan järjestelmäkentän, datan ja hyväksyntäpolkujen huolellista mallinnusta."
          : s >= 5
            ? "Keskivaikea kohde: tekninen toteutus on mahdollinen, mutta sääntely, integraatiot tai organisaation hyväksyntä rajaavat autonomiaa."
            : "Matala pisteytys, koska prosessi koskee vahvasti oikeudellista, eettistä tai henkilöstöpoliittista harkintaa."),
    tools: overrides.tools || base.tools,
    pilot:
      overrides.pilot ||
      (s >= 8
        ? "2-4 viikon pilotti rajatulla yksiköllä, historiallisella datalla ja selkeällä hyväksyntäportilla."
        : "4-8 viikon pilotti, jossa automaatio ajetaan ensin varjotilassa ja päätösvalta pidetään ihmisellä."),
    risks:
      overrides.risks ||
      "Tärkeimmät riskit ovat datan laatu, järjestelmäkohtaiset rajapinnat, käyttäjien hyväksyntä ja auditointijäljen riittävyys.",
    save:
      overrides.save ||
      (s >= 8
        ? "Tyypillisesti mitattava ajansäästö ja nopea takaisinmaksu yhden tai kahden kvartaalin sisällä."
        : "Arvo syntyy ensisijaisesti riskin pienentämisestä, laadun paranemisesta ja valmistelutyön vähenemisestä."),
    fin: overrides.fin || base.fin,
  };
}

export const DEFAULT_PROCESSES = [
  makeProcess("A", 1, "Tehtäväkuvausten generointi (FI/EN, TES-tietoinen)", 9),
  makeProcess("A", 2, "Monikanavajakelu työpaikkailmoituksille", 8),
  makeProcess("A", 3, "CV-esikarsinta ja shortlist (human-in-loop)", 7, {
    fin: ["GDPR Art 22", "Tietosuojavaltuutettu", "Yhdenvertaisuuslaki"],
  }),
  makeProcess("A", 4, "Anonyymi rekrytointi", 8),
  makeProcess("A", 5, "Hakijaviestinnän sekvenssit", 9),
  makeProcess("A", 6, "Haastattelujen ajanvaraus", 9, { fin: [] }),
  makeProcess("A", 7, "AI-haastattelumuistiinpanot ja -yhteenvedot", 8),
  makeProcess("A", 8, "Asynkroniset videohaastattelut", 7, { fin: ["EU AI Act"] }),
  makeProcess("A", 9, "AI-haastattelija (keskusteleva esikarsinta)", 6, { fin: ["EU AI Act Art 50"] }),
  makeProcess("A", 10, "Soveltuvuus- ja kykytestien orkestrointi", 7, { fin: [] }),
  makeProcess("A", 11, "Suosittelijatarkistusten automatisointi", 8),
  makeProcess("A", 12, "Tarjouksen ja työsopimuksen generointi", 8, { fin: ["TES", "Työsopimuslaki"] }),
  makeProcess("A", 13, "Sähköisen allekirjoituksen polku", 9, { tools: ["Visma Sign", "Signom", "Suomi.fi", "DocuSign"], fin: ["eIDAS", "Suomi.fi"] }),
  makeProcess("A", 14, "Talenttien uudelleenlöytö ja silver medalist -outreach", 8),
  makeProcess("A", 15, "Boomerang- ja alumni-outreach", 7),
  makeProcess("A", 16, "Sisäisen suositteluohjelman automatisointi", 8, { fin: [] }),
  makeProcess("A", 17, "Työnantajabrändin sisältötuotanto", 8, { fin: [] }),

  makeProcess("B", 1, "Esiperehdytys ja dokumenttien keruu", 9, { fin: ["Vero suorasiirto", "Työsopimuslaki", "GDPR"] }),
  makeProcess("B", 2, "Päivän 0/1/30/90 perehdytyspolut", 8, { fin: [] }),
  makeProcess("B", 3, "IT-tunnusten provisiointi (SCIM/SSO)", 9, { tools: ["Entra ID", "Okta Workflows", "JumpCloud", "BetterCloud"], fin: [] }),
  makeProcess("B", 4, "Laitteiden provisiointi ja omaisuuden seuranta", 6, { fin: [] }),
  makeProcess("B", 5, "Pakollisten koulutusten määrittely ja seuranta", 8, { fin: ["Ilmoittajansuojelulaki", "Työturvallisuuslaki"] }),
  makeProcess("B", 6, "Kummin nimeäminen ja esihenkilön tarkistuslista", 7, { fin: [] }),
  makeProcess("B", 7, "Koeajan seuranta", 8, { fin: ["Työsopimuslaki 1:4", "TES"] }),
  makeProcess("B", 8, "Sisäiset siirrot, ylennykset ja roolimuutokset", 7, { fin: ["Työsopimuslaki", "TES"] }),
  makeProcess("B", 9, "Perhevapaan alkamis- ja paluuprosessi", 7, { fin: ["Perhevapaalaki 2022", "Kela", "GDPR"] }),
  makeProcess("B", 10, "Lähtöhaastattelu ja lähtöprosessin orkestrointi", 8, { fin: ["Yhteistoimintalaki"] }),
  makeProcess("B", 11, "Tunnusten purku (GDPR-yhteensopivasti)", 9, { fin: ["GDPR", "Tietosuojavaltuutettu"] }),
  makeProcess("B", 12, "Omaisuuden palautuksen seuranta", 7, { fin: ["Työsopimuslaki"] }),
  makeProcess("B", 13, "Työtodistuksen automaattinen generointi", 9, { fin: ["Työsopimuslaki 6:7"] }),
  makeProcess("B", 14, "Alumniverkosto ja boomerang-rekrytointi", 7, { fin: ["GDPR"] }),
  makeProcess("B", 15, "Vakuutusten ja jäsenyyksien päättäminen", 7, { fin: ["Yksityisyyden suoja työelämässä -laki"] }),
  makeProcess("B", 16, "Vuorotteluvapaa ja opintovapaa", 6, { fin: ["Vuorotteluvapaalaki", "TE-toimisto"] }),

  makeProcess("C", 1, "Tulorekisteri-ilmoitusten automaatio", 9, { tools: ["Tulorekisteri API", "Suomi.fi-valtuutus", "Mepco", "Procountor"], fin: ["Tulorekisteri", "Verohallinto", "Suomi.fi"] }),
  makeProcess("C", 2, "Palkka-ajon poikkeamatarkistukset (ennen ajoa)", 9),
  makeProcess("C", 3, "TyEL- / työeläkeilmoitukset", 8, { fin: ["TyEL", "Tela", "Verohallinto"] }),
  makeProcess("C", 4, "Vuosilomakertymä (vuosilomalaki)", 9, { fin: ["Vuosilomalaki", "TES"] }),
  makeProcess("C", 5, "Kuittien OCR + tilikoodaus", 9, { tools: ["Claude vision", "GPT-4o", "eTasku", "Procountor"], fin: ["Verohallinto alv-kannat"] }),
  makeProcess("C", 6, "Kilometrikorvauksen automaatio", 9, { fin: ["Verohallinto", "GDPR"] }),
  makeProcess("C", 7, "Päivärahojen automaatio", 9, { fin: ["Verohallinto"] }),
  makeProcess("C", 8, "Etujen valinta (ePassi/Edenred/Smartum)", 8, { tools: ["ePassi API", "Edenred", "Smartum", "Eazybreak"], fin: ["Verohallinto luontoisetu"] }),
  makeProcess("C", 9, "Työsuhdeauton verotettava etu", 8, { fin: ["Verohallinto autoetu"] }),
  makeProcess("C", 10, "Palkankorotuskierroksen automaatio", 8, { fin: ["TES yleiskorotus", "Tasa-arvolaki"] }),
  makeProcess("C", 11, "Bonusten laskenta- ja maksumoottori", 8, { fin: ["Tulorekisteri", "Henkilöstörahastolaki"] }),
  makeProcess("C", 12, "Optio-/osakeohjelman hallinnointi", 7, { fin: ["Verohallinto työsuhdeoptiot", "Tulorekisteri"] }),
  makeProcess("C", 13, "Total Reward -kokonaiskorvauserittelyt", 9, { fin: ["TyEL"] }),
  makeProcess("C", 14, "Palkkavertailudatan keruu", 7, { fin: ["Akava", "EK"] }),
  makeProcess("C", 15, "Palkkatasa-arvon auditointi & EU:n palkka-avoimuus", 6, { fin: ["EU 2023/970", "Tasa-arvolaki", "Tasa-arvovaltuutettu"] }),
  makeProcess("C", 16, "Palkkalaskelman Q&A-itsepalvelubotti", 9, { fin: ["Verohallinto", "TES", "GDPR"] }),

  makeProcess("D", 1, "Työajan kirjaus ja validointi (sisään/ulos)", 9, { fin: ["Työaikalaki", "Yhteistoimintalaki", "Veronumero"] }),
  makeProcess("D", 2, "Projektityöajan seuranta ja laskutettavien tuntien kohdistus", 8, { fin: [] }),
  makeProcess("D", 3, "Ylityöseuranta ja työaikalain noudattaminen", 8, { fin: ["Työaikalaki", "TES"] }),
  makeProcess("D", 4, "Työvuorosuunnittelu ja automaattinen vuorolista", 7, { fin: ["EU:n alustatyödirektiivi", "Yhteistoimintalaki"] }),
  makeProcess("D", 5, "Vuoronvaihto ja avointen vuorojen markkinapaikka", 9, { fin: ["Yhdenvertaisuuslaki"] }),
  makeProcess("D", 6, "Päivystys ja päivystyskorvauksen laskenta", 7, { fin: ["TES", "KKO 2024:32"] }),
  makeProcess("D", 7, "Vuosiloman haku, hyväksyntä ja ennuste", 9, { fin: ["Vuosilomalaki", "TES"] }),
  makeProcess("D", 8, "Sairauspoissaolon omailmoitus", 9, { fin: ["TES omailmoitus", "GDPR", "Sairausvakuutuslaki"] }),
  makeProcess("D", 9, "Lääkärintodistuksen OCR ja käsittely", 7, { fin: ["Kanta", "GDPR-erityisryhmä", "Työterveyshuoltolaki"] }),
  makeProcess("D", 10, "Kelan sairauspäivärahahakemuksen automatisointi", 8, { fin: ["Kela", "Kelmu", "Suomi.fi"] }),
  makeProcess("D", 11, "Kelan vanhempainpäivärahan koordinointi", 7, { fin: ["Perhevapaalaki 2022", "Kela", "TES-täydennys"] }),
  makeProcess("D", 12, "Työterveyshuollon koordinointi", 7, { fin: ["Työterveyshuoltolaki", "Kela KL1/KL2", "Sairausvakuutuslaki"] }),
  makeProcess("D", 13, "Etätyön ja sen vaatimustenmukaisuuden seuranta", 6, { fin: ["GDPR art. 88", "Yhteistoimintalaki", "Yksityisyyden suoja työelämässä"] }),
  makeProcess("D", 14, "Työaikapankki ja saldovapaat", 8, { fin: ["TES", "Paikallinen sopimus"] }),
  makeProcess("D", 15, "Arkipyhien ja TES-aikalisien sääntömoottori", 8, { fin: ["TES"] }),
  makeProcess("D", 16, "Kausityöntekijöiden ja vuokratyövoiman työaika", 7, { fin: ["Tilaajavastuulaki", "Veronumero", "Tilaajavastuu.fi"] }),

  makeProcess("E", 1, "Kehityskeskustelun valmistelu ja yhteenveto", 8, { fin: ["Yhteistoimintalaki"] }),
  makeProcess("E", 2, "OKR-tavoitteiden laadinta ja kaskadointi", 8, { fin: ["GDPR Art 22"] }),
  makeProcess("E", 3, "360-asteen palautteen orkestrointi", 7, { fin: ["GDPR", "anonymiteettiraja"] }),
  makeProcess("E", 4, "Kalibrointitilaisuuden tuki", 6, { fin: ["GDPR Art 22", "Yhteistoimintalaki"] }),
  makeProcess("E", 5, "Seuraajasuunnittelu ja 9-laatikko", 5, { fin: ["GDPR Art 22"] }),
  makeProcess("E", 6, "eNPS- ja pulssikyselyiden ajaminen", 9, { tools: ["Eletive", "Vibemetrics", "Siqni"], fin: ["GDPR", "anonymiteettiraja"] }),
  makeProcess("E", 7, "Lähtökysely ja alumni-intelligenssi", 9, { fin: ["GDPR"] }),
  makeProcess("E", 8, "Sitoutumisanalytiikka ja vaihtuvuusennuste", 6, { fin: ["GDPR Art 22", "Yhteistoimintalaki", "Akava/SAK"] }),
  makeProcess("E", 9, "Osaamismatriisin ylläpito", 7, { fin: ["GDPR"] }),
  makeProcess("E", 10, "Pakollisten koulutusten seuranta ja muistutus", 10, { fin: ["Työturvallisuuslaki", "Hygieniapassi", "Tulityökortti"] }),
  makeProcess("E", 11, "LMS-kurssien jakaminen ja kuratointi", 8, { fin: [] }),
  makeProcess("E", 12, "Mikro-oppiminen ja tekoälysuositukset", 8, { fin: [] }),
  makeProcess("E", 13, "Mentorointi-parit ja sisäinen liikkuvuus", 7, { fin: [] }),
  makeProcess("E", 14, "Urapolkugeneraattori", 7, { fin: [] }),
  makeProcess("E", 15, "PIP-luonnokset ja suoritusdokumentointi", 4, { fin: ["Työsopimuslaki luku 7", "GDPR Art 22"] }),
  makeProcess("E", 16, "Palkkakatselmuksen syötesynteesi", 6, { fin: ["GDPR Art 22", "TES", "Tasa-arvolaki"] }),
  makeProcess("E", 17, "Palkitsemisohjelmat ja sisäinen uutiskirje", 8, { fin: [] }),
  makeProcess("E", 18, "Tietopankki- ja intranet-agentti", 8, { fin: ["GDPR"] }),

  makeProcess("F", 1, "TES-tulkinta ja muutosten seuranta", 5, { fin: ["TES", "EK", "PALTA", "Työtuomioistuin"] }),
  makeProcess("F", 2, "GDPR-tietopyynnöt (DSAR)", 7, { fin: ["GDPR Art 15-22", "Tietosuojavaltuutettu", "Yksityisyyden suoja työelämässä"] }),
  makeProcess("F", 3, "Henkilöstökäsikirjan ylläpito", 8, { fin: ["Finlex", "TES", "Yhteistoimintalaki"] }),
  makeProcess("F", 4, "Sopimuspohjat ja elinkaarihallinta", 8, { fin: ["Työsopimuslaki", "Liikesalaisuuslaki", "Työsuhdekeksintölaki", "Kilpailukielto"] }),
  makeProcess("F", 5, "NDA-seuranta ja vastapuolirekisteri", 9, { fin: ["Asiakastieto", "Bisnode"] }),
  makeProcess("F", 6, "Sähköisen allekirjoituksen orkestrointi", 9, { tools: ["Visma Sign", "OneFlow", "DocuSign", "Adobe Sign"], fin: ["eIDAS", "Sopimusvapaus"] }),
  makeProcess("F", 7, "Työluvat (Migri, Enter Finland, Blue Card)", 6, { fin: ["Migri", "Enter Finland", "EU Blue Card", "Ulkomaalaislaki"] }),
  makeProcess("F", 8, "Taustaselvitykset (turvallisuusselvitys, rikosrekisteriote)", 7, { fin: ["Suojelupoliisi", "Oikeusrekisterikeskus", "Varhaiskasvatuslaki §73", "FIN-FSA"] }),
  makeProcess("F", 9, "HR-tukipalvelun Tier-1", 9, { tools: ["Moveworks", "Leena AI", "Sana", "Microsoft Copilot Studio"], fin: ["TES", "Perhevapaalaki", "GDPR"] }),
  makeProcess("F", 10, "HR-tikettien triagointi ja vastaanotto", 8, { fin: ["Ilmoittajansuojelulaki"] }),
  makeProcess("F", 11, "Personalmapin säilytysaikojen valvonta", 9, { fin: ["Kirjanpitolaki", "Työaikalaki §37", "Työterveyshuoltolaki", "Tasa-arvolaki"] }),
  makeProcess("F", 12, "Työterveyden koordinointi ja Kela-korvaukset", 7, { fin: ["Työterveyshuoltolaki", "Kela KL1/KL2", "Yksityisyyden suoja työelämässä"] }),
  makeProcess("F", 13, "Työsuojelu, läheltä piti -tilanteet ja tapaturmailmoitukset", 8, { fin: ["Työturvallisuuslaki", "TVK", "Vahinkovakuutuskeskus", "AVI"] }),
  makeProcess("F", 14, "Tilastokeskuksen ja EK:n tilastoraportointi", 8, { fin: ["Tilastokeskus", "EK", "TVK"] }),
  makeProcess("F", 15, "Palkkaerot ja EU:n palkka-avoimuusdirektiivi", 6, { fin: ["EU 2023/970", "Tasa-arvolaki §6a", "Tasa-arvovaltuutettu"] }),
  makeProcess("F", 16, "Ilmoittajansuojelukanavan triagointi", 4, { fin: ["Ilmoittajansuojelulaki", "EU 2019/1937", "Oikeuskansleri"] }),
  makeProcess("F", 17, "Yhteistoiminnan (YT-laki) seuranta", 5, { fin: ["Yhteistoimintalaki 2021/1333", "Pääsopimukset"] }),
  makeProcess("F", 18, "CSRD:n sosiaalinen pilari ja toimittajien due diligence", 6, { fin: ["CSRD", "ESRS S1-S4", "CSDDD", "Yritysvastuulaki"] }),
];
