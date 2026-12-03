export const locales = {
  ro: { html: 'ro', label: 'Română', alternate: 'ro-CH', home: '/', community: '/comunitate/', jobs: '/joburi/', guides: '/ghiduri/', guideLabel: 'Ghiduri' },
  de: { html: 'de-CH', label: 'Deutsch', alternate: 'de-CH', home: '/de/', community: '/de/community/', jobs: '/de/jobs/', guides: '/de/ratgeber/', guideLabel: 'Ratgeber' },
  en: { html: 'en-CH', label: 'English', alternate: 'en-CH', home: '/en/', community: '/en/community/', jobs: '/en/jobs/', guides: '/en/guides/', guideLabel: 'Guides' },
};

export const guides = [
  {
    id: 'apartment',
    ro: { path: 'apartament-zurich', title: 'Cum cauți un apartament în Zürich', description: 'Pași practici pentru căutarea unei chirii în Zürich: criterii, surse, dosar și verificarea ofertei.', draft: 'ghiduri-draft/ro/cum-cauti-apartament-zurich.md' },
    de: { path: 'wohnung-zuerich', title: 'Wohnung in Zürich suchen: praktische Schritte', description: 'So strukturierst du die Wohnungssuche in Zürich: Kriterien, Portale, Bewerbungsunterlagen und Angebotsprüfung.' },
    en: { path: 'apartment-zurich', title: 'How to search for an apartment in Zürich', description: 'Practical steps for a Zürich rental search: define criteria, compare sources, prepare documents and verify an offer.' },
    body: {
      de: [
        ['Mit klaren Kriterien beginnen', 'Lege vor der Suche fest, welche Gemeinden erreichbar sind, ab wann du einziehen kannst und welches Monatsbudget realistisch ist. Notiere Zimmerzahl, Wohnfläche und unverzichtbare Merkmale getrennt von Wünschen. So kannst du Anzeigen schneller vergleichen und vermeidest, dich nur von Fotos leiten zu lassen.'],
        ['Mehrere Quellen prüfen', 'Wohnungen werden über Immobilienportale, lokale Zeitungen, Verwaltungen und gemeinnützige Anbieter ausgeschrieben. Die Seiten des Kantons Zürich erklären die Wohnungssuche und nennen häufig verlangte Unterlagen. Städtische Wohnungen haben eigene Bedingungen. Lies deshalb jedes Inserat und die Regeln der jeweiligen Anbieter direkt.'],
        ['Bewerbung sorgfältig vorbereiten', 'Halte eine kurze, sachliche Vorstellung und die Unterlagen bereit, die im konkreten Inserat verlangt werden. Dazu können ein Bewerbungsformular, Referenzen oder Einkommensnachweise gehören. Sende persönliche Dokumente nur an eine verifizierte Verwaltung oder Anbieteradresse und nur über einen nachvollziehbaren Kanal.'],
        ['Angebot und Vertrag überprüfen', 'Besichtige die Wohnung, wenn möglich, und vergleiche Zustand, Nebenkosten und Vertragsangaben mit dem Inserat. Überweise kein Geld zur angeblichen Reservation, bevor du Anbieter, Wohnung und Vertragsgrundlage geprüft hast. Bei Unklarheiten bitte die Verwaltung um schriftliche Auskunft. Anforderungen und Verfügbarkeit ändern sich; kontrolliere die aktuellen Angaben bei der offiziellen Stelle und im Originalinserat.'],
      ],
      en: [
        ['Start with clear criteria', 'Before searching, decide which municipalities are practical, when you can move, and what monthly budget you can manage. Record the number of rooms, size and essential features separately from preferences. This makes listings easier to compare and keeps photos from dominating the decision.'],
        ['Check more than one source', 'Rental homes appear on property portals, in local newspapers, through property managers and with non-profit providers. The Canton of Zürich explains the search process and lists documents commonly requested. Municipal housing has its own eligibility rules. Read each listing and the provider’s current instructions directly.'],
        ['Prepare an application carefully', 'Keep a concise introduction and the documents requested by the specific listing ready. These may include an application form, references or proof of income. Send personal documents only to a verified manager or provider and through a channel you can identify.'],
        ['Verify the offer and contract', 'Visit the home when possible and compare its condition, additional costs and contract details with the listing. Do not transfer money for a claimed reservation before checking the provider, home and contractual basis. Ask the property manager for written clarification when needed. Requirements and availability change, so confirm current details with the official source and original listing.'],
      ],
    },
    sources: [
      ['Wohnen im Kanton Zürich', 'https://www.zh.ch/de/migration-integration/willkommen/deutsch/wohnen.html'],
      ['Wohnungsvermittlung der Stadt Zürich', 'https://www.stadt-zuerich.ch/e-vermietung'],
    ],
  },
  {
    id: 'insurance',
    ro: { path: 'asigurare-lamal', title: 'Cum compari asigurarea medicală de bază (LAMal)', description: 'Un ghid de orientare pentru compararea primelor prin Priminfo și verificarea modelelor și condițiilor.' , draft: 'ghiduri-draft/ro/cum-compari-asigurarile-medicale-lamal.md' },
    de: { path: 'krankenversicherung-lamal', title: 'Grundversicherung vergleichen: so gehst du vor', description: 'Prämien mit Priminfo vergleichen und Franchise, Modell sowie Versicherungsbedingungen gezielt prüfen.' },
    en: { path: 'health-insurance-lamal', title: 'How to compare compulsory health insurance', description: 'Use the official Priminfo comparison and check premiums, deductibles, care models and policy conditions.' },
    body: {
      de: [
        ['Den offiziellen Rechner verwenden', 'Das Bundesamt für Gesundheit (BAG) stellt mit Priminfo den offiziellen Prämienrechner für die obligatorische Krankenpflegeversicherung bereit. Gib deinen tatsächlichen Wohnort und die verlangten Angaben ein. Vergleiche Angebote für dieselbe Person und dieselbe Region; sonst sind die Ergebnisse nicht sinnvoll vergleichbar.'],
        ['Nicht nur die Monatsprämie ansehen', 'Prüfe neben der Prämie auch die gewählte Franchise und das Versicherungsmodell. Bei bestimmten Modellen gelten Regeln dazu, an wen du dich bei medizinischen Fragen zuerst wenden musst. Lies die Versicherungsbedingungen, bevor du ein Modell auswählst. INTENTRA berät nicht medizinisch und vermittelt keine Versicherung.'],
        ['Unfalldeckung und persönliche Situation klären', 'Ob Unfall in der Grundversicherung eingeschlossen ist, hängt von deiner Situation ab. Wenn du angestellt bist, frag Arbeitgebende und Versicherer, welche Deckung für dich gilt. Übernimm keine Einstellung aus dem Vertrag oder der Police einer anderen Person, ohne die eigene Lage zu prüfen.'],
        ['Vor einem Wechsel bestätigen', 'Öffne nach dem Vergleich die Informationen des Versicherers und prüfe Prämie, Modell, Franchise, Unfalldeckung und Bedingungen direkt. Für eine Prämienverbilligung ist die zuständige kantonale Stelle relevant. Prämien und Regeln können sich ändern; verwende Priminfo und die aktuellen BAG-Seiten statt alter Tabellen. Bei medizinischen oder individuellen Versicherungsfragen wende dich an die zuständige Fachstelle.'],
      ],
      en: [
        ['Use the official comparison', 'The Federal Office of Public Health (FOPH/BAG) provides Priminfo, the official premium calculator for compulsory health insurance. Enter your actual place of residence and the requested details. Compare options for the same person and region; otherwise the results are not comparable.'],
        ['Look beyond the monthly premium', 'Check the deductible and care model as well as the premium. Some models set out where you should first seek guidance when you need care. Read the policy conditions before choosing. INTENTRA does not provide medical advice or arrange insurance.'],
        ['Clarify accident cover and your own circumstances', 'Whether accident cover is included in basic insurance depends on your situation. If you are employed, ask your employer and insurer which cover applies to you. Do not copy a setting from somebody else’s policy without checking your own circumstances.'],
        ['Confirm details before changing', 'After comparing, open the insurer’s information and check the premium, model, deductible, accident cover and terms directly. For premium subsidies, use the responsible cantonal authority. Premiums and rules may change; use current Priminfo and FOPH information rather than old tables. For medical or individual insurance questions, contact the competent professional or authority.'],
      ],
    },
    sources: [
      ['Priminfo, calculator of the Federal Office of Public Health', 'https://www.priminfo.admin.ch/'],
      ['FOPH: premium comparison', 'https://www.bag.admin.ch/de/krankenversicherung-praemienvergleich'],
    ],
  },
  {
    id: 'jobs',
    ro: { path: 'job-aargau', title: 'Cum cauți un loc de muncă în Aargau', description: 'Organizează căutarea unui job în Aargau, verifică anunțul la sursă și pregătește o candidatură clară.', draft: 'ghiduri-draft/ro/cum-cauti-job-aargau.md' },
    de: { path: 'jobsuche-aargau', title: 'Stellensuche im Aargau: Schritt für Schritt', description: 'Stellen im Aargau strukturiert suchen, offizielle RAV-Informationen prüfen und Bewerbungen gezielt vorbereiten.' },
    en: { path: 'job-search-aargau', title: 'How to search for a job in Aargau', description: 'Organise a job search in Aargau, verify vacancies with the original source and prepare a focused application.' },
    body: {
      de: [
        ['Suchprofil festlegen', 'Notiere Tätigkeit, Arbeitsort, Pensum, Schichtbereitschaft und frühesten Start. Führe auch deine Sprachkenntnisse und erreichbaren Gemeinden auf. Diese Kriterien helfen, passende Stellen zu finden und unpassende Angebote früh auszuschliessen.'],
        ['Portale und offizielle Hinweise kombinieren', 'Job-Room ist das Stellenportal der öffentlichen Arbeitsvermittlung. Daneben veröffentlichen Unternehmen und private Jobportale eigene Angebote. Der Kanton Aargau informiert über die Regionalen Arbeitsvermittlungszentren (RAV). Eine Suche auf einem Portal ersetzt keine Anmeldung oder Beratung beim RAV; prüfe die jeweiligen Voraussetzungen direkt bei der zuständigen Stelle.'],
        ['Bewerbungsunterlagen auf die Stelle abstimmen', 'Lies die gesamte Ausschreibung und markiere Aufgaben, Anforderungen, Arbeitsort und verlangte Dokumente. Passe Lebenslauf und Anschreiben an die konkrete Stelle an. Beschreibe Qualifikationen genau und behaupte keine Anerkennung, die du nicht nachweisen kannst. Reiche Dokumente nur über die vom Arbeitgeber bestätigten Kanäle ein.'],
        ['Angebote und nächste Schritte prüfen', 'Verifiziere Arbeitgeber und Originalinserat über deren offizielle Website. INTENTRA verlinkt zu Quellen und zeigt keine Stellen in Echtzeit an; wir rekrutieren nicht und nehmen keine Bewerbungen entgegen. Nutze die kantonalen RAV-Informationen für Beratung und Fragen zu Verfahren. Arbeits- und Aufenthaltsregeln hängen von deiner Situation ab; lass sie bei der zuständigen Behörde bestätigen.'],
      ],
      en: [
        ['Define your search profile', 'Write down the role, location, workload, shift availability and earliest start date you can accept. Include languages and reachable municipalities. These criteria make it easier to identify suitable vacancies and rule out poor matches early.'],
        ['Combine job boards with official guidance', 'Job-Room is the public employment service’s job portal. Employers and private boards publish their own listings too. The Canton of Aargau provides information about its Regional Employment Centres (RAV). Searching a portal does not itself register you with RAV or provide its services; confirm eligibility and next steps with the responsible office.'],
        ['Tailor your application', 'Read the complete vacancy and note its duties, requirements, location and requested documents. Adapt your CV and message to the specific position. Describe qualifications accurately and do not claim recognition you cannot document. Submit files only through a channel confirmed by the employer.'],
        ['Verify the vacancy and next steps', 'Check the employer and original listing through its official website. INTENTRA links to sources but does not display vacancies in real time, recruit, or receive applications. Use the cantonal RAV information for guidance on its services. Employment and residence rules depend on individual circumstances; confirm them with the responsible authority.'],
      ],
    },
    sources: [
      ['RAV centres in Aargau', 'https://www.ag.ch/de/themen/wirtschaft-arbeit/stellensuche-arbeitslosigkeit/beratung-und-vermittlung-von-stellensuchenden/regionale-arbeitsvermittlungszentren-rav'],
      ['arbeit.swiss: advice and placement', 'https://www.arbeit.swiss/de/stellensuchende/beratung-und-vermittlung-durch-das-rav'],
      ['Job-Room', 'https://www.job-room.ch/home/job-seeker'],
    ],
  },
  {
    id: 'contract',
    ro: { path: 'contract-munca', title: 'Cum verifici o ofertă și un contract de muncă', description: 'Listă practică pentru verificarea rolului, salariului, timpului de lucru și anexelor înainte de semnare.', draft: 'ghiduri-draft/ro/cum-verifici-contractul-de-munca.md' },
    de: { path: 'arbeitsvertrag', title: 'Arbeitsangebot und Vertrag sorgfältig prüfen', description: 'Eine praktische Checkliste zu Funktion, Lohn, Arbeitszeit, Beilagen und offenen Fragen vor der Unterschrift.' },
    en: { path: 'employment-contract', title: 'How to review a Swiss job offer and contract', description: 'A practical checklist for role, pay, working time, attachments and questions to resolve before signing.' },
    body: {
      de: [
        ['Angebot und Vertrag abgleichen', 'Bitte um eine vollständige Vertragskopie und vergleiche sie mit dem Stelleninserat und der schriftlichen Zusage. Prüfe Funktion, Arbeitsort, Beginn und ob ein befristetes oder unbefristetes Verhältnis beschrieben ist. Wenn Angaben voneinander abweichen, frage nach einer schriftlichen Klärung, bevor du dich darauf verlässt.'],
        ['Lohn und Arbeitszeit nachvollziehen', 'Lass dir Bruttolohn, Zahlungsrhythmus und mögliche variable Bestandteile erklären. Wenn ein 13. Monatslohn erwähnt ist, frage, ob er im Jahresbetrag enthalten ist und wann er ausbezahlt wird. Notiere vereinbarte Wochenarbeitszeit, Pausen, Schichtplanung und Zeiterfassung. SECO erläutert, dass die Behandlung von Überstunden von Vertrag und anwendbaren Regelungen abhängt.'],
        ['Beilagen und Schutzklauseln lesen', 'Prüfe, ob erwähnte Anhänge tatsächlich vorliegen. Lies Bestimmungen zu Ferien, Krankheit, Unfall, Spesen, Vertraulichkeit und Kündigung. Frage bei unklaren Begriffen nach, statt eine Regel aus dem Vertrag einer anderen Person zu übernehmen. Für eine rechtliche Einzelfallbeurteilung ist eine qualifizierte Beratungsstelle zuständig.'],
        ['Dokumente sicher aufbewahren', 'Unterschreibe keine unvollständigen Seiten und sende Geld nicht für ein Vorstellungsgespräch. Bewahre die endgültige, beidseitig unterzeichnete Fassung zusammen mit Angebot und relevanten Nachrichten auf. Das SECO-Material ist eine Orientierungshilfe, keine individuelle Rechtsberatung. Prüfe aktuelle Vorgaben und den für deinen Arbeitsbereich geltenden Vertrag oder Gesamtarbeitsvertrag.'],
      ],
      en: [
        ['Compare the offer with the contract', 'Ask for the complete contract and compare it with the vacancy and written offer. Check the role, work location, start date, and whether the agreement is fixed-term or open-ended. If details differ, request written clarification before relying on either version.'],
        ['Understand pay and working time', 'Ask how gross pay, pay periods and variable elements are defined. If a 13th salary is mentioned, clarify whether it is included in the annual figure and when it is paid. Record agreed weekly hours, breaks, shift planning and time tracking. SECO explains that overtime treatment can depend on the contract and applicable rules.'],
        ['Read attachments and key clauses', 'Check that every referenced attachment is included. Review provisions on holidays, illness, accidents, expenses, confidentiality and termination. Ask about unclear terms instead of assuming that another person’s contract applies to you. A qualified advice service is needed for an individual legal assessment.'],
        ['Keep the final documents safely', 'Do not sign incomplete pages or send money to obtain an interview. Keep the final contract signed by both parties with the offer and relevant messages. SECO materials are guidance, not individual legal advice. Confirm current requirements and any collective or standard employment agreement that applies to your work.'],
      ],
    },
    sources: [
      ['SECO: employment contract FAQs', 'https://www.seco.admin.ch/de/faq-vertragsabschluss'],
      ['SECO: overtime FAQs', 'https://www.seco.admin.ch/de/faq-ueberstunden'],
      ['SECO: private employment law', 'https://www.seco.admin.ch/de/rechtsquellen-zum-privaten-arbeitsrecht'],
    ],
  },
  {
    id: 'move',
    ro: { path: 'primii-pasi', title: 'Primii pași după mutarea în Elveția', description: 'Organizează formalitățile după mutare și verifică cerințele actuale la comună, canton și autoritățile federale.', draft: 'ghiduri-draft/ro/primii-pasi-dupa-mutarea-in-elvetia.md' },
    de: { path: 'erste-schritte', title: 'Die ersten Schritte nach dem Umzug in die Schweiz', description: 'Ordne Anmeldung, Aufenthalt und Versicherung und prüfe die aktuellen Anforderungen bei Gemeinde und Behörden.' },
    en: { path: 'first-steps', title: 'First steps after moving to Switzerland', description: 'Organise registration, residence and insurance tasks, confirming current requirements with the relevant authorities.' },
    body: {
      de: [
        ['Aufenthalt und Anmeldung klären', 'Welche Schritte gelten, hängt unter anderem von Staatsangehörigkeit, Aufenthaltszweck und Dauer ab. Prüfe die aktuellen Informationen auf ch.ch und bei der kantonalen Migrationsbehörde. Frage die Wohngemeinde, welche Unterlagen sie für die Anmeldung verlangt und wie du einen Termin vereinbarst. Übernimm Fristen nicht aus einem fremden Einzelfall.'],
        ['Krankenversicherung prüfen', 'Informiere dich über die obligatorische Krankenpflegeversicherung und vergleiche Prämien mit dem offiziellen Priminfo-Rechner. Welche Frist und Ausnahmen für dich gelten, solltest du anhand deines Einreisedatums und Status bei der Behörde oder dem Versicherer bestätigen. Wenn du angestellt bist, kläre die Unfallversicherung separat mit dem Arbeitgeber.'],
        ['Dokumente geordnet aufbewahren', 'Lege Identitäts- und Aufenthaltsdokumente, Wohnungs- und Arbeitsvertrag sowie Behördenbestätigungen in einem sicheren Ablagesystem ab. Versende Kopien nur, wenn es einen klaren Zweck und einen überprüften Empfänger gibt. Notiere, wann du eine Antwort oder einen nächsten Schritt erwartest.'],
        ['Lokale Informationen nutzen', 'Nach der Anmeldung sind viele Alltagsthemen kommunal oder kantonal geregelt. Suche auf den offiziellen Seiten nach Entsorgung, Verkehr, Schule, Sprachförderung und Beratungsangeboten. Informationen aus dem Kanton Zürich gelten nicht automatisch in anderen Kantonen. Bei widersprüchlichen Angaben bitte die zuständige Stelle um eine aktuelle Bestätigung. Dieser Überblick ersetzt keine individuelle Rechts- oder Migrationsberatung.'],
      ],
      en: [
        ['Confirm residence and registration steps', 'The steps that apply can depend on nationality, purpose and length of stay. Check current information on ch.ch and with the cantonal migration authority. Ask your municipality which documents it needs and how to arrange registration. Do not assume that a deadline from someone else’s case applies to you.'],
        ['Check health insurance requirements', 'Review the information on compulsory health insurance and compare premiums with the official Priminfo calculator. Confirm any deadline or exception based on your arrival date and status with the authority or insurer. If you are employed, clarify accident insurance separately with your employer.'],
        ['Keep documents organised', 'Store identity and residence documents, housing and employment contracts, and official confirmations securely. Send copies only for a clear purpose and to a verified recipient. Keep track of expected replies and next steps.'],
        ['Use local official information', 'Many everyday services are managed locally or by cantons. Check official pages for waste collection, transport, schools, language support and advice services. Information for Canton Zürich does not automatically apply elsewhere. If instructions conflict, request current confirmation from the responsible authority. This overview is not individual legal or migration advice.'],
      ],
    },
    sources: [
      ['ch.ch: working in Switzerland as a foreign national', 'https://www.ch.ch/en/work/working-in-switzerland-as-a-foreign-national/'],
      ['ch.ch: residence permits', 'https://www.ch.ch/en/foreign-nationals-in-switzerland/entry-and-stay-in-switzerland/permits-for-living-in-switzerland/'],
      ['Priminfo', 'https://www.priminfo.admin.ch/'],
    ],
  },
];

