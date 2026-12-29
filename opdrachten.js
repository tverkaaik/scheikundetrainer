/* =====================================================================
   DE LIJST MET OPDRACHTEN  -  DIT BESTAND PAS JE ZELF AAN
   =====================================================================
   Hier staan alle opdrachten die er komen. Alleen opdrachten die af en gecontroleerd zijn,
   krijgen een bestand. Bij de andere staat bestand: '' en die tonen op de site ‘Binnenkort’.
   De werkversie met alle opdrachten staat in de repository test.

   Een opdracht van test hierheen verplaatsen:
     1. Zet het HTML-bestand van de opdracht in dezelfde map als dit bestand.
        Heeft de opdracht vertalingen (taal/zh-naam.js en dergelijke), zet die dan in de map taal.
     2. Kopieer uit opdrachten.js van test het blok van de opdracht, van { tot en met },
     3. Vervang daarmee hieronder het blok met dezelfde titel en klas.
        Staat de opdracht er nog niet, plak het blok dan op de plek waar je hem wilt hebben.

   titel         de naam die leerlingen zien
   bestand       de precieze bestandsnaam, ook met dezelfde hoofdletters
                 Nog geen bestand? Laat '' staan. Dan staat er ‘Binnenkort’ en kun je er niet op klikken.
   onderwerp     het kopje waar de opdracht onder komt; een nieuw kopje typ je gewoon
   klas          '4 havo', of voor meer klassen: ['4 havo', '4 vwo']
                 Hiermee kiest de site de pagina: mavo, havo of vwo.
                 Staat er geen niveau bij, dan komt de opdracht op alle drie.
                 Vul alleen de klas in waar de stof bij hoort. Wat bij 4 havo staat, verschijnt
                 vanzelf ook onder de knop 5 havo, en 3 mavo ook onder 4 mavo (als voorkennis).
                 Zo staat 4 vwo ook onder 5 en 6 vwo, en 5 vwo ook onder 6 vwo.
   omschrijving  een of twee zinnen

   Let op:
     - Achter elk blok staat een komma:  },
     - Een apostrof in je tekst schrijf je als ’ en niet als '
     - {H2O} wordt een formule met kleine cijfers (H₂O)
     - Zet hier nooit een docentbestand met antwoorden in, en upload dat ook niet.
   ===================================================================== */

