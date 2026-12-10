import type { Messages } from '../..';
/** Testuak: sounds. */
export const sounds: Messages['L']['sounds'] = {
  title: 'Soinuak',
  tabsLabel: 'Mota',
  usesLabel: 'Zertarako',
  uses: {
    write: 'Idazteko',
    calm: 'Lasaitzeko',
    sleep: 'Lo egiteko',
    meditate: 'Meditatzeko',
  },
  families: {
    rain: 'Euria',
    nature: 'Natura',
    noise: 'Zarata jarraitua',
  },
  /** Giro sintetizatuak, id-aren arabera. */
  sounds: {
    rain_soft: { name: 'Euri leuna', desc: 'Tanta finak eta hondo etengabea, leihoaren atzean euria ari duen arratsalde batean bezala.' },
    rain_heavy: { name: 'Euri zaparrada', desc: 'Trinkoagoa eta sakonagoa; inguruko zaratak hobeto estaltzen ditu.' },
    storm: { name: 'Ekaitz urruna', desc: 'Euri zaparrada, noizean behin trumoiak, urrun.' },
    waves: { name: 'Olatuak', desc: 'Iristen eta erretiratzen diren olatuak, bakoitza apur bat desberdina.' },
    wind: { name: 'Haizea', desc: 'Poliki igo eta jaisten den haizea, bolada bortitzik gabe.' },
    stream: { name: 'Erreka', desc: 'Harri artean doan ura, bizia baina erregularra.' },
    fire: { name: 'Tximiniako sua', desc: 'Hondo sakon bat eta egurraren karraska, noizean behin.' },
    brown: { name: 'Zarata marroia', desc: 'Sakona eta biribila, hegazkin urrun bat bezala. Gutxien nekatzen duena.' },
    pink: { name: 'Zarata arrosa', desc: 'Orekatua, ur-jauzi urrun baten antzekoa.' },
    grey: { name: 'Zarata grisa', desc: 'Belarriarentzat maiztasun guztietan berdin ozen entzuteko doitua.' },
    white: { name: 'Zarata zuria', desc: 'Maiztasun guztiak berdin; zorrotzagoa eta presenteagoa.' },
  },
  /** Musika-pistak, id-aren arabera. */
  tracks: {
    'pagina-en-blanco': { title: 'Orri zuria', desc: 'Feltrozko pianoa eta Rhodes, pultsu motel eta leun baten gainean; arreta eskatzen duen ezer ez.' },
    orilla: { title: 'Ertza', desc: 'Hari luzeak eta aire askoko pianoa, erritmorik gabe; geldia eta epela.' },
    'bajo-la-manta': { title: 'Mantapean', desc: 'Oso poliki aldatzen den hondo sakon eta epela; melodiarik eta erritmorik gabe.' },
    'cuerdas-de-nailon': { title: 'Nylonezko hariak', desc: 'Nylonezko gitarra, eredu sinple batekin pultsatua, kontrabaxua eta eskobila urrunak; erregularra eta hurbila.' },
    'tarde-de-domingo': { title: 'Igande arratsaldea', desc: 'Feltrozko piano bakarra, arpegio motelak eta isilune asko esaldien artean; epela, dramatismorik gabe.' },
    'marea-baja': { title: 'Itsasbehera', desc: 'Hondo epel bat pultsu motel eta itzaliarekin, taupada bat bezala; hipnotikoa eta etengabea.' },
    templo: { title: 'Tenplua', desc: 'Tanpura-dronea, noizean behin kuenkoak eta isilune luzeak; lehorra eta baretsua.' },
    quietud: { title: 'Geldotasuna', desc: 'Drone bakar iraunkor bat, poliki mugitzen diren harmonikoekin eta gong urrun batekin; ia ezer ez da gertatzen.' },
  },
  /** Itzaltzeko geratzen den denbora: «28 min», «1 h 05 min», «minutu bat baino gutxiago». */
  remainingLessThanMinute: 'minutu bat baino gutxiago',
  remainingMinutes: '{m} min',
  remainingHours: '{h} h',
  remainingHoursMinutes: '{h} h {m} min',
  timerMinutes: '{m} min',
  trackPlay: 'Erreproduzitu: {title}',
  trackPause: 'Pausatu: {title}',
  trackDesc: '{desc} · {duration}',
  unsavedAnnounce: 'Gailu honetatik kendu da.',
  savedAnnounce: 'Gailu honetan gordeta.',
  saveFailed: 'Ezin izan da gorde.',
  miniPaused: 'pausan · {time}',
  miniEnds: '{time} · itzaltzeko: {t}',
  albumMusic: 'Musika',
  albumSounds: 'Soinuak',
};