export const localizedSections = {
  de: {
    home: { path: '/de/', title: 'Suchen in der Schweiz für Rumänischsprachige | INTENTRA.CH', description: 'Finde passende Startpunkte für Auto, Wohnung, Hotel, Jobs, Produkte und Versicherungen in der Schweiz. INTENTRA verlinkt auf externe Quellen.', h1: 'Suchen und finden in der Schweiz', intro: 'INTENTRA hilft Rumäninnen und Rumänen in der Schweiz, passende Suchquellen zu wählen. Vergleiche Ergebnisse immer auf der jeweiligen Originalplattform.', cta: 'INTENTRA-Suche öffnen (Sprache DE wählen)', cards: [['Auto','Finde Schweizer Fahrzeugsuchportale und prüfe Angebote direkt beim Anbieter.'],['Wohnung','Starte eine Schweizer Wohnungssuche über externe Immobilienportale.'],['Hotels','Vergleiche Reiseplattformen für Hotels und Unterkünfte.'],['Jobs','Finde Jobportale; INTENTRA vermittelt keine Stellen.'],['Produkte','Öffne Schweizer Shops und Marktplätze für Produktsuchen.'],['Versicherungen','Nutze offizielle oder externe Vergleichsquellen; INTENTRA berät nicht.']] },
    community: { path:'/de/community/', title:'Rumänische Community in der Schweiz | INTENTRA.CH', description:'Ein klar gekennzeichneter deutschsprachiger Einstieg zur INTENTRA-Community: Fragen, Angebote und lokale Hinweise für Rumäninnen und Rumänen in der Schweiz.', h1:'Rumänische Community in der Schweiz', intro:'Die aktive Community bietet öffentliche Anzeigen und Fragen aus der Schweiz. Die Community-Anwendung ist derzeit hauptsächlich auf Rumänisch; im Sprachmenü kannst du Deutsch oder Englisch wählen. Die Veröffentlichung von Anzeigen ist gemäss den aktuellen Nutzungsbedingungen kostenlos; dafür brauchst du ein kostenloses Konto. Anzeigen werden nicht von INTENTRA verkauft oder vermittelt.', cta:'Aktive INTENTRA-Community öffnen', note:'Dies ist eine deutschsprachige Einstiegsseite. Beiträge und Antworten erscheinen in der Sprache, in der Mitglieder sie verfassen.' },
    jobs: { path:'/de/jobs/', title:'Jobs in der Schweiz für Rumänischsprachige | INTENTRA.CH', description:'Rumänischsprachige Orientierung für die Stellensuche in der Schweiz: Suchquellen finden und Ausschreibungen beim Original prüfen.', h1:'Jobsuche in der Schweiz für Rumänischsprachige', intro:'INTENTRA hilft dir, Jobportale und offizielle Informationsquellen zu finden. Die Jobseite zeigt keine Stellen in Echtzeit. INTENTRA rekrutiert nicht, nimmt keine Bewerbungen oder Lebensläufe entgegen und vermittelt keine Arbeitsplätze.', cta:'Aktive Job-Suche öffnen (derzeit auf Rumänisch)', note:'Prüfe Verfügbarkeit, Arbeitgeber und Bewerbungsweg immer im Originalinserat.' },
    guideHub:{path:'/de/ratgeber/',title:'Ratgeber für den Alltag in der Schweiz | INTENTRA.CH',description:'Praktische Einstiege für Wohnungssuche, Krankenversicherung, Arbeit und die ersten Schritte in der Schweiz. Mit Links zu offiziellen Stellen.',h1:'Ratgeber für die Suche in der Schweiz',intro:'Diese mehrsprachigen Orientierungstexte helfen dir, Suchkriterien zu ordnen und zuverlässige Quellen zu finden. Für verbindliche oder persönliche Fragen gelten die Informationen der zuständigen Behörden und Anbieter.'},
    guideCta:'Weiterführende Hinweise', sourceHeading:'Offizielle und fachliche Quellen', back:'Zurück zum Ratgeber', disclaimer:'Allgemeine Orientierung, keine individuelle Rechts-, Finanz- oder medizinische Beratung. Prüfe aktuelle Anforderungen direkt bei der zuständigen Behörde oder dem Anbieter.',
  },
  en: {
    home: { path: '/en/', title: 'Search in Switzerland for Romanian speakers | INTENTRA.CH', description: 'Find starting points for cars, housing, hotels, jobs, products and insurance in Switzerland. INTENTRA links to external sources.', h1: 'Search and find in Switzerland', intro: 'INTENTRA helps Romanians in Switzerland choose relevant search sources. Always verify results on the original platform.', cta: 'Open INTENTRA search (select EN)', cards: [['Cars','Find Swiss vehicle search platforms and check listings with the original provider.'],['Housing','Start a Swiss rental search using external property portals.'],['Hotels','Compare travel platforms for hotels and accommodation.'],['Jobs','Find job boards; INTENTRA does not recruit.'],['Products','Open Swiss shops and marketplaces for product searches.'],['Insurance','Use official or external comparison sources; INTENTRA does not advise.']] },
    community: { path:'/en/community/', title:'Romanian community in Switzerland | INTENTRA.CH', description:'A clearly labelled English introduction to the INTENTRA Community: questions, offers and local information for Romanians in Switzerland.', h1:'Romanian community in Switzerland', intro:'The active Community includes public listings and questions from Switzerland. The community application is currently mainly in Romanian; its language menu also offers German and English. Publishing listings is free under the current terms, and a free account is required. INTENTRA does not sell or broker listings.', cta:'Open the active INTENTRA Community', note:'This is an English-language introduction. Member posts and replies appear in the language their authors use.' },
    jobs: { path:'/en/jobs/', title:'Jobs in Switzerland for Romanian speakers | INTENTRA.CH', description:'A Romanian-language starting point for job searches in Switzerland: find search sources and verify vacancies at the original site.', h1:'Jobs in Switzerland for Romanian speakers', intro:'INTENTRA helps you find job boards and official information. The Jobs page does not show vacancies in real time. INTENTRA does not recruit, receive applications or CVs, or place candidates.', cta:'Open the active Jobs search (currently in Romanian)', note:'Always verify availability, employer and application steps in the original listing.' },
    guideHub:{path:'/en/guides/',title:'Practical guides for Switzerland | INTENTRA.CH',description:'Useful starting points for housing, health insurance, work and settling in Switzerland, with links to official sources.',h1:'Practical search guides for Switzerland',intro:'These multilingual guides help you organise search criteria and find reliable sources. For binding or personal questions, follow the competent authority or provider.'},
    guideCta:'More guidance', sourceHeading:'Official and specialist sources', back:'Back to guides', disclaimer:'General information only; not individual legal, financial or medical advice. Confirm current requirements with the competent authority or provider.',
  },
};