const OPDRACHTEN = [

  {
    titel: 'Veiligheid',
    bestand: '',
    onderwerp: 'Practicum en onderzoek',
    klas: '3 havo'
  },

  {
    titel: 'Onderzoek doen',
    bestand: '',
    onderwerp: 'Practicum en onderzoek',
    klas: '3 havo'
  },

  {
    titel: 'Soorten mengsels',
    bestand: '',
    onderwerp: 'Stoffen en mengsels',
    klas: '3 havo'
  },

  {
    titel: 'Het periodiek systeem',
    bestand: '',
    onderwerp: 'Bouw van stoffen',
    klas: '3 havo'
  },

  {
    titel: 'Atoombouw',
    bestand: '',
    onderwerp: 'Bouw van stoffen',
    klas: '3 havo'
  },

  {
    titel: 'Reactievergelijkingen',
    bestand: '',
    onderwerp: 'Chemische reacties',
    klas: '3 havo'
  },

  {
    titel: 'Rekenen met massaverhoudingen',
    bestand: '',
    onderwerp: 'Chemische reacties',
    klas: '3 havo'
  },

  {
    titel: 'Verbrandingsreacties',
    bestand: '',
    onderwerp: 'Chemische reacties',
    klas: '3 havo'
  },

  {
    titel: 'Ontledingsreacties',
    bestand: '',
    onderwerp: 'Chemische reacties',
    klas: '3 havo'
  },

  {
    titel: 'Reagentia',
    bestand: '',
    onderwerp: 'Analyse',
    klas: '3 havo'
  },

  {
    titel: 'Chromatografie',
    bestand: '',
    onderwerp: 'Analyse',
    klas: '3 havo'
  },

  {
    titel: 'Naamgeving koolwaterstoffen 1',
    bestand: '',
    onderwerp: 'Koolstofchemie',
    klas: '3 havo'
  },

  {
    titel: 'De mol',
    bestand: '',
    onderwerp: 'Rekenen aan reacties',
    klas: '4 havo'
  },

  {
    titel: 'Molverhouding',
    bestand: '',
    onderwerp: 'Rekenen aan reacties',
    klas: '4 havo'
  },

  {
    titel: 'Atoombinding',
    bestand: '',
    onderwerp: 'Moleculaire stoffen',
    klas: '4 havo'
  },

  {
    titel: 'Vanderwaalsbinding',
    bestand: '',
    onderwerp: 'Moleculaire stoffen',
    klas: '4 havo'
  },

  {
    titel: 'Polaire atoombinding',
    bestand: '',
    onderwerp: 'Moleculaire stoffen',
    klas: '4 havo'
  },

  {
    titel: 'Waterstofbruggen',
    bestand: '',
    onderwerp: 'Moleculaire stoffen',
    klas: '4 havo'
  },

  {
    titel: 'Oplosbaarheid',
    bestand: '',
    onderwerp: 'Moleculaire stoffen',
    klas: '4 havo'
  },

  {
    titel: 'Bindingen en oplosbaarheid',
    bestand: '',
    onderwerp: 'Moleculaire stoffen',
    klas: '4 havo'
  },

  {
    titel: 'Naamgeving koolwaterstoffen 2',
    bestand: '',
    onderwerp: 'Koolstofchemie',
    klas: '4 havo'
  },

  {
    titel: 'Reactie-energie',
    bestand: '',
    onderwerp: 'Reacties en energie',
    klas: '5 havo'
  },

  {
    titel: 'Reactiewarmte',
    bestand: '',
    onderwerp: 'Reacties en energie',
    klas: '5 havo'
  },

  {
    titel: 'Kraken',
    bestand: '',
    onderwerp: 'Koolstofchemie',
    klas: '5 havo'
  },

  {
    titel: 'Biochemie',
    bestand: '',
    onderwerp: 'Koolstofchemie',
    klas: '5 havo'
  },

  {
    titel: 'Kunststoffen',
    bestand: '',
    onderwerp: 'Koolstofchemie',
    klas: '5 havo'
  },

  {
    titel: 'Chemisch evenwicht',
    bestand: '',
    onderwerp: 'Evenwichten',
    klas: '4 havo'
  },

  {
    titel: 'Formules en vergelijkingen van zouten',
    bestand: '',
    onderwerp: 'Zouten',
    klas: '4 havo'
  },

  {
    titel: 'Molariteit van ionen in zoutoplossingen',
    bestand: '',
    onderwerp: 'Zouten',
    klas: '4 havo'
  },

  {
    titel: 'Zuurgraad en pH',
    bestand: '',
    onderwerp: 'Zuren en basen',
    klas: '3 havo'
  },

  {
    titel: 'De pH-schaal',
    bestand: '',
    onderwerp: 'Zuren en basen',
    klas: '4 havo'
  },

  {
    titel: 'Zuren',
    bestand: '',
    onderwerp: 'Zuren en basen',
    klas: '4 havo'
  },

  {
    titel: 'Basen',
    bestand: '',
    onderwerp: 'Zuren en basen',
    klas: '4 havo'
  },

  {
    titel: 'Zuur-basereacties',
    bestand: '',
    onderwerp: 'Zuren en basen',
    klas: '4 havo'
  },

  {
    titel: 'Zuur-basetitraties',
    bestand: '',
    onderwerp: 'Zuren en basen',
    klas: '4 havo'
  },

  {
    titel: 'Redoxreacties',
    bestand: '',
    onderwerp: 'Redox',
    klas: '5 havo'
  },

  {
    titel: 'Reagentia',
    bestand: '',
    onderwerp: 'Analyse',
    klas: '3 vwo'
  },

  {
    titel: 'Zuur-basetitraties',
    bestand: '',
    onderwerp: 'Analyse',
    klas: '5 vwo'
  },

  {
    titel: 'Zouten',
    bestand: '',
    onderwerp: 'Zouten',
    klas: '4 vwo'
  },

  {
    titel: 'Kristalwater',
    bestand: '',
    onderwerp: 'Zouten',
    klas: '4 vwo'
  },

  {
    titel: 'Zoutoplossingen',
    bestand: '',
    onderwerp: 'Zouten',
    klas: '4 vwo'
  },

  {
    titel: 'Neerslagreacties',
    bestand: '',
    onderwerp: 'Zouten',
    klas: '4 vwo'
  },

  {
    titel: 'Naamgeving koolwaterstoffen',
    bestand: '',
    onderwerp: 'Koolstofchemie',
    klas: '4 vwo'
  },

  {
    titel: 'Evenwichten',
    bestand: '',
    onderwerp: 'Evenwichten',
    klas: '4 vwo'
  },

  {
    titel: 'Rekenen aan evenwichten',
    bestand: '',
    onderwerp: 'Evenwichten',
    klas: '4 vwo'
  },

  {
    titel: 'Evenwichten verstoren',
    bestand: '',
    onderwerp: 'Evenwichten',
    klas: '4 vwo'
  },

  {
    titel: 'Zuren en zure oplossingen',
    bestand: '',
    onderwerp: 'Zuren en Basen',
    klas: '5 vwo'
  },

  {
    titel: 'Basen en basische oplossingen',
    bestand: '',
    onderwerp: 'Zuren en Basen',
    klas: '5 vwo'
  },

  {
    titel: 'Rekenen aan pH',
    bestand: '',
    onderwerp: 'Zuren en Basen',
    klas: '5 vwo'
  },

  {
    titel: 'Zuur-basereacties',
    bestand: '',
    onderwerp: 'Zuren en Basen',
    klas: '5 vwo'
  },

  {
    titel: 'Stofeigenschappen',
    bestand: '',
    onderwerp: 'Stoffen en scheiden',
    klas: '3 mavo'
  },

  {
    titel: 'Fase-overgangen',
    bestand: '',
    onderwerp: 'Stoffen en scheiden',
    klas: '3 mavo'
  },

  {
    titel: 'Mengsels',
    bestand: '',
    onderwerp: 'Stoffen en scheiden',
    klas: '3 mavo'
  },

  {
    titel: 'Scheiden',
    bestand: '',
    onderwerp: 'Stoffen en scheiden',
    klas: '3 mavo'
  },

  {
    titel: 'Reactiesnelheid',
    bestand: '',
    onderwerp: 'Van grondstof naar product',
    klas: '3 mavo'
  },

  {
    titel: 'Rekenen met massaverhoudingen',
    bestand: '',
    onderwerp: 'Van grondstof naar product',
    klas: '3 mavo'
  },

  {
    titel: 'Blokschema’s',
    bestand: '',
    onderwerp: 'Van grondstof naar product',
    klas: '3 mavo'
  },

  {
    titel: 'Moleculen',
    bestand: '',
    onderwerp: 'Deeltjes en straling',
    klas: '3 mavo'
  },

  {
    titel: 'Atomen',
    bestand: '',
    onderwerp: 'Deeltjes en straling',
    klas: '3 mavo'
  },

  {
    titel: 'Straling',
    bestand: '',
    onderwerp: 'Deeltjes en straling',
    klas: '3 mavo'
  },

  {
    titel: 'Chemische reacties',
    bestand: '',
    onderwerp: 'Reacties en formules',
    klas: '3 mavo'
  },

  {
    titel: 'Molecuulformules',
    bestand: '',
    onderwerp: 'Reacties en formules',
    klas: '3 mavo'
  },

  {
    titel: 'Reactievergelijkingen',
    bestand: '',
    onderwerp: 'Reacties en formules',
    klas: '3 mavo'
  },

  {
    titel: 'Reagentia',
    bestand: '',
    onderwerp: 'Analyse',
    klas: '3 mavo'
  },

  {
    titel: 'Fossiele brandstoffen',
    bestand: '',
    onderwerp: 'Brandstoffen en kunststoffen',
    klas: '3 mavo'
  },

  {
    titel: 'Kunststoffen',
    bestand: '',
    onderwerp: 'Brandstoffen en kunststoffen',
    klas: '3 mavo'
  },

  {
    titel: 'Verbrandingsreacties',
    bestand: '',
    onderwerp: 'Verbrandingen',
    klas: '4 mavo'
  },

  {
    titel: 'Branden blussen',
    bestand: '',
    onderwerp: 'Verbrandingen',
    klas: '4 mavo'
  },

  {
    titel: 'Milieu-effecten',
    bestand: '',
    onderwerp: 'Verbrandingen',
    klas: '4 mavo'
  },

  {
    titel: 'Rekenen aan reacties',
    bestand: '',
    onderwerp: 'Rekenen aan hoeveelheden',
    klas: '4 mavo'
  },

  {
    titel: 'Water',
    bestand: '',
    onderwerp: 'Water',
    klas: '4 mavo'
  },

  {
    titel: 'Zouten',
    bestand: '',
    onderwerp: 'Zouten',
    klas: '4 mavo'
  },

  {
    titel: 'Zuren en basen',
    bestand: '',
    onderwerp: 'Zuren en basen',
    klas: '4 mavo'
  },

  {
    titel: 'Delfstoffen en metalen',
    bestand: '',
    onderwerp: 'Onze aarde',
    klas: '4 mavo'
  },

  {
    titel: 'Waterzuivering',
    bestand: '',
    onderwerp: 'Onze aarde',
    klas: '4 mavo'
  },

];
