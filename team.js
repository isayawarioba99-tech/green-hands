/* Green Hands Africa team: shared by the home page, About page and app */
const TEAM = [
  { k: 'rose',   n: 'Rose Kanire',    t: 'Executive Director',          tsw: 'Mkurugenzi Mtendaji',
    l: 'Leads our mission and makes sure every partner pulls in the same direction.',
    lsw: 'Anaongoza dhamira yetu na kuhakikisha kila mshirika anaelekea upande mmoja.' },
  { k: 'isaya',  n: 'Isaya Kanire',   t: 'Chief Technology Officer',    tsw: 'Afisa Mkuu wa Teknolojia',
    l: 'Keeps Green Hands simple, fast and safe for everyone.',
    lsw: 'Anaiweka Green Hands rahisi, haraka na salama kwa kila mtu.' },
  { k: 'rachel', n: 'Rachel Kanire',  t: 'Partnerships and Communications', tsw: 'Ushirikiano na Mawasiliano',
    l: 'Brings partners and sponsors to the table and tells the stories of the people we help.',
    lsw: 'Analeta washirika na wafadhili, na anasimulia hadithi za watu tunaowasaidia.' },
  { k: 'janeth', n: 'Janeth Warioba', t: 'Finance and Data Protection', tsw: 'Fedha na Ulinzi wa Taarifa',
    l: 'Keeps our books honest and your personal information private.',
    lsw: 'Anahakikisha hesabu zetu ni za kweli na taarifa zako binafsi ni siri.' },
  { k: 'kelvin', n: 'Kelvin Warioba', t: 'Safety and Verification',     tsw: 'Usalama na Uhakiki',
    l: 'Checks every request so that help reaches real people.',
    lsw: 'Anakagua kila ombi ili msaada uwafikie watu halisi.' }
];

const GH_LANG = (() => { try { return localStorage.getItem('tm-lang') || 'en'; } catch (e) { return 'en'; } })();
/* [title, line] for a team member in the visitor's language */
const teamText = p => GH_LANG === 'sw' ? [p.tsw, p.lsw]
  : (typeof I18N !== 'undefined' && I18N[GH_LANG] && I18N[GH_LANG].team[p.k]) ? I18N[GH_LANG].team[p.k] : [p.t, p.l];
