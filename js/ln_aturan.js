/* ln_aturan.js — Malaysia Timur (Sarawak, Sabah) & Brunei lewat jalur darat: pos lintas batas, bebas visa WNI, overstay, dompet MYR/BND, bus lokal.
   Sumber (dicek 30 Nov 2026): bebas visa WNI Malaysia 30 hari & Brunei 14 hari (Passport Index 2026 / Wikipedia / GNFI);
   PLBN Entikong–Tebedu, Aruk–Biawak, Jagoi Babang–Serikin, Nanga Badau (Badau)–Lubok Antu (setkab/Kemlu/IKMAS 2024).
   Nilai game (bukan data resmi): tarif bus per km, tiket feri Nunukan–Tawau, larangan masuk 30 hari setelah deportasi.
   Mengikuti pola KK_SG (js/sg_aturan.js). Kendaraan pribadi RI tidak boleh dibawa (butuh izin kendaraan asing). */
(function (g) {
  'use strict';
  var BAN_HARI = 30;
  var NEGARA = {
    sg: { id: 'sg', nama: 'Singapura', bendera: '🇸🇬', hari: 30, mata: 'SGD', simbol: 'S$', tarifKm: 0.55, tarifMin: 3.5 },
    my: { id: 'my', nama: 'Malaysia', bendera: '🇲🇾', hari: 30, mata: 'MYR', simbol: 'RM', tarifKm: 0.30, tarifMin: 1.5 },
    bn: { id: 'bn', nama: 'Brunei Darussalam', bendera: '🇧🇳', hari: 14, mata: 'BND', simbol: 'B$', tarifKm: 0.22, tarifMin: 1.0 },
    tl: { id: 'tl', nama: 'Timor-Leste', bendera: '🇹🇱', hari: 30, mata: 'USD', simbol: '$', tarifKm: 0.25, tarifMin: 1.0, voaUsd: 30 },
    th: { id: 'th', nama: 'Thailand', bendera: '🇹🇭', hari: 30, mata: 'THB', simbol: '฿', tarifKm: 3.0, tarifMin: 20 },
    mm: { id: 'mm', nama: 'Myanmar', bendera: '🇲🇲', hari: 28, mata: 'MMK', simbol: 'K', tarifKm: 80, tarifMin: 500, voaUsd: 50 },
    bd: { id: 'bd', nama: 'Bangladesh', bendera: '🇧🇩', hari: 30, mata: 'BDT', simbol: '৳', tarifKm: 5, tarifMin: 30, voaUsd: 51 },
    'in': { id: 'in', nama: 'India', bendera: '🇮🇳', hari: 30, mata: 'INR', simbol: '₹', tarifKm: 4, tarifMin: 25, voaUsd: 25 },
    pk: { id: 'pk', nama: 'Pakistan', bendera: '🇵🇰', hari: 30, mata: 'PKR', simbol: '₨', tarifKm: 12, tarifMin: 80, voaUsd: 35 },
    ir: { id: 'ir', nama: 'Iran', bendera: '🇮🇷', hari: 30, mata: 'IRR', simbol: '﷼', tarifKm: 2500, tarifMin: 15000, voaUsd: 40 },
    iq: { id: 'iq', nama: 'Irak', bendera: '🇮🇶', hari: 30, mata: 'IQD', simbol: 'ع.د', tarifKm: 60, tarifMin: 500, voaUsd: 77 },
    kw: { id: 'kw', nama: 'Kuwait', bendera: '🇰🇼', hari: 30, mata: 'KWD', simbol: 'د.ك', tarifKm: 0.015, tarifMin: 0.25, voaUsd: 10 },
    jo: { id: 'jo', nama: 'Yordania', bendera: '🇯🇴', hari: 30, mata: 'JOD', simbol: 'د.أ', tarifKm: 0.04, tarifMin: 0.5, voaUsd: 56 },
    sa: { id: 'sa', nama: 'Arab Saudi', bendera: '🇸🇦', hari: 90, mata: 'SAR', simbol: '﷼', tarifKm: 0.25, tarifMin: 2.0, voaUsd: 80 },
    ae: { id: 'ae', nama: 'Uni Emirat Arab', bendera: '🇦🇪', hari: 30, mata: 'AED', simbol: 'د.إ', tarifKm: 0.35, tarifMin: 3.0 },
    qa: { id: 'qa', nama: 'Qatar', bendera: '🇶🇦', hari: 30, mata: 'QAR', simbol: 'ر.ق', tarifKm: 0.30, tarifMin: 2.5 },
    bh: { id: 'bh', nama: 'Bahrain', bendera: '🇧🇭', hari: 14, mata: 'BHD', simbol: 'د.ب', tarifKm: 0.03, tarifMin: 0.3, voaUsd: 14 },
    om: { id: 'om', nama: 'Oman', bendera: '🇴🇲', hari: 14, mata: 'OMR', simbol: 'ر.ع.', tarifKm: 0.03, tarifMin: 0.3 },
    ye: { id: 'ye', nama: 'Yaman', bendera: '🇾🇪', hari: 30, mata: 'YER', simbol: '﷼', tarifKm: 25, tarifMin: 200, voaUsd: 35 },
    cn: { id: 'cn', nama: 'Tiongkok', bendera: '🇨🇳', hari: 30, mata: 'CNY', simbol: '¥', tarifKm: 0.6, tarifMin: 5, voaUsd: 50 },
    hk: { id: 'hk', nama: 'Hong Kong', bendera: '🇭🇰', hari: 30, mata: 'HKD', simbol: 'HK$', tarifKm: 1.2, tarifMin: 10 },
    mo: { id: 'mo', nama: 'Makau', bendera: '🇲🇴', hari: 30, mata: 'MOP', simbol: 'MOP$', tarifKm: 1.2, tarifMin: 10 },
    tw: { id: 'tw', nama: 'Taiwan', bendera: '🇹🇼', hari: 30, mata: 'TWD', simbol: 'NT$', tarifKm: 3.5, tarifMin: 30, voaUsd: 40 },
    kr: { id: 'kr', nama: 'Korea Selatan', bendera: '🇰🇷', hari: 30, mata: 'KRW', simbol: '₩', tarifKm: 130, tarifMin: 1500, voaUsd: 40 },
    jp: { id: 'jp', nama: 'Jepang', bendera: '🇯🇵', hari: 15, mata: 'JPY', simbol: '¥', tarifKm: 22, tarifMin: 220 },
    kz: { id: 'kz', nama: 'Kazakhstan', bendera: '🇰🇿', hari: 30, mata: 'KZT', simbol: '₸', tarifKm: 25, tarifMin: 200 },
    kg: { id: 'kg', nama: 'Kirgizstan', bendera: '🇰🇬', hari: 30, mata: 'KGS', simbol: 'с', tarifKm: 6, tarifMin: 40, voaUsd: 40 },
    uz: { id: 'uz', nama: 'Uzbekistan', bendera: '🇺🇿', hari: 30, mata: 'UZS', simbol: 'soʻm', tarifKm: 700, tarifMin: 5000 },
    tm: { id: 'tm', nama: 'Turkmenistan', bendera: '🇹🇲', hari: 14, mata: 'TMT', simbol: 'm', tarifKm: 0.3, tarifMin: 2, voaUsd: 55 },
    tj: { id: 'tj', nama: 'Tajikistan', bendera: '🇹🇯', hari: 30, mata: 'TJS', simbol: 'ЅМ', tarifKm: 0.8, tarifMin: 5, voaUsd: 30 },
    af: { id: 'af', nama: 'Afghanistan', bendera: '🇦🇫', hari: 30, mata: 'AFN', simbol: '؋', tarifKm: 5, tarifMin: 40, voaUsd: 80 },
    np: { id: 'np', nama: 'Nepal', bendera: '🇳🇵', hari: 30, mata: 'NPR', simbol: 'रू', tarifKm: 5, tarifMin: 40, voaUsd: 30 },
    bt: { id: 'bt', nama: 'Bhutan', bendera: '🇧🇹', hari: 14, mata: 'BTN', simbol: 'Nu.', tarifKm: 4, tarifMin: 30, voaUsd: 40 },
    lk: { id: 'lk', nama: 'Sri Lanka', bendera: '🇱🇰', hari: 30, mata: 'LKR', simbol: 'Rs', tarifKm: 12, tarifMin: 80, voaUsd: 50 },
    mv: { id: 'mv', nama: 'Maladewa', bendera: '🇲🇻', hari: 30, mata: 'MVR', simbol: 'Rf', tarifKm: 2, tarifMin: 20 },
    sy: { id: 'sy', nama: 'Suriah', bendera: '🇸🇾', hari: 15, mata: 'SYP', simbol: '£S', tarifKm: 500, tarifMin: 3000, voaUsd: 50 },
    lb: { id: 'lb', nama: 'Lebanon', bendera: '🇱🇧', hari: 30, mata: 'LBP', simbol: 'ل.ل', tarifKm: 3500, tarifMin: 25000, voaUsd: 35 },
    ps: { id: 'ps', nama: 'Palestina', bendera: '🇵🇸', hari: 30, mata: 'ILS', simbol: '₪', tarifKm: 0.5, tarifMin: 4 },
    az: { id: 'az', nama: 'Azerbaijan', bendera: '🇦🇿', hari: 30, mata: 'AZN', simbol: '₼', tarifKm: 0.15, tarifMin: 1, voaUsd: 26 },
    ge: { id: 'ge', nama: 'Georgia', bendera: '🇬🇪', hari: 30, mata: 'GEL', simbol: '₾', tarifKm: 0.25, tarifMin: 1.5 },
    am: { id: 'am', nama: 'Armenia', bendera: '🇦🇲', hari: 30, mata: 'AMD', simbol: '֏', tarifKm: 30, tarifMin: 200, voaUsd: 10 },
    mn: { id: 'mn', nama: 'Mongolia', bendera: '🇲🇳', hari: 30, mata: 'MNT', simbol: '₮', tarifKm: 220, tarifMin: 1500 },
    kp: { id: 'kp', nama: 'Korea Utara', bendera: '🇰🇵', hari: 14, mata: 'KPW', simbol: '₩', tarifKm: 50, tarifMin: 300, voaUsd: 60 },
    cx: { id: 'cx', nama: 'Pulau Christmas', bendera: '🇨🇽', hari: 30, mata: 'AUD', simbol: 'A$', tarifKm: 0.4, tarifMin: 3, voaUsd: 35 },
    cc: { id: 'cc', nama: 'Kepulauan Cocos (Keeling)', bendera: '🇨🇨', hari: 30, mata: 'AUD', simbol: 'A$', tarifKm: 0.4, tarifMin: 3, voaUsd: 35 },
    tr: { id: 'tr', nama: 'Turki', bendera: '🇹🇷', hari: 30, mata: 'TRY', simbol: '₺', tarifKm: 2.5, tarifMin: 20 },
    cy: { id: 'cy', nama: 'Siprus', bendera: '🇨🇾', hari: 90, mata: 'EUR', simbol: '€', tarifKm: 0.18, tarifMin: 1.5, voaUsd: 25 },
    gr: { id: 'gr', nama: 'Yunani', bendera: '🇬🇷', hari: 90, mata: 'EUR', simbol: '€', tarifKm: 0.20, tarifMin: 1.5, voaUsd: 25 },
    bg: { id: 'bg', nama: 'Bulgaria', bendera: '🇧🇬', hari: 90, mata: 'BGN', simbol: 'лв', tarifKm: 0.25, tarifMin: 2, voaUsd: 25 },
    ro: { id: 'ro', nama: 'Rumania', bendera: '🇷🇴', hari: 90, mata: 'RON', simbol: 'lei', tarifKm: 0.5, tarifMin: 4, voaUsd: 25 },
    rs: { id: 'rs', nama: 'Serbia', bendera: '🇷🇸', hari: 30, mata: 'RSD', simbol: 'дин', tarifKm: 12, tarifMin: 100 },
    mk: { id: 'mk', nama: 'Makedonia Utara', bendera: '🇲🇰', hari: 30, mata: 'MKD', simbol: 'ден', tarifKm: 6, tarifMin: 50, voaUsd: 20 },
    al: { id: 'al', nama: 'Albania', bendera: '🇦🇱', hari: 90, mata: 'ALL', simbol: 'L', tarifKm: 12, tarifMin: 100 },
    me: { id: 'me', nama: 'Montenegro', bendera: '🇲🇪', hari: 30, mata: 'EUR', simbol: '€', tarifKm: 0.15, tarifMin: 1.2, voaUsd: 20 },
    ba: { id: 'ba', nama: 'Bosnia & Herzegovina', bendera: '🇧🇦', hari: 30, mata: 'BAM', simbol: 'KM', tarifKm: 0.25, tarifMin: 2 },
    hr: { id: 'hr', nama: 'Kroasia', bendera: '🇭🇷', hari: 90, mata: 'EUR', simbol: '€', tarifKm: 0.18, tarifMin: 1.5, voaUsd: 25 },
    si: { id: 'si', nama: 'Slovenia', bendera: '🇸🇮', hari: 90, mata: 'EUR', simbol: '€', tarifKm: 0.18, tarifMin: 1.5, voaUsd: 25 },
    hu: { id: 'hu', nama: 'Hungaria', bendera: '🇭🇺', hari: 90, mata: 'HUF', simbol: 'Ft', tarifKm: 45, tarifMin: 350, voaUsd: 25 },
    at: { id: 'at', nama: 'Austria', bendera: '🇦🇹', hari: 90, mata: 'EUR', simbol: '€', tarifKm: 0.22, tarifMin: 2.0, voaUsd: 25 },
    cz: { id: 'cz', nama: 'Ceko', bendera: '🇨🇿', hari: 90, mata: 'CZK', simbol: 'Kč', tarifKm: 4.5, tarifMin: 35, voaUsd: 25 },
    sk: { id: 'sk', nama: 'Slovakia', bendera: '🇸🇰', hari: 90, mata: 'EUR', simbol: '€', tarifKm: 0.18, tarifMin: 1.5, voaUsd: 25 },
    pl: { id: 'pl', nama: 'Polandia', bendera: '🇵🇱', hari: 90, mata: 'PLN', simbol: 'zł', tarifKm: 0.7, tarifMin: 5, voaUsd: 25 },
    de: { id: 'de', nama: 'Jerman', bendera: '🇩🇪', hari: 90, mata: 'EUR', simbol: '€', tarifKm: 0.25, tarifMin: 2.2, voaUsd: 25 },
    ch: { id: 'ch', nama: 'Swiss', bendera: '🇨🇭', hari: 90, mata: 'CHF', simbol: 'CHF', tarifKm: 0.30, tarifMin: 3.0, voaUsd: 25 },
    li: { id: 'li', nama: 'Liechtenstein', bendera: '🇱🇮', hari: 90, mata: 'CHF', simbol: 'CHF', tarifKm: 0.30, tarifMin: 3.0, voaUsd: 25 },
    it: { id: 'it', nama: 'Italia', bendera: '🇮🇹', hari: 90, mata: 'EUR', simbol: '€', tarifKm: 0.22, tarifMin: 1.8, voaUsd: 25 },
    va: { id: 'va', nama: 'Vatikan', bendera: '🇻🇦', hari: 90, mata: 'EUR', simbol: '€', tarifKm: 0.22, tarifMin: 1.8 },
    sm: { id: 'sm', nama: 'San Marino', bendera: '🇸🇲', hari: 90, mata: 'EUR', simbol: '€', tarifKm: 0.22, tarifMin: 1.8 },
    mt: { id: 'mt', nama: 'Malta', bendera: '🇲🇹', hari: 90, mata: 'EUR', simbol: '€', tarifKm: 0.18, tarifMin: 1.5, voaUsd: 25 },
    nl: { id: 'nl', nama: 'Belanda', bendera: '🇳🇱', hari: 90, mata: 'EUR', simbol: '€', tarifKm: 0.25, tarifMin: 2.2, voaUsd: 25 },
    be: { id: 'be', nama: 'Belgia', bendera: '🇧🇪', hari: 90, mata: 'EUR', simbol: '€', tarifKm: 0.22, tarifMin: 2.0, voaUsd: 25 },
    lu: { id: 'lu', nama: 'Luksemburg', bendera: '🇱🇺', hari: 90, mata: 'EUR', simbol: '€', tarifKm: 0.20, tarifMin: 2.0, voaUsd: 25 },
    fr: { id: 'fr', nama: 'Prancis', bendera: '🇫🇷', hari: 90, mata: 'EUR', simbol: '€', tarifKm: 0.25, tarifMin: 2.2, voaUsd: 25 },
    mc: { id: 'mc', nama: 'Monako', bendera: '🇲🇨', hari: 90, mata: 'EUR', simbol: '€', tarifKm: 0.25, tarifMin: 2.5 },
    ad: { id: 'ad', nama: 'Andorra', bendera: '🇦🇩', hari: 90, mata: 'EUR', simbol: '€', tarifKm: 0.20, tarifMin: 1.8 },
    es: { id: 'es', nama: 'Spanyol', bendera: '🇪🇸', hari: 90, mata: 'EUR', simbol: '€', tarifKm: 0.20, tarifMin: 1.6, voaUsd: 25 },
    pt: { id: 'pt', nama: 'Portugal', bendera: '🇵🇹', hari: 90, mata: 'EUR', simbol: '€', tarifKm: 0.18, tarifMin: 1.5, voaUsd: 25 },
    gb: { id: 'gb', nama: 'Britania Raya', bendera: '🇬🇧', hari: 90, mata: 'GBP', simbol: '£', tarifKm: 0.22, tarifMin: 2.0, voaUsd: 25 },
    ie: { id: 'ie', nama: 'Irlandia', bendera: '🇮🇪', hari: 90, mata: 'EUR', simbol: '€', tarifKm: 0.22, tarifMin: 2.0, voaUsd: 25 },
    dk: { id: 'dk', nama: 'Denmark', bendera: '🇩🇰', hari: 90, mata: 'DKK', simbol: 'kr', tarifKm: 2.0, tarifMin: 18, voaUsd: 25 },
    se: { id: 'se', nama: 'Swedia', bendera: '🇸🇪', hari: 90, mata: 'SEK', simbol: 'kr', tarifKm: 2.5, tarifMin: 22, voaUsd: 25 },
    no: { id: 'no', nama: 'Norwegia', bendera: '🇳🇴', hari: 90, mata: 'NOK', simbol: 'kr', tarifKm: 3.0, tarifMin: 28, voaUsd: 25 },
    fi: { id: 'fi', nama: 'Finlandia', bendera: '🇫🇮', hari: 90, mata: 'EUR', simbol: '€', tarifKm: 0.25, tarifMin: 2.2, voaUsd: 25 },
    is: { id: 'is', nama: 'Islandia', bendera: '🇮🇸', hari: 90, mata: 'ISK', simbol: 'kr', tarifKm: 40, tarifMin: 350, voaUsd: 25 },
    lt: { id: 'lt', nama: 'Lituania', bendera: '🇱🇹', hari: 90, mata: 'EUR', simbol: '€', tarifKm: 0.16, tarifMin: 1.4, voaUsd: 25 },
    lv: { id: 'lv', nama: 'Latvia', bendera: '🇱🇻', hari: 90, mata: 'EUR', simbol: '€', tarifKm: 0.16, tarifMin: 1.4, voaUsd: 25 },
    ee: { id: 'ee', nama: 'Estonia', bendera: '🇪🇪', hari: 90, mata: 'EUR', simbol: '€', tarifKm: 0.16, tarifMin: 1.4, voaUsd: 25 },
    ua: { id: 'ua', nama: 'Ukraina', bendera: '🇺🇦', hari: 30, mata: 'UAH', simbol: '₴', tarifKm: 3.0, tarifMin: 25 },
    md: { id: 'md', nama: 'Moldova', bendera: '🇲🇩', hari: 30, mata: 'MDL', simbol: 'L', tarifKm: 1.5, tarifMin: 12, voaUsd: 20 },
    by: { id: 'by', nama: 'Belarus', bendera: '🇧🇾', hari: 30, mata: 'BYN', simbol: 'Br', tarifKm: 0.25, tarifMin: 2 },
    ru: { id: 'ru', nama: 'Rusia', bendera: '🇷🇺', hari: 30, mata: 'RUB', simbol: '₽', tarifKm: 6, tarifMin: 50, voaUsd: 52 },
    la: { id: 'la', nama: 'Laos', bendera: '🇱🇦', hari: 30, mata: 'LAK', simbol: '₭', tarifKm: 2200, tarifMin: 15000 },
    kh: { id: 'kh', nama: 'Kamboja', bendera: '🇰🇭', hari: 30, mata: 'KHR', simbol: '៛', tarifKm: 450, tarifMin: 4000 },
    vn: { id: 'vn', nama: 'Vietnam', bendera: '🇻🇳', hari: 30, mata: 'VND', simbol: '₫', tarifKm: 2500, tarifMin: 15000 },
    ph: { id: 'ph', nama: 'Filipina', bendera: '🇵🇭', hari: 30, mata: 'PHP', simbol: '₱', tarifKm: 5.5, tarifMin: 35 },
    /* Afrika Utara (7) */
    eg: { id: 'eg', nama: 'Mesir', bendera: '🇪🇬', hari: 30, mata: 'EGP', simbol: 'E£', tarifKm: 3.5, tarifMin: 20, voaUsd: 25 },
    ma: { id: 'ma', nama: 'Maroko', bendera: '🇲🇦', hari: 90, mata: 'MAD', simbol: 'DH ', tarifKm: 1.0, tarifMin: 8 },
    dz: { id: 'dz', nama: 'Aljazair', bendera: '🇩🇿', hari: 30, mata: 'DZD', simbol: 'DA ', tarifKm: 12, tarifMin: 80, voaUsd: 35 },
    tn: { id: 'tn', nama: 'Tunisia', bendera: '🇹🇳', hari: 30, mata: 'TND', simbol: 'DT ', tarifKm: 0.35, tarifMin: 2.5 },
    ly: { id: 'ly', nama: 'Libya', bendera: '🇱🇾', hari: 30, mata: 'LYD', simbol: 'LD ', tarifKm: 0.5, tarifMin: 3, voaUsd: 35 },
    sd: { id: 'sd', nama: 'Sudan', bendera: '🇸🇩', hari: 30, mata: 'SDG', simbol: 'SDG ', tarifKm: 60, tarifMin: 400, voaUsd: 50 },
    mr: { id: 'mr', nama: 'Mauritania', bendera: '🇲🇷', hari: 30, mata: 'MRU', simbol: 'UM ', tarifKm: 4.0, tarifMin: 25, voaUsd: 55 },
    /* Afrika Barat (15) */
    ng: { id: 'ng', nama: 'Nigeria', bendera: '🇳🇬', hari: 30, mata: 'NGN', simbol: '₦', tarifKm: 120, tarifMin: 800, voaUsd: 45 },
    gh: { id: 'gh', nama: 'Ghana', bendera: '🇬🇭', hari: 30, mata: 'GHS', simbol: 'GH₵', tarifKm: 1.5, tarifMin: 10, voaUsd: 60 },
    ci: { id: 'ci', nama: 'Pantai Gading', bendera: '🇨🇮', hari: 30, mata: 'XOF', simbol: 'CFA ', tarifKm: 55, tarifMin: 400, voaUsd: 50 },
    sn: { id: 'sn', nama: 'Senegal', bendera: '🇸🇳', hari: 30, mata: 'XOF', simbol: 'CFA ', tarifKm: 55, tarifMin: 400 },
    ml: { id: 'ml', nama: 'Mali', bendera: '🇲🇱', hari: 30, mata: 'XOF', simbol: 'CFA ', tarifKm: 50, tarifMin: 350 },
    bf: { id: 'bf', nama: 'Burkina Faso', bendera: '🇧🇫', hari: 30, mata: 'XOF', simbol: 'CFA ', tarifKm: 50, tarifMin: 350, voaUsd: 45 },
    ne: { id: 'ne', nama: 'Niger', bendera: '🇳🇪', hari: 30, mata: 'XOF', simbol: 'CFA ', tarifKm: 50, tarifMin: 350, voaUsd: 45 },
    gn: { id: 'gn', nama: 'Guinea', bendera: '🇬🇳', hari: 30, mata: 'GNF', simbol: 'FG ', tarifKm: 800, tarifMin: 5000, voaUsd: 60 },
    gw: { id: 'gw', nama: 'Guinea-Bissau', bendera: '🇬🇼', hari: 30, mata: 'XOF', simbol: 'CFA ', tarifKm: 50, tarifMin: 350, voaUsd: 45 },
    sl: { id: 'sl', nama: 'Sierra Leone', bendera: '🇸🇱', hari: 30, mata: 'SLE', simbol: 'Le ', tarifKm: 2.0, tarifMin: 15, voaUsd: 80 },
    lr: { id: 'lr', nama: 'Liberia', bendera: '🇱🇷', hari: 30, mata: 'LRD', simbol: 'L$', tarifKm: 20, tarifMin: 120, voaUsd: 50 },
    tg: { id: 'tg', nama: 'Togo', bendera: '🇹🇬', hari: 30, mata: 'XOF', simbol: 'CFA ', tarifKm: 50, tarifMin: 350, voaUsd: 35 },
    bj: { id: 'bj', nama: 'Benin', bendera: '🇧🇯', hari: 30, mata: 'XOF', simbol: 'CFA ', tarifKm: 50, tarifMin: 350, voaUsd: 50 },
    gm: { id: 'gm', nama: 'Gambia', bendera: '🇬🇲', hari: 30, mata: 'GMD', simbol: 'D ', tarifKm: 6.0, tarifMin: 40 },
    cv: { id: 'cv', nama: 'Tanjung Verde', bendera: '🇨🇻', hari: 30, mata: 'CVE', simbol: 'Esc ', tarifKm: 12, tarifMin: 90, voaUsd: 35 },
    /* Afrika Timur & Kepulauan (18) */
    ke: { id: 'ke', nama: 'Kenya', bendera: '🇰🇪', hari: 90, mata: 'KES', simbol: 'KSh ', tarifKm: 14, tarifMin: 100, voaUsd: 30 },
    tz: { id: 'tz', nama: 'Tanzania', bendera: '🇹🇿', hari: 90, mata: 'TZS', simbol: 'TSh ', tarifKm: 250, tarifMin: 1500, voaUsd: 50 },
    ug: { id: 'ug', nama: 'Uganda', bendera: '🇺🇬', hari: 90, mata: 'UGX', simbol: 'USh ', tarifKm: 350, tarifMin: 2000, voaUsd: 50 },
    et: { id: 'et', nama: 'Ethiopia', bendera: '🇪🇹', hari: 30, mata: 'ETB', simbol: 'Br ', tarifKm: 12, tarifMin: 80, voaUsd: 62 },
    rw: { id: 'rw', nama: 'Rwanda', bendera: '🇷🇼', hari: 30, mata: 'RWF', simbol: 'RF ', tarifKm: 120, tarifMin: 800 },
    bi: { id: 'bi', nama: 'Burundi', bendera: '🇧🇮', hari: 30, mata: 'BIF', simbol: 'FBu ', tarifKm: 250, tarifMin: 1500, voaUsd: 40 },
    so: { id: 'so', nama: 'Somalia', bendera: '🇸🇴', hari: 30, mata: 'SOS', simbol: 'Sh ', tarifKm: 60, tarifMin: 400, voaUsd: 60 },
    dj: { id: 'dj', nama: 'Djibouti', bendera: '🇩🇯', hari: 30, mata: 'DJF', simbol: 'Fdj ', tarifKm: 20, tarifMin: 150, voaUsd: 23 },
    er: { id: 'er', nama: 'Eritrea', bendera: '🇪🇷', hari: 30, mata: 'ERN', simbol: 'Nfk ', tarifKm: 1.5, tarifMin: 10, voaUsd: 50 },
    ss: { id: 'ss', nama: 'Sudan Selatan', bendera: '🇸🇸', hari: 30, mata: 'SSP', simbol: 'SSP ', tarifKm: 350, tarifMin: 2500, voaUsd: 50 },
    mg: { id: 'mg', nama: 'Madagaskar', bendera: '🇲🇬', hari: 30, mata: 'MGA', simbol: 'Ar ', tarifKm: 400, tarifMin: 2500, voaUsd: 35 },
    mu: { id: 'mu', nama: 'Mauritius', bendera: '🇲🇺', hari: 90, mata: 'MUR', simbol: '₨', tarifKm: 6.0, tarifMin: 45 },
    km: { id: 'km', nama: 'Komoro', bendera: '🇰🇲', hari: 45, mata: 'KMF', simbol: 'CF ', tarifKm: 45, tarifMin: 300, voaUsd: 35 },
    sc: { id: 'sc', nama: 'Seychelles', bendera: '🇸🇨', hari: 90, mata: 'SCR', simbol: 'SR ', tarifKm: 2.5, tarifMin: 20 },
    mw: { id: 'mw', nama: 'Malawi', bendera: '🇲🇼', hari: 30, mata: 'MWK', simbol: 'MK ', tarifKm: 150, tarifMin: 1000, voaUsd: 50 },
    mz: { id: 'mz', nama: 'Mozambik', bendera: '🇲🇿', hari: 30, mata: 'MZN', simbol: 'MT ', tarifKm: 6.0, tarifMin: 40, voaUsd: 50 },
    zm: { id: 'zm', nama: 'Zambia', bendera: '🇿🇲', hari: 30, mata: 'ZMW', simbol: 'ZK ', tarifKm: 2.5, tarifMin: 18, voaUsd: 50 },
    zw: { id: 'zw', nama: 'Zimbabwe', bendera: '🇿🇼', hari: 30, mata: 'USD', simbol: '$', tarifKm: 0.12, tarifMin: 1.0, voaUsd: 30 },
    /* Afrika Tengah (9) */
    cd: { id: 'cd', nama: 'RD Kongo', bendera: '🇨🇩', hari: 30, mata: 'CDF', simbol: 'FC ', tarifKm: 250, tarifMin: 1500, voaUsd: 50 },
    cg: { id: 'cg', nama: 'Republik Kongo', bendera: '🇨🇬', hari: 30, mata: 'XAF', simbol: 'FCFA ', tarifKm: 60, tarifMin: 400, voaUsd: 50 },
    cm: { id: 'cm', nama: 'Kamerun', bendera: '🇨🇲', hari: 30, mata: 'XAF', simbol: 'FCFA ', tarifKm: 55, tarifMin: 350, voaUsd: 50 },
    ga: { id: 'ga', nama: 'Gabon', bendera: '🇬🇦', hari: 30, mata: 'XAF', simbol: 'FCFA ', tarifKm: 75, tarifMin: 500, voaUsd: 50 },
    gq: { id: 'gq', nama: 'Guinea Khatulistiwa', bendera: '🇬🇶', hari: 30, mata: 'XAF', simbol: 'FCFA ', tarifKm: 70, tarifMin: 500, voaUsd: 50 },
    td: { id: 'td', nama: 'Chad', bendera: '🇹🇩', hari: 30, mata: 'XAF', simbol: 'FCFA ', tarifKm: 55, tarifMin: 350, voaUsd: 50 },
    cf: { id: 'cf', nama: 'Rep. Afrika Tengah', bendera: '🇨🇫', hari: 30, mata: 'XAF', simbol: 'FCFA ', tarifKm: 55, tarifMin: 350, voaUsd: 50 },
    st: { id: 'st', nama: 'São Tomé & Príncipe', bendera: '🇸🇹', hari: 30, mata: 'STN', simbol: 'Db ', tarifKm: 2.5, tarifMin: 18, voaUsd: 25 },
    ao: { id: 'ao', nama: 'Angola', bendera: '🇦🇴', hari: 30, mata: 'AOA', simbol: 'Kz ', tarifKm: 95, tarifMin: 600 },
    /* Afrika Selatan (5) */
    za: { id: 'za', nama: 'Afrika Selatan', bendera: '🇿🇦', hari: 30, mata: 'ZAR', simbol: 'R ', tarifKm: 2.2, tarifMin: 18 },
    na: { id: 'na', nama: 'Namibia', bendera: '🇳🇦', hari: 30, mata: 'NAD', simbol: 'N$', tarifKm: 2.2, tarifMin: 18 },
    bw: { id: 'bw', nama: 'Botswana', bendera: '🇧🇼', hari: 90, mata: 'BWP', simbol: 'P ', tarifKm: 1.6, tarifMin: 12 },
    sz: { id: 'sz', nama: 'Eswatini', bendera: '🇸🇿', hari: 30, mata: 'SZL', simbol: 'E ', tarifKm: 1.8, tarifMin: 15 },
    ls: { id: 'ls', nama: 'Lesotho', bendera: '🇱🇸', hari: 30, mata: 'LSL', simbol: 'L ', tarifKm: 1.8, tarifMin: 15, voaUsd: 35 },
    /* Amerika Utara (3) */
    us: { id: 'us', nama: 'Amerika Serikat', bendera: '🇺🇸', hari: 90, mata: 'USD', simbol: '$', tarifKm: 0.28, tarifMin: 2.75, voaUsd: 21 },
    ca: { id: 'ca', nama: 'Kanada', bendera: '🇨🇦', hari: 90, mata: 'CAD', simbol: 'C$', tarifKm: 0.34, tarifMin: 3.25, voaUsd: 20 },
    mx: { id: 'mx', nama: 'Meksiko', bendera: '🇲🇽', hari: 90, mata: 'MXN', simbol: 'MX$', tarifKm: 1.8, tarifMin: 15 },
    /* Amerika Tengah (7) */
    gt: { id: 'gt', nama: 'Guatemala', bendera: '🇬🇹', hari: 90, mata: 'GTQ', simbol: 'Q', tarifKm: 0.75, tarifMin: 6 },
    bz: { id: 'bz', nama: 'Belize', bendera: '🇧🇿', hari: 30, mata: 'BZD', simbol: 'BZ$', tarifKm: 0.25, tarifMin: 2, voaUsd: 35 },
    sv: { id: 'sv', nama: 'El Salvador', bendera: '🇸🇻', hari: 90, mata: 'USD', simbol: '$', tarifKm: 0.12, tarifMin: 1.0 },
    hn: { id: 'hn', nama: 'Honduras', bendera: '🇭🇳', hari: 90, mata: 'HNL', simbol: 'L ', tarifKm: 2.4, tarifMin: 18 },
    ni: { id: 'ni', nama: 'Nikaragua', bendera: '🇳🇮', hari: 90, mata: 'NIO', simbol: 'C$', tarifKm: 3.2, tarifMin: 25, voaUsd: 10 },
    cr: { id: 'cr', nama: 'Kosta Rika', bendera: '🇨🇷', hari: 90, mata: 'CRC', simbol: '₡', tarifKm: 65, tarifMin: 550 },
    pa: { id: 'pa', nama: 'Panama', bendera: '🇵🇦', hari: 90, mata: 'PAB', simbol: 'B/.', tarifKm: 0.14, tarifMin: 1.25 },
    /* Karibia (13) */
    cu: { id: 'cu', nama: 'Kuba', bendera: '🇨🇺', hari: 30, mata: 'CUP', simbol: '₱', tarifKm: 3.0, tarifMin: 25, voaUsd: 25 },
    jm: { id: 'jm', nama: 'Jamaika', bendera: '🇯🇲', hari: 30, mata: 'JMD', simbol: 'J$', tarifKm: 18, tarifMin: 150 },
    ht: { id: 'ht', nama: 'Haiti', bendera: '🇭🇹', hari: 90, mata: 'HTG', simbol: 'G ', tarifKm: 14, tarifMin: 100 },
    do: { id: 'do', nama: 'Republik Dominika', bendera: '🇩🇴', hari: 30, mata: 'DOP', simbol: 'RD$', tarifKm: 6.5, tarifMin: 50 },
    bs: { id: 'bs', nama: 'Bahama', bendera: '🇧🇸', hari: 90, mata: 'BSD', simbol: 'B$', tarifKm: 0.28, tarifMin: 2.5 },
    tt: { id: 'tt', nama: 'Trinidad & Tobago', bendera: '🇹🇹', hari: 90, mata: 'TTD', simbol: 'TT$', tarifKm: 0.95, tarifMin: 8 },
    bb: { id: 'bb', nama: 'Barbados', bendera: '🇧🇧', hari: 90, mata: 'BBD', simbol: 'Bds$', tarifKm: 0.35, tarifMin: 3.5 },
    lc: { id: 'lc', nama: 'Saint Lucia', bendera: '🇱🇨', hari: 42, mata: 'XCD', simbol: 'EC$', tarifKm: 0.45, tarifMin: 4 },
    vc: { id: 'vc', nama: 'Saint Vincent & Grenadines', bendera: '🇻🇨', hari: 90, mata: 'XCD', simbol: 'EC$', tarifKm: 0.42, tarifMin: 3.5 },
    gd: { id: 'gd', nama: 'Grenada', bendera: '🇬🇩', hari: 90, mata: 'XCD', simbol: 'EC$', tarifKm: 0.42, tarifMin: 3.5 },
    ag: { id: 'ag', nama: 'Antigua & Barbuda', bendera: '🇦🇬', hari: 30, mata: 'XCD', simbol: 'EC$', tarifKm: 0.48, tarifMin: 4 },
    dm: { id: 'dm', nama: 'Dominika', bendera: '🇩🇲', hari: 21, mata: 'XCD', simbol: 'EC$', tarifKm: 0.42, tarifMin: 3.5 },
    kn: { id: 'kn', nama: 'Saint Kitts & Nevis', bendera: '🇰🇳', hari: 30, mata: 'XCD', simbol: 'EC$', tarifKm: 0.45, tarifMin: 4 },
    /* Amerika Selatan (12) */
    co: { id: 'co', nama: 'Kolombia', bendera: '🇨🇴', hari: 90, mata: 'COP', simbol: 'COL$', tarifKm: 420, tarifMin: 3200 },
    ve: { id: 've', nama: 'Venezuela', bendera: '🇻🇪', hari: 90, mata: 'VES', simbol: 'Bs.', tarifKm: 3.5, tarifMin: 25 },
    gy: { id: 'gy', nama: 'Guyana', bendera: '🇬🇾', hari: 30, mata: 'GYD', simbol: 'GY$', tarifKm: 24, tarifMin: 200 },
    sr: { id: 'sr', nama: 'Suriname', bendera: '🇸🇷', hari: 90, mata: 'SRD', simbol: 'SR$', tarifKm: 4.5, tarifMin: 35 },
    ec: { id: 'ec', nama: 'Ekuador', bendera: '🇪🇨', hari: 90, mata: 'USD', simbol: '$', tarifKm: 0.11, tarifMin: 0.75 },
    pe: { id: 'pe', nama: 'Peru', bendera: '🇵🇪', hari: 90, mata: 'PEN', simbol: 'S/', tarifKm: 0.40, tarifMin: 3.0 },
    br: { id: 'br', nama: 'Brasil', bendera: '🇧🇷', hari: 30, mata: 'BRL', simbol: 'R$', tarifKm: 0.65, tarifMin: 5.0 },
    bo: { id: 'bo', nama: 'Bolivia', bendera: '🇧🇴', hari: 30, mata: 'BOB', simbol: 'Bs ', tarifKm: 0.75, tarifMin: 5.0, voaUsd: 30 },
    py: { id: 'py', nama: 'Paraguay', bendera: '🇵🇾', hari: 30, mata: 'PYG', simbol: '₲', tarifKm: 650, tarifMin: 4500 },
    cl: { id: 'cl', nama: 'Chili', bendera: '🇨🇱', hari: 90, mata: 'CLP', simbol: 'CLP$', tarifKm: 110, tarifMin: 850 },
    ar: { id: 'ar', nama: 'Argentina', bendera: '🇦🇷', hari: 90, mata: 'ARS', simbol: 'AR$', tarifKm: 130, tarifMin: 950 },
    uy: { id: 'uy', nama: 'Uruguay', bendera: '🇺🇾', hari: 90, mata: 'UYU', simbol: '$U', tarifKm: 5.5, tarifMin: 45 },
    /* Oseania: Australia, Selandia Baru, Melanesia, Polinesia & Mikronesia (21) */
    au: { id: 'au', nama: 'Australia', bendera: '🇦🇺', hari: 90, mata: 'AUD', simbol: 'A$', tarifKm: 0.38, tarifMin: 3.5, voaUsd: 20 },
    nz: { id: 'nz', nama: 'Selandia Baru', bendera: '🇳🇿', hari: 90, mata: 'NZD', simbol: 'NZ$', tarifKm: 0.42, tarifMin: 3.8, voaUsd: 20 },
    pg: { id: 'pg', nama: 'Papua Nugini', bendera: '🇵🇬', hari: 60, mata: 'PGK', simbol: 'K ', tarifKm: 0.55, tarifMin: 4.0, voaUsd: 50 },
    fj: { id: 'fj', nama: 'Fiji', bendera: '🇫🇯', hari: 120, mata: 'FJD', simbol: 'FJ$', tarifKm: 0.28, tarifMin: 2.0 },
    sb: { id: 'sb', nama: 'Kepulauan Solomon', bendera: '🇸🇧', hari: 90, mata: 'SBD', simbol: 'SI$', tarifKm: 1.2, tarifMin: 8.0 },
    vu: { id: 'vu', nama: 'Vanuatu', bendera: '🇻🇺', hari: 30, mata: 'VUV', simbol: 'VT ', tarifKm: 20, tarifMin: 150 },
    nc: { id: 'nc', nama: 'Kaledonia Baru', bendera: '🇳🇨', hari: 90, mata: 'XPF', simbol: 'CFP ', tarifKm: 28, tarifMin: 220, voaUsd: 25 },
    ws: { id: 'ws', nama: 'Samoa', bendera: '🇼🇸', hari: 90, mata: 'WST', simbol: 'WS$', tarifKm: 0.45, tarifMin: 3.0 },
    to: { id: 'to', nama: 'Tonga', bendera: '🇹🇴', hari: 31, mata: 'TOP', simbol: 'T$', tarifKm: 0.40, tarifMin: 3.0 },
    tv: { id: 'tv', nama: 'Tuvalu', bendera: '🇹🇻', hari: 30, mata: 'AUD', simbol: 'A$', tarifKm: 0.25, tarifMin: 2.0 },
    pf: { id: 'pf', nama: 'Polinesia Prancis', bendera: '🇵🇫', hari: 90, mata: 'XPF', simbol: 'CFP ', tarifKm: 32, tarifMin: 250, voaUsd: 25 },
    ck: { id: 'ck', nama: 'Kepulauan Cook', bendera: '🇨🇰', hari: 31, mata: 'NZD', simbol: 'NZ$', tarifKm: 0.45, tarifMin: 4.0 },
    nu: { id: 'nu', nama: 'Niue', bendera: '🇳🇺', hari: 30, mata: 'NZD', simbol: 'NZ$', tarifKm: 0.40, tarifMin: 3.5 },
    'as': { id: 'as', nama: 'Samoa Amerika', bendera: '🇦🇸', hari: 30, mata: 'USD', simbol: '$', tarifKm: 0.25, tarifMin: 2.0, voaUsd: 20 },
    pw: { id: 'pw', nama: 'Palau', bendera: '🇵🇼', hari: 30, mata: 'USD', simbol: '$', tarifKm: 0.25, tarifMin: 2.0 },
    fm: { id: 'fm', nama: 'Mikronesia', bendera: '🇫🇲', hari: 30, mata: 'USD', simbol: '$', tarifKm: 0.22, tarifMin: 1.8 },
    mh: { id: 'mh', nama: 'Kepulauan Marshall', bendera: '🇲🇭', hari: 90, mata: 'USD', simbol: '$', tarifKm: 0.24, tarifMin: 2.0 },
    ki: { id: 'ki', nama: 'Kiribati', bendera: '🇰🇮', hari: 30, mata: 'AUD', simbol: 'A$', tarifKm: 0.28, tarifMin: 2.0 },
    nr: { id: 'nr', nama: 'Nauru', bendera: '🇳🇷', hari: 30, mata: 'AUD', simbol: 'A$', tarifKm: 0.28, tarifMin: 2.0, voaUsd: 35 },
    gu: { id: 'gu', nama: 'Guam', bendera: '🇬🇺', hari: 45, mata: 'USD', simbol: '$', tarifKm: 0.28, tarifMin: 2.5, voaUsd: 21 },
    mp: { id: 'mp', nama: 'Kep. Mariana Utara', bendera: '🇲🇵', hari: 45, mata: 'USD', simbol: '$', tarifKm: 0.26, tarifMin: 2.5, voaUsd: 21 },
    /* Pelengkap 195/195 PBB, Kepulauan Dunia & Antartika (17) */
    il: { id: 'il', nama: 'Israel', bendera: '🇮🇱', hari: 90, mata: 'ILS', simbol: '₪', tarifKm: 0.85, tarifMin: 6.5, voaUsd: 25 },
    xk: { id: 'xk', nama: 'Kosovo', bendera: '🇽🇰', hari: 90, mata: 'EUR', simbol: '€', tarifKm: 0.14, tarifMin: 1.0 },
    fo: { id: 'fo', nama: 'Kepulauan Faroe', bendera: '🇫🇴', hari: 90, mata: 'DKK', simbol: 'kr', tarifKm: 2.2, tarifMin: 20, voaUsd: 25 },
    gi: { id: 'gi', nama: 'Gibraltar', bendera: '🇬🇮', hari: 90, mata: 'GIP', simbol: '£', tarifKm: 0.24, tarifMin: 2.2, voaUsd: 25 },
    sj: { id: 'sj', nama: 'Svalbard', bendera: '🇸🇯', hari: 90, mata: 'NOK', simbol: 'kr', tarifKm: 3.5, tarifMin: 35 },
    gl: { id: 'gl', nama: 'Greenland', bendera: '🇬🇱', hari: 90, mata: 'DKK', simbol: 'kr', tarifKm: 2.6, tarifMin: 24, voaUsd: 25 },
    bm: { id: 'bm', nama: 'Bermuda', bendera: '🇧🇲', hari: 90, mata: 'BMD', simbol: 'BD$', tarifKm: 0.42, tarifMin: 4.0 },
    pr: { id: 'pr', nama: 'Puerto Riko', bendera: '🇵🇷', hari: 90, mata: 'USD', simbol: '$', tarifKm: 0.24, tarifMin: 2.2, voaUsd: 21 },
    ky: { id: 'ky', nama: 'Kepulauan Cayman', bendera: '🇰🇾', hari: 30, mata: 'KYD', simbol: 'CI$', tarifKm: 0.35, tarifMin: 3.0 },
    aw: { id: 'aw', nama: 'Aruba', bendera: '🇦🇼', hari: 30, mata: 'AWG', simbol: 'Afl ', tarifKm: 0.45, tarifMin: 4.0 },
    cw: { id: 'cw', nama: 'Curaçao', bendera: '🇨🇼', hari: 30, mata: 'ANG', simbol: 'NAƒ ', tarifKm: 0.45, tarifMin: 4.0 },
    gp: { id: 'gp', nama: 'Antillen Prancis', bendera: '🇬🇵', hari: 90, mata: 'EUR', simbol: '€', tarifKm: 0.24, tarifMin: 2.2, voaUsd: 25 },
    gf: { id: 'gf', nama: 'Guyana Prancis', bendera: '🇬🇫', hari: 90, mata: 'EUR', simbol: '€', tarifKm: 0.24, tarifMin: 2.2, voaUsd: 25 },
    fk: { id: 'fk', nama: 'Kepulauan Falkland', bendera: '🇫🇰', hari: 30, mata: 'FKP', simbol: 'FK£', tarifKm: 0.28, tarifMin: 2.5 },
    re: { id: 're', nama: 'Réunion', bendera: '🇷🇪', hari: 90, mata: 'EUR', simbol: '€', tarifKm: 0.22, tarifMin: 2.0, voaUsd: 25 },
    eh: { id: 'eh', nama: 'Sahara Barat', bendera: '🇪🇭', hari: 90, mata: 'MAD', simbol: 'DH ', tarifKm: 1.0, tarifMin: 8 },
    aq: { id: 'aq', nama: 'Antartika', bendera: '🇦🇶', hari: 90, mata: 'USD', simbol: '$', tarifKm: 0.50, tarifMin: 5.0 }
  };
  var KODE_LN = Object.keys(NEGARA);
  function setAksesLn(aktif) {
    var a = {};
    KODE_LN.forEach(function (k) { a[k] = aktif === k; });
    g.KK_LN_AKSES = a;
  }
  /* indo = sisi Indonesia {kab, kec}; luar = sisi asing; biayaRp = tiket feri/angkutan penyeberangan (nilai game) */
  var POS = [
    { id: 'entikong', nama: 'PLBN Entikong ↔ Tebedu', indo: ['sanggau', 'sgu_entikong'], luar: ['my_serian', 'my_srn_tebedu'], neg: 'my', biayaRp: 0 },
    { id: 'aruk', nama: 'PLBN Aruk ↔ Biawak (Lundu)', indo: ['sambas', 'sbs_sajingan'], luar: ['my_kuching', 'my_kch_lundu'], neg: 'my', biayaRp: 0 },
    { id: 'jagoi', nama: 'PLBN Jagoi Babang ↔ Serikin (Bau)', indo: ['bengkayang', 'bky_jbabang'], luar: ['my_kuching', 'my_kch_bau'], neg: 'my', biayaRp: 0 },
    { id: 'badau', nama: 'PLBN Nanga Badau ↔ Lubok Antu', indo: ['kapuashulu', 'kh_badau'], luar: ['my_sriaman', 'my_sri_lubokantu'], neg: 'my', biayaRp: 0 },
    { id: 'nunukan', nama: 'Pelabuhan Nunukan ↔ Tawau (kapal)', indo: ['nunukan', 'nnk_kota'], luar: ['my_tawau', 'my_twu_tawau'], neg: 'my', biayaRp: 350000 },
    { id: 'batam_stulang', nama: 'Batam Centre ↔ Stulang Laut (Johor Bahru)', indo: ['batam', 'btm_batamkota'], luar: ['my_johor', 'my_jhr_jb'], neg: 'my', biayaRp: 450000 },
    { id: 'karimun_kukup', nama: 'Tanjung Balai Karimun ↔ Kukup (Johor)', indo: ['karimun', 'krm_karimun'], luar: ['my_johor', 'my_jhr_kulai'], neg: 'my', biayaRp: 380000 },
    { id: 'dumai_melaka', nama: 'Pelabuhan Dumai ↔ Bandar Hilir Melaka', indo: ['dumai', 'dmi_dumaikota'], luar: ['my_melaka', 'my_mlk_tengah'], neg: 'my', biayaRp: 550000 },
    { id: 'belawan_penang', nama: 'Belawan (Medan) ↔ Swettenham Pier (Penang)', indo: ['medan', 'mdn_medanbelawan'], luar: ['my_penang', 'my_png_georgetown'], neg: 'my', biayaRp: 650000 },
    { id: 'tujoh', nama: 'Sungai Tujoh (Miri) ↔ Kuala Belait', luar: ['my_miri', 'my_mri_sibuti'], luar2: ['bn_belait', 'bn_bl_kbelait'], neg: 'my', neg2: 'bn', biayaRp: 0 },
    { id: 'pandaruan', nama: 'Pandaruan (Limbang) ↔ Bangar (Temburong)', luar: ['my_limbang', 'my_lmb_limbang'], luar2: ['bn_temburong', 'bn_tb_bangar'], neg: 'my', neg2: 'bn', biayaRp: 0 },
    { id: 'bkh_sadao', nama: 'ICQS Bukit Kayu Hitam ↔ Sadao/Danok (Thailand)', luar: ['my_kedah', 'my_kdh_kubangpasu'], luar2: ['th_songkhla', 'th_skl_sadao'], neg: 'my', neg2: 'th', biayaRp: 0 },
    { id: 'padangbesar', nama: 'ICQS Padang Besar (Perlis) ↔ Padang Besar (Thailand)', luar: ['my_perlis', 'my_pls_padangbesar'], luar2: ['th_songkhla', 'th_skl_sadao'], neg: 'my', neg2: 'th', biayaRp: 0 },
    { id: 'wangkelian', nama: 'Wang Kelian (Perlis) ↔ Wang Prachan (Satun)', luar: ['my_perlis', 'my_pls_padangbesar'], luar2: ['th_satun', 'th_stn_khuandon'], neg: 'my', neg2: 'th', biayaRp: 0 },
    { id: 'betong', nama: 'ICQS Bukit Berapit (Perak) ↔ Betong (Yala)', luar: ['my_perak', 'my_prk_kkangsar'], luar2: ['th_yala', 'th_yla_betong'], neg: 'my', neg2: 'th', biayaRp: 0 },
    { id: 'rantaupanjang', nama: 'ICQS Rantau Panjang ↔ Su-ngai Kolok (Narathiwat)', luar: ['my_kelantan', 'my_kln_pasirmas'], luar2: ['th_narathiwat', 'th_nrw_kolok'], neg: 'my', neg2: 'th', biayaRp: 0 },
    { id: 'maesot_myawaddy', nama: 'Jembatan Persahabatan Mae Sot ↔ Myawaddy (AH1)', luar: ['th_tak', 'th_tak_maesot'], luar2: ['mm_kayin', 'mm_kyn_myawaddy'], neg: 'th', neg2: 'mm', biayaRp: 0 },
    { id: 'maesai_tachileik', nama: 'Pos Mae Sai (Chiang Rai) ↔ Tachileik (Shan)', luar: ['th_chiangrai', 'th_cei_maesai'], luar2: ['mm_shan', 'mm_shn_tachileik'], neg: 'th', neg2: 'mm', biayaRp: 0 },
    { id: 'tamu_moreh', nama: 'Pos Tamu (Sagaing) ↔ Moreh ICP (Manipur AH1)', luar: ['mm_sagaing', 'mm_sgg_kalay'], luar2: ['in_manipur', 'in_mn_moreh'], neg: 'mm', neg2: 'in', biayaRp: 0 },
    { id: 'maungdaw_teknaf', nama: 'Maungdaw (Rakhine) ↔ Teknaf Land Port (Bangladesh)', luar: ['mm_rakhine', 'mm_rkh_maungdaw'], luar2: ['bd_chattogram', 'bd_ctg_coxs'], neg: 'mm', neg2: 'bd', biayaRp: 0 },
    { id: 'benapole_petrapole', nama: 'Benapole (Bangladesh) ↔ Petrapole ICP (Kolkata AH1)', luar: ['bd_khulna', 'bd_khl_benapole'], luar2: ['in_westbengal', 'in_wb_kolkata'], neg: 'bd', neg2: 'in', biayaRp: 0 },
    { id: 'tamabil_dawki', nama: 'Tamabil (Sylhet) ↔ Dawki ICP (Meghalaya)', luar: ['bd_sylhet', 'bd_syl_kota'], luar2: ['in_meghalaya', 'in_ml_shillong'], neg: 'bd', neg2: 'in', biayaRp: 0 },
    { id: 'banglabandha_siliguri', nama: 'Banglabandha (Rangpur) ↔ Phulbari (Siliguri)', luar: ['bd_rangpur', 'bd_rng_kota'], luar2: ['in_westbengal', 'in_wb_siliguri'], neg: 'bd', neg2: 'in', biayaRp: 0 },
    { id: 'attari_wagah', nama: 'Attari ICP (Amritsar) ↔ Wagah Border (Lahore AH1)', luar: ['in_punjab', 'in_pb_amritsar'], luar2: ['pk_lahore', 'pk_lhr_wagah'], neg: 'in', neg2: 'pk', biayaRp: 0 },
    { id: 'taftan_mirjaveh', nama: 'Taftan (Pakistan) ↔ Mirjaveh Border (Zahedan Iran AH2)', luar: ['pk_dalbandin', 'pk_dlb_taftan'], luar2: ['ir_zahedan', 'ir_zah_mirjaveh'], neg: 'pk', neg2: 'ir', biayaRp: 0 },
    { id: 'rimdan_chabahar', nama: 'Gabd–Rimdan (Gwadar) ↔ Chabahar Border (Iran)', luar: ['pk_gwadar', 'pk_gwd_turbat'], luar2: ['ir_chabahar', 'ir_chb_pelabuhan'], neg: 'pk', neg2: 'ir', biayaRp: 0 },
    { id: 'shalamcheh', nama: 'Pos Shalamcheh (Ahvaz/Khorramshahr) ↔ Basra (Irak)', luar: ['ir_ahvaz', 'ir_awz_shalamcheh'], luar2: ['iq_basra', 'iq_bsr_kota'], neg: 'ir', neg2: 'iq', biayaRp: 0 },
    { id: 'mehran_zurbatiyah', nama: 'Pos Mehran (Ilam) ↔ Zurbatiyah / Wasit (Irak)', luar: ['ir_kermanshah', 'ir_ksh_ilam'], luar2: ['iq_maysan', 'iq_mys_amarah'], neg: 'ir', neg2: 'iq', biayaRp: 0 },
    { id: 'khosravi', nama: 'Pos Khosravi (Kermanshah) ↔ Al-Muntheriya / Baghdad', luar: ['ir_kermanshah', 'ir_ksh_kota'], luar2: ['iq_baghdad', 'iq_bgw_diyala'], neg: 'ir', neg2: 'iq', biayaRp: 0 },
    { id: 'arar_nukhaib', nama: 'Jadidat Arar (Al-Anbar Irak) ↔ Arar (Arab Saudi)', luar: ['iq_anbar', 'iq_anb_arar'], luar2: ['sa_hudud', 'sa_hd_arar'], neg: 'iq', neg2: 'sa', biayaRp: 0 },
    { id: 'safwan_abdali', nama: 'Safwan (Basra Irak) ↔ Al-Abdali Border (Kuwait)', luar: ['iq_basra', 'iq_bsr_safwan'], luar2: ['kw_kuwait', 'kw_kwi_kota'], neg: 'iq', neg2: 'kw', biayaRp: 0 },
    { id: 'nuwaiseeb_khafji', nama: 'Al-Nuwaiseeb (Kuwait) ↔ Al-Khafji (Arab Saudi)', luar: ['kw_kuwait', 'kw_kwi_selatan'], luar2: ['sa_sharqiyah', 'sa_shq_jubail'], neg: 'kw', neg2: 'sa', biayaRp: 0 },
    { id: 'salmi_raqi', nama: 'Al-Salmi (Kuwait) ↔ Al-Raqi / Hafr Al-Batin (Arab Saudi)', luar: ['kw_kuwait', 'kw_kwi_selatan'], luar2: ['sa_sharqiyah', 'sa_shq_hafr'], neg: 'kw', neg2: 'sa', biayaRp: 0 },
    { id: 'trebil_karamah', nama: 'Trebil (Al-Anbar Irak) ↔ Al-Karamah (Yordania)', luar: ['iq_anbar', 'iq_anb_trebil'], luar2: ['jo_amman', 'jo_amm_kota'], neg: 'iq', neg2: 'jo', biayaRp: 0 },
    { id: 'omari_haditha', nama: 'Al-Omari (Yordania) ↔ Al-Haditha / Al-Jawf (Arab Saudi)', luar: ['jo_amman', 'jo_amm_kota'], luar2: ['sa_jawf', 'sa_jf_qurayyat'], neg: 'jo', neg2: 'sa', biayaRp: 0 },
    { id: 'mudawwara_halat', nama: 'Al-Mudawwara (Yordania) ↔ Halat Ammar / Tabuk (Arab Saudi)', luar: ['jo_amman', 'jo_amm_selatan'], luar2: ['sa_tabuk', 'sa_tb_kota'], neg: 'jo', neg2: 'sa', biayaRp: 0 },
    { id: 'motaain', nama: 'PLBN Motaain (Belu) ↔ Batugade', indo: ['belu', 'blu_tasifetotimur'], luar: ['tl_bobonaro', 'tl_bb_balibo'], neg: 'tl', biayaRp: 0 },
    { id: 'motamasin', nama: 'PLBN Motamasin (Malaka) ↔ Salele', indo: ['malaka', 'mlk_kobalimatimur'], luar: ['tl_covalima', 'tl_cv_tilomar'], neg: 'tl', biayaRp: 0 },
    { id: 'wini', nama: 'PLBN Wini (TTU) ↔ Sakato (Oecusse)', indo: ['timortengahutara', 'ttu_insanautara'], luar: ['tl_oecusse', 'tl_oc_pantemacassar'], neg: 'tl', biayaRp: 0 },
    { id: 'nongkhai_vientiane', nama: 'Nong Khai ↔ Vientiane (Jembatan Persahabatan I Laos)', luar: ['th_nongkhai', 'th_nki_mueang'], luar2: ['la_vientiane', 'la_vte_kota'], neg: 'th', neg2: 'la', biayaRp: 0 },
    { id: 'chiangkong_huayxai', nama: 'Chiang Khong ↔ Huay Xai (Bokeo Laos)', luar: ['th_chiangrai', 'th_cei_maesai'], luar2: ['la_bokeo', 'la_bok_huayxai'], neg: 'th', neg2: 'la', biayaRp: 0 },
    { id: 'shan_luangnamtha', nama: 'Tachileik (Shan Myanmar) ↔ Luang Namtha (Laos)', luar: ['mm_shan', 'mm_shn_tachileik'], luar2: ['la_luangnamtha', 'la_lnt_kota'], neg: 'mm', neg2: 'la', biayaRp: 0 },
    { id: 'veunkham_stungtreng', nama: 'Veun Kham (Laos Selatan) ↔ Trapeang Kriel (Kamboja)', luar: ['la_champasak', 'la_cps_siphandon'], luar2: ['kh_stungtreng', 'kh_stg_kota'], neg: 'la', neg2: 'kh', biayaRp: 0 },
    { id: 'mukdahan_savannakhet', nama: 'Jembatan Persahabatan II Mukdahan ↔ Savannakhet (Laos AH16)', luar: ['th_mukdahan', 'th_mdh_mueang'], luar2: ['la_savannakhet', 'la_svk_kota'], neg: 'th', neg2: 'la', biayaRp: 0 },
    { id: 'nakhonphanom_thakhek', nama: 'Jembatan Persahabatan III Nakhon Phanom ↔ Thakhek (Laos)', luar: ['th_nakhonphanom', 'th_npm_mueang'], luar2: ['la_khammouane', 'la_khm_kota'], neg: 'th', neg2: 'la', biayaRp: 0 },
    { id: 'chongmek_pakse', nama: 'Chong Mek (Ubon Ratchathani) ↔ Vang Tao / Pakse (Laos)', luar: ['th_ubon', 'th_ubn_mueang'], luar2: ['la_champasak', 'la_cps_kota'], neg: 'th', neg2: 'la', biayaRp: 0 },
    { id: 'aranyaprathet_poipet', nama: 'Aranyaprathet (Sa Kaeo Thailand) ↔ Poipet (Kamboja AH1)', luar: ['th_sakaeo', 'th_skw_mueang'], luar2: ['kh_banteaymeanchey', 'kh_bmc_poipet'], neg: 'th', neg2: 'kh', biayaRp: 0 },
    { id: 'trat_kohkong', nama: 'Hat Lek (Trat Thailand) ↔ Cham Yeam (Koh Kong Kamboja)', luar: ['th_trat', 'th_trt_mueang'], luar2: ['kh_kohkong', 'kh_kkz_kota'], neg: 'th', neg2: 'kh', biayaRp: 0 },
    { id: 'bavet_mocbai', nama: 'Bavet (Kamboja) ↔ Moc Bai (Ho Chi Minh Vietnam AH1)', luar: ['kh_svayrieng', 'kh_svr_bavet'], luar2: ['vn_hcmc', 'vn_sgn_tayninh'], neg: 'kh', neg2: 'vn', biayaRp: 0 },
    { id: 'prekchak_hatien', nama: 'Prek Chak (Kampot Kamboja) ↔ Ha Tien (Vietnam)', luar: ['kh_kampot', 'kh_kmp_kota'], luar2: ['vn_kiengiang', 'vn_pqc_kota'], neg: 'kh', neg2: 'vn', biayaRp: 0 },
    { id: 'dansavanh_laobao', nama: 'Dansavanh (Savannakhet Laos) ↔ Lao Bao (Vietnam AH16)', luar: ['la_savannakhet', 'la_svk_kota'], luar2: ['vn_quangbinh', 'vn_qbh_kota'], neg: 'la', neg2: 'vn', biayaRp: 0 },
    { id: 'cautreo_laksao', nama: 'Lak Sao (Bolikhamxay Laos) ↔ Cau Treo (Vinh Vietnam)', luar: ['la_bolikhamxay', 'la_blx_kota'], luar2: ['vn_nghean', 'vn_nga_vinh'], neg: 'la', neg2: 'vn', biayaRp: 0 },
    { id: 'taytrang_dienbien', nama: 'Luang Prabang (Laos) ↔ Tay Trang (Dien Bien Phu Vietnam)', luar: ['la_luangprabang', 'la_lpb_kota'], luar2: ['vn_dienbien', 'vn_dbp_kota'], neg: 'la', neg2: 'vn', biayaRp: 0 },
    { id: 'bitung_davao', nama: 'Pelabuhan Bitung (Sulut) ↔ Davao Sasa Wharf (RoRo Filipina)', indo: ['bitung', 'btg_madidir'], luar: ['ph_davao', 'ph_dvo_kota'], neg: 'ph', biayaRp: 1250000 },
    { id: 'sandakan_zamboanga', nama: 'Pelabuhan Sandakan (Sabah) ↔ Zamboanga (Feri Laut Sulu Filipina)', luar: ['my_sandakan', 'my_sdk_sandakan'], luar2: ['ph_zamboanga', 'ph_zmb_kota'], neg: 'my', neg2: 'ph', biayaRp: 850000 },
    { id: 'khobar_bahrain', nama: 'King Fahd Causeway (Khobar Saudi ↔ Manama Bahrain)', luar: ['sa_sharqiyah', 'sa_shq_dammam'], luar2: ['bh_manama', 'bh_bah_causeway'], neg: 'sa', neg2: 'bh', biayaRp: 0 },
    { id: 'salwa_abusamra', nama: 'Salwa (Al-Ahsa Saudi) ↔ Abu Samra (Qatar)', luar: ['sa_sharqiyah', 'sa_shq_batha'], luar2: ['qa_doha', 'qa_doh_salwa'], neg: 'sa', neg2: 'qa', biayaRp: 0 },
    { id: 'batha_ghuwaifat', nama: 'Batha (Al-Ahsa Saudi) ↔ Al-Ghuwaifat (Abu Dhabi UEA)', luar: ['sa_sharqiyah', 'sa_shq_batha'], luar2: ['ae_abudhabi', 'ae_auh_dhafra'], neg: 'sa', neg2: 'ae', biayaRp: 0 },
    { id: 'ramlat_khaliya', nama: 'Rub\' al-Khali Gate (Saudi ↔ Ibri/Muscat Oman)', luar: ['sa_sharqiyah', 'sa_shq_batha'], luar2: ['om_muscat', 'om_mct_sohar'], neg: 'sa', neg2: 'om', biayaRp: 0 },
    { id: 'alain_buraimi', nama: 'Khatm Al-Shiklah (Al Ain UEA) ↔ Al-Buraimi (Oman)', luar: ['ae_abudhabi', 'ae_auh_alain'], luar2: ['om_muscat', 'om_mct_sohar'], neg: 'ae', neg2: 'om', biayaRp: 0 },
    { id: 'hatta_sohar', nama: 'Hatta Gate (Dubai UEA) ↔ Sohar (Oman)', luar: ['ae_dubai', 'ae_dxb_jebelali'], luar2: ['om_muscat', 'om_mct_sohar'], neg: 'ae', neg2: 'om', biayaRp: 0 },
    { id: 'tuwal_haradh', nama: 'Al-Tuwal (Jazan Saudi) ↔ Haradh (Yaman)', luar: ['sa_jazan', 'sa_jz_kota'], luar2: ['ye_sanaa', 'ye_sah_kota'], neg: 'sa', neg2: 'ye', biayaRp: 0 },
    { id: 'wadiah_sharurah', nama: 'Al-Wadiah (Sharurah Saudi ↔ Hadhramaut Yaman)', luar: ['sa_najran', 'sa_nj_sharurah'], luar2: ['ye_aden', 'ye_ade_tarim'], neg: 'sa', neg2: 'ye', biayaRp: 0 },
    { id: 'sarfait_mahrah', nama: 'Sarfait (Dhofar Oman) ↔ Al-Ghaydah (Yaman)', luar: ['om_salalah', 'om_sll_kota'], luar2: ['ye_aden', 'ye_ade_kota'], neg: 'om', neg2: 'ye', biayaRp: 0 },
    { id: 'huunghi_pingxiang', nama: 'Huu Nghi (Vietnam) ↔ Pingxiang (Guangxi Tiongkok)', luar: ['vn_hanoi', 'vn_han_kota'], luar2: ['cn_guangxi', 'cn_gx_pingxiang'], neg: 'vn', neg2: 'cn', biayaRp: 0 },
    { id: 'boten_mohan', nama: 'Boten (Laos) ↔ Mohan (Yunnan Tiongkok)', luar: ['la_luangnamtha', 'la_lnt_kota'], luar2: ['cn_yunnan', 'cn_yn_mohan'], neg: 'la', neg2: 'cn', biayaRp: 0 },
    { id: 'muse_ruili', nama: 'Muse (Myanmar) ↔ Ruili Jiegao (Yunnan Tiongkok)', luar: ['mm_shan', 'mm_shn_muse'], luar2: ['cn_yunnan', 'cn_yn_mohan'], neg: 'mm', neg2: 'cn', biayaRp: 0 },
    { id: 'khunjerab_pass', nama: 'Sost (Gilgit Pakistan) ↔ Khunjerab / Tashkurgan (Xinjiang Tiongkok)', luar: ['pk_gilgit', 'pk_gb_gilgit'], luar2: ['cn_xinjiang', 'cn_xj_kashgar'], neg: 'pk', neg2: 'cn', biayaRp: 0 },
    { id: 'sz_hk', nama: 'Shenzhen Bay / Lok Ma Chau ↔ Hong Kong', luar: ['cn_guangdong', 'cn_gd_shenzhen'], luar2: ['hk_hongkong', 'hk_hkg_kota'], neg: 'cn', neg2: 'hk', biayaRp: 0 },
    { id: 'zh_mo', nama: 'Gongbei (Zhuhai Tiongkok) ↔ Makau', luar: ['cn_guangdong', 'cn_gd_shenzhen'], luar2: ['mo_macau', 'mo_mfm_kota'], neg: 'cn', neg2: 'mo', biayaRp: 0 },
    { id: 'hzmb_hk_mo', nama: 'Jembatan HZMB (Hong Kong ↔ Makau)', luar: ['hk_hongkong', 'hk_hkg_kota'], luar2: ['mo_macau', 'mo_mfm_kota'], neg: 'hk', neg2: 'mo', biayaRp: 135000 },
    { id: 'xiamen_keelung', nama: 'Feri RoRo Xiamen (Tiongkok) ↔ Keelung (Taiwan)', luar: ['cn_fujian', 'cn_fj_xiamen'], luar2: ['tw_taipei', 'tw_tpe_kota'], neg: 'cn', neg2: 'tw', biayaRp: 380000 },
    { id: 'qingdao_incheon', nama: 'Feri RoRo Qingdao (Tiongkok) ↔ Incheon (Korea Selatan)', luar: ['cn_shandong', 'cn_sd_qingdao'], luar2: ['kr_seoul', 'kr_sel_incheon'], neg: 'cn', neg2: 'kr', biayaRp: 650000 },
    { id: 'busan_fukuoka', nama: 'Feri RoRo Busan (Korea Selatan) ↔ Hakata Fukuoka (Jepang)', luar: ['kr_busan', 'kr_pus_kota'], luar2: ['jp_fukuoka', 'jp_fuk_kota'], neg: 'kr', neg2: 'jp', biayaRp: 550000 },
    { id: 'shanghai_osaka', nama: 'Feri RoRo Shanghai (Tiongkok) ↔ Osaka Nanko (Jepang)', luar: ['cn_shanghai', 'cn_sh_kota'], luar2: ['jp_osaka', 'jp_osa_kota'], neg: 'cn', neg2: 'jp', biayaRp: 950000 },
    { id: 'khorgos_kz', nama: 'Khorgos ICBC (Xinjiang Tiongkok) ↔ Almaty (Kazakhstan)', luar: ['cn_xinjiang', 'cn_xj_urumqi'], luar2: ['kz_almaty', 'kz_ala_kota'], neg: 'cn', neg2: 'kz', biayaRp: 0 },
    { id: 'irkeshtam_kg', nama: 'Irkeshtam Pass (Kashgar Tiongkok) ↔ Osh/Bishkek (Kirgizstan)', luar: ['cn_xinjiang', 'cn_xj_kashgar'], luar2: ['kg_bishkek', 'kg_fru_kota'], neg: 'cn', neg2: 'kg', biayaRp: 0 },
    { id: 'korday_kz_kg', nama: 'Pos Korday (Almaty Kazakhstan) ↔ Bishkek (Kirgizstan)', luar: ['kz_almaty', 'kz_ala_kota'], luar2: ['kg_bishkek', 'kg_fru_kota'], neg: 'kz', neg2: 'kg', biayaRp: 0 },
    { id: 'osh_tashkent', nama: 'Pos Dustlik (Osh Kirgizstan) ↔ Andijan/Tashkent (Uzbekistan)', luar: ['kg_bishkek', 'kg_fru_kota'], luar2: ['uz_tashkent', 'uz_tas_kota'], neg: 'kg', neg2: 'uz', biayaRp: 0 },
    { id: 'pamir_osh_tj', nama: 'Pamir Highway (Osh Kirgizstan) ↔ Khorog/Dushanbe (Tajikistan)', luar: ['kg_bishkek', 'kg_fru_kota'], luar2: ['tj_dushanbe', 'tj_dyu_kota'], neg: 'kg', neg2: 'tj', biayaRp: 0 },
    { id: 'farap_uz_tm', nama: 'Alat/Farap (Bukhara Uzbekistan) ↔ Ashgabat (Turkmenistan)', luar: ['uz_tashkent', 'uz_tas_kota'], luar2: ['tm_ashgabat', 'tm_asb_kota'], neg: 'uz', neg2: 'tm', biayaRp: 0 },
    { id: 'sarakhs_tm_ir', nama: 'Pos Sarakhs/Bajgiran (Turkmenistan) ↔ Mashhad (Iran)', luar: ['tm_ashgabat', 'tm_asb_kota'], luar2: ['ir_mashhad', 'ir_mhd_kota'], neg: 'tm', neg2: 'ir', biayaRp: 0 },
    { id: 'torkham_pk_af', nama: 'Torkham (Peshawar Pakistan) ↔ Jalalabad/Kabul (Afghanistan)', luar: ['pk_peshawar', 'pk_pew_pusat'], luar2: ['af_kabul', 'af_kbl_kota'], neg: 'pk', neg2: 'af', biayaRp: 0 },
    { id: 'islamqala_af_ir', nama: 'Islam Qala (Herat Afghanistan) ↔ Mashhad (Iran)', luar: ['af_kabul', 'af_kbl_kota'], luar2: ['ir_mashhad', 'ir_mhd_kota'], neg: 'af', neg2: 'ir', biayaRp: 0 },
    { id: 'raxaul_birgunj', nama: 'Raxaul (Bihar India) ↔ Birgunj/Kathmandu (Nepal)', luar: ['in_bihar', 'in_br_patna'], luar2: ['np_kathmandu', 'np_ktm_birgunj'], neg: 'in', neg2: 'np', biayaRp: 0 },
    { id: 'jaigaon_phuentsholing', nama: 'Jaigaon (West Bengal India) ↔ Phuentsholing/Thimphu (Bhutan)', luar: ['in_westbengal', 'in_wb_siliguri'], luar2: ['bt_thimphu', 'bt_pbh_kota'], neg: 'in', neg2: 'bt', biayaRp: 0 },
    { id: 'rameswaram_talaimannar', nama: 'Feri Rameswaram (India) ↔ Talaimannar/Colombo (Sri Lanka)', luar: ['in_tamilnadu', 'in_tn_chn'], luar2: ['lk_colombo', 'lk_cmb_jaffna'], neg: 'in', neg2: 'lk', biayaRp: 220000 },
    { id: 'kochi_male', nama: 'Kapal Kochi (India) ↔ Malé (Maladewa)', luar: ['in_kerala', 'in_kl_kochi'], luar2: ['mv_male', 'mv_mle_kota'], neg: 'in', neg2: 'mv', biayaRp: 650000 },
    { id: 'colombo_male', nama: 'Kapal Colombo (Sri Lanka) ↔ Malé (Maladewa)', luar: ['lk_colombo', 'lk_cmb_kota'], luar2: ['mv_male', 'mv_mle_kota'], neg: 'lk', neg2: 'mv', biayaRp: 680000 },
    { id: 'jaber_nasib', nama: 'Jaber (Yordania) ↔ Nasib/Damaskus (Suriah)', luar: ['jo_amman', 'jo_amm_kota'], luar2: ['sy_damaskus', 'sy_dam_kota'], neg: 'jo', neg2: 'sy', biayaRp: 0 },
    { id: 'masnaa_sy_lb', nama: 'Jdeidet Yabous (Suriah) ↔ Masnaa/Beirut (Lebanon)', luar: ['sy_damaskus', 'sy_dam_kota'], luar2: ['lb_beirut', 'lb_bey_kota'], neg: 'sy', neg2: 'lb', biayaRp: 0 },
    { id: 'allenby_ps', nama: 'King Hussein Bridge (Yordania) ↔ Jericho/Al-Quds (Palestina)', luar: ['jo_amman', 'jo_amm_kota'], luar2: ['ps_palestina', 'ps_qud_kota'], neg: 'jo', neg2: 'ps', biayaRp: 0 },
    { id: 'astara_ir_az', nama: 'Astara (Rasht Iran) ↔ Astara/Baku (Azerbaijan)', luar: ['ir_rasht', 'ir_rst_kota'], luar2: ['az_baku', 'az_bak_kota'], neg: 'ir', neg2: 'az', biayaRp: 0 },
    { id: 'nordooz_ir_am', nama: 'Nordooz (Tabriz Iran) ↔ Meghri/Yerevan (Armenia)', luar: ['ir_tabriz', 'ir_tbz_kota'], luar2: ['am_yerevan', 'am_evn_kota'], neg: 'ir', neg2: 'am', biayaRp: 0 },
    { id: 'redbridge_az_ge', nama: 'Red Bridge (Azerbaijan) ↔ Tbilisi (Georgia)', luar: ['az_baku', 'az_bak_kota'], luar2: ['ge_tbilisi', 'ge_tbs_kota'], neg: 'az', neg2: 'ge', biayaRp: 0 },
    { id: 'sadakhlo_am_ge', nama: 'Bagratashen (Armenia) ↔ Sadakhlo/Tbilisi (Georgia)', luar: ['am_yerevan', 'am_evn_kota'], luar2: ['ge_tbilisi', 'ge_tbs_kota'], neg: 'am', neg2: 'ge', biayaRp: 0 },
    { id: 'erlian_zamyn', nama: 'Erlian (Beijing Tiongkok) ↔ Zamyn-Üüd/Ulaanbaatar (Mongolia)', luar: ['cn_beijing', 'cn_bj_kota'], luar2: ['mn_ulaanbaatar', 'mn_uln_kota'], neg: 'cn', neg2: 'mn', biayaRp: 0 },
    { id: 'dandong_sinuiju', nama: 'Dandong (Tiongkok) ↔ Sinuiju/Pyongyang (Korea Utara)', luar: ['cn_beijing', 'cn_bj_kota'], luar2: ['kp_pyongyang', 'kp_fnj_kota'], neg: 'cn', neg2: 'kp', biayaRp: 0 },
    { id: 'jakarta_christmas', nama: 'Pelabuhan Tanjung Priok (Jakarta) ↔ Pulau Christmas', indo: ['jakarta', 'jkt_utara'], luar: ['cx_christmas', 'cx_xch_kota'], neg: 'cx', biayaRp: 550000 },
    { id: 'christmas_cocos', nama: 'Pulau Christmas ↔ Kepulauan Cocos (Keeling)', luar: ['cx_christmas', 'cx_xch_kota'], luar2: ['cc_cocos', 'cc_cck_kota'], neg: 'cx', neg2: 'cc', biayaRp: 620000 },
    { id: 'bazargan_gurbulak', nama: 'Bazargan (Tabriz Iran) ↔ Gürbulak/Van (Turki)', luar: ['ir_tabriz', 'ir_tbz_kota'], luar2: ['tr_van', 'tr_van_dogu'], neg: 'ir', neg2: 'tr', biayaRp: 0 },
    { id: 'sarpi_ge_tr', nama: 'Sarpi (Batumi Georgia) ↔ Trabzon/Van (Turki)', luar: ['ge_tbilisi', 'ge_tbs_kota'], luar2: ['tr_van', 'tr_van_trabzon'], neg: 'ge', neg2: 'tr', biayaRp: 0 },
    { id: 'habur_iq_tr', nama: 'Ibrahim Khalil (Mosul Irak) ↔ Habur/Van (Turki)', luar: ['iq_mosul', 'iq_msl_kota'], luar2: ['tr_van', 'tr_van_dogu'], neg: 'iq', neg2: 'tr', biayaRp: 0 },
    { id: 'habur_duhok_tr_sirnak', nama: 'Ibrahim Khalil (Duhok Irak) ↔ Habur/Şırnak (Turki)', luar: ['iq_duhok', 'iq_dhk_kota'], luar2: ['tr_sirnak', 'tr_srn_kota'], neg: 'iq', neg2: 'tr', biayaRp: 0 },
    { id: 'gurbulak_ir_agri', nama: 'Bazargan (Urmia Iran) ↔ Gürbulak/Ağrı (Turki)', luar: ['ir_urmia', 'ir_urm_kota'], luar2: ['tr_agri', 'tr_agr_kota'], neg: 'ir', neg2: 'tr', biayaRp: 0 },
    { id: 'kapikoy_ir_van', nama: 'Razi (Khoy/Urmia Iran) ↔ Kapıköy/Van (Turki)', luar: ['ir_urmia', 'ir_urm_kota'], luar2: ['tr_van', 'tr_van_dogu'], neg: 'ir', neg2: 'tr', biayaRp: 0 },
    { id: 'esendere_ir_hakkari', nama: 'Serow (Urmia Iran) ↔ Esendere/Hakkari (Turki)', luar: ['ir_urmia', 'ir_urm_kota'], luar2: ['tr_hakkari', 'tr_hak_kota'], neg: 'ir', neg2: 'tr', biayaRp: 0 },
    { id: 'dilucu_az_igdir', nama: 'Sadarak (Nakhchivan Azerbaijan) ↔ Dilucu/Iğdır (Turki)', luar: ['az_nakhchivan', 'az_nkc_kota'], luar2: ['tr_igdir', 'tr_igd_kota'], neg: 'az', neg2: 'tr', biayaRp: 0 },
    { id: 'dilucu_az_van', nama: 'Sadarak (Nakhchivan Azerbaijan) ↔ Dilucu/Van (Turki)', luar: ['az_nakhchivan', 'az_nkc_kota'], luar2: ['tr_van', 'tr_van_dogu'], neg: 'az', neg2: 'tr', biayaRp: 0 },
    { id: 'sarpi_adj_artvin', nama: 'Sarpi (Batumi Adjara Georgia) ↔ Hopa/Artvin (Turki)', luar: ['ge_adjara', 'ge_adj_kota'], luar2: ['tr_artvin', 'tr_art_kota'], neg: 'ge', neg2: 'tr', biayaRp: 0 },
    { id: 'turkgozu_ge_ardahan', nama: 'Vale/Türkgözü (Samtskhe Georgia) ↔ Ardahan (Turki)', luar: ['ge_samtskhe', 'ge_smj_kota'], luar2: ['tr_ardahan', 'tr_ard_kota'], neg: 'ge', neg2: 'tr', biayaRp: 0 },
    { id: 'cilvegozu_sy_hatay', nama: 'Bab al-Hawa (Idlib Suriah) ↔ Cilvegözü/Hatay (Turki)', luar: ['sy_idlib', 'sy_idl_kota'], luar2: ['tr_hatay', 'tr_hty_kota'], neg: 'sy', neg2: 'tr', biayaRp: 0 },
    { id: 'oncupinar_sy_kilis', nama: 'Bab al-Salama (Aleppo Suriah) ↔ Öncüpınar/Kilis (Turki)', luar: ['sy_aleppo', 'sy_alp_kota'], luar2: ['tr_kilis', 'tr_kil_kota'], neg: 'sy', neg2: 'tr', biayaRp: 0 },
    { id: 'tasucu_kyrenia', nama: 'Feri Taşucu (Mersin Turki) ↔ Kyrenia (Siprus)', luar: ['tr_mersin', 'tr_mrs_kota'], luar2: ['cy_kyrenia', 'cy_kyr_kota'], neg: 'tr', neg2: 'cy', biayaRp: 390000 },
    { id: 'limassol_piraeus_cy_gr', nama: 'Feri Laut Mediterania Limassol (Siprus) ↔ Piraeus/Athena (Yunani)', luar: ['cy_limassol', 'cy_lim_kota'], luar2: ['gr_athena', 'gr_ath_kota'], neg: 'cy', neg2: 'gr', biayaRp: 680000 },
    { id: 'kapikule_bg', nama: 'Kapıkule (Istanbul/Edirne Turki) ↔ Kapitan Andreevo/Sofia (Bulgaria)', luar: ['tr_istanbul', 'tr_ist_kota'], luar2: ['bg_sofia', 'bg_sof_kota'], neg: 'tr', neg2: 'bg', biayaRp: 0 },
    { id: 'kapikule_edr_haskovo', nama: 'Kapıkule (Edirne Turki) ↔ Kapitan Andreevo/Haskovo (Bulgaria)', luar: ['tr_edirne', 'tr_edr_kota'], luar2: ['bg_haskovo', 'bg_hsk_kota'], neg: 'tr', neg2: 'bg', biayaRp: 0 },
    { id: 'derekoy_krk_yambol', nama: 'Dereköy/Hamzabeyli (Kırklareli Turki) ↔ Lesovo/Yambol (Bulgaria)', luar: ['tr_kirklareli', 'tr_krk_kota'], luar2: ['bg_yambol', 'bg_yam_kota'], neg: 'tr', neg2: 'bg', biayaRp: 0 },
    { id: 'ipsala_kipi', nama: 'İpsala (Edirne Turki) ↔ Kipi/Alexandroupoli (Yunani)', luar: ['tr_edirne', 'tr_edr_kota'], luar2: ['gr_macedonia_timur', 'gr_emt_kota'], neg: 'tr', neg2: 'gr', biayaRp: 0 },
    { id: 'cesme_chios_tr_gr', nama: 'Feri Çeşme (İzmir Turki) ↔ Chios/Lesbos (Aegea Utara Yunani)', luar: ['tr_izmir', 'tr_izm_kota'], luar2: ['gr_aegea_utara', 'gr_agu_kota'], neg: 'tr', neg2: 'gr', biayaRp: 310000 },
    { id: 'rhodes_marmaris_gr_tr', nama: 'Feri Rhodes/Kos (Aegea Selatan Yunani) ↔ Marmaris/Bodrum (Muğla Turki)', luar: ['gr_aegea_selatan', 'gr_ags_rhodes'], luar2: ['tr_mugla', 'tr_mug_kota'], neg: 'gr', neg2: 'tr', biayaRp: 320000 },
    { id: 'ruse_giurgiu', nama: 'Danube Friendship Bridge Ruse (Bulgaria) ↔ Giurgiu/Bukares (Rumania)', luar: ['bg_ruse', 'bg_rus_kota'], luar2: ['ro_giurgiu', 'ro_grg_kota'], neg: 'bg', neg2: 'ro', biayaRp: 95000 },
    { id: 'vidin_calafat_bg_ro', nama: 'New Europe Danube Bridge Vidin (Bulgaria) ↔ Calafat/Dolj (Rumania)', luar: ['bg_vidin', 'bg_vid_kota'], luar2: ['ro_dolj', 'ro_dlj_kota'], neg: 'bg', neg2: 'ro', biayaRp: 95000 },
    { id: 'silistra_calarasi_bg_ro', nama: 'Feri Danube Ostrov (Silistra Bulgaria) ↔ Chiciu/Călărași (Rumania)', luar: ['bg_silistra', 'bg_sil_kota'], luar2: ['ro_calarasi', 'ro_cal_kota'], neg: 'bg', neg2: 'ro', biayaRp: 85000 },
    { id: 'vamaveche_bg_ro', nama: 'Durankulak (Dobrich Bulgaria) ↔ Vama Veche/Constanța (Rumania)', luar: ['bg_dobrich', 'bg_dob_kota'], luar2: ['ro_constanta', 'ro_cnt_kota'], neg: 'bg', neg2: 'ro', biayaRp: 0 },
    { id: 'forbach_fr_de', nama: 'Forbach/Saarbrücken A320/A6 (Grand Est Prancis ↔ Saarland Jerman)', luar: ['fr_grandest', 'fr_ges_kota'], luar2: ['de_saarland', 'de_saa_kota'], neg: 'fr', neg2: 'de', biayaRp: 0 },
    { id: 'lauterbourg_fr_de', nama: 'Lauterbourg/Karlsruhe A35 (Grand Est Prancis ↔ Baden-Württemberg Jerman)', luar: ['fr_grandest', 'fr_ges_kota'], luar2: ['de_karlsruhe', 'de_bw_karlsruhe'], neg: 'fr', neg2: 'de', biayaRp: 0 },
    { id: 'breisach_fr_de', nama: 'Vieux-Brisach/Colmar (Prancis) ↔ Breisach/Freiburg (Jerman)', luar: ['fr_colmar', 'fr_col_kota'], luar2: ['de_freiburg', 'de_bw_freiburg'], neg: 'fr', neg2: 'de', biayaRp: 0 },
    { id: 'lafarga_ad_es', nama: 'La Farga de Moles (Andorra) ↔ La Seu d\'Urgell/Katalonia (Spanyol)', luar: ['ad_andorra', 'ad_and_kota'], luar2: ['es_catalonia', 'es_bcn_1'], neg: 'ad', neg2: 'es', biayaRp: 0 },
    { id: 'lalinea_gi_malaga', nama: 'La Línea A-7 (Gibraltar ↔ Málaga Spanyol)', luar: ['gi_gibraltar', 'gi_gib_kota'], luar2: ['es_malaga', 'es_svq_malaga'], neg: 'gi', neg2: 'es', biayaRp: 0 },
    { id: 'lalinea_gi_sevilla', nama: 'La Línea / Algeciras AP-4 (Gibraltar ↔ Sevilla Spanyol)', luar: ['gi_gibraltar', 'gi_gib_kota'], luar2: ['es_sevilla', 'es_svq_kota'], neg: 'gi', neg2: 'es', biayaRp: 0 },
    { id: 'nickelsdorf_hu_at', nama: 'Hegyeshalom M1 (Győr Hungaria) ↔ Nickelsdorf A4 (Burgenland Austria)', luar: ['hu_gyor', 'hu_gyo_kota'], luar2: ['at_burgenland', 'at_bur_kota'], neg: 'hu', neg2: 'at', biayaRp: 0 },
    { id: 'siret_porubne_ro_ua', nama: 'Siret E85 (Suceava Rumania) ↔ Porubne/Chernivtsi (Ukraina)', luar: ['ro_suceava', 'ro_suc_kota'], luar2: ['ua_chernivtsi', 'ua_chr_kota'], neg: 'ro', neg2: 'ua', biayaRp: 0 },
    { id: 'kalotina_gradina', nama: 'Kalotina (Sofia Bulgaria) ↔ Gradina/Belgrade (Serbia)', luar: ['bg_sofia', 'bg_sof_kota'], luar2: ['rs_beograd', 'rs_beg_kota'], neg: 'bg', neg2: 'rs', biayaRp: 0 },
    { id: 'kalotina_pirot_bg_rs', nama: 'Kalotina (Sofia Bulgaria) ↔ Pirot A4 (Serbia)', luar: ['bg_sofia', 'bg_sof_kota'], luar2: ['rs_pirot', 'rs_pir_kota'], neg: 'bg', neg2: 'rs', biayaRp: 0 },
    { id: 'kulata_gr_bg', nama: 'Promachonas (Thessaloniki Yunani) ↔ Kulata/Blagoevgrad A3 (Bulgaria)', luar: ['gr_macedonia_tengah', 'gr_ath_thessaloniki'], luar2: ['bg_blagoevgrad', 'bg_blg_kota'], neg: 'gr', neg2: 'bg', biayaRp: 0 },
    { id: 'makaza_gr_bg', nama: 'Komotini (Yunani) ↔ Makaza/Kardzhali (Bulgaria)', luar: ['gr_macedonia_timur', 'gr_emt_kota'], luar2: ['bg_kardzhali', 'bg_krd_kota'], neg: 'gr', neg2: 'bg', biayaRp: 0 },
    { id: 'moravita_beograd_ro_rs', nama: 'Moravița (Timișoara Rumania) ↔ Vatin/Belgrade (Serbia)', luar: ['ro_timis', 'ro_tim_kota'], luar2: ['rs_beograd', 'rs_beg_kota'], neg: 'ro', neg2: 'rs', biayaRp: 0 },
    { id: 'moravita_vrsac_ro_rs', nama: 'Moravița (Timișoara Rumania) ↔ Vatin/Vršac (Serbia)', luar: ['ro_timis', 'ro_tim_kota'], luar2: ['rs_banat_sel', 'rs_pan_kota'], neg: 'ro', neg2: 'rs', biayaRp: 0 },
    { id: 'irongates_rs_ro', nama: 'Kladovo Iron Gates Đerdap (Serbia) ↔ Drobeta-Turnu Severin (Rumania)', luar: ['rs_bor', 'rs_bor_kota'], luar2: ['ro_mehedinti', 'ro_mhd_kota'], neg: 'rs', neg2: 'ro', biayaRp: 0 },
    { id: 'evzoni_mk', nama: 'Evzoni (Thessaloniki Yunani) ↔ Skopje E75 (Makedonia Utara)', luar: ['gr_macedonia_tengah', 'gr_ath_thessaloniki'], luar2: ['mk_skopje', 'mk_skp_kota'], neg: 'gr', neg2: 'mk', biayaRp: 0 },
    { id: 'bogorodica_gr_mk', nama: 'Evzoni (Thessaloniki Yunani) ↔ Bogorodica/Strumica (Makedonia Utara)', luar: ['gr_macedonia_tengah', 'gr_ath_thessaloniki'], luar2: ['mk_tenggara', 'mk_se_kota'], neg: 'gr', neg2: 'mk', biayaRp: 0 },
    { id: 'devebair_mk_bg', nama: 'Kriva Palanka/Deve Bair (Makedonia Utara) ↔ Kyustendil (Bulgaria)', luar: ['mk_timurlaut', 'mk_ne_kota'], luar2: ['bg_kyustendil', 'bg_kyu_kota'], neg: 'mk', neg2: 'bg', biayaRp: 0 },
    { id: 'tabanovce_rs_mk', nama: 'Tabanovce (Kumanovo Makedonia Utara) ↔ Preševo (Serbia)', luar: ['mk_timurlaut', 'mk_ne_kota'], luar2: ['rs_pcinja', 'rs_vra_kota'], neg: 'mk', neg2: 'rs', biayaRp: 0 },
    { id: 'qafethane_mk_al', nama: 'Qafë Thanë (Ohrid Makedonia Utara) ↔ Pogradec/Korçë (Albania)', luar: ['mk_baratdaya', 'mk_sw_kota'], luar2: ['al_korce', 'al_kor_kota'], neg: 'mk', neg2: 'al', biayaRp: 0 },
    { id: 'qafethane_elb_mk_al', nama: 'Qafë Thanë (Ohrid Makedonia Utara) ↔ Librazhd/Elbasan (Albania)', luar: ['mk_baratdaya', 'mk_sw_kota'], luar2: ['al_elbasan', 'al_elb_kota'], neg: 'mk', neg2: 'al', biayaRp: 0 },
    { id: 'kakavia_tir_gr_al', nama: 'Ioannina/Kakavia (Yunani) ↔ Tirana (Albania)', luar: ['gr_epirus', 'gr_epi_kota'], luar2: ['al_tirana', 'al_tia_kota'], neg: 'gr', neg2: 'al', biayaRp: 0 },
    { id: 'kakavia_gjr_gr_al', nama: 'Ioannina/Kakavia (Yunani) ↔ Gjirokastër (Albania)', luar: ['gr_epirus', 'gr_epi_kota'], luar2: ['al_gjirokaster', 'al_gjr_kota'], neg: 'gr', neg2: 'al', biayaRp: 0 },
    { id: 'hanihotit_al_me', nama: 'Hani i Hotit (Shkodër Albania) ↔ Božaj/Zeta (Montenegro)', luar: ['al_shkoder', 'al_shk_kota'], luar2: ['me_zeta', 'me_tuz_kota'], neg: 'al', neg2: 'me', biayaRp: 0 },
    { id: 'sukobin_al_me', nama: 'Muriqan (Shkodër Albania) ↔ Sukobin/Ulcinj (Montenegro)', luar: ['al_shkoder', 'al_shk_kota'], luar2: ['me_ulcinj', 'me_ulc_kota'], neg: 'al', neg2: 'me', biayaRp: 0 },
    { id: 'dobrakovo_rs_me', nama: 'Dobrakovo (Bijelo Polje Montenegro) ↔ Prijepolje/Zlatibor (Serbia)', luar: ['me_bijelopolje', 'me_bp_kota'], luar2: ['rs_zlatibor', 'rs_zla_kota'], neg: 'me', neg2: 'rs', biayaRp: 0 },
    { id: 'scepanpolje_me_ba', nama: 'Šćepan Polje (Plužine Montenegro) ↔ Foča/Goražde (Bosnia)', luar: ['me_pluzine', 'me_plz_kota'], luar2: ['ba_podrinje', 'ba_gor_kota'], neg: 'me', neg2: 'ba', biayaRp: 0 },
    { id: 'klobuk_me_ba', nama: 'Nikšić/Klobuk (Montenegro) ↔ Trebinje/Banja Luka (Bosnia)', luar: ['me_niksic', 'me_nik_kota'], luar2: ['ba_banjaluka', 'ba_bnx_kota'], neg: 'me', neg2: 'ba', biayaRp: 0 },
    { id: 'zvornik_rs_ba', nama: 'Mokra Gora/Kotroman (Zlatibor Serbia) ↔ Višegrad/RS (Bosnia)', luar: ['rs_zlatibor', 'rs_zla_kota'], luar2: ['ba_banjaluka', 'ba_bnx_kota'], neg: 'rs', neg2: 'ba', biayaRp: 0 },
    { id: 'debelibrijeg_me_hr', nama: 'Debeli Brijeg (Herceg Novi Montenegro) ↔ Karasovići/Dubrovnik (Kroasia)', luar: ['me_hercegnovi', 'me_hn_kota'], luar2: ['hr_dubrovnik', 'hr_dub_kota'], neg: 'me', neg2: 'hr', biayaRp: 0 },
    { id: 'neum_ba_hr', nama: 'Neum (Herzegovina Bosnia) ↔ Jembatan Pelješac/Dubrovnik (Kroasia)', luar: ['ba_herzegovina', 'ba_mos_kota'], luar2: ['hr_dubrovnik', 'hr_dub_kota'], neg: 'ba', neg2: 'hr', biayaRp: 0 },
    { id: 'metkovic_ba_hr', nama: 'Metković/Čapljina (Bosnia) ↔ Makarska/Split A1 (Kroasia)', luar: ['ba_herzegovina', 'ba_mos_kota'], luar2: ['hr_split', 'hr_spl_kota'], neg: 'ba', neg2: 'hr', biayaRp: 0 },
    { id: 'izacic_ba_hr', nama: 'Pos Izačić (Bihać Bosnia) ↔ Plitvice/Lika (Kroasia)', luar: ['ba_una_sana', 'ba_bih_kota'], luar2: ['hr_lika', 'hr_lik_kota'], neg: 'ba', neg2: 'hr', biayaRp: 0 },
    { id: 'gradiska_ba_hr', nama: 'Pos Gradiška (Banja Luka Bosnia) ↔ Stara Gradiška/Slavonski Brod (Kroasia)', luar: ['ba_banjaluka', 'ba_bnx_kota'], luar2: ['hr_brod', 'hr_brd_kota'], neg: 'ba', neg2: 'hr', biayaRp: 0 },
    { id: 'batrovci_rs_hr', nama: 'Batrovci A3 (Srem Serbia) ↔ Bajakovo/Vukovar (Kroasia)', luar: ['rs_srem', 'rs_srm_kota'], luar2: ['hr_vukovar', 'hr_vuk_kota'], neg: 'rs', neg2: 'hr', biayaRp: 0 },
    { id: 'bregana_hr_si', nama: 'Bregana A3 (Zagreb Kroasia) ↔ Obrežje A2 (Slovenia)', luar: ['hr_zagreb_kab', 'hr_zgb_kota'], luar2: ['si_posavska', 'si_pos_kota'], neg: 'hr', neg2: 'si', biayaRp: 0 },
    { id: 'macelj_hr_si', nama: 'Macelj A2 (Krapina Kroasia) ↔ Gruškovje/Maribor A4 (Slovenia)', luar: ['hr_krapina', 'hr_krp_kota'], luar2: ['si_podravska', 'si_pod_kota'], neg: 'hr', neg2: 'si', biayaRp: 0 },
    { id: 'merdare_xk_rs', nama: 'Merdare E80 (Pristina Kosovo) ↔ Niš/Belgrade (Serbia)', luar: ['xk_pristina', 'xk_prn_kota'], luar2: ['rs_beograd', 'rs_beg_kota'], neg: 'xk', neg2: 'rs', biayaRp: 0 },
    { id: 'morina_xk_al', nama: 'Morina R7 (Prizren Kosovo) ↔ Kukës/Tirana A1 (Albania)', luar: ['xk_pristina', 'xk_prn_kota'], luar2: ['al_tirana', 'al_tia_kota'], neg: 'xk', neg2: 'al', biayaRp: 0 },
    { id: 'blace_xk_mk', nama: 'Hani i Elezit R6 (Pristina Kosovo) ↔ Blace/Skopje (Makedonia Utara)', luar: ['xk_pristina', 'xk_prn_kota'], luar2: ['mk_skopje', 'mk_skp_kota'], neg: 'xk', neg2: 'mk', biayaRp: 0 },
    { id: 'kulla_xk_me', nama: 'Peja/Kulla Pass (Kosovo) ↔ Rožaje/Podgorica (Montenegro)', luar: ['xk_pristina', 'xk_prn_kota'], luar2: ['me_podgorica', 'me_tgd_kota'], neg: 'xk', neg2: 'me', biayaRp: 0 },
    { id: 'morina_prz_al', nama: 'Morina/Vërmicë R7 (Prizren Kosovo) ↔ Kukës A1 (Albania)', luar: ['xk_prizren', 'xk_prz_kota'], luar2: ['al_kukes', 'al_kuk_kota'], neg: 'xk', neg2: 'al', biayaRp: 0 },
    { id: 'kulla_pej_me', nama: 'Kulla Pass (Peja Kosovo) ↔ Rožaje (Montenegro)', luar: ['xk_peja', 'xk_pej_kota'], luar2: ['me_rozaje', 'me_roz_kota'], neg: 'xk', neg2: 'me', biayaRp: 0 },
    { id: 'blace_fer_mk', nama: 'Hani i Elezit R6 (Ferizaj Kosovo) ↔ Blace/Skopje (Makedonia Utara)', luar: ['xk_ferizaj', 'xk_fer_kota'], luar2: ['mk_skopje', 'mk_skp_kota'], neg: 'xk', neg2: 'mk', biayaRp: 0 },
    { id: 'dheubardhe_xk_rs', nama: 'Dheu i Bardhë (Gjilan Kosovo) ↔ Bujanovac/Vranje (Serbia)', luar: ['xk_gjilan', 'xk_gji_kota'], luar2: ['rs_pcinja', 'rs_vra_kota'], neg: 'xk', neg2: 'rs', biayaRp: 0 },
    { id: 'dragonja_hr_si', nama: 'Dragonja/Plovanija A9 (Istria Kroasia) ↔ Koper (Obalno-kraška Slovenia)', luar: ['hr_istria', 'hr_ist_kota'], luar2: ['si_obalna', 'si_oba_kota'], neg: 'hr', neg2: 'si', biayaRp: 0 },
    { id: 'horgos_rs_hu', nama: 'Subotica/Horgoš (Serbia) ↔ Röszke/Budapest M5 (Hungaria)', luar: ['rs_backa_utr', 'rs_sub_kota'], luar2: ['hu_budapest', 'hu_bud_kota'], neg: 'rs', neg2: 'hu', biayaRp: 0 },
    { id: 'roszke_rs_hu', nama: 'Subotica/Horgoš (Serbia) ↔ Röszke/Szeged M5 (Hungaria)', luar: ['rs_backa_utr', 'rs_sub_kota'], luar2: ['hu_csongrad', 'hu_cso_kota'], neg: 'rs', neg2: 'hu', biayaRp: 0 },
    { id: 'hegyeshalom_hu_at', nama: 'Hegyeshalom (Hungaria) ↔ Nickelsdorf/Vienna (Austria)', luar: ['hu_budapest', 'hu_bud_kota'], luar2: ['at_wina', 'at_vie_kota'], neg: 'hu', neg2: 'at', biayaRp: 0 },
    { id: 'nagylak_bp_ro_hu', nama: 'Nădlac A1 (Arad Rumania) ↔ Budapest M5 (Hungaria)', luar: ['ro_arad', 'ro_ard_kota'], luar2: ['hu_budapest', 'hu_bud_kota'], neg: 'ro', neg2: 'hu', biayaRp: 0 },
    { id: 'nagylak_szeged_ro_hu', nama: 'Nădlac M43 (Arad Rumania) ↔ Szeged (Hungaria)', luar: ['ro_arad', 'ro_ard_kota'], luar2: ['hu_csongrad', 'hu_cso_kota'], neg: 'ro', neg2: 'hu', biayaRp: 0 },
    { id: 'bors_artand_ro_hu', nama: 'Borș/Oradea M4 (Rumania) ↔ Ártánd/Debrecen (Hungaria)', luar: ['ro_bihor', 'ro_bih_kota'], luar2: ['hu_hajdu', 'hu_haj_kota'], neg: 'ro', neg2: 'hu', biayaRp: 0 },
    { id: 'petea_ro_hu', nama: 'Petea/Satu Mare (Rumania) ↔ Csengersima/Nyíregyháza (Hungaria)', luar: ['ro_satumare', 'ro_sat_kota'], luar2: ['hu_szabolcs', 'hu_sza_kota'], neg: 'ro', neg2: 'hu', biayaRp: 0 },
    { id: 'gorican_bp_hr_hu', nama: 'Goričan M7 (Kroasia) ↔ Budapest (Hungaria)', luar: ['hr_medjimurje', 'hr_med_kota'], luar2: ['hu_budapest', 'hu_bud_kota'], neg: 'hr', neg2: 'hu', biayaRp: 0 },
    { id: 'gorican_zala_hr_hu', nama: 'Goričan M7 (Kroasia) ↔ Letenye/Zalaegerszeg (Hungaria)', luar: ['hr_medjimurje', 'hr_med_kota'], luar2: ['hu_zala', 'hu_zal_kota'], neg: 'hr', neg2: 'hu', biayaRp: 0 },
    { id: 'redics_si_hu', nama: 'Dolga Vas M70 (Slovenia) ↔ Rédics/Zalaegerszeg (Hungaria)', luar: ['si_pomurska', 'si_pom_kota'], luar2: ['hu_zala', 'hu_zal_kota'], neg: 'si', neg2: 'hu', biayaRp: 0 },
    { id: 'rajka_hu_sk', nama: 'Rajka D2 (Győr Hungaria) ↔ Čunovo/Bratislava (Slovakia)', luar: ['hu_gyor', 'hu_gyo_kota'], luar2: ['sk_bratislava', 'sk_bts_kota'], neg: 'hu', neg2: 'sk', biayaRp: 0 },
    { id: 'komarom_hu_sk', nama: 'Komárom Danube Bridge (Hungaria) ↔ Nitra (Slovakia)', luar: ['hu_komarom', 'hu_kom_kota'], luar2: ['sk_nitra', 'sk_nit_kota'], neg: 'hu', neg2: 'sk', biayaRp: 0 },
    { id: 'milhost_sk_hu', nama: 'Milhosť R4 (Košice Slovakia) ↔ Tornyosnémeti/Miskolc M30 (Hungaria)', luar: ['sk_kosice', 'sk_kos_kota'], luar2: ['hu_borsod', 'hu_bor_kota'], neg: 'sk', neg2: 'hu', biayaRp: 0 },
    { id: 'sentilj_si_at', nama: 'Šentilj (Slovenia) ↔ Spielfeld/Graz (Austria)', luar: ['si_podravska', 'si_pod_kota'], luar2: ['at_steiermark', 'at_sty_kota'], neg: 'si', neg2: 'at', biayaRp: 0 },
    { id: 'karawanks_si_at', nama: 'Terowongan Karawanks A11 (Slovenia) ↔ Villach/Klagenfurt (Austria)', luar: ['si_gorenjska', 'si_gor_kota'], luar2: ['at_karnten', 'at_kar_kota'], neg: 'si', neg2: 'at', biayaRp: 10000 },
    { id: 'lavamund_si_at', nama: 'Dravograd (Slovenia) ↔ Lavamünd/Klagenfurt (Austria)', luar: ['si_koroska', 'si_kor_kota'], luar2: ['at_karnten', 'at_kar_kota'], neg: 'si', neg2: 'at', biayaRp: 0 },
    { id: 'fernetti_si_it', nama: 'Fernetti (Slovenia) ↔ Trieste/Milano A4 (Italia)', luar: ['si_obalna', 'si_oba_kota'], luar2: ['it_milano', 'it_mil_kota'], neg: 'si', neg2: 'it', biayaRp: 0 },
    { id: 'fernetti_trieste_si_it', nama: 'Sežana/Fernetti (Slovenia) ↔ Trieste (Friuli Italia)', luar: ['si_obalna', 'si_oba_kota'], luar2: ['it_friuli', 'it_fri_kota'], neg: 'si', neg2: 'it', biayaRp: 0 },
    { id: 'gorica_friuli_si_it', nama: 'Nova Gorica (Slovenia) ↔ Gorizia/Udine (Friuli Italia)', luar: ['si_goriska', 'si_grk_kota'], luar2: ['it_friuli', 'it_fri_kota'], neg: 'si', neg2: 'it', biayaRp: 0 },
    { id: 'patras_bari_roma_gr_it', nama: 'Feri Patras (Yunani) ↔ Civitavecchia/Roma (Italia)', luar: ['gr_yunani_barat', 'gr_ybr_kota'], luar2: ['it_roma', 'it_rom_lazio'], neg: 'gr', neg2: 'it', biayaRp: 880000 },
    { id: 'patras_bari_puglia_gr_it', nama: 'Feri Patras (Yunani) ↔ Bari (Puglia Italia)', luar: ['gr_yunani_barat', 'gr_ybr_kota'], luar2: ['it_puglia', 'it_pug_kota'], neg: 'gr', neg2: 'it', biayaRp: 690000 },
    { id: 'igoumenitsa_bari_gr_it', nama: 'Feri Igoumenitsa (Epirus Yunani) ↔ Bari (Puglia Italia)', luar: ['gr_epirus', 'gr_epi_kota'], luar2: ['it_puglia', 'it_pug_kota'], neg: 'gr', neg2: 'it', biayaRp: 540000 },
    { id: 'patras_ancona_gr_it', nama: 'Feri Patras (Yunani) ↔ Ancona (Marche Italia)', luar: ['gr_yunani_barat', 'gr_ybr_kota'], luar2: ['it_marche', 'it_mar_kota'], neg: 'gr', neg2: 'it', biayaRp: 890000 },
    { id: 'durres_bari_roma_al_it', nama: 'Feri Durrës (Albania) ↔ Bari/Roma (Italia)', luar: ['al_durres', 'al_dur_kota'], luar2: ['it_roma', 'it_rom_lazio'], neg: 'al', neg2: 'it', biayaRp: 680000 },
    { id: 'durres_bari_puglia_al_it', nama: 'Feri Durrës (Albania) ↔ Bari (Puglia Italia)', luar: ['al_durres', 'al_dur_kota'], luar2: ['it_puglia', 'it_pug_kota'], neg: 'al', neg2: 'it', biayaRp: 490000 },
    { id: 'bar_bari_me_it', nama: 'Feri Bar (Montenegro) ↔ Bari (Puglia Italia)', luar: ['me_bar', 'me_bar_kota'], luar2: ['it_puglia', 'it_pug_kota'], neg: 'me', neg2: 'it', biayaRp: 490000 },
    { id: 'split_ancona_hr_it', nama: 'Feri Split (Kroasia) ↔ Ancona (Marche Italia)', luar: ['hr_split', 'hr_spl_kota'], luar2: ['it_marche', 'it_mar_kota'], neg: 'hr', neg2: 'it', biayaRp: 480000 },
    { id: 'palermo_tunis_it_tn', nama: 'Feri Palermo (Sisilia Italia) ↔ La Goulette/Tunis (Tunisia)', luar: ['it_sisilia', 'it_rom_sisilia'], luar2: ['tn_tunis', 'tn_tun_kota'], neg: 'it', neg2: 'tn', biayaRp: 520000 },
    { id: 'wina_bratislava', nama: 'Berg (Vienna Austria) ↔ Bratislava (Slovakia)', luar: ['at_wina', 'at_vie_kota'], luar2: ['sk_bratislava', 'sk_bts_kota'], neg: 'at', neg2: 'sk', biayaRp: 0 },
    { id: 'mikulov_at_cz', nama: 'Mikulov (Austria) ↔ Brno (South Moravia Ceko)', luar: ['at_niederosterreich', 'at_noe_kota'], luar2: ['cz_jihomoravsky', 'cz_jhm_kota'], neg: 'at', neg2: 'cz', biayaRp: 0 },
    { id: 'wullowitz_at_cz', nama: 'Linz/Wullowitz (Austria) ↔ Dolní Dvořiště/České Budějovice (Ceko)', luar: ['at_oberosterreich', 'at_ooe_kota'], luar2: ['cz_jihocesky', 'cz_jhc_kota'], neg: 'at', neg2: 'cz', biayaRp: 0 },
    { id: 'dresden_cz_de', nama: 'Ústí nad Labem D8 (Ceko) ↔ Dresden/Saxony A17 (Jerman)', luar: ['cz_ustecky', 'cz_ust_kota'], luar2: ['de_sachsen', 'de_sac_kota'], neg: 'cz', neg2: 'de', biayaRp: 0 },
    { id: 'rozvadov_cz_de', nama: 'Rozvadov D5 (Plzeň Ceko) ↔ Waidhaus/Regensburg A6 (Jerman)', luar: ['cz_plzensky', 'cz_plz_kota'], luar2: ['de_regensburg', 'de_muc_regensburg'], neg: 'cz', neg2: 'de', biayaRp: 0 },
    { id: 'erzgebirge_cz_de', nama: 'Plzeň/Erzgebirge (Ceko) ↔ Chemnitz B174 (Jerman)', luar: ['cz_plzensky', 'cz_plz_kota'], luar2: ['de_chemnitz', 'de_sac_erz'], neg: 'cz', neg2: 'de', biayaRp: 0 },
    { id: 'bozidar_cz_de', nama: 'Karlovy Vary/Boží Dar (Ceko) ↔ Oberwiesenthal/Chemnitz (Jerman)', luar: ['cz_karlovarsky', 'cz_kv_kota'], luar2: ['de_chemnitz', 'de_sac_erz'], neg: 'cz', neg2: 'de', biayaRp: 0 },
    { id: 'hradek_cz_de', nama: 'Liberec/Hrádek I/35 (Ceko) ↔ Zittau/Görlitz B178 (Jerman)', luar: ['cz_liberecky', 'cz_lib_kota'], luar2: ['de_goerlitz', 'de_sac_lausitz'], neg: 'cz', neg2: 'de', biayaRp: 0 },
    { id: 'strazny_cz_de', nama: 'Strážný I/4 (České Budějovice Ceko) ↔ Freyung/Passau B12 (Jerman)', luar: ['cz_jihocesky', 'cz_jhc_kota'], luar2: ['de_passau', 'de_muc_passau'], neg: 'cz', neg2: 'de', biayaRp: 0 },
    { id: 'lanzhot_sk_cz', nama: 'Brodské D2 (Trnava Slovakia) ↔ Lanžhot/Brno (Ceko)', luar: ['sk_trnava', 'sk_trn_kota'], luar2: ['cz_jihomoravsky', 'cz_jhm_kota'], neg: 'sk', neg2: 'cz', biayaRp: 0 },
    { id: 'bratislava_brno_sk_cz', nama: 'Bratislava/Brodské D2 (Slovakia) ↔ Lanžhot/Brno (Ceko)', luar: ['sk_bratislava', 'sk_bts_kota'], luar2: ['cz_jihomoravsky', 'cz_jhm_kota'], neg: 'sk', neg2: 'cz', biayaRp: 0 },
    { id: 'hrozenkov_sk_cz', nama: 'Drietoma E50 (Trenčín Slovakia) ↔ Starý Hrozenkov/Zlín (Ceko)', luar: ['sk_trencin', 'sk_tre_kota'], luar2: ['cz_zlinsky', 'cz_zln_kota'], neg: 'sk', neg2: 'cz', biayaRp: 0 },
    { id: 'svrcinovec_sk_cz', nama: 'Svrčinovec E75 (Žilina Slovakia) ↔ Mosty u Jablunkova/Ostrava (Ceko)', luar: ['sk_zilina', 'sk_zil_kota'], luar2: ['cz_moravskoslezsky', 'cz_msk_kota'], neg: 'sk', neg2: 'cz', biayaRp: 0 },
    { id: 'sahy_sk_hu', nama: 'Šahy/Slovenské Ďarmoty (Banská Bystrica Slovakia) ↔ Balassagyarmat/Salgótarján (Hungaria)', luar: ['sk_banska', 'sk_bb_kota'], luar2: ['hu_nograd', 'hu_nog_kota'], neg: 'sk', neg2: 'hu', biayaRp: 0 },
    { id: 'vysnenemecke_sk_ua', nama: 'Vyšné Nemecké (Košice Slovakia) ↔ Uzhhorod/Zakarpattia (Ukraina)', luar: ['sk_kosice', 'sk_kos_kota'], luar2: ['ua_zakarpattia', 'ua_zak_kota'], neg: 'sk', neg2: 'ua', biayaRp: 0 },
    { id: 'bohumin_cz_pl', nama: 'Bohumín D1 (Ostrava Ceko) ↔ Gorzyczki/Katowice A1 (Polandia)', luar: ['cz_moravskoslezsky', 'cz_msk_kota'], luar2: ['pl_slaskie', 'pl_ktw_kota'], neg: 'cz', neg2: 'pl', biayaRp: 0 },
    { id: 'raciborz_pl_cz', nama: 'Chałupki/Racibórz (Opole Polandia) ↔ Bohumín/Ostrava (Ceko)', luar: ['pl_opolskie', 'pl_opo_kota'], luar2: ['cz_moravskoslezsky', 'cz_msk_kota'], neg: 'pl', neg2: 'cz', biayaRp: 0 },
    { id: 'glucholazy_pl_cz', nama: 'Głuchołazy (Opole Polandia) ↔ Mikulovice/Olomouc (Ceko)', luar: ['pl_opolskie', 'pl_opo_kota'], luar2: ['cz_olomoucky', 'cz_olo_kota'], neg: 'pl', neg2: 'cz', biayaRp: 0 },
    { id: 'kudowa_pl_cz', nama: 'Kudowa-Słone E67 (Wrocław Polandia) ↔ Náchod/Hradec Králové (Ceko)', luar: ['pl_dolnoslaskie', 'pl_wro_sudety'], luar2: ['cz_kralovehradecky', 'cz_khk_kota'], neg: 'pl', neg2: 'cz', biayaRp: 0 },
    { id: 'jakuszyce_pl_cz', nama: 'Jakuszyce E65 (Dolnośląskie Polandia) ↔ Harrachov/Liberec (Ceko)', luar: ['pl_dolnoslaskie', 'pl_wro_sudety'], luar2: ['cz_liberecky', 'cz_lib_kota'], neg: 'pl', neg2: 'cz', biayaRp: 0 },
    { id: 'zwardon_sk_pl', nama: 'Skalité D3 (Žilina Slovakia) ↔ Zwardoń/Katowice S1 (Polandia)', luar: ['sk_zilina', 'sk_zil_kota'], luar2: ['pl_slaskie', 'pl_ktw_beskidy'], neg: 'sk', neg2: 'pl', biayaRp: 0 },
    { id: 'barwinek_sk_pl', nama: 'Vyšný Komárnik (Prešov Slovakia) ↔ Barwinek/Rzeszów S19 (Polandia)', luar: ['sk_presov', 'sk_pre_kota'], luar2: ['pl_podkarpackie', 'pl_rze_kota'], neg: 'sk', neg2: 'pl', biayaRp: 0 },
    { id: 'frankfurtoder_pl_de', nama: 'Świecko A2 (Lubuskie Polandia) ↔ Frankfurt/Oder A12 (Jerman)', luar: ['pl_lubuskie', 'pl_lub_kota'], luar2: ['de_frankfurt_oder', 'de_ffo_kota'], neg: 'pl', neg2: 'de', biayaRp: 0 },
    { id: 'pomellen_pl_de', nama: 'Szczecin A6 (Polandia) ↔ Pomellen/Eberswalde A11 (Jerman)', luar: ['pl_zachodniopomorskie', 'pl_szz_kota'], luar2: ['de_eberswalde', 'de_ebe_uckermark'], neg: 'pl', neg2: 'de', biayaRp: 0 },
    { id: 'swinoujscie_pl_de', nama: 'Świnoujście (Polandia) ↔ Ahlbeck/Usedom (Jerman)', luar: ['pl_zachodniopomorskie', 'pl_szz_kota'], luar2: ['de_usedom', 'de_use_pulau'], neg: 'pl', neg2: 'de', biayaRp: 0 },
    { id: 'jedrzychowice_pl_de', nama: 'Jędrzychowice A4 (Wrocław Polandia) ↔ Görlitz (Jerman)', luar: ['pl_dolnoslaskie', 'pl_wro_sudety'], luar2: ['de_goerlitz', 'de_sac_lausitz'], neg: 'pl', neg2: 'de', biayaRp: 0 },
    { id: 'gdynia_karlskrona_pl_se', nama: 'Feri Laut Baltik Gdynia (Polandia) ↔ Karlskrona (Swedia)', luar: ['pl_pomorskie', 'pl_gdn_kota'], luar2: ['se_blekinge', 'se_ble_kota'], neg: 'pl', neg2: 'se', biayaRp: 580000 },
    { id: 'swinoujscie_ystad_pl_se', nama: 'Feri Laut Baltik Świnoujście (Polandia) ↔ Ystad (Swedia)', luar: ['pl_zachodniopomorskie', 'pl_szz_kota'], luar2: ['se_skane', 'se_ska_kota'], neg: 'pl', neg2: 'se', biayaRp: 420000 },
    { id: 'salzburg_de_at', nama: 'Walserberg (Salzburg Austria) ↔ Berchtesgaden/München (Jerman)', luar: ['at_salzburg', 'at_slz_kota'], luar2: ['de_berchtesgaden', 'de_muc_berch'], neg: 'at', neg2: 'de', biayaRp: 0 },
    { id: 'suben_slz_de_at', nama: 'Suben A8 (Salzburg Austria) ↔ Passau A3 (Jerman)', luar: ['at_salzburg', 'at_slz_kota'], luar2: ['de_passau', 'de_muc_passau'], neg: 'at', neg2: 'de', biayaRp: 0 },
    { id: 'suben_ooe_de_at', nama: 'Schärding/Suben A8 (Linz Austria) ↔ Passau A3 (Jerman)', luar: ['at_oberosterreich', 'at_ooe_kota'], luar2: ['de_passau', 'de_muc_passau'], neg: 'at', neg2: 'de', biayaRp: 0 },
    { id: 'stmargrethen_at_ch', nama: 'Bregenz/St. Margrethen (Austria) ↔ Zürich A1 (Swiss)', luar: ['at_vorarlberg', 'at_vor_kota'], luar2: ['ch_zurich', 'ch_zrh_kota'], neg: 'at', neg2: 'ch', biayaRp: 0 },
    { id: 'weil_de_ch', nama: 'Weil am Rhein A5 (Jerman) ↔ Basel-Stadt (Swiss)', luar: ['de_freiburg', 'de_bw_freiburg'], luar2: ['ch_basel_stadt', 'ch_bs_kota'], neg: 'de', neg2: 'ch', biayaRp: 0 },
    { id: 'singensh_de_ch', nama: 'Singen/Konstanz B34 (Jerman) ↔ Schaffhausen (Swiss)', luar: ['de_konstanz', 'de_bw_bodensee'], luar2: ['ch_schaffhausen', 'ch_sh_kota'], neg: 'de', neg2: 'ch', biayaRp: 0 },
    { id: 'waldshut_sh_de_ch', nama: 'Waldshut/Freiburg B314 (Jerman) ↔ Schaffhausen (Swiss)', luar: ['de_freiburg', 'de_bw_schwarzwald'], luar2: ['ch_schaffhausen', 'ch_sh_kota'], neg: 'de', neg2: 'ch', biayaRp: 0 },
    { id: 'waldshut_ag_de_ch', nama: 'Waldshut/Freiburg B34 (Jerman) ↔ Aarau/Aargau (Swiss)', luar: ['de_freiburg', 'de_bw_schwarzwald'], luar2: ['ch_aargau', 'ch_aag_kota'], neg: 'de', neg2: 'ch', biayaRp: 0 },
    { id: 'pratteln_de_ch', nama: 'Weil am Rhein A5 (Jerman) ↔ Liestal/Basel-Landschaft (Swiss)', luar: ['de_freiburg', 'de_bw_freiburg'], luar2: ['ch_basel_land', 'ch_bl_kota'], neg: 'de', neg2: 'ch', biayaRp: 0 },
    { id: 'venlo_de_nl', nama: 'Duisburg/Venlo (Jerman) ↔ Amsterdam (Belanda)', luar: ['de_duisburg', 'de_nrw_duisburg'], luar2: ['nl_limburg', 'nl_lim_venlo'], neg: 'de', neg2: 'nl', biayaRp: 0 },
    { id: 'padborg_de_dk', nama: 'Flensburg/Padborg (Jerman) ↔ Kolding/Kopenhagen (Denmark)', luar: ['de_flensburg', 'de_fle_kota'], luar2: ['dk_syddanmark', 'dk_syd_jylland'], neg: 'de', neg2: 'dk', biayaRp: 0 },
    { id: 'saarbrucken_de_fr', nama: 'Saarbrücken/Goldene Bremm (Jerman) ↔ Metz/Forbach (Prancis)', luar: ['de_saarland', 'de_saa_kota'], luar2: ['fr_metz', 'fr_met_kota'], neg: 'de', neg2: 'fr', biayaRp: 0 },
    { id: 'aachen_de_be', nama: 'Aachen/Eupen (Jerman) ↔ Liège (Belgia)', luar: ['de_aachen', 'de_nrw_aachen'], luar2: ['be_liege', 'be_lie_kota'], neg: 'de', neg2: 'be', biayaRp: 0 },
    { id: 'trier_de_lu', nama: 'Trier/Wasserbillig A64 (Jerman) ↔ Luksemburg', luar: ['de_trier', 'de_rlp_trier'], luar2: ['lu_luksemburg', 'lu_lux_kota'], neg: 'de', neg2: 'lu', biayaRp: 0 },
    { id: 'echternach_de_lu', nama: 'Bitburg/B51 (Jerman) ↔ Echternach/Diekirch (Luksemburg)', luar: ['de_trier', 'de_rlp_trier'], luar2: ['lu_diekirch', 'lu_lux_echternach'], neg: 'de', neg2: 'lu', biayaRp: 0 },
    { id: 'heerlen_de_nl', nama: 'Aachen A4 (Jerman) ↔ Heerlen/Limburg (Belanda)', luar: ['de_aachen', 'de_nrw_aachen'], luar2: ['nl_limburg', 'nl_lim_kota'], neg: 'de', neg2: 'nl', biayaRp: 0 },
    { id: 'emmerich_de_nl', nama: 'Emmerich/Düsseldorf A3 (Jerman) ↔ Arnhem/Zevenaar A12 (Belanda)', luar: ['de_duesseldorf', 'de_nrw_niederrhein'], luar2: ['nl_gelderland', 'nl_gel_achterhoek'], neg: 'de', neg2: 'nl', biayaRp: 0 },
    { id: 'badbentheim_de_nl', nama: 'Bad Bentheim/Osnabrück A30 (Jerman) ↔ Enschede/De Lutte A1 (Belanda)', luar: ['de_osnabrueck', 'de_osn_kota'], luar2: ['nl_overijssel', 'nl_ove_twente'], neg: 'de', neg2: 'nl', biayaRp: 0 },
    { id: 'gronau_de_nl', nama: 'Gronau/Münster B54 (Jerman) ↔ Enschede (Belanda)', luar: ['de_muenster', 'de_nrw_munster'], luar2: ['nl_overijssel', 'nl_ove_twente'], neg: 'de', neg2: 'nl', biayaRp: 0 },
    { id: 'nieuweschans_de_nl', nama: 'Leer/Emden A280 (Jerman) ↔ Bad Nieuweschans/Groningen A7 (Belanda)', luar: ['de_emden', 'de_emd_kota'], luar2: ['nl_groningen', 'nl_gro_kota'], neg: 'de', neg2: 'nl', biayaRp: 0 },
    { id: 'mittenwald_de_at', nama: 'Garmisch/Mittenwald (Jerman) ↔ Innsbruck/Tirol (Austria)', luar: ['de_garmisch', 'de_muc_alpen'], luar2: ['at_tirol', 'at_tir_kota'], neg: 'de', neg2: 'at', biayaRp: 0 },
    { id: 'bregenz_de_at', nama: 'Lindau/Pfändertunnel (Jerman) ↔ Bregenz/Vorarlberg (Austria)', luar: ['de_lindau', 'de_muc_lindau'], luar2: ['at_vorarlberg', 'at_vor_kota'], neg: 'de', neg2: 'at', biayaRp: 0 },
    { id: 'konstanz_de_ch', nama: 'Konstanz (Jerman) ↔ Kreuzlingen/Thurgau (Swiss)', luar: ['de_konstanz', 'de_bw_bodensee'], luar2: ['ch_thurgau', 'ch_tg_kota'], neg: 'de', neg2: 'ch', biayaRp: 0 },
    { id: 'cheb_de_cz', nama: 'Waldsassen/Regensburg (Jerman) ↔ Cheb/Karlovy Vary (Ceko)', luar: ['de_regensburg', 'de_muc_regensburg'], luar2: ['cz_karlovarsky', 'cz_kv_kota'], neg: 'de', neg2: 'cz', biayaRp: 0 },
    { id: 'meppen_de_nl', nama: 'Osnabrück/Meppen A31 (Jerman) ↔ Emmen/Drenthe (Belanda)', luar: ['de_osnabrueck', 'de_osn_kota'], luar2: ['nl_drenthe', 'nl_dre_kota'], neg: 'de', neg2: 'nl', biayaRp: 0 },
    { id: 'sargans_ch_li', nama: 'Sargans/St. Gallen (Swiss) ↔ Vaduz (Liechtenstein)', luar: ['ch_stgallen', 'ch_sg_kota'], luar2: ['li_vaduz', 'li_vad_kota'], neg: 'ch', neg2: 'li', biayaRp: 0 },
    { id: 'feldkirch_at_li', nama: 'Feldkirch/Vorarlberg (Austria) ↔ Schaanwald/Vaduz (Liechtenstein)', luar: ['at_vorarlberg', 'at_vor_kota'], luar2: ['li_vaduz', 'li_vad_unterland'], neg: 'at', neg2: 'li', biayaRp: 0 },
    { id: 'balzers_li_gr', nama: 'Balzers/Luziensteig (Liechtenstein) ↔ Maienfeld/Chur (Graubünden Swiss)', luar: ['li_vaduz', 'li_vad_kota'], luar2: ['ch_graubunden', 'ch_gr_kota'], neg: 'li', neg2: 'ch', biayaRp: 0 },
    { id: 'chiasso_ch_it', nama: 'Chiasso (Ticino Swiss) ↔ Como/Milano A9 (Italia)', luar: ['ch_ticino', 'ch_ti_kota'], luar2: ['it_milano', 'it_mil_kota'], neg: 'ch', neg2: 'it', biayaRp: 0 },
    { id: 'simplon_ch_it', nama: 'Simplon Pass/Brig (Valais Swiss) ↔ Domodossola/Turin (Italia)', luar: ['ch_valais', 'ch_vs_zermatt'], luar2: ['it_piedmont', 'it_pie_kota'], neg: 'ch', neg2: 'it', biayaRp: 0 },
    { id: 'grstbernard_ch_it', nama: 'Terowongan Great St. Bernard (Valais Swiss) ↔ Aosta (Italia)', luar: ['ch_valais', 'ch_vs_kota'], luar2: ['it_aosta', 'it_aos_kota'], neg: 'ch', neg2: 'it', biayaRp: 0 },
    { id: 'brenner_at_it', nama: 'Brenner Pass A13 (Innsbruck Austria) ↔ Verona/Milano (Italia)', luar: ['at_tirol', 'at_tir_kota'], luar2: ['it_milano', 'it_mil_kota'], neg: 'at', neg2: 'it', biayaRp: 0 },
    { id: 'brenner_trento_at_it', nama: 'Brenner Pass A22 (Innsbruck Austria) ↔ Bolzano/Trento (Italia)', luar: ['at_tirol', 'at_tir_kota'], luar2: ['it_trentino', 'it_tre_kota'], neg: 'at', neg2: 'it', biayaRp: 0 },
    { id: 'tarvisio_at_it', nama: 'Arnoldstein/Tarvisio A23 (Villach Austria) ↔ Udine/Trieste (Italia)', luar: ['at_karnten', 'at_kar_kota'], luar2: ['it_friuli', 'it_fri_kota'], neg: 'at', neg2: 'it', biayaRp: 0 },
    { id: 'roma_vatikan', nama: 'Via della Conciliazione (Roma Italia) ↔ Kota Vatikan', luar: ['it_roma', 'it_rom_kota'], luar2: ['va_vatikan', 'va_vat_kota'], neg: 'it', neg2: 'va', biayaRp: 0 },
    { id: 'rimini_sanmarino', nama: 'Rimini (Emilia-Romagna Italia) ↔ Dogana/San Marino', luar: ['it_emilia', 'it_emi_rimini'], luar2: ['sm_sanmarino', 'sm_sai_utara'], neg: 'it', neg2: 'sm', biayaRp: 0 },
    { id: 'sanleo_sm_marche', nama: 'San Marino ↔ San Leo/Pesaro/Ancona (Marche Italia)', luar: ['sm_sanmarino', 'sm_sai_kota'], luar2: ['it_marche', 'it_mar_kota'], neg: 'sm', neg2: 'it', biayaRp: 0 },
    { id: 'pozzallo_malta', nama: 'Feri Pozzallo (Sisilia Italia) ↔ Valletta (Malta)', luar: ['it_sisilia', 'it_rom_sisilia'], luar2: ['mt_valletta', 'mt_mla_kota'], neg: 'it', neg2: 'mt', biayaRp: 340000 },
    { id: 'antwerp_nl_be', nama: 'Breda/Hazeldonk A16 (Belanda) ↔ Antwerp (Belgia)', luar: ['nl_brabant', 'nl_nbr_breda'], luar2: ['be_antwerp', 'be_ant_kota'], neg: 'nl', neg2: 'be', biayaRp: 0 },
    { id: 'maastricht_nl_be', nama: 'Maastricht (Belanda) ↔ Hasselt/Liège (Belgia)', luar: ['nl_limburg', 'nl_lim_kota'], luar2: ['be_limburg', 'be_lim_kota'], neg: 'nl', neg2: 'be', biayaRp: 0 },
    { id: 'terneuzen_nl_be', nama: 'Terneuzen (Zeeland Belanda) ↔ Ghent (Belgia)', luar: ['nl_zeeland', 'nl_zee_terneuzen'], luar2: ['be_oostvlaanderen', 'be_ovl_kota'], neg: 'nl', neg2: 'be', biayaRp: 0 },
    { id: 'hoekvanholland_harwich_nl_gb', nama: 'Feri Hoek van Holland/Rotterdam (Belanda) ↔ Harwich (Inggris)', luar: ['nl_zuidholland', 'nl_zh_kota'], luar2: ['gb_east', 'gb_ea_essex'], neg: 'nl', neg2: 'gb', biayaRp: 780000 },
    { id: 'rotterdam_hull_nl_gb', nama: 'Feri Europoort Rotterdam (Belanda) ↔ Hull (Inggris)', luar: ['nl_zuidholland', 'nl_zh_kota'], luar2: ['gb_yorkshire', 'gb_yh_kota'], neg: 'nl', neg2: 'gb', biayaRp: 880000 },
    { id: 'ijmuiden_newcastle_nl_gb', nama: 'Feri IJmuiden/Amsterdam (Belanda) ↔ Newcastle (Inggris)', luar: ['nl_amsterdam', 'nl_ams_haarlem'], luar2: ['gb_northeast', 'gb_ne_kota'], neg: 'nl', neg2: 'gb', biayaRp: 980000 },
    { id: 'arlon_be_lu', nama: 'Arlon (Belgia) ↔ Capellen/Luxembourg City (Luksemburg)', luar: ['be_luxembourg', 'be_lux_kota'], luar2: ['lu_luksemburg', 'lu_lux_kota'], neg: 'be', neg2: 'lu', biayaRp: 0 },
    { id: 'bastogne_be_lu', nama: 'Bastogne N15 (Belgia) ↔ Wiltz/Diekirch (Luksemburg)', luar: ['be_luxembourg', 'be_lux_kota'], luar2: ['lu_diekirch', 'lu_lux_clervaux'], neg: 'be', neg2: 'lu', biayaRp: 0 },
    { id: 'eisen_nl_be', nama: 'Maastricht/A2 E25 (Belanda) ↔ Liège (Belgia)', luar: ['nl_limburg', 'nl_lim_kota'], luar2: ['be_liege', 'be_lie_kota'], neg: 'nl', neg2: 'be', biayaRp: 0 },
    { id: 'knokke_nl_be', nama: 'Terneuzen/Cadzand (Belanda) ↔ Knokke/Bruges (Belgia)', luar: ['nl_zeeland', 'nl_zee_terneuzen'], luar2: ['be_westvlaanderen', 'be_wvl_kota'], neg: 'nl', neg2: 'be', biayaRp: 0 },
    { id: 'lille_be_fr', nama: 'Mons/Kortrijk (Belgia) ↔ Lille (Prancis)', luar: ['be_hainaut', 'be_hai_kota'], luar2: ['fr_hautsdefrance', 'fr_hdf_kota'], neg: 'be', neg2: 'fr', biayaRp: 0 },
    { id: 'depanne_be_fr', nama: 'De Panne/Bruges E40 (Belgia) ↔ Dunkirk/Calais A16 (Prancis)', luar: ['be_westvlaanderen', 'be_wvl_kota'], luar2: ['fr_calais', 'fr_cal_kota'], neg: 'be', neg2: 'fr', biayaRp: 0 },
    { id: 'kortrijk_be_fr', nama: 'Kortrijk E17 (Belgia) ↔ Tourcoing/Lille A22 (Prancis)', luar: ['be_westvlaanderen', 'be_wvl_kortrijk'], luar2: ['fr_hautsdefrance', 'fr_hdf_kota'], neg: 'be', neg2: 'fr', biayaRp: 0 },
    { id: 'valenciennes_be_fr', nama: 'Mons E19 (Belgia) ↔ Valenciennes/Arras A2 (Prancis)', luar: ['be_hainaut', 'be_hai_kota'], luar2: ['fr_arras', 'fr_arr_kota'], neg: 'be', neg2: 'fr', biayaRp: 0 },
    { id: 'givet_be_fr', nama: 'Namur/Dinant N5 (Belgia) ↔ Givet/Charleville-Mézières (Prancis)', luar: ['be_namur', 'be_nam_kota'], luar2: ['fr_ardennes', 'fr_ard_kota'], neg: 'be', neg2: 'fr', biayaRp: 0 },
    { id: 'bouillon_be_fr', nama: 'Arlon/Bouillon (Belgia) ↔ Sedan/Charleville (Prancis)', luar: ['be_luxembourg', 'be_lux_kota'], luar2: ['fr_ardennes', 'fr_ard_kota'], neg: 'be', neg2: 'fr', biayaRp: 0 },
    { id: 'longwy_be_fr', nama: 'Arlon A28 (Belgia) ↔ Longwy/Thionville/Metz A30 (Prancis)', luar: ['be_luxembourg', 'be_lux_kota'], luar2: ['fr_metz', 'fr_met_kota'], neg: 'be', neg2: 'fr', biayaRp: 0 },
    { id: 'kehl_de_fr', nama: 'Freiburg/Kehl (Jerman) ↔ Strasbourg (Prancis)', luar: ['de_freiburg', 'de_bw_freiburg'], luar2: ['fr_grandest', 'fr_ges_kota'], neg: 'de', neg2: 'fr', biayaRp: 0 },
    { id: 'thionville_lu_fr', nama: 'Luxembourg City (Luksemburg) ↔ Thionville/Metz A31 (Prancis)', luar: ['lu_luksemburg', 'lu_lux_kota'], luar2: ['fr_metz', 'fr_met_kota'], neg: 'lu', neg2: 'fr', biayaRp: 0 },
    { id: 'basel_ch_fr', nama: 'Basel (Swiss) ↔ Saint-Louis/Colmar A35 (Prancis)', luar: ['ch_basel_stadt', 'ch_bs_kota'], luar2: ['fr_colmar', 'fr_col_kota'], neg: 'ch', neg2: 'fr', biayaRp: 0 },
    { id: 'belfort_ch_fr', nama: 'Porrentruy A16 (Jura Swiss) ↔ Belfort (Prancis)', luar: ['ch_jura', 'ch_ju_kota'], luar2: ['fr_belfort', 'fr_bel_kota'], neg: 'ch', neg2: 'fr', biayaRp: 0 },
    { id: 'pontarlier_ne_ch_fr', nama: 'Neuchâtel (Swiss) ↔ Pontarlier/Besançon N57 (Prancis)', luar: ['ch_neuchatel', 'ch_ne_kota'], luar2: ['fr_besancon', 'fr_bfc_besancon'], neg: 'ch', neg2: 'fr', biayaRp: 0 },
    { id: 'vallorbe_vd_ch_fr', nama: 'Vallorbe/Lausanne (Vaud Swiss) ↔ Pontarlier/Besançon (Prancis)', luar: ['ch_vaud', 'ch_vd_kota'], luar2: ['fr_besancon', 'fr_bfc_besancon'], neg: 'ch', neg2: 'fr', biayaRp: 0 },
    { id: 'evian_vd_ch_fr', nama: 'Lausanne/Évian (Vaud Swiss) ↔ Annecy (Prancis)', luar: ['ch_vaud', 'ch_vd_riviera'], luar2: ['fr_annecy', 'fr_ann_kota'], neg: 'ch', neg2: 'fr', biayaRp: 0 },
    { id: 'geneve_ch_fr', nama: 'Jenewa (Swiss) ↔ Annemasse/Annecy A41 (Prancis)', luar: ['ch_geneve', 'ch_ge_kota'], luar2: ['fr_annecy', 'fr_ann_kota'], neg: 'ch', neg2: 'fr', biayaRp: 0 },
    { id: 'chamonix_ge_ch_fr', nama: 'Jenewa A40 (Swiss) ↔ Chamonix Mont-Blanc (Prancis)', luar: ['ch_geneve', 'ch_ge_kota'], luar2: ['fr_chamonix', 'fr_cha_kota'], neg: 'ch', neg2: 'fr', biayaRp: 0 },
    { id: 'coldesmontets_vs_ch_fr', nama: 'Martigny/Col des Montets (Valais Swiss) ↔ Chamonix (Prancis)', luar: ['ch_valais', 'ch_vs_kota'], luar2: ['fr_chamonix', 'fr_cha_kota'], neg: 'ch', neg2: 'fr', biayaRp: 0 },
    { id: 'montblanc_it_fr', nama: 'Courmayeur/Aosta (Italia) ↔ Chamonix Mont-Blanc (Prancis)', luar: ['it_aosta', 'it_aos_kota'], luar2: ['fr_chamonix', 'fr_cha_kota'], neg: 'it', neg2: 'fr', biayaRp: 0 },
    { id: 'frejus_it_fr', nama: 'Torino (Italia) ↔ Modane/Chambéry Fréjus A43 (Prancis)', luar: ['it_piedmont', 'it_pie_kota'], luar2: ['fr_chambery', 'fr_cmb_kota'], neg: 'it', neg2: 'fr', biayaRp: 0 },
    { id: 'ventimiglia_it_fr', nama: 'Sanremo/Ventimiglia (Italia) ↔ Menton/Nice (Prancis)', luar: ['it_liguria', 'it_lig_sanremo'], luar2: ['fr_nice', 'fr_mrs_nice'], neg: 'it', neg2: 'fr', biayaRp: 0 },
    { id: 'bonifacio_fr_it', nama: 'Feri Bonifacio (Korsika Prancis) ↔ Santa Teresa (Sardinia Italia)', luar: ['fr_bonifacio', 'fr_cor_bonifacio'], luar2: ['it_sardinia', 'it_sar_olbia'], neg: 'fr', neg2: 'it', biayaRp: 320000 },
    { id: 'montgenevre_it_fr', nama: 'Col de Montgenèvre Torino (Italia) ↔ Briançon/Gap (Prancis)', luar: ['it_piedmont', 'it_pie_kota'], luar2: ['fr_gap', 'fr_gap_kota'], neg: 'it', neg2: 'fr', biayaRp: 0 },
    { id: 'bastia_livorno_fr_it', nama: 'Feri Bastia (Korsika Prancis) ↔ Livorno (Toscana Italia)', luar: ['fr_bastia', 'fr_cor_bastia'], luar2: ['it_toscana', 'it_tos_pisa'], neg: 'fr', neg2: 'it', biayaRp: 360000 },
    { id: 'bastia_genova_fr_it', nama: 'Feri Bastia (Korsika Prancis) ↔ Savona/Genova (Liguria Italia)', luar: ['fr_bastia', 'fr_cor_bastia'], luar2: ['it_liguria', 'it_lig_kota'], neg: 'fr', neg2: 'it', biayaRp: 410000 },
    { id: 'nice_monako', nama: 'Nice/Èze (Prancis) ↔ Monte Carlo (Monako)', luar: ['fr_nice', 'fr_mrs_nice'], luar2: ['mc_monako', 'mc_mcm_kota'], neg: 'fr', neg2: 'mc', biayaRp: 0 },
    { id: 'ventimiglia_mc_it', nama: 'Monte Carlo (Monako) ↔ Ventimiglia/Liguria (Italia)', luar: ['mc_monako', 'mc_mcm_kota'], luar2: ['it_liguria', 'it_lig_sanremo'], neg: 'mc', neg2: 'it', biayaRp: 0 },
    { id: 'pasdelacasa_fr_ad', nama: 'Foix/Pas de la Casa (Prancis) ↔ Andorra', luar: ['fr_foix', 'fr_foi_kota'], luar2: ['ad_andorra', 'ad_and_kota'], neg: 'fr', neg2: 'ad', biayaRp: 0 },
    { id: 'laseu_ad_es', nama: 'Andorra ↔ La Seu d\'Urgell/Lleida (Spanyol)', luar: ['ad_andorra', 'ad_and_kota'], luar2: ['es_lleida', 'es_cat_lleida'], neg: 'ad', neg2: 'es', biayaRp: 0 },
    { id: 'lajonquera_fr_es', nama: 'Perpignan/Le Perthus (Prancis) ↔ Girona/La Jonquera (Spanyol)', luar: ['fr_perpignan', 'fr_occ_perpignan'], luar2: ['es_girona', 'es_cat_girona'], neg: 'fr', neg2: 'es', biayaRp: 0 },
    { id: 'leperthus_bcn_fr_es', nama: 'Perpignan/Le Perthus A9 (Prancis) ↔ Barcelona AP-7 (Spanyol)', luar: ['fr_perpignan', 'fr_occ_perpignan'], luar2: ['es_catalonia', 'es_bcn_1'], neg: 'fr', neg2: 'es', biayaRp: 0 },
    { id: 'bielsa_zaragoza_fr_es', nama: 'Terowongan Bielsa/Lourdes (Prancis) ↔ Huesca/Zaragoza (Spanyol)', luar: ['fr_lourdes', 'fr_lou_kota'], luar2: ['es_aragon', 'es_ara_kota'], neg: 'fr', neg2: 'es', biayaRp: 0 },
    { id: 'bielsa_huesca_fr_es', nama: 'Terowongan Bielsa/Lourdes (Prancis) ↔ Aínsa/Huesca (Spanyol)', luar: ['fr_lourdes', 'fr_lou_kota'], luar2: ['es_huesca', 'es_ara_huesca'], neg: 'fr', neg2: 'es', biayaRp: 0 },
    { id: 'somport_zaragoza_fr_es', nama: 'Terowongan Somport/Pau (Prancis) ↔ Jaca/Zaragoza (Spanyol)', luar: ['fr_pau', 'fr_pau_kota'], luar2: ['es_aragon', 'es_ara_kota'], neg: 'fr', neg2: 'es', biayaRp: 0 },
    { id: 'somport_huesca_fr_es', nama: 'Terowongan Somport/Pau (Prancis) ↔ Jaca/Huesca (Spanyol)', luar: ['fr_pau', 'fr_pau_kota'], luar2: ['es_huesca', 'es_ara_huesca'], neg: 'fr', neg2: 'es', biayaRp: 0 },
    { id: 'dancharia_fr_es', nama: 'Bayonne/Biarritz D918 (Prancis) ↔ Pamplona/Navarra N-121 (Spanyol)', luar: ['fr_biarritz', 'fr_bia_kota'], luar2: ['es_navarra', 'es_nav_kota'], neg: 'fr', neg2: 'es', biayaRp: 0 },
    { id: 'biriatou_bilbao_fr_es', nama: 'Biarritz/Hendaye A63 (Prancis) ↔ Irún/Bilbao AP-8 (Spanyol)', luar: ['fr_biarritz', 'fr_bia_kota'], luar2: ['es_paisvasco', 'es_pva_kota'], neg: 'fr', neg2: 'es', biayaRp: 0 },
    { id: 'hendaye_fr_es', nama: 'Biarritz/Hendaye A63 (Prancis) ↔ Irún/San Sebastián (Spanyol)', luar: ['fr_biarritz', 'fr_bia_kota'], luar2: ['es_sansebastian', 'es_pva_gipuzkoa'], neg: 'fr', neg2: 'es', biayaRp: 0 },
    { id: 'badajoz_es_pt', nama: 'Badajoz/Mérida A-5 (Spanyol) ↔ Elvas/Portalegre (Portugal)', luar: ['es_extremadura', 'es_ext_kota'], luar2: ['pt_portalegre', 'pt_ptg_kota'], neg: 'es', neg2: 'pt', biayaRp: 0 },
    { id: 'tui_es_pt', nama: 'Vigo/Tui AP-9 (Spanyol) ↔ Valença/Viana do Castelo (Portugal)', luar: ['es_vigo', 'es_gal_vigo'], luar2: ['pt_viana', 'pt_via_kota'], neg: 'es', neg2: 'pt', biayaRp: 0 },
    { id: 'fuentes_es_pt', nama: 'Salamanca/Fuentes de Oñoro A-62 (Spanyol) ↔ Guarda (Portugal)', luar: ['es_salamanca', 'es_cle_salamanca'], luar2: ['pt_guarda', 'pt_gua_kota'], neg: 'es', neg2: 'pt', biayaRp: 0 },
    { id: 'ayamonte_es_pt', nama: 'Huelva/Ayamonte A-49 (Spanyol) ↔ Faro/Algarve (Portugal)', luar: ['es_huelva', 'es_svq_huelva'], luar2: ['pt_faro', 'pt_far_kota'], neg: 'es', neg2: 'pt', biayaRp: 0 },
    { id: 'verin_es_pt', nama: 'Ourense/Verín A-75 (Spanyol) ↔ Chaves/Vila Real A24 (Portugal)', luar: ['es_ourense', 'es_gal_ourense'], luar2: ['pt_vilareal', 'pt_vre_kota'], neg: 'es', neg2: 'pt', biayaRp: 0 },
    { id: 'quintanilha_es_pt', nama: 'Salamanca/Zamora N-122 (Spanyol) ↔ Quintanilha/Bragança IP4 (Portugal)', luar: ['es_salamanca', 'es_cle_salamanca'], luar2: ['pt_braganca', 'pt_bgc_kota'], neg: 'es', neg2: 'pt', biayaRp: 0 },
    { id: 'badajoz_evora_es_pt', nama: 'Badajoz A-5 (Spanyol) ↔ Elvas/Évora A6 (Portugal)', luar: ['es_extremadura', 'es_ext_kota'], luar2: ['pt_evora', 'pt_evo_kota'], neg: 'es', neg2: 'pt', biayaRp: 0 },
    { id: 'azores_nyc_pt_us', nama: 'Ro-Ro Ponta Delgada (Azores Portugal) ↔ New York (AS)', luar: ['pt_azores', 'pt_azo_kota'], luar2: ['us_newyork', 'us_nyc_kota'], neg: 'pt', neg2: 'us', biayaRp: 2200000 },
    { id: 'lisbon_miami_pt_us', nama: 'Ro-Ro Lisboa (Portugal) ↔ PortMiami (AS)', luar: ['pt_lisbon', 'pt_lis_kota'], luar2: ['us_miami', 'us_mia_kota'], neg: 'pt', neg2: 'us', biayaRp: 2600000 },
    { id: 'lalinea_es_gi', nama: 'La Línea/Algeciras (Spanyol) ↔ Gibraltar', luar: ['es_cadiz', 'es_svq_cadiz'], luar2: ['gi_gibraltar', 'gi_gib_kota'], neg: 'es', neg2: 'gi', biayaRp: 0 },
    { id: 'algeciras_tanger_es_ma', nama: 'Feri Algeciras/Tarifa (Spanyol) ↔ Tanger-Med (Maroko)', luar: ['es_cadiz', 'es_svq_cadiz'], luar2: ['ma_tangier', 'ma_tng_port'], neg: 'es', neg2: 'ma', biayaRp: 480000 },
    { id: 'tarajal_ceuta_ma', nama: 'Pos Tarajal Ceuta (Spanyol) ↔ Fnideq/Tétouan (Maroko)', luar: ['es_ceuta', 'es_ceu_kota'], luar2: ['ma_tetouan', 'ma_tng_tetouan'], neg: 'es', neg2: 'ma', biayaRp: 0 },
    { id: 'beniensar_melilla_ma', nama: 'Pos Beni Ensar Melilla (Spanyol) ↔ Nador (Maroko)', luar: ['es_melilla', 'es_mel_kota'], luar2: ['ma_nador', 'ma_or_nador'], neg: 'es', neg2: 'ma', biayaRp: 0 },
    { id: 'gibraltar_tangermed_gi_ma', nama: 'Feri Gibraltar ↔ Tanger-Med (Maroko)', luar: ['gi_gibraltar', 'gi_gib_kota'], luar2: ['ma_tangier', 'ma_tng_port'], neg: 'gi', neg2: 'ma', biayaRp: 520000 },
    { id: 'almeria_nador_es_ma', nama: 'Feri Almería (Spanyol) ↔ Nador Beni Ensar (Maroko)', luar: ['es_almeria', 'es_svq_almeria'], luar2: ['ma_nador', 'ma_or_nador'], neg: 'es', neg2: 'ma', biayaRp: 680000 },
    { id: 'motril_nador_es_ma', nama: 'Feri Motril/Granada (Spanyol) ↔ Nador (Maroko)', luar: ['es_granada', 'es_svq_granada'], luar2: ['ma_nador', 'ma_or_nador'], neg: 'es', neg2: 'ma', biayaRp: 660000 },
    { id: 'motril_alhoceima_es_ma', nama: 'Feri Motril/Granada (Spanyol) ↔ Al Hoceïma (Maroko)', luar: ['es_granada', 'es_svq_granada'], luar2: ['ma_alhoceima', 'ma_alh_kota'], neg: 'es', neg2: 'ma', biayaRp: 640000 },
    { id: 'barcelona_tangermed_es_ma', nama: 'Feri Barcelona (Spanyol) ↔ Tanger-Med (Maroko)', luar: ['es_catalonia', 'es_bcn_3'], luar2: ['ma_tangier', 'ma_tng_port'], neg: 'es', neg2: 'ma', biayaRp: 1250000 },
    { id: 'sete_tangermed_fr_ma', nama: 'Feri Sète (Prancis) ↔ Tanger-Med (Maroko)', luar: ['fr_montpellier', 'fr_occ_montpellier'], luar2: ['ma_tangier', 'ma_tng_port'], neg: 'fr', neg2: 'ma', biayaRp: 1450000 },
    { id: 'sete_nador_fr_ma', nama: 'Feri Sète (Prancis) ↔ Nador Beni Ensar (Maroko)', luar: ['fr_montpellier', 'fr_occ_montpellier'], luar2: ['ma_nador', 'ma_or_nador'], neg: 'fr', neg2: 'ma', biayaRp: 1380000 },
    { id: 'marseille_tangermed_fr_ma', nama: 'Feri Marseille (Prancis) ↔ Tanger-Med (Maroko)', luar: ['fr_marseille', 'fr_mrs_kota'], luar2: ['ma_tangier', 'ma_tng_port'], neg: 'fr', neg2: 'ma', biayaRp: 1480000 },
    { id: 'genova_tangermed_it_ma', nama: 'Feri Genova (Italia) ↔ Tanger-Med (Maroko)', luar: ['it_liguria', 'it_lig_kota'], luar2: ['ma_tangier', 'ma_tng_port'], neg: 'it', neg2: 'ma', biayaRp: 1750000 },
    { id: 'civitavecchia_tangermed_it_ma', nama: 'Feri Civitavecchia/Roma (Italia) ↔ Tanger-Med (Maroko)', luar: ['it_roma', 'it_rom_lazio'], luar2: ['ma_tangier', 'ma_tng_port'], neg: 'it', neg2: 'ma', biayaRp: 1850000 },
    { id: 'zoujbeghal_ma_dz', nama: 'Pos Zouj Beghal/Oujda (Maroko) ↔ Maghnia/Tlemcen (Aljazair)', luar: ['ma_oriental', 'ma_or_oujda'], luar2: ['dz_tlemcen', 'dz_tl_kota'], neg: 'ma', neg2: 'dz', biayaRp: 0 },
    { id: 'laayoune_ma_eh', nama: 'Laâyoune (Maroko) ↔ Pelabuhan El Marsa (Sahara Barat)', luar: ['ma_sahara', 'ma_sh_laayoune'], luar2: ['eh_laayoune', 'eh_eun_kota'], neg: 'ma', neg2: 'eh', biayaRp: 0 },
    { id: 'guerguerat_ma_mr', nama: 'Pos Guerguerat/Dakhla (Maroko) ↔ Nouadhibou (Mauritania)', luar: ['ma_dakhla', 'ma_sh_dakhla'], luar2: ['mr_nouadhibou', 'mr_ndb_kota'], neg: 'ma', neg2: 'mr', biayaRp: 0 },
    { id: 'almeria_oran_es_dz', nama: 'Feri Almería (Spanyol) ↔ Orán (Aljazair)', luar: ['es_almeria', 'es_svq_almeria'], luar2: ['dz_oran', 'dz_or_kota'], neg: 'es', neg2: 'dz', biayaRp: 650000 },
    { id: 'almeria_ghazaouet_es_dz', nama: 'Feri Almería (Spanyol) ↔ Ghazaouet/Tlemcen (Aljazair)', luar: ['es_almeria', 'es_svq_almeria'], luar2: ['dz_tlemcen', 'dz_tl_kota'], neg: 'es', neg2: 'dz', biayaRp: 620000 },
    { id: 'alicante_oran_es_dz', nama: 'Feri Alicante (Spanyol) ↔ Orán (Aljazair)', luar: ['es_alicante', 'es_val_alicante'], luar2: ['dz_oran', 'dz_or_kota'], neg: 'es', neg2: 'dz', biayaRp: 720000 },
    { id: 'alicante_algiers_es_dz', nama: 'Feri Alicante (Spanyol) ↔ Algiers (Aljazair)', luar: ['es_alicante', 'es_val_alicante'], luar2: ['dz_algiers', 'dz_alg_kota'], neg: 'es', neg2: 'dz', biayaRp: 780000 },
    { id: 'valencia_mostaganem_es_dz', nama: 'Feri Valencia (Spanyol) ↔ Mostaganem (Aljazair)', luar: ['es_valencia', 'es_val_kota'], luar2: ['dz_mostaganem', 'dz_or_mosta'], neg: 'es', neg2: 'dz', biayaRp: 820000 },
    { id: 'barcelona_algiers_es_dz', nama: 'Feri Barcelona (Spanyol) ↔ Algiers (Aljazair)', luar: ['es_catalonia', 'es_bcn_3'], luar2: ['dz_algiers', 'dz_alg_kota'], neg: 'es', neg2: 'dz', biayaRp: 1120000 },
    { id: 'marseille_algiers_fr_dz', nama: 'Feri Marseille (Prancis) ↔ Algiers (Aljazair)', luar: ['fr_marseille', 'fr_mrs_kota'], luar2: ['dz_algiers', 'dz_alg_kota'], neg: 'fr', neg2: 'dz', biayaRp: 1280000 },
    { id: 'marseille_oran_fr_dz', nama: 'Feri Marseille (Prancis) ↔ Orán (Aljazair)', luar: ['fr_marseille', 'fr_mrs_kota'], luar2: ['dz_oran', 'dz_or_kota'], neg: 'fr', neg2: 'dz', biayaRp: 1380000 },
    { id: 'marseille_bejaia_fr_dz', nama: 'Feri Marseille (Prancis) ↔ Béjaïa (Aljazair)', luar: ['fr_marseille', 'fr_mrs_kota'], luar2: ['dz_kabylia', 'dz_kb_bejaia'], neg: 'fr', neg2: 'dz', biayaRp: 1220000 },
    { id: 'marseille_skikda_fr_dz', nama: 'Feri Marseille (Prancis) ↔ Skikda (Aljazair)', luar: ['fr_marseille', 'fr_mrs_kota'], luar2: ['dz_skikda', 'dz_ski_kota'], neg: 'fr', neg2: 'dz', biayaRp: 1220000 },
    { id: 'marseille_annaba_fr_dz', nama: 'Feri Marseille (Prancis) ↔ Annaba (Aljazair)', luar: ['fr_marseille', 'fr_mrs_kota'], luar2: ['dz_annaba', 'dz_an_kota'], neg: 'fr', neg2: 'dz', biayaRp: 1250000 },
    { id: 'sete_algiers_fr_dz', nama: 'Feri Sète (Prancis) ↔ Algiers (Aljazair)', luar: ['fr_montpellier', 'fr_occ_montpellier'], luar2: ['dz_algiers', 'dz_alg_kota'], neg: 'fr', neg2: 'dz', biayaRp: 1280000 },
    { id: 'sete_oran_fr_dz', nama: 'Feri Sète (Prancis) ↔ Orán (Aljazair)', luar: ['fr_montpellier', 'fr_occ_montpellier'], luar2: ['dz_oran', 'dz_or_kota'], neg: 'fr', neg2: 'dz', biayaRp: 1380000 },
    { id: 'genova_annaba_it_dz', nama: 'Feri Genova (Italia) ↔ Annaba (Aljazair)', luar: ['it_liguria', 'it_lig_kota'], luar2: ['dz_annaba', 'dz_an_kota'], neg: 'it', neg2: 'dz', biayaRp: 1320000 },
    { id: 'genova_skikda_it_dz', nama: 'Feri Genova (Italia) ↔ Skikda (Aljazair)', luar: ['it_liguria', 'it_lig_kota'], luar2: ['dz_skikda', 'dz_ski_kota'], neg: 'it', neg2: 'dz', biayaRp: 1320000 },
    { id: 'cagliari_annaba_it_dz', nama: 'Feri Cagliari (Sardinia Italia) ↔ Annaba (Aljazair)', luar: ['it_sardinia', 'it_sar_kota'], luar2: ['dz_annaba', 'dz_an_kota'], neg: 'it', neg2: 'dz', biayaRp: 880000 },
    { id: 'elkala_dz_tn', nama: 'Pos Oum Teboul/El Kala (Aljazair) ↔ Tabarka/Tunis (Tunisia)', luar: ['dz_annaba', 'dz_an_kota'], luar2: ['tn_tunis', 'tn_tun_kota'], neg: 'dz', neg2: 'tn', biayaRp: 0 },
    { id: 'tebessa_tozeur_dz_tn', nama: 'Pos Bou Chebka/Tébessa (Aljazair) ↔ Tozeur (Tunisia)', luar: ['dz_tebessa', 'dz_teb_kota'], luar2: ['tn_tozeur', 'tn_tz_kota'], neg: 'dz', neg2: 'tn', biayaRp: 0 },
    { id: 'eloued_hazoua_dz_tn', nama: 'Pos Taleb Larbi/El Oued (Aljazair) ↔ Hazoua/Tozeur (Tunisia)', luar: ['dz_eloued', 'dz_elo_kota'], luar2: ['tn_tozeur', 'tn_tz_kota'], neg: 'dz', neg2: 'tn', biayaRp: 0 },
    { id: 'debdeb_dz_ly', nama: 'Pos Debdeb/In Amenas (Aljazair) ↔ Ghadames/Sabha (Libya)', luar: ['dz_illizi', 'dz_ill_kota'], luar2: ['ly_sabha', 'ly_sb_kota'], neg: 'dz', neg2: 'ly', biayaRp: 0 },
    { id: 'tinalkoum_dz_ly', nama: 'Pos Tin Alkoum/Djanet (Aljazair) ↔ Ghat/Sabha (Libya)', luar: ['dz_djanet', 'dz_dja_kota'], luar2: ['ly_sabha', 'ly_sb_kota'], neg: 'dz', neg2: 'ly', biayaRp: 0 },
    { id: 'inguezzam_dz_ne', nama: 'Pos In Guezzam/Tamanrasset (Aljazair) ↔ Arlit/Agadez (Niger)', luar: ['dz_tamanrasset', 'dz_tm_kota'], luar2: ['ne_agadez', 'ne_ag_kota'], neg: 'dz', neg2: 'ne', biayaRp: 0 },
    { id: 'insalah_agadez_dz_ne', nama: 'Pos In Salah/In Guezzam (Aljazair) ↔ Agadez (Niger)', luar: ['dz_insalah', 'dz_ins_kota'], luar2: ['ne_agadez', 'ne_ag_kota'], neg: 'dz', neg2: 'ne', biayaRp: 0 },
    { id: 'bbm_timbuktu_dz_ml', nama: 'Pos Bordj Badji Mokhtar (Aljazair) ↔ Timbuktu (Mali)', luar: ['dz_bbm', 'dz_bbm_kota'], luar2: ['ml_timbuktu', 'ml_tb_kota'], neg: 'dz', neg2: 'ml', biayaRp: 0 },
    { id: 'tindouf_zouerat_dz_mr', nama: 'Pos Tindouf (Aljazair) ↔ Zouérat/Atar (Mauritania)', luar: ['dz_tindouf', 'dz_tin_dz'], luar2: ['mr_adrar', 'mr_ad_atar'], neg: 'dz', neg2: 'mr', biayaRp: 0 },
    { id: 'barcelona_civitavecchia_es_it', nama: 'Feri Barcelona (Spanyol) ↔ Civitavecchia/Roma (Italia)', luar: ['es_catalonia', 'es_bcn_3'], luar2: ['it_roma', 'it_rom_lazio'], neg: 'es', neg2: 'it', biayaRp: 820000 },
    { id: 'barcelona_portotorres_es_it', nama: 'Feri Barcelona (Spanyol) ↔ Porto Torres (Sardinia Italia)', luar: ['es_catalonia', 'es_bcn_3'], luar2: ['it_sardinia', 'it_sar_olbia'], neg: 'es', neg2: 'it', biayaRp: 590000 },
    { id: 'barcelona_genova_es_it', nama: 'Feri Barcelona (Spanyol) ↔ Genova (Liguria Italia)', luar: ['es_catalonia', 'es_bcn_3'], luar2: ['it_liguria', 'it_lig_kota'], neg: 'es', neg2: 'it', biayaRp: 740000 },
    { id: 'santander_plymouth_es_gb', nama: 'Feri Santander (Spanyol) ↔ Plymouth (Inggris)', luar: ['es_cantabria', 'es_cnt_kota'], luar2: ['gb_southwest', 'gb_sw_devon'], neg: 'es', neg2: 'gb', biayaRp: 920000 },
    { id: 'bilbao_portsmouth_es_gb', nama: 'Feri Bilbao (Spanyol) ↔ Portsmouth (Inggris)', luar: ['es_paisvasco', 'es_pva_kota'], luar2: ['gb_southeast', 'gb_se_hampshire'], neg: 'es', neg2: 'gb', biayaRp: 980000 },
    { id: 'bilbao_rosslare_es_ie', nama: 'Feri Bilbao (Spanyol) ↔ Rosslare Europort (Irlandia)', luar: ['es_paisvasco', 'es_pva_kota'], luar2: ['ie_wexford', 'ie_wex_kota'], neg: 'es', neg2: 'ie', biayaRp: 950000 },
    { id: 'grancanaria_laayoune_es_eh', nama: 'Feri Las Palmas (Gran Canaria Spanyol) ↔ Laâyoune (Sahara Barat)', luar: ['es_grancanaria', 'es_can_grancanaria'], luar2: ['eh_laayoune', 'eh_eun_kota'], neg: 'es', neg2: 'eh', biayaRp: 820000 },
    { id: 'canarias_santodomingo_es_do', nama: 'Ro-Ro Tenerife (Canarias Spanyol) ↔ Santo Domingo (Rep. Dominika)', luar: ['es_canarias', 'es_can_kota'], luar2: ['do_santodomingo', 'do_sdq_kota'], neg: 'es', neg2: 'do', biayaRp: 2400000 },
    { id: 'calais_dover', nama: 'Eurotunnel / Feri Calais (Prancis) ↔ Folkestone/Dover (Inggris)', luar: ['fr_calais', 'fr_cal_kota'], luar2: ['gb_southeast', 'gb_se_kota'], neg: 'fr', neg2: 'gb', biayaRp: 850000 },
    { id: 'dieppe_newhaven_fr_gb', nama: 'Feri DFDS Dieppe (Prancis) ↔ Newhaven (Inggris)', luar: ['fr_normandie', 'fr_nor_kota'], luar2: ['gb_southeast', 'gb_se_sussex'], neg: 'fr', neg2: 'gb', biayaRp: 680000 },
    { id: 'lehavre_portsmouth_fr_gb', nama: 'Feri Le Havre (Prancis) ↔ Portsmouth (Inggris)', luar: ['fr_lehavre', 'fr_leh_kota'], luar2: ['gb_southeast', 'gb_se_hampshire'], neg: 'fr', neg2: 'gb', biayaRp: 740000 },
    { id: 'caen_portsmouth_fr_gb', nama: 'Feri Caen/Ouistreham (Prancis) ↔ Portsmouth (Inggris)', luar: ['fr_caen', 'fr_cae_kota'], luar2: ['gb_southeast', 'gb_se_hampshire'], neg: 'fr', neg2: 'gb', biayaRp: 760000 },
    { id: 'cherbourg_portsmouth_fr_gb', nama: 'Feri Cherbourg (Prancis) ↔ Portsmouth/Poole (Inggris)', luar: ['fr_cherbourg', 'fr_che_kota'], luar2: ['gb_southeast', 'gb_se_hampshire'], neg: 'fr', neg2: 'gb', biayaRp: 720000 },
    { id: 'saintmalo_portsmouth_fr_gb', nama: 'Feri Saint-Malo (Prancis) ↔ Portsmouth (Inggris)', luar: ['fr_saintmalo', 'fr_sml_kota'], luar2: ['gb_southeast', 'gb_se_hampshire'], neg: 'fr', neg2: 'gb', biayaRp: 820000 },
    { id: 'roscoff_plymouth_fr_gb', nama: 'Feri Roscoff (Prancis) ↔ Plymouth (Inggris)', luar: ['fr_brest', 'fr_brs_kota'], luar2: ['gb_southwest', 'gb_sw_devon'], neg: 'fr', neg2: 'gb', biayaRp: 780000 },
    { id: 'cherbourg_rosslare_fr_ie', nama: 'Feri Cherbourg (Prancis) ↔ Rosslare Europort (Irlandia)', luar: ['fr_cherbourg', 'fr_che_kota'], luar2: ['ie_wexford', 'ie_wex_kota'], neg: 'fr', neg2: 'ie', biayaRp: 580000 },
    { id: 'roscoff_cork_fr_ie', nama: 'Feri Roscoff (Prancis) ↔ Cork Ringaskiddy (Irlandia)', luar: ['fr_brest', 'fr_brs_kota'], luar2: ['ie_cork', 'ie_cor_kota'], neg: 'fr', neg2: 'ie', biayaRp: 560000 },
    { id: 'holyhead_dublin', nama: 'Feri Holyhead (Wales UK) ↔ Dublin Port (Irlandia)', luar: ['gb_wales', 'gb_wal_north'], luar2: ['ie_dublin', 'ie_dub_kota'], neg: 'gb', neg2: 'ie', biayaRp: 520000 },
    { id: 'fishguard_rosslare_gb_ie', nama: 'Feri Fishguard/Pembroke (Wales UK) ↔ Rosslare (Irlandia)', luar: ['gb_wales', 'gb_wal_west'], luar2: ['ie_wexford', 'ie_wex_kota'], neg: 'gb', neg2: 'ie', biayaRp: 480000 },
    { id: 'liverpool_dublin_gb_ie', nama: 'Feri Liverpool (Inggris UK) ↔ Dublin Port (Irlandia)', luar: ['gb_northwest', 'gb_nw_liverpool'], luar2: ['ie_dublin', 'ie_dub_kota'], neg: 'gb', neg2: 'ie', biayaRp: 560000 },
    { id: 'newry_dundalk_gb_ie', nama: 'Newry M1 (Irlandia Utara UK) ↔ Dundalk (Irlandia)', luar: ['gb_northernireland', 'gb_ni_kota'], luar2: ['ie_louth', 'ie_lou_kota'], neg: 'gb', neg2: 'ie', biayaRp: 0 },
    { id: 'armagh_monaghan_gb_ie', nama: 'Armagh A3/N2 (Irlandia Utara UK) ↔ Monaghan (Irlandia)', luar: ['gb_northernireland', 'gb_ni_derry'], luar2: ['ie_monaghan', 'ie_mon_kota'], neg: 'gb', neg2: 'ie', biayaRp: 0 },
    { id: 'derry_donegal_gb_ie', nama: 'Derry A6/N13 (Irlandia Utara UK) ↔ Letterkenny/Donegal (Irlandia)', luar: ['gb_northernireland', 'gb_ni_derry'], luar2: ['ie_donegal', 'ie_don_kota'], neg: 'gb', neg2: 'ie', biayaRp: 0 },
    { id: 'southampton_nyc_gb_us', nama: 'Ocean Liner Southampton/London (UK) ↔ New York Harbor (AS)', luar: ['gb_london', 'gb_lon_kota'], luar2: ['us_newyork', 'us_nyc_kota'], neg: 'gb', neg2: 'us', biayaRp: 2500000 },
    { id: 'torshavn_edinburgh_fo_gb', nama: 'Kapal Ro-Ro Tórshavn (Faroe) ↔ Aberdeen/Edinburgh (Skotlandia)', luar: ['fo_torshavn', 'fo_fae_kota'], luar2: ['gb_edinburgh', 'gb_edi_kota'], neg: 'fo', neg2: 'gb', biayaRp: 950000 },
    { id: 'oresund_dk_se', nama: 'Jembatan Øresund Copenhagen (Denmark) ↔ Malmö/Stockholm (Swedia)', luar: ['dk_kopenhagen', 'dk_cph_kota'], luar2: ['se_stockholm', 'se_sto_kota'], neg: 'dk', neg2: 'se', biayaRp: 95000 },
    { id: 'puttgarden_rodby_de_dk', nama: 'Feri Puttgarden (Fehmarn Jerman) ↔ Rødbyhavn (Sjælland Denmark)', luar: ['de_fehmarn', 'de_feh_pulau'], luar2: ['dk_sjaelland', 'dk_sjl_lolland'], neg: 'de', neg2: 'dk', biayaRp: 185000 },
    { id: 'rostock_gedser_de_dk', nama: 'Feri Rostock (Jerman) ↔ Gedser (Sjælland Denmark)', luar: ['de_mecklenburg', 'de_mvu_kota'], luar2: ['dk_sjaelland', 'dk_sjl_lolland'], neg: 'de', neg2: 'dk', biayaRp: 210000 },
    { id: 'travemunde_trelleborg_de_se', nama: 'Feri TT-Line Travemünde (Lübeck Jerman) ↔ Trelleborg (Skåne Swedia)', luar: ['de_luebeck', 'de_lue_kota'], luar2: ['se_skane', 'se_ska_kota'], neg: 'de', neg2: 'se', biayaRp: 420000 },
    { id: 'rostock_trelleborg_de_se', nama: 'Feri Stena Line Rostock (Jerman) ↔ Trelleborg (Skåne Swedia)', luar: ['de_mecklenburg', 'de_mvu_kota'], luar2: ['se_skane', 'se_ska_kota'], neg: 'de', neg2: 'se', biayaRp: 380000 },
    { id: 'sassnitz_trelleborg_de_se', nama: 'Feri Königslinie Sassnitz (Rügen Jerman) ↔ Trelleborg (Skåne Swedia)', luar: ['de_rugen', 'de_rug_kota'], luar2: ['se_skane', 'se_ska_kota'], neg: 'de', neg2: 'se', biayaRp: 340000 },
    { id: 'kiel_gothenburg_de_se', nama: 'Feri Stena Line Kiel (Jerman) ↔ Gothenburg (Swedia)', luar: ['de_schleswig', 'de_sh_kota'], luar2: ['se_vastragotaland', 'se_goteborg_kota'], neg: 'de', neg2: 'se', biayaRp: 760000 },
    { id: 'kiel_oslo_de_no', nama: 'Feri Color Line Kiel (Jerman) ↔ Oslo (Norwegia)', luar: ['de_schleswig', 'de_sh_kota'], luar2: ['no_oslo', 'no_osl_kota'], neg: 'de', neg2: 'no', biayaRp: 1150000 },
    { id: 'oresund_cph_malmo_dk_se', nama: 'Jembatan & Feri Øresund Copenhagen/Helsingør (Denmark) ↔ Malmö/Helsingborg (Skåne Swedia)', luar: ['dk_kopenhagen', 'dk_cph_kota'], luar2: ['se_skane', 'se_ska_kota'], neg: 'dk', neg2: 'se', biayaRp: 165000 },
    { id: 'frederikshavn_gbg_dk_se', nama: 'Feri Kattegat Frederikshavn (Nordjylland Denmark) ↔ Gothenburg (Swedia)', luar: ['dk_nordjylland', 'dk_nor_skagen'], luar2: ['se_vastragotaland', 'se_goteborg_kota'], neg: 'dk', neg2: 'se', biayaRp: 360000 },
    { id: 'copenhagen_oslo_dk_no', nama: 'Feri DFDS Copenhagen (Denmark) ↔ Oslo (Norwegia)', luar: ['dk_kopenhagen', 'dk_cph_kota'], luar2: ['no_oslo', 'no_osl_kota'], neg: 'dk', neg2: 'no', biayaRp: 780000 },
    { id: 'hirtshals_larvik_dk_no', nama: 'Feri Skagerrak Hirtshals (Nordjylland Denmark) ↔ Larvik (Vestfold Norwegia)', luar: ['dk_nordjylland', 'dk_nor_skagen'], luar2: ['no_vestfold', 'no_ves_kota'], neg: 'dk', neg2: 'no', biayaRp: 420000 },
    { id: 'hirtshals_kristiansand_dk_no', nama: 'Feri Cepat Hirtshals (Nordjylland Denmark) ↔ Kristiansand (Agder Norwegia)', luar: ['dk_nordjylland', 'dk_nor_skagen'], luar2: ['no_agder', 'no_agd_kota'], neg: 'dk', neg2: 'no', biayaRp: 360000 },
    { id: 'hirtshals_seydisfjordur_dk_is', nama: 'Feri Smyril Line Hirtshals (Nordjylland Denmark) ↔ Seyðisfjörður (Austurland Islandia)', luar: ['dk_nordjylland', 'dk_nor_skagen'], luar2: ['is_austurland', 'is_aus_kota'], neg: 'dk', neg2: 'is', biayaRp: 1250000 },
    { id: 'torshavn_hirtshals_fo_dk', nama: 'Feri Smyril Line Norröna Tórshavn (Faroe) ↔ Hirtshals/Copenhagen (Denmark)', luar: ['fo_torshavn', 'fo_fae_kota'], luar2: ['dk_kopenhagen', 'dk_cph_kota'], neg: 'fo', neg2: 'dk', biayaRp: 1150000 },
    { id: 'svinesund_gbg_ost_se_no', nama: 'Svinesund E6 (Gothenburg Swedia) ↔ Fredrikstad/Sarpsborg (Østfold Norwegia)', luar: ['se_vastragotaland', 'se_goteborg_kota'], luar2: ['no_ostfold', 'no_ost_kota'], neg: 'se', neg2: 'no', biayaRp: 0 },
    { id: 'charlottenberg_se_no', nama: 'Charlottenberg RV61 (Värmland Swedia) ↔ Kongsvinger/Hamar (Innlandet Norwegia)', luar: ['se_varmland', 'se_var_kota'], luar2: ['no_innlandet', 'no_inn_kota'], neg: 'se', neg2: 'no', biayaRp: 0 },
    { id: 'storlien_se_no', nama: 'Storlien E14 (Jämtland Swedia) ↔ Trondheim (Trøndelag Norwegia)', luar: ['se_jamtland', 'se_jam_kota'], luar2: ['no_trondelag', 'no_tro_kota'], neg: 'se', neg2: 'no', biayaRp: 0 },
    { id: 'riksgransen_se_no', nama: 'Riksgränsen E10 (Kiruna/Norrbotten Swedia) ↔ Narvik (Nordland Norwegia)', luar: ['se_norrbotten', 'se_nbt_kota'], luar2: ['no_nordland', 'no_nor_kota'], neg: 'se', neg2: 'no', biayaRp: 0 },
    { id: 'haparanda_tornio_se_fi', nama: 'Haparanda E4 (Norrbotten Swedia) ↔ Tornio/Rovaniemi (Lappi Finlandia)', luar: ['se_norrbotten', 'se_nbt_kota'], luar2: ['fi_lappi', 'fi_lap_kota'], neg: 'se', neg2: 'fi', biayaRp: 0 },
    { id: 'kilpisjarvi_no_fi', nama: 'Skibotn E8 (Troms Norwegia) ↔ Kilpisjärvi/Rovaniemi (Lappi Finlandia)', luar: ['no_troms', 'no_tms_kota'], luar2: ['fi_lappi', 'fi_lap_utara'], neg: 'no', neg2: 'fi', biayaRp: 0 },
    { id: 'karasjok_utsjoki_no_fi', nama: 'Karasjok E75 (Finnmark Norwegia) ↔ Utsjoki/Inari (Lappi Finlandia)', luar: ['no_finnmark', 'no_fin_kota'], luar2: ['fi_lappi', 'fi_lap_utara'], neg: 'no', neg2: 'fi', biayaRp: 0 },
    { id: 'umea_vaasa_se_fi', nama: 'Feri Selat Kvarken Umeå (Västerbotten Swedia) ↔ Vaasa (Pohjanmaa Finlandia)', luar: ['se_vasterbotten', 'se_vbt_kota'], luar2: ['fi_pohjanmaa', 'fi_pj_kota'], neg: 'se', neg2: 'fi', biayaRp: 310000 },
    { id: 'stockholm_aland_se_fi', nama: 'Feri Laut Åland Stockholm (Swedia) ↔ Mariehamn (Ahvenanmaa Finlandia)', luar: ['se_stockholm', 'se_sto_kota'], luar2: ['fi_ahvenanmaa', 'fi_ald_kota'], neg: 'se', neg2: 'fi', biayaRp: 260000 },
    { id: 'stockholm_turku_se_fi', nama: 'Feri Laut Baltik Stockholm (Swedia) ↔ Turku (Varsinais-Suomi Finlandia)', luar: ['se_stockholm', 'se_sto_kota'], luar2: ['fi_varsinaissuomi', 'fi_tku_kota'], neg: 'se', neg2: 'fi', biayaRp: 420000 },
    { id: 'karlshamn_klaipeda_se_lt', nama: 'Feri Laut Baltik Karlshamn (Blekinge Swedia) ↔ Klaipėda (Lituania)', luar: ['se_blekinge', 'se_ble_kota'], luar2: ['lt_klaipeda', 'lt_klp_kota'], neg: 'se', neg2: 'lt', biayaRp: 540000 },
    { id: 'nynashamn_ventspils_se_lv', nama: 'Feri Laut Baltik Nynäshamn (Stockholm Swedia) ↔ Ventspils (Kurzeme Latvia)', luar: ['se_stockholm', 'se_sto_lan'], luar2: ['lv_kurzeme', 'lv_kur_ventspils'], neg: 'se', neg2: 'lv', biayaRp: 540000 },
    { id: 'tallinn_stockholm_ee_se', nama: 'Feri Malam Laut Baltik Tallinn (Estonia) ↔ Stockholm (Swedia)', luar: ['ee_tallinn', 'ee_tll_kota'], luar2: ['se_stockholm', 'se_sto_kota'], neg: 'ee', neg2: 'se', biayaRp: 560000 },
    { id: 'ru_no_no_finnmark_ru_murmansk', nama: 'Pos Storskog–Borisoglebsky (Kirkenes Norwegia ↔ Nikel–Murmansk Rusia)', luar: ['no_finnmark', 'no_fin_kota'], luar2: ['ru_murmansk', 'ru_mur_kota'], neg: 'no', neg2: 'ru', biayaRp: 0 },
    { id: 'ru_fi_fi_lappi_ru_murmansk', nama: 'Pos Salla–Kandalaksha (Lapland Finlandia ↔ Murmansk Rusia)', luar: ['fi_lappi', 'fi_lap_kota'], luar2: ['ru_murmansk', 'ru_mur_kota'], neg: 'fi', neg2: 'ru', biayaRp: 0 },
    { id: 'ru_fi_fi_kainuu_ru_karelia', nama: 'Pos Vartius–Lyutta (Kainuu Finlandia ↔ Kostomuksha–Karelia Rusia)', luar: ['fi_kainuu', 'fi_kai_kota'], luar2: ['ru_karelia', 'ru_krl_kota'], neg: 'fi', neg2: 'ru', biayaRp: 0 },
    { id: 'ru_fi_fi_pohjoiskarjala_ru_karelia', nama: 'Pos Niirala–Vyartsilya (Karelia Utara Finlandia ↔ Sortavala–Petrozavodsk Rusia)', luar: ['fi_pohjoiskarjala', 'fi_pkr_kota'], luar2: ['ru_karelia', 'ru_krl_kota'], neg: 'fi', neg2: 'ru', biayaRp: 0 },
    { id: 'ru_fi_fi_kymenlaakso_ru_leningrad', nama: 'Pos Vaalimaa–Torfyanovka E18 (Finlandia ↔ Vyborg–Leningrad Rusia)', luar: ['fi_kymenlaakso', 'fi_kym_kota'], luar2: ['ru_leningrad', 'ru_len_kota'], neg: 'fi', neg2: 'ru', biayaRp: 0 },
    { id: 'ru_ee_ee_idaviru_ru_leningrad', nama: 'Pos Narva–Ivangorod (Estonia ↔ Kingisepp–Leningrad Rusia)', luar: ['ee_idaviru', 'ee_ivr_kota'], luar2: ['ru_leningrad', 'ru_len_kota'], neg: 'ee', neg2: 'ru', biayaRp: 0 },
    { id: 'ru_ee_ee_voru_ru_pskov', nama: 'Pos Luhamaa–Shumilkino E77 (Estonia ↔ Pskov Rusia)', luar: ['ee_voru', 'ee_vor_kota'], luar2: ['ru_pskov', 'ru_psk_kota'], neg: 'ee', neg2: 'ru', biayaRp: 0 },
    { id: 'ru_lv_lv_latgale_ru_pskov', nama: 'Pos Terehova–Burachki E22 (Latgale Latvia ↔ Sebezh–Pskov Rusia)', luar: ['lv_latgale', 'lv_lat_kota'], luar2: ['ru_pskov', 'ru_psk_kota'], neg: 'lv', neg2: 'ru', biayaRp: 0 },
    { id: 'ru_lt_lt_klaipeda_ru_kaliningrad', nama: 'Pos Panemunė–Sovetsk / Curonian Spit (Lituania ↔ Kaliningrad Rusia)', luar: ['lt_klaipeda', 'lt_klp_kota'], luar2: ['ru_kaliningrad', 'ru_kgd_kota'], neg: 'lt', neg2: 'ru', biayaRp: 0 },
    { id: 'ru_lt_lt_marijampole_ru_kaliningrad', nama: 'Pos Kybartai–Chernyshevskoye E28 (Lituania ↔ Kaliningrad Rusia)', luar: ['lt_marijampole', 'lt_mar_kota'], luar2: ['ru_kaliningrad', 'ru_kgd_kota'], neg: 'lt', neg2: 'ru', biayaRp: 0 },
    { id: 'ru_pl_pl_warminsko_ru_kaliningrad', nama: 'Pos Bezledy–Bagrationovsk (Polandia ↔ Kaliningrad Rusia)', luar: ['pl_warminsko', 'pl_ols_kota'], luar2: ['ru_kaliningrad', 'ru_kgd_kota'], neg: 'pl', neg2: 'ru', biayaRp: 0 },
    { id: 'ru_by_by_minsk_ru_smolensk', nama: 'M1 / E30 Belarus Highway (Minsk–Orsha–Smolensk Rusia)', luar: ['by_minsk', 'by_msq_kota'], luar2: ['ru_smolensk', 'ru_smo_kota'], neg: 'by', neg2: 'ru', biayaRp: 0 },
    { id: 'ru_by_by_vitebsk_ru_smolensk', nama: 'R21 / M1 Vitebsk (Belarus) ↔ Smolensk (Rusia)', luar: ['by_vitebsk', 'by_vit_kota'], luar2: ['ru_smolensk', 'ru_smo_kota'], neg: 'by', neg2: 'ru', biayaRp: 0 },
    { id: 'ru_by_by_mogilev_ru_smolensk', nama: 'P96 / A130 Mogilev (Belarus) ↔ Roslavl–Smolensk (Rusia)', luar: ['by_mogilev', 'by_mog_kota'], luar2: ['ru_smolensk', 'ru_smo_kota'], neg: 'by', neg2: 'ru', biayaRp: 0 },
    { id: 'ru_by_by_gomel_ru_bryansk', nama: 'M10 / A240 Gomel (Belarus) ↔ Klintsy–Bryansk (Rusia)', luar: ['by_gomel', 'by_gomel_timur'], luar2: ['ru_bryansk', 'ru_bry_kota'], neg: 'by', neg2: 'ru', biayaRp: 0 },
    { id: 'ru_ua_ua_chernihiv_ru_bryansk', nama: 'Pos Senkivka–Novi Yurkovychi (Chernihiv Ukraina ↔ Bryansk Rusia)', luar: ['ua_chernihiv', 'ua_chg_kota'], luar2: ['ru_bryansk', 'ru_bry_kota'], neg: 'ua', neg2: 'ru', biayaRp: 0 },
    { id: 'ru_ua_ua_sumy_ru_kursk', nama: 'Pos Yunakivka–Sudzha (Sumy Ukraina ↔ Kursk Rusia)', luar: ['ua_sumy', 'ua_sum_kota'], luar2: ['ru_kursk', 'ru_kur_kota'], neg: 'ua', neg2: 'ru', biayaRp: 0 },
    { id: 'ru_ua_ua_kharkiv_ru_belgorod', nama: 'Pos Goptivka–Nekhoteyevka M2 (Kharkiv Ukraina ↔ Belgorod Rusia)', luar: ['ua_kharkiv', 'ua_kha_kota'], luar2: ['ru_belgorod', 'ru_bel_kota'], neg: 'ua', neg2: 'ru', biayaRp: 0 },
    { id: 'ru_ua_ua_luhansk_ru_voronezh', nama: 'Pos Milove–Chertkovo (Luhansk Ukraina ↔ Voronezh Rusia)', luar: ['ua_luhansk', 'ua_luh_kota'], luar2: ['ru_voronezh', 'ru_vor_kota'], neg: 'ua', neg2: 'ru', biayaRp: 0 },
    { id: 'ru_ua_ua_donetsk_ru_rostov', nama: 'Pos Uspenka–Matveyev Kurgan (Donetsk Ukraina ↔ Taganrog–Rostov Rusia)', luar: ['ua_donetsk', 'ua_don_kota'], luar2: ['ru_rostov', 'ru_ros_kota'], neg: 'ua', neg2: 'ru', biayaRp: 0 },
    { id: 'ru_ua_ua_crimea_ru_krasnodar', nama: 'Jembatan Selat Kerch A290 (Krimea ↔ Taman–Krasnodar Rusia)', luar: ['ua_crimea', 'ua_cri_kota'], luar2: ['ru_krasnodar', 'ru_kaukasus_selatan'], neg: 'ua', neg2: 'ru', biayaRp: 0 },
    { id: 'ru_ge_ge_abkhazia_ru_krasnodar', nama: 'Pos Psou–Adler E97 (Abkhazia Georgia ↔ Sochi–Krasnodar Rusia)', luar: ['ge_abkhazia', 'ge_abk_kota'], luar2: ['ru_krasnodar', 'ru_kaukasus_selatan'], neg: 'ge', neg2: 'ru', biayaRp: 0 },
    { id: 'ru_ge_ge_mtskheta_ru_ossetia', nama: 'Georgian Military Highway (Kazbegi/Dariali ↔ Verkhny Lars–Vladikavkaz Rusia)', luar: ['ge_mtskheta', 'ge_mts_kota'], luar2: ['ru_ossetia', 'ru_oss_kota'], neg: 'ge', neg2: 'ru', biayaRp: 0 },
    { id: 'ru_az_az_quba_ru_dagestan', nama: 'Pos Samur–Yarag-Kazmalyar (Quba Azerbaijan ↔ Derbent–Makhachkala Rusia)', luar: ['az_quba', 'az_qub_kota'], luar2: ['ru_dagestan', 'ru_dag_kota'], neg: 'az', neg2: 'ru', biayaRp: 0 },
    { id: 'ru_kz_kz_atyrau_ru_astrakhan', nama: 'Pos Kurmangazy–Krasny Yar A340 (Atyrau Kazakhstan ↔ Astrakhan Rusia)', luar: ['kz_atyrau', 'kz_aty_kota'], luar2: ['ru_astrakhan', 'ru_ast_kota'], neg: 'kz', neg2: 'ru', biayaRp: 0 },
    { id: 'ru_kz_kz_westkz_ru_volgograd', nama: 'Pos Zhanybek–Pallasovka (Kazakhstan Barat ↔ Volgograd Rusia)', luar: ['kz_westkz', 'kz_wkz_kota'], luar2: ['ru_volgograd', 'ru_vgg_kota'], neg: 'kz', neg2: 'ru', biayaRp: 0 },
    { id: 'ru_kz_kz_westkz_ru_saratov', nama: 'Pos Taskala–Ozinki A298 (Uralsk Kazakhstan ↔ Saratov Rusia)', luar: ['kz_westkz', 'kz_wkz_kota'], luar2: ['ru_saratov', 'ru_sar_kota'], neg: 'kz', neg2: 'ru', biayaRp: 0 },
    { id: 'ru_kz_kz_aktobe_ru_orenburg', nama: 'Pos Zhaisan–Sagarchin R239 (Aktobe Kazakhstan ↔ Orenburg Rusia)', luar: ['kz_aktobe', 'kz_akt_kota'], luar2: ['ru_orenburg', 'ru_ore_kota'], neg: 'kz', neg2: 'ru', biayaRp: 0 },
    { id: 'ru_kz_kz_kostanay_ru_chelyabinsk', nama: 'Pos Kaerak–Troitsk A310 (Kostanay Kazakhstan ↔ Chelyabinsk Rusia)', luar: ['kz_kostanay', 'kz_kst_kota'], luar2: ['ru_chelyabinsk', 'ru_chl_kota'], neg: 'kz', neg2: 'ru', biayaRp: 0 },
    { id: 'ru_kz_kz_petropavl_ru_kurgan', nama: 'Pos Zhana Zhol–Petukhovo R254 (Petropavl Kazakhstan ↔ Kurgan Rusia)', luar: ['kz_petropavl', 'kz_ptr_kota'], luar2: ['ru_kurgan', 'ru_kgn_kota'], neg: 'kz', neg2: 'ru', biayaRp: 0 },
    { id: 'ru_kz_kz_petropavl_ru_omsk', nama: 'Pos Karakoga–Isilkul R254 (Petropavl Kazakhstan ↔ Omsk Rusia)', luar: ['kz_petropavl', 'kz_ptr_kota'], luar2: ['ru_omsk', 'ru_oms_kota'], neg: 'kz', neg2: 'ru', biayaRp: 0 },
    { id: 'ru_kz_kz_pavlodar_ru_omsk', nama: 'Pos Urlyutobe–Cherlak A320 (Pavlodar Kazakhstan ↔ Omsk Rusia)', luar: ['kz_pavlodar', 'kz_pvl_kota'], luar2: ['ru_omsk', 'ru_oms_kota'], neg: 'kz', neg2: 'ru', biayaRp: 0 },
    { id: 'ru_kz_kz_abai_ru_altai_krai', nama: 'Pos Aul–Veseloyarsk A322 (Semey Kazakhstan ↔ Rubtsovsk–Barnaul Rusia)', luar: ['kz_abai', 'kz_aba_kota'], luar2: ['ru_altai_krai', 'ru_alk_kota'], neg: 'kz', neg2: 'ru', biayaRp: 0 },
    { id: 'ru_kz_kz_oskemen_ru_altai_rep', nama: 'Pos Ust-Kamenogorsk–Ridder (Kazakhstan Timur ↔ Altai Rusia)', luar: ['kz_oskemen', 'kz_osk_kota'], luar2: ['ru_altai_rep', 'ru_alr_kota'], neg: 'kz', neg2: 'ru', biayaRp: 0 },
    { id: 'ru_mn_mn_bayanulgii_ru_altai_rep', nama: 'Pos Tsagaannuur–Tashanta R256 (Mongolia Barat ↔ Altai Rusia)', luar: ['mn_bayanulgii', 'mn_byl_kota'], luar2: ['ru_altai_rep', 'ru_alr_kota'], neg: 'mn', neg2: 'ru', biayaRp: 0 },
    { id: 'ru_mn_mn_uvs_ru_tuva', nama: 'Pos Borshoo–Khandagayty (Uvs Mongolia ↔ Kyzyl Tuva Rusia)', luar: ['mn_uvs', 'mn_uvs_kota'], luar2: ['ru_tuva', 'ru_tuv_kota'], neg: 'mn', neg2: 'ru', biayaRp: 0 },
    { id: 'ru_mn_mn_selenge_ru_buryatia', nama: 'Pos Altanbulag–Kyakhta A340 (Selenge Mongolia ↔ Ulan-Ude Buryatia Rusia)', luar: ['mn_selenge', 'mn_sel_kota'], luar2: ['ru_buryatia', 'ru_bur_kota'], neg: 'mn', neg2: 'ru', biayaRp: 0 },
    { id: 'ru_mn_mn_dornod_ru_zabaykalsky', nama: 'Pos Ereentsav–Solovyevsk (Dornod Mongolia ↔ Zabaykalsky Rusia)', luar: ['mn_dornod', 'mn_drn_kota'], luar2: ['ru_zabaykalsky', 'ru_zab_kota'], neg: 'mn', neg2: 'ru', biayaRp: 0 },
    { id: 'ru_cn_cn_neimenggu_ru_zabaykalsky', nama: 'Pos Manzhouli–Zabaykalsk A350 (Inner Mongolia Tiongkok ↔ Chita Rusia)', luar: ['cn_neimenggu', 'cn_nm_kota'], luar2: ['ru_zabaykalsky', 'ru_zab_kota'], neg: 'cn', neg2: 'ru', biayaRp: 0 },
    { id: 'ru_cn_cn_heilongjiang_ru_amur', nama: 'Jembatan Amur Heihe–Blagoveshchensk (Heilongjiang Tiongkok ↔ Amur Rusia)', luar: ['cn_heilongjiang', 'cn_hl_kota'], luar2: ['ru_amur', 'ru_amu_kota'], neg: 'cn', neg2: 'ru', biayaRp: 0 },
    { id: 'ru_cn_cn_heilongjiang_ru_jewish', nama: 'Jembatan Tongjiang–Nizhneleninskoye (Heilongjiang Tiongkok ↔ Birobidzhan Rusia)', luar: ['cn_heilongjiang', 'cn_hl_kota'], luar2: ['ru_jewish', 'ru_jew_kota'], neg: 'cn', neg2: 'ru', biayaRp: 0 },
    { id: 'ru_cn_cn_heilongjiang_ru_primorsky', nama: 'Pos Suifenhe–Pogranichny (Harbin Tiongkok ↔ Vladivostok Rusia)', luar: ['cn_heilongjiang', 'cn_hl_kota'], luar2: ['ru_primorsky', 'ru_vladivostok_pasifik'], neg: 'cn', neg2: 'ru', biayaRp: 0 },
    { id: 'ru_kp_kp_rason_ru_primorsky', nama: 'Jembatan Persahabatan Tumangang–Khasan (Rason Korut ↔ Vladivostok Rusia)', luar: ['kp_rason', 'kp_rsn_kota'], luar2: ['ru_primorsky', 'ru_vladivostok_pasifik'], neg: 'kp', neg2: 'ru', biayaRp: 0 },
    { id: 'ru_jp_ru_sakhalin_jp_hokkaido', nama: 'Feri Selat La Pérouse Korsakov (Sakhalin Rusia) ↔ Wakkanai (Hokkaido Jepang)', luar: ['ru_sakhalin', 'ru_sak_kota'], luar2: ['jp_hokkaido', 'jp_hkd_sapporo'], neg: 'ru', neg2: 'jp', biayaRp: 435000 },
    { id: 'ru_us_ru_chukotka_us_alaska', nama: 'Kapal Ro-Ro Laut Bering Provideniya/Anadyr (Chukotka Rusia) ↔ Anchorage (Alaska AS)', luar: ['ru_chukotka', 'ru_chu2_kota'], luar2: ['us_alaska', 'us_anc_kota'], neg: 'ru', neg2: 'us', biayaRp: 1875000 },
    { id: 'tromso_svalbard_no_sj', nama: 'Kapal Arktik Tromsø (Norwegia) ↔ Longyearbyen (Svalbard)', luar: ['sj_longyearbyen', 'sj_lyr_kota'], luar2: ['no_troms', 'no_tms_kota'], neg: 'sj', neg2: 'no', biayaRp: 1200000 },
    { id: 'honningsvag_svalbard_no_sj', nama: 'Kapal Ro-Ro Honningsvåg/Finnmark (Norwegia) ↔ Longyearbyen (Svalbard)', luar: ['sj_longyearbyen', 'sj_lyr_kota'], luar2: ['no_finnmark', 'no_fin_kota'], neg: 'sj', neg2: 'no', biayaRp: 1150000 },
    { id: 'svinesund_se_no', nama: 'Svinesund (Swedia) ↔ Oslo (Norwegia)', luar: ['se_stockholm', 'se_sto_kota'], luar2: ['no_oslo', 'no_osl_kota'], neg: 'se', neg2: 'no', biayaRp: 0 },
    { id: 'stockholm_helsinki', nama: 'Feri Laut Baltik Stockholm (Swedia) ↔ Helsinki (Finlandia)', luar: ['se_stockholm', 'se_sto_kota'], luar2: ['fi_helsinki', 'fi_hel_kota'], neg: 'se', neg2: 'fi', biayaRp: 380000 },
    { id: 'hirtshals_iceland', nama: 'Feri Hirtshals (Denmark) ↔ Seyðisfjörður/Reykjavik (Islandia)', luar: ['dk_kopenhagen', 'dk_cph_kota'], luar2: ['is_reykjavik', 'is_rek_kota'], neg: 'dk', neg2: 'is', biayaRp: 1250000 },
    { id: 'suwalki_pl_lt', nama: 'Budzisko/Suwałki S61 (Polandia) ↔ Kalvarija/Marijampolė (Lituania)', luar: ['pl_podlaskie', 'pl_bia_kota'], luar2: ['lt_marijampole', 'lt_mar_kota'], neg: 'pl', neg2: 'lt', biayaRp: 0 },
    { id: 'lazdijai_pl_lt', nama: 'Augustów/Ogrodniki (Polandia) ↔ Lazdijai/Alytus (Lituania)', luar: ['pl_podlaskie', 'pl_bia_kota'], luar2: ['lt_alytus', 'lt_aly_kota'], neg: 'pl', neg2: 'lt', biayaRp: 0 },
    { id: 'bauska_lt_lv', nama: 'Panevėžys (Lituania) ↔ Riga (Latvia)', luar: ['lt_vilnius', 'lt_vno_kota'], luar2: ['lv_riga', 'lv_rix_kota'], neg: 'lt', neg2: 'lv', biayaRp: 0 },
    { id: 'parnu_lv_ee', nama: 'Riga (Latvia) ↔ Tallinn (Estonia)', luar: ['lv_riga', 'lv_rix_kota'], luar2: ['ee_tallinn', 'ee_tll_kota'], neg: 'lv', neg2: 'ee', biayaRp: 0 },
    { id: 'tallinn_helsinki', nama: 'Feri Teluk Finlandia Tallinn (Estonia) ↔ Helsinki (Finlandia)', luar: ['ee_tallinn', 'ee_tll_kota'], luar2: ['fi_helsinki', 'fi_hel_kota'], neg: 'ee', neg2: 'fi', biayaRp: 220000 },
    { id: 'kiel_klaipeda_de_lt', nama: 'Feri DFDS Kiel (Jerman) ↔ Klaipėda (Lituania)', luar: ['de_schleswig', 'de_sh_kota'], luar2: ['lt_klaipeda', 'lt_klp_kota'], neg: 'de', neg2: 'lt', biayaRp: 890000 },
    { id: 'palanga_liepaja_lt_lv', nama: 'Palanga A11 (Klaipėda Lituania) ↔ Liepāja P113 (Kurzeme Latvia)', luar: ['lt_klaipeda', 'lt_klp_kota'], luar2: ['lv_kurzeme', 'lv_kur_kota'], neg: 'lt', neg2: 'lv', biayaRp: 0 },
    { id: 'joniskis_jelgava_lt_lv', nama: 'Joniškis A12 (Šiauliai Lituania) ↔ Jelgava A8 (Zemgale Latvia)', luar: ['lt_siauliai', 'lt_sia_kota'], luar2: ['lv_zemgale', 'lv_zem_kota'], neg: 'lt', neg2: 'lv', biayaRp: 0 },
    { id: 'pasvalys_bauska_lt_lv', nama: 'Pasvalys E67 (Panevėžys Lituania) ↔ Bauska (Zemgale Latvia)', luar: ['lt_panevezys', 'lt_pan_kota'], luar2: ['lv_zemgale', 'lv_zem_kota'], neg: 'lt', neg2: 'lv', biayaRp: 0 },
    { id: 'zarasai_daugavpils_lt_lv', nama: 'Zarasai A6 (Utena Lituania) ↔ Daugavpils (Latgale Latvia)', luar: ['lt_utena', 'lt_ute_kota'], luar2: ['lv_latgale', 'lv_lat_kota'], neg: 'lt', neg2: 'lv', biayaRp: 0 },
    { id: 'medininkai_lt_by', nama: 'Medininkai (Vilnius Lituania) ↔ Minsk (Belarus)', luar: ['lt_vilnius', 'lt_vno_kota'], luar2: ['by_minsk', 'by_msq_kota'], neg: 'lt', neg2: 'by', biayaRp: 0 },
    { id: 'ainazi_ikla_lv_ee', nama: 'Ainaži E67 (Riga Latvia) ↔ Ikla/Pärnu (Estonia)', luar: ['lv_riga', 'lv_rix_kota'], luar2: ['ee_parnu', 'ee_par_kota'], neg: 'lv', neg2: 'ee', biayaRp: 0 },
    { id: 'valka_valga_lv_ee', nama: 'Valka A3 (Vidzeme Latvia) ↔ Valga (Estonia)', luar: ['lv_vidzeme', 'lv_vid_austrumi'], luar2: ['ee_valga', 'ee_val_kota'], neg: 'lv', neg2: 'ee', biayaRp: 0 },
    { id: 'veclaicene_luhamaa_lv_ee', nama: 'Veclaicene E77 (Vidzeme Latvia) ↔ Luhamaa/Võru (Estonia)', luar: ['lv_vidzeme', 'lv_vid_austrumi'], luar2: ['ee_voru', 'ee_vor_kota'], neg: 'lv', neg2: 'ee', biayaRp: 0 },
    { id: 'reykjavik_montreal_is_ca', nama: 'Kapal Ro-Ro Reykjavík (Islandia) ↔ Halifax/Montreal (Kanada)', luar: ['is_reykjavik', 'is_rek_kota'], luar2: ['ca_montreal', 'ca_yul_kota'], neg: 'is', neg2: 'ca', biayaRp: 2400000 },
    { id: 'torshavn_seydisfjordur_fo_is', nama: 'Feri Smyril Line Tórshavn (Faroe) ↔ Seyðisfjörður/Reykjavík (Islandia)', luar: ['fo_torshavn', 'fo_fae_kota'], luar2: ['is_reykjavik', 'is_rek_kota'], neg: 'fo', neg2: 'is', biayaRp: 920000 },
    { id: 'nuuk_reykjavik_gl_is', nama: 'Kapal Ro-Ro Nuuk (Greenland) ↔ Reykjavík (Islandia)', luar: ['gl_nuuk', 'gl_goh_kota'], luar2: ['is_reykjavik', 'is_rek_kota'], neg: 'gl', neg2: 'is', biayaRp: 1450000 },
    { id: 'krakovets_pl_ua', nama: 'Korczowa A4 (Podkarpackie Polandia) ↔ Krakovets/Lviv (Ukraina)', luar: ['pl_podkarpackie', 'pl_rze_kota'], luar2: ['ua_lviv', 'ua_lviv_barat'], neg: 'pl', neg2: 'ua', biayaRp: 0 },
    { id: 'dorohusk_pl_ua', nama: 'Dorohusk DK12 (Lubelskie Polandia) ↔ Yahodyn/Kovel/Lutsk (Ukraina)', luar: ['pl_lubelskie', 'pl_lbl_kota'], luar2: ['ua_volyn', 'ua_vol_kota'], neg: 'pl', neg2: 'ua', biayaRp: 0 },
    { id: 'zahony_chop_hu_ua', nama: 'Záhony E573 (Szabolcs Hungaria) ↔ Chop/Uzhhorod (Ukraina)', luar: ['hu_szabolcs', 'hu_sza_kota'], luar2: ['ua_zakarpattia', 'ua_zak_kota'], neg: 'hu', neg2: 'ua', biayaRp: 0 },
    { id: 'halmeu_dyakove_ro_ua', nama: 'Halmeu E58 (Satu Mare Rumania) ↔ Dyakove/Mukachevo (Ukraina)', luar: ['ro_satumare', 'ro_sat_kota'], luar2: ['ua_zakarpattia', 'ua_zak_kota'], neg: 'ro', neg2: 'ua', biayaRp: 0 },
    { id: 'isaccea_orlivka_ro_ua', nama: 'Feri Danube Isaccea (Tulcea Rumania) ↔ Orlivka/Izmail/Odesa (Ukraina)', luar: ['ro_tulcea', 'ro_tlc_kota'], luar2: ['ua_odesa', 'ua_odesa_selatan'], neg: 'ro', neg2: 'ua', biayaRp: 120000 },
    { id: 'albita_ro_md', nama: 'Albița E581 (Vaslui Rumania) ↔ Leușeni/Chișinău (Moldova)', luar: ['ro_vaslui', 'ro_vas_kota'], luar2: ['md_chisinau', 'md_kiv_kota'], neg: 'ro', neg2: 'md', biayaRp: 0 },
    { id: 'sculeni_ro_md', nama: 'Sculeni (Iași Rumania) ↔ Ungheni (Moldova)', luar: ['ro_iasi', 'ro_ias_kota'], luar2: ['md_ungheni', 'md_ung_kota'], neg: 'ro', neg2: 'md', biayaRp: 0 },
    { id: 'giurgiulesti_ro_md', nama: 'Galați E87 (Rumania) ↔ Giurgiulești/Cahul (Moldova)', luar: ['ro_galati', 'ro_gal_kota'], luar2: ['md_cahul', 'md_cahul_selatan'], neg: 'ro', neg2: 'md', biayaRp: 0 },
    { id: 'stanca_costesti_ro_md', nama: 'Stânca-Costești (Botoșani Rumania) ↔ Edineț (Moldova)', luar: ['ro_botosani', 'ro_bot_kota'], luar2: ['md_edinet', 'md_edi_kota'], neg: 'ro', neg2: 'md', biayaRp: 0 },
    { id: 'criva_mamalyga_md_ua', nama: 'Criva M14 (Edineț Moldova) ↔ Mamalyga/Chernivtsi (Ukraina)', luar: ['md_edinet', 'md_edi_kota'], luar2: ['ua_chernivtsi', 'ua_chr_kota'], neg: 'md', neg2: 'ua', biayaRp: 0 },
    { id: 'soroca_yampil_md_ua', nama: 'Soroca (Moldova) ↔ Yampil/Mohyliv-Podilskyi/Vinnytsia (Ukraina)', luar: ['md_soroca', 'md_sor_kota'], luar2: ['ua_vinnytsia', 'ua_vin_kota'], neg: 'md', neg2: 'ua', biayaRp: 0 },
    { id: 'palanca_md_ua', nama: 'Palanca M15 (Căușeni Moldova) ↔ Mayaky/Odesa (Ukraina)', luar: ['md_causeni', 'md_cau_kota'], luar2: ['ua_odesa', 'ua_odesa_selatan'], neg: 'md', neg2: 'ua', biayaRp: 0 },
    { id: 'terespol_pl_by', nama: 'Terespol DK2 (Lubelskie Polandia) ↔ Brest (Belarus)', luar: ['pl_lubelskie', 'pl_lbl_kota'], luar2: ['by_brest', 'by_brest_barat'], neg: 'pl', neg2: 'by', biayaRp: 0 },
    { id: 'kuznica_pl_by', nama: 'Kuźnica/Bruzgi (Podlaskie Polandia) ↔ Grodno (Belarus)', luar: ['pl_podlaskie', 'pl_bia_kota'], luar2: ['by_grodno', 'by_gro_kota'], neg: 'pl', neg2: 'by', biayaRp: 0 },
    { id: 'raigardas_lt_by', nama: 'Raigardas (Vilnius Lituania) ↔ Privalka/Grodno (Belarus)', luar: ['lt_vilnius', 'lt_vno_kota'], luar2: ['by_grodno', 'by_gro_kota'], neg: 'lt', neg2: 'by', biayaRp: 0 },
    { id: 'paternieki_lv_by', nama: 'Pāternieki (Latgale Latvia) ↔ Grigorovshchina/Vitebsk (Belarus)', luar: ['lv_latgale', 'lv_lat_kota'], luar2: ['by_vitebsk', 'by_vit_kota'], neg: 'lv', neg2: 'by', biayaRp: 0 },
    { id: 'novayahuta_by_ua', nama: 'Novaya Huta E95 (Gomel Belarus) ↔ Novi Yarylovychi/Chernihiv (Ukraina)', luar: ['by_gomel', 'by_gomel_timur'], luar2: ['ua_chernihiv', 'ua_chg_kota'], neg: 'by', neg2: 'ua', biayaRp: 0 },
    { id: 'mokrany_by_ua', nama: 'Mokrany E85 (Brest Belarus) ↔ Domanove/Kovel/Lutsk (Ukraina)', luar: ['by_brest', 'by_brest_barat'], luar2: ['ua_volyn', 'ua_vol_kota'], neg: 'by', neg2: 'ua', biayaRp: 0 },
  ];

  function siapkan(S) {
    if (!S) return null;
    if (!S.ln) S.ln = { neg: 'id', masuk: -1, batas: -1, ban: {}, bankLn: {} };
    if (!S.ln.ban) S.ln.ban = {};
    if (!S.ln.bankLn) S.ln.bankLn = {};
    KODE_LN.forEach(function (k) { if (typeof S.ln.ban[k] !== 'number') S.ln.ban[k] = -1; });
    setAksesLn(S.ln.neg);
    return S.ln;
  }
  function negaraKab(kabId) {
    var m = String(kabId || '').match(/^(my|bn|tl|th|mm|la|kh|vn|ph|bd|in|pk|ir|iq|kw|jo|sa|ae|qa|bh|om|ye|cn|hk|mo|tw|kr|jp|kz|kg|uz|tm|tj|af|np|bt|lk|mv|sy|lb|ps|az|ge|am|mn|kp|cx|cc|tr|cy|gr|bg|ro|rs|mk|al|me|ba|hr|si|hu|at|cz|sk|pl|de|ch|li|it|va|sm|mt|nl|be|lu|fr|mc|ad|es|pt|gb|ie|dk|se|no|fi|is|lt|lv|ee|ua|md|by|ru|sg|eg|ma|dz|tn|ly|sd|mr|ng|gh|ci|sn|ml|bf|ne|gn|gw|sl|lr|tg|bj|gm|cv|ke|tz|ug|et|rw|bi|so|dj|er|ss|mg|mu|km|sc|mw|mz|zm|zw|cd|cg|cm|ga|gq|td|cf|st|ao|za|na|bw|sz|ls|us|ca|mx|gt|bz|sv|hn|ni|cr|pa|cu|jm|ht|do|bs|tt|bb|lc|vc|gd|ag|dm|kn|co|ve|gy|sr|ec|pe|br|bo|py|cl|ar|uy|au|nz|pg|fj|sb|vu|nc|ws|to|tv|pf|ck|nu|as|pw|fm|mh|ki|nr|gu|mp|il|xk|fo|gi|sj|gl|bm|pr|ky|aw|cw|gp|gf|fk|re|eh|aq)_/);
    return m ? m[1] : 'id';
  }
  function punyaPaspor(S) {
    var R = g.KK_REAL && g.KK_REAL.siapkan ? g.KK_REAL.siapkan(S) : null;
    if (R && R.paspor && R.paspor.punya) return true;
    if (R && R.pasporAsing && R.pasporAsing.punya) return true;
    if (g.KK_VISA && g.KK_VISA.isWargaAsing && g.KK_VISA.isWargaAsing(S)) return true;
    return false;
  }
  function lokSekarang(S) { return (g.KK_OJEK && g.KK_OJEK.lokasiSekarang) ? g.KK_OJEK.lokasiSekarang(S) : null; }
  function diLN(S) { var l = S && S.ln; return !!(l && l.neg && l.neg !== 'id'); }
  function mataAktif(S) { var i = infoMataUang(S); return i && i.mata !== 'IDR' ? i.mata : null; }
  function negaraAktif(S) {
    if (!S) return 'id';
    if (S.travel && S.travel.aktif) {
      var kTr = (S.travel.trip && S.travel.trip.ruas && S.travel.trip.simpul && S.travel.trip.simpul[S.travel.trip.idx]) || S.travel.di;
      return negaraKab(kTr) || 'id';
    }
    if (S.ojek && S.ojek.online && S.ojek.lokasi && S.ojek.lokasi.kabId) {
      return negaraKab(S.ojek.lokasi.kabId) || 'id';
    }
    /* P702: Saat berada di luar rumah (!=='kos'), selalu percayai kota fisik aktual kabDi(S) termasuk 'id' — jangan pernah jatuh balik ke domisili Eropa! */
    if (S.diri && S.diri.posisi !== 'kos' && g.KK_DIRI && g.KK_DIRI.kabDi) {
      var kDr = g.KK_DIRI.kabDi(S);
      if (kDr) return negaraKab(kDr) || 'id';
    }
    if (S.sg && S.sg.diSG) return 'sg';
    if (S.ln && S.ln.neg && S.ln.neg !== 'id') return S.ln.neg;
    if (S.kunjunganIstriLn && S.kunjunganIstriLn.negaraId && S.kunjunganIstriLn.negaraId !== 'id') return S.kunjunganIstriLn.negaraId;
    var kRum = S.kota || (S.rumah && S.rumah.wilayah && S.rumah.wilayah.kabId);
    if (kRum) {
      var nRum = negaraKab(kRum);
      if (nRum && nRum !== 'id') return nRum;
    }
    return 'id';
  }
  var NAMA_NEGARA_ID = {
    id: 'Indonesia', sg: 'Singapura', my: 'Malaysia', bn: 'Brunei Darussalam', tl: 'Timor-Leste',
    th: 'Thailand', mm: 'Myanmar', bd: 'Bangladesh', 'in': 'India',
    ph: 'Filipina', cn: 'Tiongkok', hk: 'Hong Kong', mo: 'Makau', tw: 'Taiwan', kr: 'Korea Selatan', jp: 'Jepang', kz: 'Kazakhstan', kg: 'Kirgizstan', uz: 'Uzbekistan', tm: 'Turkmenistan', tj: 'Tajikistan', af: 'Afghanistan', np: 'Nepal', bt: 'Bhutan', lk: 'Sri Lanka', mv: 'Maladewa', sy: 'Suriah', lb: 'Lebanon', ps: 'Palestina', az: 'Azerbaijan', ge: 'Georgia', am: 'Armenia', mn: 'Mongolia', kp: 'Korea Utara', cx: 'Pulau Christmas', cc: 'Kepulauan Cocos (Keeling)', au: 'Australia',
    ae: 'Uni Emirat Arab', qa: 'Qatar', bh: 'Bahrain', om: 'Oman', ye: 'Yaman', tr: 'Turki', cy: 'Siprus', gr: 'Yunani', bg: 'Bulgaria', ro: 'Rumania', rs: 'Serbia', mk: 'Makedonia Utara', al: 'Albania', me: 'Montenegro', ba: 'Bosnia & Herzegovina', hr: 'Kroasia', si: 'Slovenia', ru: 'Rusia', hu: 'Hungaria', at: 'Austria', cz: 'Ceko', sk: 'Slovakia', pl: 'Polandia', de: 'Jerman', ch: 'Swiss', li: 'Liechtenstein', it: 'Italia', va: 'Vatikan', sm: 'San Marino', mt: 'Malta',
    es: 'Spanyol', nl: 'Belanda', be: 'Belgia', lu: 'Luksemburg', fr: 'Prancis', mc: 'Monako', ad: 'Andorra', pt: 'Portugal', gb: 'Inggris', ie: 'Irlandia', dk: 'Denmark', se: 'Swedia', no: 'Norwegia', fi: 'Finlandia', is: 'Islandia', lt: 'Lituania', lv: 'Latvia', ee: 'Estonia', ua: 'Ukraina', md: 'Moldova', by: 'Belarus', ca: 'Kanada', us: 'Amerika Serikat', br: 'Brasil', co: 'Kolombia',
    pk: 'Pakistan', ir: 'Iran', iq: 'Irak', kw: 'Kuwait', jo: 'Yordania', sa: 'Arab Saudi',
    la: 'Laos', kh: 'Kamboja', vn: 'Vietnam',
    eg: 'Mesir', ma: 'Maroko', dz: 'Aljazair', tn: 'Tunisia', ly: 'Libya', sd: 'Sudan', mr: 'Mauritania',
    ng: 'Nigeria', gh: 'Ghana', ci: 'Pantai Gading', sn: 'Senegal', ml: 'Mali', bf: 'Burkina Faso', ne: 'Niger', gn: 'Guinea', gw: 'Guinea-Bissau', sl: 'Sierra Leone', lr: 'Liberia', tg: 'Togo', bj: 'Benin', gm: 'Gambia', cv: 'Tanjung Verde',
    ke: 'Kenya', tz: 'Tanzania', ug: 'Uganda', et: 'Ethiopia', rw: 'Rwanda', bi: 'Burundi', so: 'Somalia', dj: 'Djibouti', er: 'Eritrea', ss: 'Sudan Selatan', mg: 'Madagaskar', mu: 'Mauritius', km: 'Komoro', sc: 'Seychelles', mw: 'Malawi', mz: 'Mozambik', zm: 'Zambia', zw: 'Zimbabwe',
    cd: 'RD Kongo', cg: 'Republik Kongo', cm: 'Kamerun', ga: 'Gabon', gq: 'Guinea Khatulistiwa', td: 'Chad', cf: 'Rep. Afrika Tengah', st: 'São Tomé & Príncipe', ao: 'Angola',
    za: 'Afrika Selatan', na: 'Namibia', bw: 'Botswana', sz: 'Eswatini', ls: 'Lesotho',
    mx: 'Meksiko', gt: 'Guatemala', bz: 'Belize', sv: 'El Salvador', hn: 'Honduras', ni: 'Nikaragua', cr: 'Kosta Rika', pa: 'Panama',
    cu: 'Kuba', jm: 'Jamaika', ht: 'Haiti', do: 'Republik Dominika', bs: 'Bahama', tt: 'Trinidad & Tobago', bb: 'Barbados', lc: 'Saint Lucia', vc: 'Saint Vincent & Grenadines', gd: 'Grenada', ag: 'Antigua & Barbuda', dm: 'Dominika', kn: 'Saint Kitts & Nevis',
    ve: 'Venezuela', gy: 'Guyana', sr: 'Suriname', ec: 'Ekuador', pe: 'Peru', bo: 'Bolivia', py: 'Paraguay', cl: 'Chili', ar: 'Argentina', uy: 'Uruguay',
    nz: 'Selandia Baru', pg: 'Papua Nugini', fj: 'Fiji', sb: 'Kepulauan Solomon', vu: 'Vanuatu', nc: 'Kaledonia Baru', ws: 'Samoa', to: 'Tonga', tv: 'Tuvalu', pf: 'Polinesia Prancis', ck: 'Kepulauan Cook', nu: 'Niue', 'as': 'Samoa Amerika', pw: 'Palau', fm: 'Mikronesia', mh: 'Kepulauan Marshall', ki: 'Kiribati', nr: 'Nauru', gu: 'Guam', mp: 'Kepulauan Mariana Utara',
    il: 'Israel', xk: 'Kosovo', fo: 'Kepulauan Faroe', gi: 'Gibraltar', sj: 'Svalbard', gl: 'Greenland', bm: 'Bermuda', pr: 'Puerto Riko', ky: 'Kepulauan Cayman', aw: 'Aruba', cw: 'Curaçao', gp: 'Antillen Prancis', gf: 'Guyana Prancis', fk: 'Kepulauan Falkland', re: 'Réunion', eh: 'Sahara Barat', aq: 'Antartika'
  };
  var KURS_DEF = { IDR: 1, SGD: 12460, MYR: 3860, BND: 12460, THB: 470, MMK: 7.7, BDT: 135, INR: 192, PKR: 58, IRR: 0.25, IQD: 12.4, KWD: 52600, JOD: 22850, SAR: 4320, AED: 4410, QAR: 4450, BHD: 42950, OMR: 42080, YER: 64, CNY: 2240, HKD: 2080, MOP: 2020, TWD: 505, KRW: 11.8, JPY: 108, KZT: 33, KGS: 186, UZS: 1.28, TMT: 4620, TJS: 1520, AFN: 228, NPR: 120, BTN: 192, LKR: 54, MVR: 1050, SYP: 1.2, LBP: 0.18, ILS: 4450, AZN: 9530, GEL: 5850, AMD: 41.5, MNT: 4.7, KPW: 18, AUD: 10500, TRY: 475, EUR: 17500, BGN: 8950, RON: 3520, RSD: 150, MKD: 285, ALL: 175, BAM: 8950, HUF: 43.5, CZK: 695, PLN: 4120, CHF: 18400, GBP: 20650, DKK: 2345, SEK: 1540, NOK: 1480, ISK: 116, UAH: 395, MDL: 910, BYN: 4950, RUB: 168, LAK: 0.75, KHR: 4.0, VND: 0.64, PHP: 278, USD: 16200, EGP: 330, MAD: 1630, DZD: 120, TND: 5250, LYD: 3350, SDG: 27, MRU: 410, NGN: 10.8, GHS: 1050, XOF: 26.7, GNF: 1.88, SLE: 710, LRD: 84, GMD: 235, CVE: 159, KES: 125, TZS: 6.2, UGX: 4.4, ETB: 130, RWF: 11.8, BIF: 5.5, SOS: 28, DJF: 91, ERN: 1080, SSP: 4.5, MGA: 3.5, MUR: 350, KMF: 35.5, SCR: 1160, MWK: 9.3, MZN: 254, ZMW: 615, CDF: 5.7, XAF: 26.7, STN: 714, AOA: 17.8, ZAR: 880, NAD: 880, BWP: 1190, SZL: 880, LSL: 880, CAD: 11800, MXN: 820, GTQ: 2100, BZD: 8100, HNL: 645, NIO: 440, CRC: 31.5, PAB: 16200, CUP: 675, JMD: 104, HTG: 123, DOP: 268, BSD: 16200, TTD: 2390, BBD: 8100, XCD: 6000, COP: 3.85, VES: 350, GYD: 77.5, SRD: 455, PEN: 4320, BRL: 2850, BOB: 2340, PYG: 2.1, CLP: 16.8, ARS: 15.5, UYU: 385, NZD: 9550, PGK: 4120, FJD: 7150, SBD: 1940, VUV: 135, XPF: 146, WST: 5850, TOP: 6850, GIP: 20650, BMD: 16200, KYD: 19450, AWG: 9000, ANG: 9000, FKP: 20650 };
  var MATA_NEGARA_KHUSUS = {
    id: { mata: 'IDR', simbol: 'Rp', nama: 'Rupiah', des: 0 },
    sg: { mata: 'SGD', simbol: 'S$', nama: 'Dolar Singapura', des: 2 },
    my: { mata: 'MYR', simbol: 'RM', nama: 'Ringgit Malaysia', des: 2 },
    bn: { mata: 'BND', simbol: 'B$', nama: 'Dolar Brunei', des: 2 },
    tl: { mata: 'USD', simbol: '$', nama: 'Dolar AS', des: 2 },
    th: { mata: 'THB', simbol: '฿', nama: 'Baht Thailand', des: 0 },
    mm: { mata: 'MMK', simbol: 'K', nama: 'Kyat Myanmar', des: 0 },
    la: { mata: 'LAK', simbol: '₭', nama: 'Kip Laos', des: 0 },
    kh: { mata: 'KHR', simbol: '៛', nama: 'Riel Kamboja', des: 0 },
    vn: { mata: 'VND', simbol: '₫', nama: 'Dong Vietnam', des: 0 },
    ph: { mata: 'PHP', simbol: '₱', nama: 'Peso Filipina', des: 0 },
    bd: { mata: 'BDT', simbol: '৳', nama: 'Taka Bangladesh', des: 0 },
    'in': { mata: 'INR', simbol: '₹', nama: 'Rupee India', des: 0 },
    pk: { mata: 'PKR', simbol: '₨', nama: 'Rupee Pakistan', des: 0 },
    ir: { mata: 'IRR', simbol: '﷼', nama: 'Rial Iran', des: 0 },
    iq: { mata: 'IQD', simbol: 'ع.د', nama: 'Dinar Irak', des: 0 },
    kw: { mata: 'KWD', simbol: 'د.ك', nama: 'Dinar Kuwait', des: 2 },
    jo: { mata: 'JOD', simbol: 'د.أ', nama: 'Dinar Yordania', des: 2 },
    sa: { mata: 'SAR', simbol: '﷼', nama: 'Riyal Arab Saudi', des: 2 },
    ae: { mata: 'AED', simbol: 'د.إ', nama: 'Dirham UEA', des: 2 },
    qa: { mata: 'QAR', simbol: 'ر.ق', nama: 'Riyal Qatar', des: 2 },
    bh: { mata: 'BHD', simbol: 'د.ب', nama: 'Dinar Bahrain', des: 2 },
    om: { mata: 'OMR', simbol: 'ر.ع.', nama: 'Rial Oman', des: 2 },
    ye: { mata: 'YER', simbol: '﷼', nama: 'Rial Yaman', des: 0 },
    cn: { mata: 'CNY', simbol: '¥', nama: 'Yuan Tiongkok', des: 2 },
    hk: { mata: 'HKD', simbol: 'HK$', nama: 'Dolar Hong Kong', des: 2 },
    mo: { mata: 'MOP', simbol: 'MOP$', nama: 'Pataca Makau', des: 2 },
    tw: { mata: 'TWD', simbol: 'NT$', nama: 'Dolar Taiwan', des: 0 },
    kr: { mata: 'KRW', simbol: '₩', nama: 'Won Korea', des: 0 },
    jp: { mata: 'JPY', simbol: '¥', nama: 'Yen Jepang', des: 0 },
    kz: { mata: 'KZT', simbol: '₸', nama: 'Tenge Kazakhstan', des: 0 },
    kg: { mata: 'KGS', simbol: 'с', nama: 'Som Kirgizstan', des: 0 },
    uz: { mata: 'UZS', simbol: 'soʻm', nama: 'Som Uzbekistan', des: 0 },
    tm: { mata: 'TMT', simbol: 'm', nama: 'Manat Turkmenistan', des: 2 },
    tj: { mata: 'TJS', simbol: 'ЅМ', nama: 'Somoni Tajikistan', des: 2 },
    af: { mata: 'AFN', simbol: '؋', nama: 'Afghani', des: 0 },
    np: { mata: 'NPR', simbol: 'रू', nama: 'Rupee Nepal', des: 0 },
    bt: { mata: 'BTN', simbol: 'Nu.', nama: 'Ngultrum Bhutan', des: 0 },
    lk: { mata: 'LKR', simbol: 'Rs', nama: 'Rupee Sri Lanka', des: 0 },
    mv: { mata: 'MVR', simbol: 'Rf', nama: 'Rufiyaa Maladewa', des: 2 },
    sy: { mata: 'SYP', simbol: '£S', nama: 'Pound Suriah', des: 0 },
    lb: { mata: 'LBP', simbol: 'ل.ل', nama: 'Pound Lebanon', des: 0 },
    ps: { mata: 'ILS', simbol: '₪', nama: 'Shekel (Palestina)', des: 2 },
    az: { mata: 'AZN', simbol: '₼', nama: 'Manat Azerbaijan', des: 2 },
    ge: { mata: 'GEL', simbol: '₾', nama: 'Lari Georgia', des: 2 },
    am: { mata: 'AMD', simbol: '֏', nama: 'Dram Armenia', des: 0 },
    mn: { mata: 'MNT', simbol: '₮', nama: 'Tugrik Mongolia', des: 0 },
    kp: { mata: 'KPW', simbol: '₩', nama: 'Won Korea Utara', des: 0 },
    cx: { mata: 'AUD', simbol: 'A$', nama: 'Dolar Australia (Christmas)', des: 2 },
    cc: { mata: 'AUD', simbol: 'A$', nama: 'Dolar Australia (Cocos)', des: 2 },
    tr: { mata: 'TRY', simbol: '₺', nama: 'Lira Turki', des: 2 },
    cy: { mata: 'EUR', simbol: '€', nama: 'Euro (Siprus)', des: 2 },
    gr: { mata: 'EUR', simbol: '€', nama: 'Euro (Yunani)', des: 2 },
    bg: { mata: 'BGN', simbol: 'лв', nama: 'Lev Bulgaria', des: 2 },
    ro: { mata: 'RON', simbol: 'lei', nama: 'Leu Rumania', des: 2 },
    rs: { mata: 'RSD', simbol: 'дин', nama: 'Dinar Serbia', des: 0 },
    mk: { mata: 'MKD', simbol: 'ден', nama: 'Denar Makedonia', des: 0 },
    al: { mata: 'ALL', simbol: 'L', nama: 'Lek Albania', des: 0 },
    me: { mata: 'EUR', simbol: '€', nama: 'Euro (Montenegro)', des: 2 },
    ba: { mata: 'BAM', simbol: 'KM', nama: 'Mark Bosnia', des: 2 },
    hr: { mata: 'EUR', simbol: '€', nama: 'Euro (Kroasia)', des: 2 },
    si: { mata: 'EUR', simbol: '€', nama: 'Euro (Slovenia)', des: 2 },
    hu: { mata: 'HUF', simbol: 'Ft', nama: 'Forint Hungaria', des: 0 },
    at: { mata: 'EUR', simbol: '€', nama: 'Euro (Austria)', des: 2 },
    cz: { mata: 'CZK', simbol: 'Kč', nama: 'Koruna Ceko', des: 0 },
    sk: { mata: 'EUR', simbol: '€', nama: 'Euro (Slovakia)', des: 2 },
    pl: { mata: 'PLN', simbol: 'zł', nama: 'Złoty Polandia', des: 2 },
    de: { mata: 'EUR', simbol: '€', nama: 'Euro (Jerman)', des: 2 },
    ch: { mata: 'CHF', simbol: 'CHF', nama: 'Franc Swiss', des: 2 },
    li: { mata: 'CHF', simbol: 'CHF', nama: 'Franc Swiss (Liechtenstein)', des: 2 },
    it: { mata: 'EUR', simbol: '€', nama: 'Euro (Italia)', des: 2 },
    va: { mata: 'EUR', simbol: '€', nama: 'Euro (Vatikan)', des: 2 },
    sm: { mata: 'EUR', simbol: '€', nama: 'Euro (San Marino)', des: 2 },
    mt: { mata: 'EUR', simbol: '€', nama: 'Euro (Malta)', des: 2 },
    nl: { mata: 'EUR', simbol: '€', nama: 'Euro (Belanda)', des: 2 },
    be: { mata: 'EUR', simbol: '€', nama: 'Euro (Belgia)', des: 2 },
    lu: { mata: 'EUR', simbol: '€', nama: 'Euro (Luksemburg)', des: 2 },
    fr: { mata: 'EUR', simbol: '€', nama: 'Euro (Prancis)', des: 2 },
    mc: { mata: 'EUR', simbol: '€', nama: 'Euro (Monako)', des: 2 },
    ad: { mata: 'EUR', simbol: '€', nama: 'Euro (Andorra)', des: 2 },
    es: { mata: 'EUR', simbol: '€', nama: 'Euro (Spanyol)', des: 2 },
    pt: { mata: 'EUR', simbol: '€', nama: 'Euro (Portugal)', des: 2 },
    gb: { mata: 'GBP', simbol: '£', nama: 'Pound Sterling', des: 2 },
    ie: { mata: 'EUR', simbol: '€', nama: 'Euro (Irlandia)', des: 2 },
    dk: { mata: 'DKK', simbol: 'kr', nama: 'Krone Denmark', des: 2 },
    se: { mata: 'SEK', simbol: 'kr', nama: 'Krona Swedia', des: 2 },
    no: { mata: 'NOK', simbol: 'kr', nama: 'Krone Norwegia', des: 2 },
    fi: { mata: 'EUR', simbol: '€', nama: 'Euro (Finlandia)', des: 2 },
    is: { mata: 'ISK', simbol: 'kr', nama: 'Króna Islandia', des: 0 },
    lt: { mata: 'EUR', simbol: '€', nama: 'Euro (Lituania)', des: 2 },
    lv: { mata: 'EUR', simbol: '€', nama: 'Euro (Latvia)', des: 2 },
    ee: { mata: 'EUR', simbol: '€', nama: 'Euro (Estonia)', des: 2 },
    ua: { mata: 'UAH', simbol: '₴', nama: 'Hryvnia Ukraina', des: 2 },
    md: { mata: 'MDL', simbol: 'L', nama: 'Leu Moldova', des: 2 },
    by: { mata: 'BYN', simbol: 'Br', nama: 'Rubel Belarus', des: 2 },
    ru: { mata: 'RUB', simbol: '₽', nama: 'Rubel Rusia', des: 2 },
    /* Afrika Utara */
    eg: { mata: 'EGP', simbol: 'E£', nama: 'Pound Mesir', des: 2 },
    ma: { mata: 'MAD', simbol: 'DH', nama: 'Dirham Maroko', des: 2 },
    dz: { mata: 'DZD', simbol: 'DA', nama: 'Dinar Aljazair', des: 0 },
    tn: { mata: 'TND', simbol: 'DT', nama: 'Dinar Tunisia', des: 2 },
    ly: { mata: 'LYD', simbol: 'LD', nama: 'Dinar Libya', des: 2 },
    sd: { mata: 'SDG', simbol: 'SDG ', nama: 'Pound Sudan', des: 0 },
    mr: { mata: 'MRU', simbol: 'UM', nama: 'Ouguiya Mauritania', des: 2 },
    /* Afrika Barat */
    ng: { mata: 'NGN', simbol: '₦', nama: 'Naira Nigeria', des: 0 },
    gh: { mata: 'GHS', simbol: 'GH₵', nama: 'Cedi Ghana', des: 2 },
    ci: { mata: 'XOF', simbol: 'CFA ', nama: 'Franc CFA (Pantai Gading)', des: 0 },
    sn: { mata: 'XOF', simbol: 'CFA ', nama: 'Franc CFA (Senegal)', des: 0 },
    ml: { mata: 'XOF', simbol: 'CFA ', nama: 'Franc CFA (Mali)', des: 0 },
    bf: { mata: 'XOF', simbol: 'CFA ', nama: 'Franc CFA (Burkina Faso)', des: 0 },
    ne: { mata: 'XOF', simbol: 'CFA ', nama: 'Franc CFA (Niger)', des: 0 },
    gn: { mata: 'GNF', simbol: 'FG ', nama: 'Franc Guinea', des: 0 },
    gw: { mata: 'XOF', simbol: 'CFA ', nama: 'Franc CFA (Guinea-Bissau)', des: 0 },
    sl: { mata: 'SLE', simbol: 'Le ', nama: 'Leone Sierra Leone', des: 2 },
    lr: { mata: 'LRD', simbol: 'L$', nama: 'Dolar Liberia', des: 0 },
    tg: { mata: 'XOF', simbol: 'CFA ', nama: 'Franc CFA (Togo)', des: 0 },
    bj: { mata: 'XOF', simbol: 'CFA ', nama: 'Franc CFA (Benin)', des: 0 },
    gm: { mata: 'GMD', simbol: 'D ', nama: 'Dalasi Gambia', des: 2 },
    cv: { mata: 'CVE', simbol: 'Esc ', nama: 'Escudo Tanjung Verde', des: 0 },
    /* Afrika Timur */
    ke: { mata: 'KES', simbol: 'KSh ', nama: 'Shilling Kenya', des: 0 },
    tz: { mata: 'TZS', simbol: 'TSh ', nama: 'Shilling Tanzania', des: 0 },
    ug: { mata: 'UGX', simbol: 'USh ', nama: 'Shilling Uganda', des: 0 },
    et: { mata: 'ETB', simbol: 'Br ', nama: 'Birr Ethiopia', des: 2 },
    rw: { mata: 'RWF', simbol: 'RF ', nama: 'Franc Rwanda', des: 0 },
    bi: { mata: 'BIF', simbol: 'FBu ', nama: 'Franc Burundi', des: 0 },
    so: { mata: 'SOS', simbol: 'Sh.So ', nama: 'Shilling Somalia', des: 0 },
    dj: { mata: 'DJF', simbol: 'Fdj ', nama: 'Franc Djibouti', des: 0 },
    er: { mata: 'ERN', simbol: 'Nfk ', nama: 'Nakfa Eritrea', des: 2 },
    ss: { mata: 'SSP', simbol: 'SS£ ', nama: 'Pound Sudan Selatan', des: 0 },
    mg: { mata: 'MGA', simbol: 'Ar ', nama: 'Ariary Madagaskar', des: 0 },
    mu: { mata: 'MUR', simbol: 'Rs ', nama: 'Rupee Mauritius', des: 2 },
    km: { mata: 'KMF', simbol: 'CF ', nama: 'Franc Komoro', des: 0 },
    sc: { mata: 'SCR', simbol: 'SR ', nama: 'Rupee Seychelles', des: 2 },
    mw: { mata: 'MWK', simbol: 'MK ', nama: 'Kwacha Malawi', des: 0 },
    mz: { mata: 'MZN', simbol: 'MT ', nama: 'Metical Mozambik', des: 2 },
    zm: { mata: 'ZMW', simbol: 'ZK ', nama: 'Kwacha Zambia', des: 2 },
    zw: { mata: 'USD', simbol: '$', nama: 'Dolar AS (Zimbabwe)', des: 2 },
    /* Afrika Tengah */
    cd: { mata: 'CDF', simbol: 'FC ', nama: 'Franc Kongo', des: 0 },
    cg: { mata: 'XAF', simbol: 'FCFA ', nama: 'Franc CFA (Rep. Kongo)', des: 0 },
    cm: { mata: 'XAF', simbol: 'FCFA ', nama: 'Franc CFA (Kamerun)', des: 0 },
    ga: { mata: 'XAF', simbol: 'FCFA ', nama: 'Franc CFA (Gabon)', des: 0 },
    gq: { mata: 'XAF', simbol: 'FCFA ', nama: 'Franc CFA (Guinea Khatulistiwa)', des: 0 },
    td: { mata: 'XAF', simbol: 'FCFA ', nama: 'Franc CFA (Chad)', des: 0 },
    cf: { mata: 'XAF', simbol: 'FCFA ', nama: 'Franc CFA (Rep. Afrika Tengah)', des: 0 },
    st: { mata: 'STN', simbol: 'Db ', nama: 'Dobra São Tomé', des: 2 },
    ao: { mata: 'AOA', simbol: 'Kz ', nama: 'Kwanza Angola', des: 0 },
    za: { mata: 'ZAR', simbol: 'R ', nama: 'Rand Afrika Selatan', des: 2 },
    na: { mata: 'NAD', simbol: 'N$', nama: 'Dolar Namibia', des: 2 },
    bw: { mata: 'BWP', simbol: 'P ', nama: 'Pula Botswana', des: 2 },
    sz: { mata: 'SZL', simbol: 'E ', nama: 'Lilangeni Eswatini', des: 2 },
    ls: { mata: 'LSL', simbol: 'L ', nama: 'Loti Lesotho', des: 2 },
    /* Benua Amerika (35 negara) */
    us: { mata: 'USD', simbol: '$', nama: 'Dolar AS', des: 2 },
    ca: { mata: 'CAD', simbol: 'C$', nama: 'Dolar Kanada', des: 2 },
    mx: { mata: 'MXN', simbol: 'MX$', nama: 'Peso Meksiko', des: 2 },
    gt: { mata: 'GTQ', simbol: 'Q', nama: 'Quetzal Guatemala', des: 2 },
    bz: { mata: 'BZD', simbol: 'BZ$', nama: 'Dolar Belize', des: 2 },
    sv: { mata: 'USD', simbol: '$', nama: 'Dolar AS (El Salvador)', des: 2 },
    hn: { mata: 'HNL', simbol: 'L ', nama: 'Lempira Honduras', des: 2 },
    ni: { mata: 'NIO', simbol: 'C$', nama: 'Córdoba Nikaragua', des: 2 },
    cr: { mata: 'CRC', simbol: '₡', nama: 'Colón Kosta Rika', des: 0 },
    pa: { mata: 'PAB', simbol: 'B/.', nama: 'Balboa Panama (USD)', des: 2 },
    cu: { mata: 'CUP', simbol: '₱', nama: 'Peso Kuba', des: 2 },
    jm: { mata: 'JMD', simbol: 'J$', nama: 'Dolar Jamaika', des: 0 },
    ht: { mata: 'HTG', simbol: 'G ', nama: 'Gourde Haiti', des: 0 },
    do: { mata: 'DOP', simbol: 'RD$', nama: 'Peso Dominika', des: 2 },
    bs: { mata: 'BSD', simbol: 'B$', nama: 'Dolar Bahama', des: 2 },
    tt: { mata: 'TTD', simbol: 'TT$', nama: 'Dolar Trinidad & Tobago', des: 2 },
    bb: { mata: 'BBD', simbol: 'Bds$', nama: 'Dolar Barbados', des: 2 },
    lc: { mata: 'XCD', simbol: 'EC$', nama: 'Dolar Karibia Timur (St. Lucia)', des: 2 },
    vc: { mata: 'XCD', simbol: 'EC$', nama: 'Dolar Karibia Timur (St. Vincent)', des: 2 },
    gd: { mata: 'XCD', simbol: 'EC$', nama: 'Dolar Karibia Timur (Grenada)', des: 2 },
    ag: { mata: 'XCD', simbol: 'EC$', nama: 'Dolar Karibia Timur (Antigua)', des: 2 },
    dm: { mata: 'XCD', simbol: 'EC$', nama: 'Dolar Karibia Timur (Dominika)', des: 2 },
    kn: { mata: 'XCD', simbol: 'EC$', nama: 'Dolar Karibia Timur (St. Kitts)', des: 2 },
    co: { mata: 'COP', simbol: 'COL$', nama: 'Peso Kolombia', des: 0 },
    ve: { mata: 'VES', simbol: 'Bs.', nama: 'Bolívar Venezuela', des: 2 },
    gy: { mata: 'GYD', simbol: 'GY$', nama: 'Dolar Guyana', des: 0 },
    sr: { mata: 'SRD', simbol: 'SR$', nama: 'Dolar Suriname', des: 2 },
    ec: { mata: 'USD', simbol: '$', nama: 'Dolar AS (Ekuador)', des: 2 },
    pe: { mata: 'PEN', simbol: 'S/', nama: 'Sol Peru', des: 2 },
    br: { mata: 'BRL', simbol: 'R$', nama: 'Real Brasil', des: 2 },
    bo: { mata: 'BOB', simbol: 'Bs ', nama: 'Boliviano Bolivia', des: 2 },
    py: { mata: 'PYG', simbol: '₲', nama: 'Guaraní Paraguay', des: 0 },
    cl: { mata: 'CLP', simbol: 'CLP$', nama: 'Peso Chili', des: 0 },
    ar: { mata: 'ARS', simbol: 'AR$', nama: 'Peso Argentina', des: 0 },
    uy: { mata: 'UYU', simbol: '$U', nama: 'Peso Uruguay', des: 2 },
    /* Oseania & Pasifik (21) */
    au: { mata: 'AUD', simbol: 'A$', nama: 'Dolar Australia', des: 2 },
    nz: { mata: 'NZD', simbol: 'NZ$', nama: 'Dolar Selandia Baru', des: 2 },
    pg: { mata: 'PGK', simbol: 'K ', nama: 'Kina Papua Nugini', des: 2 },
    fj: { mata: 'FJD', simbol: 'FJ$', nama: 'Dolar Fiji', des: 2 },
    sb: { mata: 'SBD', simbol: 'SI$', nama: 'Dolar Kepulauan Solomon', des: 2 },
    vu: { mata: 'VUV', simbol: 'VT ', nama: 'Vatu Vanuatu', des: 0 },
    nc: { mata: 'XPF', simbol: 'CFP ', nama: 'Franc CFP (Kaledonia Baru)', des: 0 },
    ws: { mata: 'WST', simbol: 'WS$', nama: 'Tala Samoa', des: 2 },
    to: { mata: 'TOP', simbol: 'T$', nama: 'Paʻanga Tonga', des: 2 },
    tv: { mata: 'AUD', simbol: 'A$', nama: 'Dolar Australia (Tuvalu)', des: 2 },
    pf: { mata: 'XPF', simbol: 'CFP ', nama: 'Franc CFP (Polinesia Prancis)', des: 0 },
    ck: { mata: 'NZD', simbol: 'NZ$', nama: 'Dolar Selandia Baru (Kep. Cook)', des: 2 },
    nu: { mata: 'NZD', simbol: 'NZ$', nama: 'Dolar Selandia Baru (Niue)', des: 2 },
    'as': { mata: 'USD', simbol: '$', nama: 'Dolar AS (Samoa Amerika)', des: 2 },
    pw: { mata: 'USD', simbol: '$', nama: 'Dolar AS (Palau)', des: 2 },
    fm: { mata: 'USD', simbol: '$', nama: 'Dolar AS (Mikronesia)', des: 2 },
    mh: { mata: 'USD', simbol: '$', nama: 'Dolar AS (Kep. Marshall)', des: 2 },
    ki: { mata: 'AUD', simbol: 'A$', nama: 'Dolar Australia (Kiribati)', des: 2 },
    nr: { mata: 'AUD', simbol: 'A$', nama: 'Dolar Australia (Nauru)', des: 2 },
    gu: { mata: 'USD', simbol: '$', nama: 'Dolar AS (Guam)', des: 2 },
    mp: { mata: 'USD', simbol: '$', nama: 'Dolar AS (Mariana Utara)', des: 2 },
    /* Pelengkap 195/195 PBB, Kepulauan Dunia & Antartika (17) */
    il: { mata: 'ILS', simbol: '₪', nama: 'Shekel Baru Israel', des: 2 },
    xk: { mata: 'EUR', simbol: '€', nama: 'Euro (Kosovo)', des: 2 },
    fo: { mata: 'DKK', simbol: 'kr', nama: 'Krone Faroe (DKK)', des: 2 },
    gi: { mata: 'GIP', simbol: '£', nama: 'Pound Gibraltar', des: 2 },
    sj: { mata: 'NOK', simbol: 'kr', nama: 'Krone Norwegia (Svalbard)', des: 2 },
    gl: { mata: 'DKK', simbol: 'kr', nama: 'Krone Denmark (Greenland)', des: 2 },
    bm: { mata: 'BMD', simbol: 'BD$', nama: 'Dolar Bermuda', des: 2 },
    pr: { mata: 'USD', simbol: '$', nama: 'Dolar AS (Puerto Riko)', des: 2 },
    ky: { mata: 'KYD', simbol: 'CI$', nama: 'Dolar Kepulauan Cayman', des: 2 },
    aw: { mata: 'AWG', simbol: 'Afl ', nama: 'Florin Aruba', des: 2 },
    cw: { mata: 'ANG', simbol: 'NAƒ ', nama: 'Gulden Curaçao', des: 2 },
    gp: { mata: 'EUR', simbol: '€', nama: 'Euro (Antillen Prancis)', des: 2 },
    gf: { mata: 'EUR', simbol: '€', nama: 'Euro (Guyana Prancis)', des: 2 },
    fk: { mata: 'FKP', simbol: 'FK£', nama: 'Pound Kepulauan Falkland', des: 2 },
    re: { mata: 'EUR', simbol: '€', nama: 'Euro (Réunion)', des: 2 },
    eh: { mata: 'MAD', simbol: 'DH', nama: 'Dirham Maroko (Sahara Barat)', des: 2 },
    aq: { mata: 'USD', simbol: '$', nama: 'Dolar AS (Antartika)', des: 2 }
  };
  function kursMata(S, mata) {
    if (!mata || mata === 'IDR') return 1;
    if (g.KK_SEJARAH && g.KK_SEJARAH.kursAsing && S) {
      var kh = g.KK_SEJARAH.kursAsing(mata, S.hari);
      if (kh != null) return kh;
    }
    if (mata === 'SGD') return (S && S.eko && S.eko.kursSgd) || KURS_DEF.SGD;
    if (g.KK_EKO && g.KK_EKO.kursLn && S) {
      var M_EKO = { MYR: 1, BND: 1, THB: 1, MMK: 1, BDT: 1, INR: 1, PKR: 1, IRR: 1, IQD: 1, KWD: 1, JOD: 1, SAR: 1, AED: 1, QAR: 1, BHD: 1, OMR: 1, YER: 1, CNY: 1, HKD: 1, MOP: 1, TWD: 1, KRW: 1, JPY: 1, KZT: 1, KGS: 1, UZS: 1, TMT: 1, TJS: 1, AFN: 1, NPR: 1, BTN: 1, LKR: 1, MVR: 1, SYP: 1, LBP: 1, ILS: 1, AZN: 1, GEL: 1, AMD: 1, MNT: 1, KPW: 1, AUD: 1, TRY: 1, EUR: 1, BGN: 1, RON: 1, RSD: 1, MKD: 1, ALL: 1, BAM: 1, HUF: 1, CZK: 1, PLN: 1, CHF: 1, GBP: 1, DKK: 1, SEK: 1, NOK: 1, ISK: 1, UAH: 1, MDL: 1, BYN: 1, RUB: 1, LAK: 1, KHR: 1, VND: 1, PHP: 1, USD: 1, EGP: 1, MAD: 1, DZD: 1, TND: 1, LYD: 1, SDG: 1, MRU: 1, NGN: 1, GHS: 1, XOF: 1, GNF: 1, SLE: 1, LRD: 1, GMD: 1, CVE: 1, KES: 1, TZS: 1, UGX: 1, ETB: 1, RWF: 1, BIF: 1, SOS: 1, DJF: 1, ERN: 1, SSP: 1, MGA: 1, MUR: 1, KMF: 1, SCR: 1, MWK: 1, MZN: 1, ZMW: 1, CDF: 1, XAF: 1, STN: 1, AOA: 1, ZAR: 1, NAD: 1, BWP: 1, SZL: 1, LSL: 1, CAD: 1, MXN: 1, GTQ: 1, BZD: 1, HNL: 1, NIO: 1, CRC: 1, PAB: 1, CUP: 1, JMD: 1, HTG: 1, DOP: 1, BSD: 1, TTD: 1, BBD: 1, XCD: 1, COP: 1, VES: 1, GYD: 1, SRD: 1, PEN: 1, BRL: 1, BOB: 1, PYG: 1, CLP: 1, ARS: 1, UYU: 1, NZD: 1, PGK: 1, FJD: 1, SBD: 1, VUV: 1, XPF: 1, WST: 1, TOP: 1, GIP: 1, BMD: 1, KYD: 1, AWG: 1, ANG: 1, FKP: 1 };
      if (M_EKO[mata]) return g.KK_EKO.kursLn(S, mata);
    }
    return KURS_DEF[mata] || KURS_DEF.USD;
  }
  function infoMataUang(S, negOpt) {
    var neg = negOpt || negaraAktif(S) || 'id';
    if (neg === 'id') return { neg: 'id', mata: 'IDR', simbol: 'Rp', nama: 'Rupiah', namaNegara: 'Indonesia', kurs: 1, des: 0, asing: false };
    var meta = MATA_NEGARA_KHUSUS[neg] || { mata: 'USD', simbol: '$', nama: 'Dolar AS (Internasional)', des: 2 };
    var k = kursMata(S, meta.mata);
    var e = (S && S.eko) || {};
    var kunciMap = { SGD: 'tabunganSgd', MYR: 'tabunganMyr', BND: 'tabunganBnd', THB: 'tabunganThb', MMK: 'tabunganMmk', BDT: 'tabunganBdt', INR: 'tabunganInr', PKR: 'tabunganPkr', IRR: 'tabunganIrr', IQD: 'tabunganIqd', KWD: 'tabunganKwd', JOD: 'tabunganJod', SAR: 'tabunganSar', AED: 'tabunganAed', QAR: 'tabunganQar', BHD: 'tabunganBhd', OMR: 'tabunganOmr', YER: 'tabunganYer', CNY: 'tabunganCny', HKD: 'tabunganHkd', MOP: 'tabunganMop', TWD: 'tabunganTwd', KRW: 'tabunganKrw', JPY: 'tabunganJpy', KZT: 'tabunganKzt', KGS: 'tabunganKgs', UZS: 'tabunganUzs', TMT: 'tabunganTmt', TJS: 'tabunganTjs', AFN: 'tabunganAfn', NPR: 'tabunganNpr', BTN: 'tabunganBtn', LKR: 'tabunganLkr', MVR: 'tabunganMvr', SYP: 'tabunganSyp', LBP: 'tabunganLbp', ILS: 'tabunganIls', AZN: 'tabunganAzn', GEL: 'tabunganGel', AMD: 'tabunganAmd', MNT: 'tabunganMnt', KPW: 'tabunganKpw', AUD: 'tabunganAud', TRY: 'tabunganTry', EUR: 'tabunganEur', BGN: 'tabunganBgn', RON: 'tabunganRon', RSD: 'tabunganRsd', MKD: 'tabunganMkd', ALL: 'tabunganAll', BAM: 'tabunganBam', HUF: 'tabunganHuf', CZK: 'tabunganCzk', PLN: 'tabunganPln', CHF: 'tabunganChf', GBP: 'tabunganGbp', DKK: 'tabunganDkk', SEK: 'tabunganSek', NOK: 'tabunganNok', ISK: 'tabunganIsk', UAH: 'tabunganUah', MDL: 'tabunganMdl', BYN: 'tabunganByn', RUB: 'tabunganRub', LAK: 'tabunganLak', KHR: 'tabunganKhr', VND: 'tabunganVnd', PHP: 'tabunganPhp', USD: 'tabunganUsd', EGP: 'tabunganEgp', MAD: 'tabunganMad', DZD: 'tabunganDzd', TND: 'tabunganTnd', LYD: 'tabunganLyd', SDG: 'tabunganSdg', MRU: 'tabunganMru', NGN: 'tabunganNgn', GHS: 'tabunganGhs', XOF: 'tabunganXof', GNF: 'tabunganGnf', SLE: 'tabunganSle', LRD: 'tabunganLrd', GMD: 'tabunganGmd', CVE: 'tabunganCve', KES: 'tabunganKes', TZS: 'tabunganTzs', UGX: 'tabunganUgx', ETB: 'tabunganEtb', RWF: 'tabunganRwf', BIF: 'tabunganBif', SOS: 'tabunganSos', DJF: 'tabunganDjf', ERN: 'tabunganErn', SSP: 'tabunganSsp', MGA: 'tabunganMga', MUR: 'tabunganMur', KMF: 'tabunganKmf', SCR: 'tabunganScr', MWK: 'tabunganMwk', MZN: 'tabunganMzn', ZMW: 'tabunganZmw', CDF: 'tabunganCdf', XAF: 'tabunganXaf', STN: 'tabunganStn', AOA: 'tabunganAoa', ZAR: 'tabunganZar', NAD: 'tabunganNad', BWP: 'tabunganBwp', SZL: 'tabunganSzl', LSL: 'tabunganLsl', CAD: 'tabunganCad', MXN: 'tabunganMxn', GTQ: 'tabunganGtq', BZD: 'tabunganBzd', HNL: 'tabunganHnl', NIO: 'tabunganNio', CRC: 'tabunganCrc', PAB: 'tabunganPab', CUP: 'tabunganCup', JMD: 'tabunganJmd', HTG: 'tabunganHtg', DOP: 'tabunganDop', BSD: 'tabunganBsd', TTD: 'tabunganTtd', BBD: 'tabunganBbd', XCD: 'tabunganXcd', COP: 'tabunganCop', VES: 'tabunganVes', GYD: 'tabunganGyd', SRD: 'tabunganSrd', PEN: 'tabunganPen', BRL: 'tabunganBrl', BOB: 'tabunganBob', PYG: 'tabunganPyg', CLP: 'tabunganClp', ARS: 'tabunganArs', UYU: 'tabunganUyu', NZD: 'tabunganNzd', PGK: 'tabunganPgk', FJD: 'tabunganFjd', SBD: 'tabunganSbd', VUV: 'tabunganVuv', XPF: 'tabunganXpf', WST: 'tabunganWst', TOP: 'tabunganTop', GIP: 'tabunganGip', BMD: 'tabunganBmd', KYD: 'tabunganKyd', AWG: 'tabunganAwg', ANG: 'tabunganAng', FKP: 'tabunganFkp' };
    var kunci = kunciMap[meta.mata] || ('tabungan' + meta.mata.charAt(0) + meta.mata.slice(1).toLowerCase());
    return {
      neg: neg, mata: meta.mata, simbol: meta.simbol, nama: meta.nama,
      namaNegara: (NEGARA[neg] && NEGARA[neg].nama) || NAMA_NEGARA_ID[neg] || 'Luar Negeri',
      kurs: k, des: meta.des || 0, asing: true, kunci: kunci, saldo: +(e[kunci] || 0)
    };
  }
  function dariRupiah(S, rpJml, info) {
    info = info || infoMataUang(S);
    if (!info || !info.asing) return Math.round(+rpJml || 0);
    var v = (+rpJml || 0) / Math.max(0.1, info.kurs || 1);
    return info.des >= 2 ? Math.round(v * 100) / 100 : Math.max(1, Math.round(v));
  }
  function formatNominalLokal(nomLokal, info) {
    if (!info || !info.asing) return 'Rp' + Math.round(+nomLokal || 0).toLocaleString('id-ID');
    var v = +nomLokal || 0;
    var bulat = info.des >= 2 ? Math.round(v * 100) / 100 : Math.round(v);
    var str = info.des >= 2 && (Math.abs(bulat - Math.round(bulat)) > 0.001 || Math.abs(bulat) < 100)
      ? bulat.toLocaleString('id-ID', { minimumFractionDigits: 2, maximumFractionDigits: 2 })
      : Math.round(bulat).toLocaleString('id-ID');
    return info.simbol + str;
  }
  /* Zona waktu resmi per negara (UTC offset dalam jam; Indonesia memakai WIB/WITA/WIT sesuai bujur) */
  var TZ_NEGARA = {
    jp: 9, kr: 9, kp: 9, tl: 9,
    cn: 8, tw: 8, hk: 8, mo: 8, my: 8, sg: 8, bn: 8, ph: 8, mn: 8,
    th: 7, vn: 7, kh: 7, la: 7, cx: 7,
    mm: 6.5, cc: 6.5,
    bd: 6, bt: 6, kg: 6,
    np: 5.75,
    'in': 5.5, lk: 5.5,
    pk: 5, uz: 5, tj: 5, tm: 5, mv: 5, kz: 5,
    af: 4.5,
    ae: 4, om: 4, az: 4, ge: 4, am: 4, mu: 4, sc: 4,
    ir: 3.5,
    sa: 3, qa: 3, bh: 3, kw: 3, ye: 3, iq: 3, jo: 3, sy: 3, tr: 3, ru: 3, by: 3, ke: 3, tz: 3, ug: 3, et: 3, so: 3, dj: 3, er: 3, mg: 3, km: 3,
    lb: 2, ps: 2, cy: 2, gr: 2, bg: 2, ro: 2, fi: 2, ee: 2, lv: 2, lt: 2, ua: 2, md: 2, eg: 2, ly: 2, sd: 2, rw: 2, bi: 2, ss: 2, mw: 2, mz: 2, zm: 2, zw: 2, za: 2, na: 2, bw: 2, sz: 2, ls: 2,
    de: 1, fr: 1, it: 1, es: 1, nl: 1, be: 1, ch: 1, at: 1, pl: 1, cz: 1, sk: 1, hu: 1, hr: 1, si: 1, rs: 1, ba: 1, me: 1, al: 1, mk: 1, dk: 1, no: 1, se: 1, li: 1, lu: 1, mc: 1, sm: 1, va: 1, mt: 1, ad: 1, ma: 1, dz: 1, tn: 1, ng: 1, ne: 1, bj: 1, cd: 1, cg: 1, cm: 1, ga: 1, gq: 1, td: 1, cf: 1, ao: 1,
    gb: 0, ie: 0, pt: 0, is: 0, mr: 0, gh: 0, ci: 0, sn: 0, ml: 0, bf: 0, gn: 0, gw: 0, sl: 0, lr: 0, tg: 0, gm: 0, st: 0,
    cv: -1,
    au: 10, us: -5, ca: -5, br: -3, co: -5,
    mx: -6, gt: -6, bz: -6, sv: -6, hn: -6, ni: -6, cr: -6, pa: -5,
    cu: -5, jm: -5, ht: -5, bs: -5, do: -4, tt: -4, bb: -4, lc: -4, vc: -4, gd: -4, ag: -4, dm: -4, kn: -4,
    ve: -4, gy: -4, sr: -3, ec: -5, pe: -5, bo: -4, py: -3, cl: -4, ar: -3, uy: -3,
    nz: 12, pg: 10, fj: 12, sb: 11, vu: 11, nc: 11, ws: 13, to: 13, tv: 12, pf: -10, ck: -10, nu: -11, 'as': -11, pw: 9, fm: 11, mh: 12, ki: 12, nr: 12, gu: 10, mp: 10,
    il: 2, xk: 1, fo: 0, gi: 1, sj: 1, gl: -2, bm: -4, pr: -4, ky: -5, aw: -4, cw: -4, gp: -4, gf: -3, fk: -3, re: 4, eh: 1, aq: 12
  };
  var TZ_SINGKAT = {
    jp: 'JST', kr: 'KST', kp: 'KST', tl: 'TLT', cn: 'CST', tw: 'CST', hk: 'HKT', mo: 'CST', mn: 'ULAT', sg: 'SGT', my: 'MYT', bn: 'BNT', ph: 'PHT',
    th: 'ICT', vn: 'ICT', kh: 'ICT', la: 'ICT', cx: 'CXT', mm: 'MMT', cc: 'CCT', bd: 'BST', bt: 'BTT', kg: 'KGT', np: 'NPT', 'in': 'IST', lk: 'IST', pk: 'PKT', kz: 'ALMT', uz: 'UZT', tj: 'TJT', tm: 'TMT', mv: 'MVT', af: 'AFT', ir: 'IRST',
    sa: 'AST', qa: 'AST', bh: 'AST', kw: 'AST', iq: 'AST', ye: 'AST', jo: 'AST', sy: 'AST', ae: 'GST', om: 'GST', az: 'AZT', ge: 'GET', am: 'AMT', tr: 'TRT',
    gb: 'GMT', ie: 'GMT', is: 'GMT', pt: 'WET', gr: 'EET', cy: 'EET', fi: 'EET', ee: 'EET', lv: 'EET', lt: 'EET', ua: 'EET', md: 'EET', ro: 'EET', bg: 'EET', lb: 'EET', ps: 'EET',
    de: 'CET', fr: 'CET', it: 'CET', es: 'CET', nl: 'CET', ch: 'CET', at: 'CET', be: 'CET', pl: 'CET', cz: 'CET', sk: 'CET', hu: 'CET', hr: 'CET', si: 'CET', rs: 'CET', ba: 'CET', me: 'CET', al: 'CET', mk: 'CET', dk: 'CET', no: 'CET', se: 'CET', li: 'CET', lu: 'CET', mc: 'CET', sm: 'CET', va: 'CET', mt: 'CET', ad: 'CET',
    ru: 'MSK', by: 'MSK', au: 'AEST', us: 'EST', ca: 'EST', br: 'BRT', co: 'COT',
    eg: 'EET', ly: 'EET', sd: 'CAT', ma: 'WAT', dz: 'CET', tn: 'CET', mr: 'GMT',
    ng: 'WAT', ne: 'WAT', bj: 'WAT', gh: 'GMT', ci: 'GMT', sn: 'GMT', ml: 'GMT', bf: 'GMT', gn: 'GMT', gw: 'GMT', sl: 'GMT', lr: 'GMT', tg: 'GMT', gm: 'GMT', cv: 'CVT',
    ke: 'EAT', tz: 'EAT', ug: 'EAT', et: 'EAT', so: 'EAT', dj: 'EAT', er: 'EAT', mg: 'EAT', km: 'EAT',
    rw: 'CAT', bi: 'CAT', ss: 'CAT', mw: 'CAT', mz: 'CAT', zm: 'CAT', zw: 'CAT', mu: 'MUT', sc: 'SCT',
    cd: 'WAT', cg: 'WAT', cm: 'WAT', ga: 'WAT', gq: 'WAT', td: 'WAT', cf: 'WAT', ao: 'WAT', st: 'GMT',
    za: 'SAST', sz: 'SAST', ls: 'SAST', na: 'CAT', bw: 'CAT',
    mx: 'CST', gt: 'CST', bz: 'CST', sv: 'CST', hn: 'CST', ni: 'CST', cr: 'CST', pa: 'EST',
    cu: 'CST', jm: 'EST', ht: 'EST', bs: 'EST', do: 'AST', tt: 'AST', bb: 'AST', lc: 'AST', vc: 'AST', gd: 'AST', ag: 'AST', dm: 'AST', kn: 'AST',
    ve: 'VET', gy: 'GYT', sr: 'SRT', ec: 'ECT', pe: 'PET', bo: 'BOT', py: 'PYT', cl: 'CLT', ar: 'ART', uy: 'UYT',
    nz: 'NZST', pg: 'PGT', fj: 'FJT', sb: 'SBT', vu: 'VUT', nc: 'NCT', ws: 'WST', to: 'TOT', tv: 'TVT', pf: 'TAHT', ck: 'CKT', nu: 'NUT', 'as': 'SST', pw: 'PWT', fm: 'PONT', mh: 'MHT', ki: 'GILT', nr: 'NRT', gu: 'ChST', mp: 'ChST',
    il: 'IST', xk: 'CET', fo: 'WET', gi: 'CET', sj: 'CET', gl: 'WGT', bm: 'AST', pr: 'AST', ky: 'EST', aw: 'AST', cw: 'AST', gp: 'AST', gf: 'GFT', fk: 'FKST', re: 'RET', eh: 'WAT', aq: 'NZST'
  };
  /* Aturan Daylight Saving Time (DST) dunia nyata:
     - Eropa (EU/UK/CH/NO/Balkan/UA/MD/LB/PS): Minggu terakhir Maret s/d sebelum Minggu terakhir Oktober (+1 jam). Islandia (is), Rusia (ru), Belarus (by), Turki (tr) tidak memakai DST.
     - Mesir (eg): aktif lagi mulai 2023 (Jumat terakhir April s/d sebelum Jumat terakhir Oktober).
     - AS & Kanada (us/ca): Minggu ke-2 Maret s/d sebelum Minggu ke-1 November.
     - Australia (au, belahan selatan): Minggu ke-1 Oktober s/d sebelum Minggu ke-1 April.
     - Iran (ir): memakai DST hingga 2022 (22 Mar s/d 21 Sep), dihapus sejak 2023. */
  var DST_EU = {
    de: 1, fr: 1, it: 1, es: 1, nl: 1, be: 1, ch: 1, at: 1, pl: 1, cz: 1, sk: 1, hu: 1, hr: 1, si: 1,
    rs: 1, ba: 1, me: 1, al: 1, mk: 1, dk: 1, no: 1, se: 1, li: 1, lu: 1, mc: 1, sm: 1, va: 1, mt: 1, ad: 1,
    gb: 1, ie: 1, pt: 1, gr: 1, cy: 1, bg: 1, ro: 1, fi: 1, ee: 1, lv: 1, lt: 1, ua: 1, md: 1, lb: 1, ps: 1
  };
  var TZ_SINGKAT_DST = {
    gb: 'BST', ie: 'IST', pt: 'WEST',
    de: 'CEST', fr: 'CEST', it: 'CEST', es: 'CEST', nl: 'CEST', ch: 'CEST', at: 'CEST', be: 'CEST', pl: 'CEST', cz: 'CEST', sk: 'CEST', hu: 'CEST', hr: 'CEST', si: 'CEST', rs: 'CEST', ba: 'CEST', me: 'CEST', al: 'CEST', mk: 'CEST', dk: 'CEST', no: 'CEST', se: 'CEST', li: 'CEST', lu: 'CEST', mc: 'CEST', sm: 'CEST', va: 'CEST', mt: 'CEST', ad: 'CEST',
    gr: 'EEST', cy: 'EEST', bg: 'EEST', ro: 'EEST', fi: 'EEST', ee: 'EEST', lv: 'EEST', lt: 'EEST', ua: 'EEST', md: 'EEST', lb: 'EEST', ps: 'EEST', eg: 'EEST',
    us: 'EDT', ca: 'EDT', au: 'AEDT', ir: 'IRDT', bs: 'EDT', cu: 'CDT', cl: 'CLST', nz: 'NZDT', il: 'IDT', xk: 'CEST', fo: 'WEST', gi: 'CEST', sj: 'CEST', gl: 'WGST', bm: 'ADT'
  };
  function hariTerakhirBulan(y, m, dowTarget) {
    var dt = new Date(Date.UTC(y, m, 0));
    var diff = (dt.getUTCDay() - dowTarget + 7) % 7;
    return dt.getUTCDate() - diff;
  }
  function hariKeNBulan(y, m, dowTarget, n) {
    var dt = new Date(Date.UTC(y, m - 1, 1));
    var diff = (dowTarget - dt.getUTCDay() + 7) % 7;
    return 1 + diff + (n - 1) * 7;
  }
  function apakahDst(S, negOpt) {
    var neg = negOpt || negaraAktif(S) || 'id';
    if (!neg || neg === 'id') return false;
    var t = (S && S.hari != null && g.KK_KAL && g.KK_KAL.tgl) ? g.KK_KAL.tgl(S.hari) : null;
    if (!t) return false;
    var y = t.y, m = t.m, d = t.d;
    if (DST_EU[neg]) {
      if (m > 3 && m < 10) return true;
      if (m === 3) return d >= hariTerakhirBulan(y, 3, 0);
      if (m === 10) return d < hariTerakhirBulan(y, 10, 0);
      return false;
    }
    if (neg === 'eg') {
      if (y < 2023) return false;
      if (m > 4 && m < 10) return true;
      if (m === 4) return d >= hariTerakhirBulan(y, 4, 5);
      if (m === 10) return d <= hariTerakhirBulan(y, 10, 4);
      return false;
    }
    if (neg === 'us' || neg === 'ca' || neg === 'bs' || neg === 'cu') {
      if (m > 3 && m < 11) return true;
      if (m === 3) return d >= hariKeNBulan(y, 3, 0, 2);
      if (m === 11) return d < hariKeNBulan(y, 11, 0, 1);
      return false;
    }
    if (neg === 'cl') {
      if (m > 9 || m < 4) return true;
      if (m === 9) return d >= hariKeNBulan(y, 9, 0, 1);
      if (m === 4) return d < hariKeNBulan(y, 4, 0, 1);
      return false;
    }
    if (neg === 'au') {
      if (m > 10 || m < 4) return true;
      if (m === 10) return d >= hariKeNBulan(y, 10, 0, 1);
      if (m === 4) return d < hariKeNBulan(y, 4, 0, 1);
      return false;
    }
    if (neg === 'nz') {
      if (m > 9 || m < 4) return true;
      if (m === 9) return d >= hariTerakhirBulan(y, 9, 0);
      if (m === 4) return d < hariKeNBulan(y, 4, 0, 1);
      return false;
    }
    if (neg === 'il' || neg === 'xk' || neg === 'fo' || neg === 'gi' || neg === 'sj' || neg === 'gl') {
      if (m > 3 && m < 10) return true;
      if (m === 3) return d >= hariTerakhirBulan(y, 3, 0);
      if (m === 10) return d < hariTerakhirBulan(y, 10, 0);
      return false;
    }
    if (neg === 'bm') {
      if (m > 3 && m < 11) return true;
      if (m === 3) return d >= hariKeNBulan(y, 3, 0, 2);
      if (m === 11) return d < hariKeNBulan(y, 11, 0, 1);
      return false;
    }
    if (neg === 'ir') {
      if (y > 2022) return false;
      if (m > 3 && m < 9) return true;
      if (m === 3) return d >= 22;
      if (m === 9) return d < 22;
      return false;
    }
    return false;
  }
  var RE_WITA_PROV = /^(Bali|Nusa Tenggara|NTB|NTT|Kalimantan\s*(Timur|Selatan|Utara)|Kaltim|Kalsel|Kaltara|Sulawesi|Sulsel|Sulbar|Sultra|Sulteng|Sulut|Gorontalo)/i;
  var RE_WIT_PROV = /^(Maluku|Malut|Papua)/i;
  function zonaWaktu(S, lonOpt, negOpt) {
    var neg = negOpt || negaraAktif(S) || 'id';
    if (neg === 'id') {
      var kabId = (g.KK_DIRI && g.KK_DIRI.kabDi && S) ? g.KK_DIRI.kabDi(S) : (S && S.kota);
      var kObj = (kabId && g.KK_WILAYAH && g.KK_WILAYAH.kab) ? g.KK_WILAYAH.kab(kabId) : null;
      var pv = kObj && (kObj.prov || kObj.provId || '');
      if (pv) {
        if (RE_WIT_PROV.test(pv)) return 9;
        if (RE_WITA_PROV.test(pv)) return 8;
        return 7;
      }
      var lon = lonOpt;
      if (lon == null && g.KK_OJEK && g.KK_OJEK.lokasiSekarang && S) { var lk = g.KK_OJEK.lokasiSekarang(S); if (lk) lon = lk.lon; }
      if (lon == null) return 7;
      return lon >= 131 ? 9 : lon >= 114.4 ? 8 : 7;
    }
    if (neg === 'ru') {
      var lonRu = lonOpt;
      if (lonRu == null && g.KK_OJEK && g.KK_OJEK.lokasiSekarang && S) { var lkRu = g.KK_OJEK.lokasiSekarang(S); if (lkRu) lonRu = lkRu.lon; }
      if (lonRu != null) {
        if (lonRu >= 125) return 10;
        if (lonRu >= 98) return 8;
        if (lonRu >= 75) return 7;
        if (lonRu >= 55) return 5;
      }
      return 3;
    }
    if (neg === 'us' || neg === 'ca') {
      var lonNa = lonOpt;
      if (lonNa == null && g.KK_OJEK && g.KK_OJEK.lokasiSekarang && S) { var lkNa = g.KK_OJEK.lokasiSekarang(S); if (lkNa) lonNa = lkNa.lon; }
      if (lonNa != null) {
        if (lonNa <= -154) return -10; /* Hawaii (tanpa DST) */
        var dstNa = apakahDst(S, neg) ? 1 : 0;
        if (lonNa <= -138) return -9 + dstNa; /* Alaska */
        if (lonNa <= -116) return -8 + dstNa; /* Pacific (LA/SF/Seattle/Vancouver/Yukon) */
        if (lonNa <= -102) return -7 + dstNa; /* Mountain (Denver/Calgary) */
        if (lonNa <= -86) return -6 + dstNa;  /* Central (Chicago/Dallas/Winnipeg) */
        return -5 + dstNa; /* Eastern (NYC/DC/Miami/Toronto/Montreal) */
      }
    }
    if (neg === 'mx') {
      var lonMx = lonOpt;
      if (lonMx == null && g.KK_OJEK && g.KK_OJEK.lokasiSekarang && S) { var lkMx = g.KK_OJEK.lokasiSekarang(S); if (lkMx) lonMx = lkMx.lon; }
      if (lonMx != null) {
        if (lonMx <= -114) return -8; /* Baja California / Tijuana */
        if (lonMx >= -88) return -5;  /* Cancún / Quintana Roo */
      }
      return -6;
    }
    if (neg === 'br') {
      var lonBr = lonOpt;
      if (lonBr == null && g.KK_OJEK && g.KK_OJEK.lokasiSekarang && S) { var lkBr = g.KK_OJEK.lokasiSekarang(S); if (lkBr) lonBr = lkBr.lon; }
      if (lonBr != null && lonBr <= -56) return -4; /* Manaus / Amazon */
      return -3;
    }
    if (neg === 'au') {
      var lonAu = lonOpt;
      if (lonAu == null && g.KK_OJEK && g.KK_OJEK.lokasiSekarang && S) { var lkAu = g.KK_OJEK.lokasiSekarang(S); if (lkAu) lonAu = lkAu.lon; }
      if (lonAu != null) {
        if (lonAu <= 129) return 8; /* Perth / WA (AWST, tanpa DST) */
        var dstAu = apakahDst(S, 'au') ? 1 : 0;
        if (lonAu <= 141) return 9.5 + (lonAu > 136 ? dstAu : 0); /* Adelaide ACST/ACDT vs Darwin/Alice ACST */
        return 10 + dstAu; /* Sydney/Melbourne/Hobart/Brisbane AEST/AEDT */
      }
    }
    var baseTz = TZ_NEGARA[neg] != null ? TZ_NEGARA[neg] : 7;
    return baseTz + (apakahDst(S, neg) ? 1 : 0);
  }
  function labelZonaWaktu(S, lonOpt, negOpt) {
    var neg = negOpt || negaraAktif(S) || 'id';
    var tz = zonaWaktu(S, lonOpt, neg);
    if (neg === 'id') return tz === 9 ? 'WIT' : tz === 8 ? 'WITA' : 'WIB';
    if (apakahDst(S, neg) && TZ_SINGKAT_DST[neg]) return TZ_SINGKAT_DST[neg];
    var sg = TZ_SINGKAT[neg];
    if (sg) return sg;
    var jamInt = Math.trunc(tz);
    var mnt = Math.round(Math.abs(tz - jamInt) * 60);
    return 'UTC' + (tz >= 0 ? '+' : '') + jamInt + (mnt ? ':' + String(mnt).padStart(2, '0') : '');
  }
  /* Indeks biaya hidup / harga barang & jasa lokal relatif terhadap Indonesia (1.0) */
  var INDEKS_HARGA = {
    id: 1.0, vn: 0.85, kh: 0.90, la: 0.85, mm: 0.75, bd: 0.75, 'in': 0.80, pk: 0.72, np: 0.78, lk: 0.85, af: 0.70, ye: 0.85, sy: 0.75,
    ph: 1.05, th: 1.15, my: 1.25, tl: 1.10, uz: 0.85, kg: 0.80, tj: 0.78, tm: 0.95, kz: 1.15, mn: 1.05,
    cn: 1.65, tw: 1.85, tr: 1.45, ir: 0.95, iq: 1.25, jo: 1.85, lb: 1.55, az: 1.15, ge: 1.20, am: 1.15, ru: 1.35, ua: 0.95, md: 0.95, by: 1.05,
    sa: 2.25, om: 2.35, bh: 2.45, kw: 2.85, ae: 3.35, qa: 3.45,
    kr: 3.10, jp: 3.25, hk: 4.10, mo: 3.80, sg: 4.35, cx: 4.20, cc: 4.20,
    pl: 2.15, hu: 2.05, cz: 2.35, ro: 1.95, bg: 1.80, rs: 1.75, ba: 1.65, al: 1.60, mk: 1.55, gr: 2.65, cy: 2.85, pt: 2.65, es: 2.95,
    it: 3.35, de: 3.65, fr: 3.85, nl: 3.95, be: 3.80, at: 3.75, fi: 3.95, se: 4.05, dk: 4.55, ie: 4.25, gb: 4.45,
    lu: 4.75, li: 5.50, ch: 6.10, no: 5.10, is: 5.40,
    eg: 0.78, ma: 1.25, dz: 0.95, tn: 1.05, ly: 0.95, sd: 0.72, mr: 0.90,
    ng: 0.85, gh: 0.95, ci: 1.15, sn: 1.15, ml: 0.85, bf: 0.85, ne: 0.80, gn: 0.90, gw: 0.85, sl: 0.82, lr: 0.95, tg: 0.90, bj: 0.92, gm: 0.82, cv: 1.35,
    ke: 1.05, tz: 0.90, ug: 0.88, et: 0.82, rw: 0.95, bi: 0.78, so: 0.85, dj: 1.35, er: 0.90, ss: 0.92, mg: 0.80, mu: 1.65, km: 1.05, sc: 2.65, mw: 0.80, mz: 0.92, zm: 0.95, zw: 1.15,
    cd: 0.95, cg: 1.20, cm: 1.05, ga: 1.55, gq: 1.50, td: 0.90, cf: 0.95, st: 1.15, ao: 1.30,
    za: 1.35, na: 1.28, bw: 1.22, sz: 1.05, ls: 1.00,
    us: 4.55, ca: 3.95, mx: 1.65, gt: 1.35, bz: 1.75, sv: 1.45, hn: 1.25, ni: 1.15, cr: 2.05, pa: 2.15,
    cu: 1.20, jm: 1.85, ht: 1.05, do: 1.55, bs: 3.65, tt: 2.05, bb: 3.25, lc: 2.45, vc: 2.10, gd: 2.25, ag: 2.75, dm: 2.15, kn: 2.65,
    co: 1.35, ve: 1.10, gy: 1.55, sr: 1.25, ec: 1.45, pe: 1.40, br: 1.70, bo: 1.10, py: 1.15, cl: 2.15, ar: 1.55, uy: 2.55,
    au: 4.35, nz: 3.95, pg: 1.55, fj: 1.75, sb: 1.55, vu: 1.95, nc: 3.65, ws: 1.65, to: 1.70, tv: 1.85, pf: 4.10, ck: 2.85, nu: 2.60, 'as': 2.50, pw: 2.45, fm: 1.80, mh: 1.90, ki: 1.75, nr: 2.10, gu: 3.45, mp: 2.95,
    il: 4.20, xk: 1.55, fo: 4.65, gi: 4.25, sj: 5.25, gl: 4.85, bm: 5.95, pr: 3.15, ky: 4.95, aw: 3.25, cw: 2.95, gp: 3.45, gf: 3.35, fk: 3.85, re: 3.35, eh: 1.20, aq: 5.50
  };
  function indeksHargaNegara(S, negOpt) {
    var neg = negOpt || negaraAktif(S) || 'id';
    return INDEKS_HARGA[neg] != null ? INDEKS_HARGA[neg] : 2.0;
  }

  /* P607 (Tahap 6): Data UMR/Upah Minimum nyata per negara & tahun berjalan (2020–2026+, dalam mata uang lokal masing-masing negara).
     Sumber referensi historis (2020–2026): Eurostat, MHLW Jepang, MoEL Korea, MOM Singapura, KSM Malaysia, MOL Thailand, DOLE Filipina,
     MOLISA Vietnam, Kemenaker RI, Supreme Labor Council Iran, Turkiye CSGB, UK LPC, dll. Nilai 2027+ tumbuh wajar ~3,5%/tahun. */
  var UMR_LOKAL_SERI = {
    /* Asia Tenggara */
    sg: [1400, 1400, 1400, 1600, 1600, 1800, 1900],
    my: [1200, 1200, 1500, 1500, 1500, 1700, 1750],
    bn: [550, 550, 580, 600, 650, 700, 720],
    tl: [115, 115, 115, 115, 125, 135, 140],
    th: [8600, 8600, 9180, 9180, 9440, 10400, 10600],
    vn: [4420000, 4420000, 4680000, 4680000, 4960000, 4960000, 5200000],
    ph: [13960, 13960, 14820, 15860, 16770, 18070, 18500],
    kh: [775000, 785000, 800000, 820000, 835000, 850000, 865000],
    la: [1100000, 1100000, 1200000, 1600000, 2500000, 2600000, 2750000],
    mm: [125000, 125000, 135000, 151000, 177000, 195000, 205000],
    /* Asia Timur */
    jp: [162000, 166000, 173000, 182000, 192000, 204000, 212000],
    kr: [1795310, 1822480, 1914440, 2010580, 2060740, 2096270, 2150000],
    cn: [2480, 2590, 2590, 2690, 2690, 2740, 2820],
    tw: [23800, 24000, 25250, 26400, 27470, 28590, 29500],
    hk: [7800, 7800, 7800, 8320, 8320, 8760, 9000],
    mo: [6656, 6656, 6656, 6656, 7072, 7200, 7400],
    mn: [420000, 420000, 420000, 550000, 660000, 792000, 840000],
    kp: [120000, 120000, 125000, 130000, 135000, 140000, 145000],
    /* Asia Selatan */
    'in': [14800, 15500, 16500, 17200, 17800, 18500, 19200],
    bd: [8000, 8200, 8500, 12500, 12500, 13600, 14500],
    pk: [17500, 20000, 25000, 32000, 37000, 37000, 40000],
    lk: [12500, 12500, 16000, 17500, 21000, 27000, 29000],
    np: [13450, 15000, 15000, 17300, 17300, 18500, 19500],
    bt: [5000, 5200, 5500, 6000, 6500, 7000, 7500],
    mv: [4500, 4500, 4500, 4500, 4500, 5000, 5200],
    af: [5500, 5500, 6000, 6500, 7000, 7200, 7500],
    /* Asia Tengah & Kaukasus */
    kz: [42500, 42500, 60000, 70000, 85000, 90000, 100000],
    uz: [679000, 822000, 920000, 1050000, 1155000, 1270000, 1380000],
    kg: [18540, 19300, 20500, 22000, 24000, 26000, 27500],
    tj: [400, 400, 600, 600, 800, 900, 1000],
    tm: [870, 957, 1050, 1160, 1280, 1410, 1520],
    az: [250, 250, 300, 345, 345, 400, 420],
    ge: [650, 700, 780, 860, 940, 1020, 1080],
    am: [68000, 68000, 68000, 75000, 75000, 80000, 85000],
    /* Timur Tengah */
    ir: [19100000, 26550000, 41790000, 53080000, 71660000, 103900000, 125000000],
    iq: [350000, 350000, 350000, 350000, 400000, 425000, 450000],
    kw: [220, 225, 235, 245, 255, 265, 275],
    jo: [220, 260, 260, 260, 260, 290, 300],
    sa: [3000, 4000, 4000, 4000, 4000, 4200, 4400],
    ae: [3500, 3600, 3800, 4000, 4200, 4500, 4700],
    qa: [1800, 2000, 2200, 2400, 2500, 2650, 2800],
    bh: [300, 300, 300, 320, 330, 350, 360],
    om: [325, 325, 325, 325, 340, 350, 360],
    ye: [40000, 45000, 55000, 65000, 75000, 82000, 88000],
    sy: [50000, 71500, 92970, 185940, 278910, 340000, 380000],
    lb: [675000, 1200000, 2600000, 9000000, 18000000, 22000000, 25000000],
    ps: [1450, 1450, 1880, 1880, 1880, 1950, 2050],
    /* Teritori Samudra Hindia (AUD) */
    cx: [3265, 3348, 3521, 3826, 3969, 4120, 4260],
    cc: [3265, 3348, 3521, 3826, 3969, 4120, 4260],
    /* Eropa Barat, Tengah, Utara, Selatan & Timur */
    tr: [2324, 2825, 5500, 11402, 17002, 22104, 26000],
    cy: [870, 870, 885, 940, 1000, 1040, 1080],
    gr: [758, 758, 832, 910, 968, 1027, 1070],
    bg: [610, 650, 710, 780, 933, 1077, 1150],
    ro: [2230, 2300, 2550, 3000, 3700, 4050, 4300],
    rs: [40030, 43100, 47150, 54000, 64000, 72500, 78000],
    mk: [21776, 22146, 26422, 29739, 33350, 36000, 38500],
    al: [26000, 30000, 32000, 40000, 40000, 45000, 48000],
    me: [331, 331, 533, 533, 670, 720, 760],
    ba: [520, 540, 650, 700, 900, 1000, 1060],
    hr: [546, 563, 624, 700, 840, 970, 1030],
    si: [941, 1024, 1074, 1203, 1254, 1278, 1330],
    hu: [161000, 167400, 200000, 232000, 266800, 290800, 315000],
    at: [1500, 1550, 1650, 1800, 1950, 2050, 2120],
    cz: [14600, 15200, 16200, 17300, 18900, 20800, 22000],
    sk: [580, 623, 646, 700, 750, 816, 860],
    pl: [2600, 2800, 3010, 3600, 4300, 4666, 4850],
    de: [1584, 1614, 1880, 2080, 2151, 2222, 2340],
    ch: [3850, 3900, 3980, 4080, 4180, 4260, 4350],
    li: [3900, 3950, 4020, 4120, 4220, 4300, 4400],
    it: [1350, 1380, 1420, 1480, 1550, 1600, 1650],
    va: [1400, 1430, 1470, 1520, 1580, 1630, 1680],
    sm: [1450, 1480, 1520, 1580, 1640, 1700, 1750],
    mt: [777, 785, 792, 835, 925, 961, 1000],
    nl: [1654, 1685, 1756, 1995, 2134, 2193, 2260],
    be: [1594, 1626, 1842, 1955, 2070, 2112, 2170],
    lu: [2142, 2202, 2313, 2508, 2571, 2638, 2720],
    fr: [1539, 1555, 1646, 1747, 1767, 1802, 1850],
    mc: [1695, 1715, 1810, 1920, 1980, 2040, 2100],
    ad: [1083, 1121, 1157, 1286, 1376, 1447, 1500],
    es: [1108, 1126, 1167, 1260, 1323, 1381, 1430],
    pt: [741, 776, 823, 887, 957, 1015, 1065],
    gb: [1508, 1541, 1643, 1802, 1979, 2112, 2197],
    ie: [1707, 1724, 1775, 1910, 2146, 2282, 2360],
    dk: [18500, 18900, 19600, 20400, 21200, 21900, 22600],
    se: [22000, 22500, 23200, 24100, 25000, 25800, 26600],
    no: [30500, 31400, 32800, 34500, 36200, 37600, 38900],
    fi: [1850, 1890, 1960, 2040, 2120, 2190, 2260],
    is: [335000, 351000, 368000, 405000, 438000, 456000, 475000],
    lt: [607, 642, 730, 840, 924, 1038, 1100],
    lv: [430, 500, 500, 620, 700, 740, 780],
    ee: [584, 584, 654, 725, 820, 886, 940],
    ua: [4723, 6000, 6500, 6700, 8000, 8000, 8600],
    md: [2775, 2935, 3500, 4000, 5000, 5500, 6000],
    by: [375, 400, 457, 554, 626, 726, 780],
    ru: [20195, 20589, 23508, 24801, 29389, 32916, 36000],
    /* Afrika Utara (2020–2026) */
    eg: [2000, 2400, 2700, 3500, 6000, 7000, 7500],
    ma: [2828, 2828, 2970, 3111, 3111, 3266, 3380],
    dz: [20000, 20000, 20000, 20000, 20000, 22000, 23500],
    tn: [429, 429, 459, 459, 491, 528, 555],
    ly: [450, 450, 900, 1000, 1000, 1050, 1100],
    sd: [3000, 3000, 12000, 24000, 45000, 60000, 72000],
    mr: [3000, 3000, 3000, 4500, 4500, 4800, 5000],
    /* Afrika Barat (2020–2026) */
    ng: [30000, 30000, 30000, 30000, 70000, 70000, 75000],
    gh: [320, 340, 365, 402, 490, 540, 580],
    ci: [60000, 60000, 60000, 75000, 75000, 75000, 78000],
    sn: [52500, 52500, 52500, 64223, 64223, 66000, 68000],
    ml: [40000, 40000, 40000, 40000, 40000, 42000, 44000],
    bf: [34664, 34664, 34664, 45000, 45000, 45000, 47000],
    ne: [30047, 30047, 30047, 30047, 35000, 36000, 38000],
    gn: [440000, 440000, 550000, 550000, 550000, 600000, 630000],
    gw: [19030, 19030, 19030, 25000, 25000, 28000, 30000],
    sl: [600, 600, 600, 800, 800, 900, 960],
    lr: [12000, 13000, 14500, 16000, 18000, 19500, 20500],
    tg: [35000, 35000, 35000, 52500, 52500, 52500, 55000],
    bj: [40000, 40000, 40000, 52000, 52000, 52000, 54000],
    gm: [3000, 3200, 3500, 4000, 4500, 4800, 5100],
    cv: [13000, 13000, 13000, 14000, 15000, 17000, 17800],
    /* Afrika Timur (2020–2026) */
    ke: [13572, 13572, 15201, 15201, 16113, 16900, 17500],
    tz: [200000, 200000, 200000, 275000, 275000, 290000, 310000],
    ug: [250000, 260000, 280000, 300000, 320000, 350000, 370000],
    et: [1500, 1800, 2400, 3200, 4800, 6200, 7000],
    rw: [80000, 85000, 90000, 100000, 110000, 120000, 130000],
    bi: [120000, 130000, 145000, 160000, 180000, 200000, 220000],
    so: [65000, 70000, 75000, 80000, 85000, 90000, 95000],
    dj: [35000, 35000, 35000, 35000, 40000, 42000, 44000],
    er: [1800, 1850, 1900, 2000, 2100, 2200, 2300],
    ss: [80000, 120000, 180000, 260000, 420000, 560000, 650000],
    mg: [200000, 200000, 238800, 238800, 262680, 280000, 295000],
    mu: [10200, 10575, 11575, 13075, 16500, 17110, 18000],
    km: [55000, 55000, 55000, 60000, 65000, 68000, 70000],
    sc: [5800, 5800, 6200, 6500, 6800, 7200, 7500],
    mw: [35000, 50000, 50000, 50000, 90000, 96000, 108000],
    mz: [4390, 4690, 5200, 5800, 6500, 7200, 7600],
    zm: [1698, 1698, 1698, 1698, 2313, 2500, 2680],
    zw: [120, 130, 145, 160, 175, 185, 195],
    /* Afrika Tengah (2020–2026) */
    cd: [185000, 195000, 210000, 240000, 280000, 310000, 340000],
    cg: [90000, 90000, 90000, 90000, 90000, 95000, 98000],
    cm: [36270, 36270, 36270, 41875, 43969, 45000, 47000],
    ga: [150000, 150000, 150000, 150000, 150000, 155000, 160000],
    gq: [129035, 129035, 129035, 129035, 135000, 140000, 145000],
    td: [59995, 59995, 59995, 59995, 65000, 68000, 70000],
    cf: [35000, 35000, 35000, 35000, 38000, 40000, 42000],
    st: [1100, 1100, 2500, 2500, 2500, 2650, 2800],
    ao: [21454, 32181, 32181, 32181, 70000, 100000, 110000],
    /* Afrika Selatan (2020–2026) */
    za: [3850, 4050, 4330, 4750, 5150, 5420, 5680],
    na: [2400, 2500, 2650, 2800, 3000, 3510, 3750],
    bw: [1450, 1520, 1600, 1750, 1950, 2100, 2250],
    sz: [1800, 1900, 2050, 2200, 2380, 2520, 2650],
    ls: [2200, 2320, 2480, 2640, 2820, 2980, 3150],
    /* Cadangan negara global */
    us: [1730, 1850, 2080, 2200, 2320, 2420, 2520],
    ca: [2420, 2500, 2600, 2750, 2900, 3000, 3100],
    mx: [3697, 4251, 5186, 6223, 7468, 8364, 8900],
    /* Amerika Tengah (2020–2026) */
    gt: [2825, 2825, 2959, 3166, 3384, 3723, 3900],
    bz: [640, 640, 640, 975, 975, 1020, 1060],
    sv: [304, 304, 365, 365, 365, 408, 425],
    hn: [10022, 10424, 11000, 11900, 13156, 13985, 14600],
    ni: [6400, 6590, 7050, 7755, 8538, 9100, 9600],
    cr: [316964, 317915, 326178, 352164, 358609, 367108, 380000],
    pa: [585, 585, 600, 600, 636, 650, 680],
    /* Karibia (2020–2026) */
    cu: [2100, 2100, 2100, 2100, 2500, 3000, 3400],
    jm: [30300, 30300, 39000, 56300, 65000, 69300, 74000],
    ht: [11000, 13000, 17800, 20000, 23000, 26000, 28500],
    do: [17610, 21000, 21000, 24150, 24990, 27988, 29500],
    bs: [910, 910, 910, 1126, 1126, 1180, 1240],
    tt: [3033, 3033, 3033, 3033, 3553, 3700, 3900],
    bb: [1100, 1473, 1473, 1473, 1520, 1600, 1680],
    lc: [900, 950, 1000, 1080, 1131, 1200, 1260],
    vc: [800, 850, 900, 950, 1080, 1150, 1220],
    gd: [950, 1000, 1050, 1100, 1200, 1280, 1350],
    ag: [1420, 1420, 1420, 1560, 1560, 1640, 1720],
    dm: [700, 750, 800, 860, 920, 980, 1040],
    kn: [1560, 1560, 1560, 1560, 1860, 2050, 2160],
    /* Amerika Selatan (2020–2026) */
    co: [877803, 908526, 1000000, 1160000, 1300000, 1423500, 1520000],
    ve: [120, 160, 240, 380, 1200, 2200, 3200],
    gy: [44200, 44200, 60147, 60147, 60147, 65000, 70000],
    sr: [2800, 3200, 4000, 6670, 8450, 9600, 10600],
    ec: [400, 400, 425, 450, 460, 470, 485],
    pe: [930, 930, 1025, 1025, 1025, 1130, 1180],
    br: [1045, 1100, 1212, 1320, 1412, 1518, 1621],
    bo: [2122, 2164, 2250, 2362, 2500, 2750, 2900],
    py: [2192839, 2289324, 2550307, 2680373, 2798309, 2899048, 3020000],
    cl: [320500, 337000, 400000, 460000, 500000, 529000, 555000],
    ar: [16875, 28080, 47850, 118000, 268056, 317800, 385000],
    uy: [16300, 17930, 19364, 21107, 22268, 23604, 24800],
    au: [3265, 3348, 3521, 3826, 3969, 4120, 4260],
    /* Oseania & Pasifik (2020–2026) */
    nz: [3276, 3466, 3674, 3934, 4012, 4100, 4220],
    pg: [600, 610, 620, 640, 660, 690, 720],
    fj: [470, 500, 580, 695, 780, 865, 920],
    sb: [1400, 1450, 1500, 1560, 1620, 1700, 1780],
    vu: [38000, 38000, 42000, 52000, 54000, 56000, 58500],
    nc: [152000, 155000, 162000, 168000, 172000, 176000, 181000],
    ws: [520, 530, 560, 620, 680, 720, 760],
    to: [620, 640, 670, 700, 740, 780, 820],
    tv: [520, 540, 560, 580, 610, 640, 670],
    pf: [153000, 156000, 163000, 169000, 173000, 178000, 183000],
    ck: [1380, 1420, 1480, 1560, 1640, 1720, 1800],
    nu: [1200, 1250, 1300, 1360, 1420, 1480, 1540],
    'as': [980, 1020, 1060, 1100, 1150, 1200, 1250],
    pw: [600, 620, 650, 680, 720, 760, 800],
    fm: [460, 480, 500, 520, 550, 580, 610],
    mh: [520, 540, 560, 590, 620, 650, 680],
    ki: [450, 470, 490, 520, 550, 580, 610],
    nr: [680, 700, 740, 780, 820, 860, 900],
    gu: [1510, 1560, 1600, 1640, 1690, 1740, 1800],
    mp: [1250, 1280, 1310, 1350, 1390, 1430, 1480],
    /* Pelengkap 195/195 PBB, Kepulauan Dunia & Antartika */
    il: [5300, 5300, 5300, 5572, 5880, 6248, 6500],
    xk: [170, 170, 250, 264, 350, 380, 410],
    fo: [18500, 19000, 19600, 20400, 21200, 22000, 22800],
    gi: [1320, 1380, 1450, 1540, 1640, 1720, 1800],
    sj: [31500, 32400, 33800, 35500, 37200, 38600, 40000],
    gl: [17500, 18000, 18600, 19400, 20200, 21000, 21800],
    bm: [2600, 2700, 2800, 2840, 2900, 2980, 3080],
    pr: [1260, 1320, 1470, 1640, 1820, 1880, 1950],
    ky: [1040, 1080, 1120, 1180, 1240, 1300, 1360],
    aw: [1815, 1815, 1815, 1893, 1986, 2050, 2120],
    cw: [1667, 1667, 1667, 1742, 1848, 1920, 1990],
    gp: [1539, 1555, 1646, 1747, 1767, 1802, 1850],
    gf: [1539, 1555, 1646, 1747, 1767, 1802, 1850],
    fk: [1450, 1500, 1560, 1650, 1750, 1840, 1920],
    re: [1539, 1555, 1646, 1747, 1767, 1802, 1850],
    eh: [2828, 2828, 2970, 3111, 3111, 3266, 3380],
    aq: [2600, 2700, 2850, 3000, 3150, 3300, 3450]
  };
  var UMR_ID_REF_2026 = 3800000; /* rata-rata nasional UMK Indonesia basis 2026 (dikalikan fu(S) untuk tahun berjalan) */
  var INFLASI_GLOB_2026 = [0.85, 0.87, 0.91, 0.95, 0.97, 0.99, 1.00]; /* faktor harga historis relatif 2026 */
  /* Tarif Travel Antarkota (shuttle/MPV per kursi) nyata basis 2026 dalam mata uang lokal: [perKm, tetap, minimal, tambahLaut] */
  var TARIF_TRAVEL_LOKAL = {
    sg: [0.55, 6.0, 12.0, 22.0],
    my: [0.18, 8.0, 15.0, 25.0],
    bn: [0.18, 4.0, 8.0, 15.0],
    tl: [0.16, 2.5, 5.0, 12.0],
    th: [1.60, 75, 140, 280],
    vn: [1800, 40000, 80000, 150000],
    ph: [4.20, 80, 160, 350],
    kh: [320, 8000, 16000, 30000],
    la: [1600, 35000, 70000, 120000],
    mm: [90, 3000, 6000, 12000],
    jp: [20, 700, 1200, 2800],
    kr: [110, 4500, 8500, 18000],
    cn: [0.42, 15, 30, 65],
    tw: [2.60, 75, 150, 350],
    hk: [1.05, 22, 42, 95],
    mo: [1.00, 20, 38, 85],
    'in': [3.20, 80, 160, 320],
    bd: [4.20, 90, 180, 350],
    pk: [10.0, 220, 450, 900],
    ir: [3200, 150000, 300000, 600000],
    sa: [0.22, 15, 30, 60],
    ae: [0.32, 15, 30, 65],
    qa: [0.28, 12, 25, 55],
    tr: [2.20, 65, 130, 260],
    de: [0.16, 7.5, 12.0, 22.0],
    fr: [0.16, 7.5, 12.0, 22.0],
    nl: [0.17, 7.5, 12.0, 22.0],
    be: [0.16, 7.0, 11.5, 20.0],
    at: [0.16, 7.0, 12.0, 20.0],
    it: [0.14, 6.0, 10.5, 20.0],
    es: [0.13, 5.5, 9.5, 18.0],
    pt: [0.11, 4.5, 8.0, 16.0],
    gb: [0.16, 6.5, 11.0, 22.0],
    ie: [0.16, 6.5, 11.0, 22.0],
    ch: [0.25, 11.0, 18.0, 32.0],
    no: [2.40, 95, 160, 320],
    se: [1.90, 75, 130, 260],
    dk: [1.50, 60, 105, 210],
    pl: [0.48, 18, 35, 70],
    cz: [3.20, 110, 200, 400],
    ru: [4.80, 160, 320, 650],
    eg: [2.40, 80, 140, 320],
    ma: [0.65, 22, 40, 95],
    dz: [7.50, 260, 480, 950],
    tn: [0.22, 8.0, 15.0, 35.0],
    ly: [0.35, 12.0, 24.0, 55.0],
    sd: [45, 1600, 3000, 6500],
    mr: [2.20, 80, 150, 350],
    ng: [85, 2500, 4500, 12000],
    gh: [0.95, 30, 55, 140],
    ci: [38, 1200, 2200, 5500],
    sn: [38, 1200, 2200, 5500],
    ml: [35, 1100, 2000, 5000],
    bf: [35, 1100, 2000, 5000],
    ne: [34, 1000, 1900, 4800],
    gn: [520, 16000, 30000, 75000],
    gw: [34, 1000, 1900, 4800],
    sl: [1.40, 45, 85, 210],
    lr: [12, 380, 700, 1800],
    tg: [35, 1100, 2000, 5000],
    bj: [35, 1100, 2000, 5000],
    gm: [4.2, 130, 240, 600],
    cv: [7.5, 240, 450, 1800],
    ke: [8.5, 260, 480, 1200],
    tz: [155, 4800, 9000, 28000],
    ug: [220, 6800, 12500, 30000],
    et: [7.5, 220, 420, 1000],
    rw: [82, 2500, 4500, 11000],
    bi: [165, 5000, 9500, 22000],
    so: [35, 1100, 2000, 5000],
    dj: [14, 420, 800, 2000],
    er: [1.0, 30, 60, 150],
    ss: [220, 6500, 12000, 28000],
    mg: [250, 7800, 14500, 48000],
    mu: [4.5, 140, 260, 1200],
    km: [30, 900, 1700, 7500],
    sc: [1.8, 55, 110, 480],
    mw: [100, 3200, 6000, 15000],
    mz: [4.0, 125, 230, 650],
    zm: [1.65, 52, 95, 240],
    zw: [0.08, 2.5, 4.5, 12],
    cd: [175, 5500, 10000, 25000],
    cg: [42, 1350, 2500, 6200],
    cm: [38, 1200, 2200, 5500],
    ga: [52, 1650, 3000, 7500],
    gq: [50, 1600, 2900, 9500],
    td: [36, 1150, 2100, 5200],
    cf: [38, 1200, 2200, 5500],
    st: [1.5, 48, 90, 420],
    ao: [65, 2000, 3800, 9500],
    za: [1.45, 45, 85, 220],
    na: [1.55, 50, 95, 240],
    bw: [1.10, 35, 65, 180],
    sz: [1.30, 40, 75, 200],
    ls: [1.25, 38, 70, 190],
    /* Asia & Eropa pelengkap agar 149/149 negara LN memiliki tarif travel lokal realistis */
    iq: [95, 3000, 5500, 14000], kw: [0.045, 1.5, 3.0, 8.0], jo: [0.08, 2.5, 5.0, 14], bh: [0.06, 2.0, 4.0, 12], om: [0.055, 1.8, 3.5, 10], ye: [22, 700, 1200, 3500],
    sy: [1200, 35000, 65000, 160000], lb: [9000, 280000, 500000, 1200000], ps: [0.42, 14, 26, 65],
    kz: [38, 1200, 2200, 6000], kg: [6.0, 190, 350, 950], uz: [900, 28000, 50000, 130000], tm: [0.28, 9, 16, 45], tj: [0.85, 28, 50, 130], af: [5.0, 160, 300, 800],
    np: [10, 320, 600, 1600], bt: [7.5, 240, 450, 1200], lk: [22, 700, 1300, 3500], mv: [2.2, 65, 120, 420],
    az: [0.14, 4.5, 8.5, 24], ge: [0.22, 7.0, 13, 36], am: [32, 1000, 1800, 5000], mn: [280, 9000, 16000, 42000], kp: [65, 2000, 3800, 9500], cx: [0.42, 14, 26, 85], cc: [0.42, 14, 26, 85],
    cy: [0.22, 7.5, 14, 48], gr: [0.20, 6.5, 12, 42], bg: [0.28, 9.0, 16, 45], ro: [0.75, 24, 44, 120], rs: [16, 520, 950, 2600], mk: [8.5, 270, 500, 1350],
    al: [14, 450, 820, 2200], me: [0.15, 5.0, 9.5, 28], ba: [0.28, 9.0, 16, 45], hr: [0.19, 6.0, 11, 38], si: [0.20, 6.5, 12, 35], hu: [55, 1800, 3400, 9500],
    sk: [0.18, 6.0, 11, 32], li: [0.42, 14, 26, 65], va: [0.25, 8.0, 15, 42], sm: [0.24, 7.5, 14, 40], mt: [0.20, 6.5, 12, 45], lu: [0.28, 9.5, 18, 48],
    mc: [0.32, 11, 20, 55], ad: [0.22, 7.5, 14, 40], fi: [0.26, 9.0, 17, 52], is: [48, 1600, 3000, 9500], lt: [0.17, 5.5, 10, 32], lv: [0.17, 5.5, 10, 32],
    ee: [0.18, 6.0, 11, 36], ua: [3.2, 105, 195, 520], md: [1.5, 48, 90, 240], by: [0.26, 8.5, 16, 45],
    /* Benua Amerika (35 negara) */
    us: [0.20, 9.5, 16.0, 42.0], ca: [0.24, 11.0, 18.0, 48.0], mx: [1.35, 42, 78, 220],
    gt: [0.55, 18, 32, 95], bz: [0.18, 6.0, 11, 32], sv: [0.09, 3.0, 5.5, 16], hn: [1.75, 55, 100, 290], ni: [2.4, 75, 140, 390], cr: [48, 1550, 2850, 7800], pa: [0.11, 3.8, 7.0, 24],
    cu: [2.2, 70, 130, 450], jm: [14, 450, 820, 2800], ht: [10, 320, 600, 1950], do: [4.8, 155, 290, 980], bs: [0.22, 8.0, 15, 52], tt: [0.70, 24, 44, 150], bb: [0.26, 9.0, 17, 58], lc: [0.34, 11, 21, 72], vc: [0.32, 10.5, 20, 68], gd: [0.32, 10.5, 20, 68], ag: [0.36, 12, 22, 76], dm: [0.32, 10.5, 20, 68], kn: [0.35, 11.5, 21, 74],
    co: [310, 9800, 18500, 54000], ve: [2.6, 85, 160, 480], gy: [18, 580, 1050, 3200], sr: [3.2, 105, 195, 620], ec: [0.085, 2.8, 5.2, 16], pe: [0.30, 9.5, 18, 52], br: [0.48, 16, 30, 88], bo: [0.52, 17, 32, 95], py: [480, 15500, 28500, 82000], cl: [82, 2650, 4900, 14500], ar: [95, 3100, 5800, 16800], uy: [4.2, 135, 250, 740],
    /* Oseania, Pasifik, Kepulauan Dunia & Antartika */
    au: [0.28, 12.0, 20.0, 54.0], nz: [0.30, 13.0, 22.0, 58.0], pg: [0.40, 13.0, 24.0, 72.0], fj: [0.22, 7.5, 14.0, 45.0],
    sb: [0.90, 28, 52, 160], vu: [16, 520, 950, 3200], nc: [22, 720, 1350, 4200], ws: [0.34, 11, 20, 64], to: [0.30, 10, 18, 58],
    tv: [0.20, 7.0, 13, 42], pf: [24, 780, 1450, 4800], ck: [0.34, 12, 22, 68], nu: [0.30, 10, 19, 60], 'as': [0.20, 7.0, 13, 40],
    pw: [0.20, 7.0, 13, 42], fm: [0.18, 6.0, 11, 36], mh: [0.19, 6.5, 12, 38], ki: [0.22, 7.5, 14, 45], nr: [0.22, 7.5, 14, 45],
    gu: [0.22, 8.0, 15, 48], mp: [0.20, 7.5, 14, 45],
    il: [0.65, 22, 40, 110], xk: [0.11, 3.8, 7.0, 22], fo: [1.8, 62, 115, 360], gi: [0.19, 6.5, 12, 36], sj: [2.8, 95, 180, 560],
    gl: [2.1, 72, 135, 440], bm: [0.32, 12, 22, 72], pr: [0.18, 6.5, 12, 38], ky: [0.26, 9.0, 17, 56], aw: [0.34, 11.5, 22, 72],
    cw: [0.34, 11.5, 22, 72], gp: [0.18, 6.5, 12, 40], gf: [0.19, 6.8, 12.5, 42], fk: [0.22, 8.0, 15, 50], re: [0.17, 6.0, 11, 38],
    eh: [0.75, 24, 44, 120], aq: [0.40, 16.0, 32.0, 120.0]
  };

  function tahunGame(S) {
    if (S && S.hari != null && g.KK_KAL && g.KK_KAL.tgl) return g.KK_KAL.tgl(S.hari).y;
    return 2020;
  }
  function seriNilaiTahun(seri, thn, tumbuhPost2026) {
    if (!seri || !seri.length) return 0;
    var idx = thn - 2020;
    if (idx <= 0) return seri[0];
    if (idx < seri.length) return seri[idx];
    var akhir = seri[seri.length - 1];
    return akhir * Math.pow(1 + (tumbuhPost2026 || 0.035), idx - (seri.length - 1));
  }
  function umrIndoRef(S) {
    var fu = (g.KK_SEJARAH && g.KK_SEJARAH.fu && S && S.hari != null) ? g.KK_SEJARAH.fu(S) : 1;
    return Math.max(2500000, Math.round(UMR_ID_REF_2026 * fu));
  }
  function faktorTahunHargaNegara(S, negOpt) {
    var neg = negOpt || negaraAktif(S) || 'id';
    if (neg === 'id') return (g.KK_SEJARAH && g.KK_SEJARAH.fh && S) ? g.KK_SEJARAH.fh(S) : 1;
    var thn = tahunGame(S);
    var seri = UMR_LOKAL_SERI[neg];
    var fGlob = seriNilaiTahun(INFLASI_GLOB_2026, thn, 0.03);
    if (!seri) return fGlob;
    var rUpah = seriNilaiTahun(seri, thn, 0.035) / Math.max(1, seri[seri.length - 1]);
    /* Negara inflasi tinggi (Turki, Iran, Lebanon, Suriah, Laos, Pakistan, Myanmar, Sri Lanka) ikuti laju nominal lokalnya */
    var inflasiTinggi = /^(ir|tr|lb|sy|la|pk|mm|lk|ua|ye|hu|eg|sd|ng|gh|sl|et|ss|mw|cd|ao|ar|ve|cu|ht|sr)$/.test(neg);
    return inflasiTinggi ? rUpah : (fGlob * 0.55 + rUpah * 0.45);
  }
  function umrNegara(S, negOpt) {
    var neg = negOpt || negaraAktif(S) || 'id';
    var thn = tahunGame(S);
    if (neg === 'id') {
      var kId = (S && g.KK_DIRI && g.KK_DIRI.kota) ? g.KK_DIRI.kota(S) : null;
      var rpId = (kId && kId.umk) ? Math.round(kId.umk) : umrIndoRef(S);
      return { neg: 'id', tahun: thn, mata: 'IDR', simbol: 'Rp', lokal: rpId, rp: rpId, format: 'Rp' + rpId.toLocaleString('id-ID'), faktorVsIndo: 1 };
    }
    var im = infoMataUang(S, neg);
    var seri = UMR_LOKAL_SERI[neg];
    var lokal;
    if (seri) {
      lokal = seriNilaiTahun(seri, thn, 0.035);
      lokal = im.des >= 2 ? Math.round(lokal) : Math.round(lokal / 100) * 100;
      if (lokal < 1) lokal = Math.max(1, Math.round(seri[0]));
    } else {
      var rpEst = Math.round(umrIndoRef(S) * indeksHargaNegara(S, neg));
      lokal = dariRupiah(S, rpEst, im);
    }
    var rpVal = Math.max(500000, Math.round(lokal * Math.max(0.05, im.kurs || 1) / 1000) * 1000);
    return {
      neg: neg, tahun: thn, mata: im.mata, simbol: im.simbol,
      lokal: lokal, rp: rpVal,
      format: formatNominalLokal(lokal, im),
      faktorVsIndo: Math.max(0.25, rpVal / Math.max(1, umrIndoRef(S)))
    };
  }
  function faktorGajiNegara(S, negOpt) {
    var neg = negOpt || negaraAktif(S) || 'id';
    if (neg === 'id') return 1;
    return umrNegara(S, neg).faktorVsIndo;
  }
  function tarifTravelNegara(S, j, mobil, negOpt) {
    if (!j) return 50000;
    var negA = negOpt || (j.simpul && j.simpul.length ? negaraKab(j.simpul[0]) : negaraAktif(S)) || 'id';
    var negB = (!negOpt && j.simpul && j.simpul.length > 1) ? negaraKab(j.simpul[j.simpul.length - 1]) : negA;
    function hitungSatu(neg) {
      if (!neg || neg === 'id') {
        var fhId = (g.KK_SEJARAH && g.KK_SEJARAH.fh && S) ? g.KK_SEJARAH.fh(S) : 1;
        var baseId = (Math.max(50000, j.km * 520 + 25000) + (j.laut ? 40000 : 0)) * fhId;
        return Math.round(baseId / 5000) * 5000;
      }
      var im = infoMataUang(S, neg);
      var fTh = faktorTahunHargaNegara(S, neg);
      var spec = TARIF_TRAVEL_LOKAL[neg];
      var perKmL, tetapL, minL, lautL;
      if (spec) {
        perKmL = spec[0] * fTh; tetapL = spec[1] * fTh; minL = spec[2] * fTh; lautL = spec[3] * fTh;
      } else {
        var nMeta = NEGARA[neg];
        if (nMeta && nMeta.tarifKm > 0) {
          perKmL = nMeta.tarifKm * 0.68 * fTh;
          tetapL = Math.max(nMeta.tarifMin || 1, nMeta.tarifKm * 28) * fTh;
          minL = tetapL * 1.65;
          lautL = tetapL * 3.0;
        } else {
          var fhFb = (g.KK_SEJARAH && g.KK_SEJARAH.fh && S) ? g.KK_SEJARAH.fh(S) : 1;
          return Math.round((Math.max(50000, j.km * 520 + 25000) + (j.laut ? 40000 : 0)) * fhFb * indeksHargaNegara(S, neg) / 5000) * 5000;
        }
      }
      var lokTotal = Math.max(minL, j.km * perKmL + tetapL) + (j.laut ? lautL : 0);
      return Math.max(10000, Math.round(lokTotal * Math.max(0.05, im.kurs || 1) / 1000) * 1000);
    }
    var rpDasar = negA === negB ? hitungSatu(negA) : Math.round((hitungSatu(negA) + hitungSatu(negB)) / 2 / 1000) * 1000;
    if (!mobil) return rpDasar;
    var peng = (g.KK_RUTE && g.KK_RUTE.pengaliTravelMobil) ? g.KK_RUTE.pengaliTravelMobil(mobil) : ((g.KK_RUTE && g.KK_RUTE.pengaliKelasMobil) ? g.KK_RUTE.pengaliKelasMobil(mobil) : 1);
    return Math.max(5000, Math.round(rpDasar * peng / 1000) * 1000);
  }
  function faktorTarifTransport(S, negOpt) {
    var neg = negOpt || negaraAktif(S) || 'id';
    if (neg === 'id') return 1;
    var jContoh = { km: 100, laut: false, simpul: [] };
    var rpNeg = tarifTravelNegara(S, jContoh, null, neg);
    var rpId = tarifTravelNegara(S, jContoh, null, 'id');
    return Math.max(0.35, Math.min(18, rpNeg / Math.max(1, rpId)));
  }
  function tarifOjolNegara(S, negOpt) {
    var neg = negOpt || negaraAktif(S) || 'id';
    if (neg === 'id') return null;
    var fTr = faktorTarifTransport(S, neg);
    var fhId = (g.KK_SEJARAH && g.KK_SEJARAH.fh && S) ? g.KK_SEJARAH.fh(S) : 1;
    return {
      minimal: Math.max(5000, Math.round(10500 * fhId * fTr / 500) * 500),
      kmMinimal: 3,
      perKm: Math.max(1000, Math.round(2600 * fhId * fTr / 100) * 100)
    };
  }
  function formatDariRp(S, rpJml, opsi) {
    opsi = opsi || {};
    if (opsi.rp) return 'Rp' + Math.round(+rpJml || 0).toLocaleString('id-ID');
    var info = infoMataUang(S, opsi.neg);
    if (!info || !info.asing) return 'Rp' + Math.round(+rpJml || 0).toLocaleString('id-ID');
    var nomRp = (+rpJml || 0) * (opsi.pakaiIndeks ? indeksHargaNegara(S, info.neg) : 1);
    return formatNominalLokal(dariRupiah(S, nomRp, info), info);
  }
  function rumahDiLN(S) {
    var w = S && S.rumah && S.rumah.wilayah;
    var kb = (w && w.kabId) || (S && S.kota);
    return !!(kb && negaraKab(kb) !== 'id');
  }
  function pindahKe(S, kab, kec) {
    if (g.KK_WILAYAH && S.ojek) { S.ojek.lokasi = g.KK_WILAYAH.titikAwal(kab, kec); if (S.diri) S.diri.posisi = 'kedai'; }
  }
  function posUntukKab(S) { /* pos yang bisa dipakai dari lokasi sekarang */
    var l = lokSekarang(S), kab = l && l.kabId, neg = diLN(S) ? S.ln.neg : 'id', hasil = [];
    POS.forEach(function (p) {
      if (neg === 'id' && p.indo && p.indo[0] === kab) hasil.push({ pos: p, arah: 'masuk', ke: p.neg, dariSisi: p.indo, keSisi: p.luar });
      else if (neg !== 'id') {
        if (p.indo && p.neg === neg) hasil.push({ pos: p, arah: 'pulang', ke: 'id', dariSisi: p.luar, keSisi: p.indo });
        if (p.luar2 && p.neg === neg) hasil.push({ pos: p, arah: 'lintas', ke: p.neg2, dariSisi: p.luar, keSisi: p.luar2 });
        if (p.luar2 && p.neg2 === neg) hasil.push({ pos: p, arah: 'lintas', ke: p.neg, dariSisi: p.luar2, keSisi: p.luar });
      }
    });
    return hasil;
  }
  /* daftar untuk tampilan: semua pos relevan + alasan bila belum bisa dilewati */
  function daftarPos(S) {
    var l = siapkan(S), neg = diLN(S) ? S.ln.neg : 'id', lok = lokSekarang(S), kab = lok && lok.kabId, out = [];
    POS.forEach(function (p) {
      if (neg === 'id') { if (p.indo) out.push({ pos: p, arah: 'masuk', ke: p.neg, bisa: !!(p.indo && p.indo[0] === kab), alasan: (p.indo[0] !== kab) ? 'Harus berada di ' + (g.KK_WILAYAH.kab(p.indo[0]) || {}).nama : '' }); }
      else if (p.neg === neg || p.neg2 === neg) {
        var sisi = (p.neg === neg) ? p.luar : p.luar2;
        var ok = sisi[0] === kab, al = ok ? '' : 'Harus berada di ' + ((g.KK_WILAYAH.kab(sisi[0]) || {}).nama || sisi[0]);
        if (p.indo && p.neg === neg) out.push({ pos: p, arah: 'pulang', ke: 'id', bisa: ok, alasan: al });
        if (p.luar2) out.push({ pos: p, arah: 'lintas', ke: p.neg === neg ? p.neg2 : p.neg, bisa: ok, alasan: al });
      }
    });
    return out;
  }
  function aturanMasukNegara(S, ke) {
    var ln = siapkan(S), N = NEGARA[ke];
    if (!punyaPaspor(S)) return 'Wajib punya E-Paspor RI dulu (menu Imigrasi). Tanpa paspor tidak bisa melewati imigrasi ' + N.nama + '.';
    if ((S.hari || 0) < ln.ban[ke]) return '🚫 Kamu dilarang masuk ' + N.nama + ' sampai hari ke-' + ln.ban[ke] + ' (' + (ln.ban[ke] - S.hari) + ' hari lagi) karena overstay.';
    return null;
  }
  function bayarBus(S, km) { /* bus lokal dalam mata uang negara yang sedang dikunjungi (auto-FX jika dompet lokal kosong) */
    var neg = S.ln && NEGARA[S.ln.neg]; if (!neg) return 'Bus lokal hanya di luar negeri.';
    var tarif = Math.round(Math.max(neg.tarifMin, km * neg.tarifKm) * 100) / 100;
    var by = g.KK_EKO.bayarLn(S, neg.mata, tarif, 'Bus ' + km.toFixed(1) + ' km');
    if (by === true) return tarif;
    var rFxBus = bayarAutoFxUniversal(S, S.ln.neg, tarif, 'Bus ' + km.toFixed(1) + ' km', 'dompet');
    if (rFxBus && rFxBus.ok) return tarif;
    return by;
  }
  function lintas(S, idPos, arah) {
    var ln = siapkan(S), opsi = daftarPos(S).filter(function (o) { return o.pos.id === idPos && o.arah === arah; })[0];
    if (!opsi) return 'Pos lintas batas tidak tersedia dari lokasimu sekarang.';
    if (!opsi.bisa) return opsi.alasan || 'Belum bisa melewati pos ini.';
    var p = opsi.pos, ke = opsi.ke;
    if (ke !== 'id') { var tolak = aturanMasukNegara(S, ke); if (tolak) return tolak; }
    if (p.biayaRp > 0) {
      var byF = g.KK_UANG.bayarPilihan(S, p.biayaRp, 'Tiket lintas batas ' + p.nama, S._metodeBayar || 'bank', { tanpaIndeks: true });
      if (byF !== true) return byF;
    }
    if (arah === 'masuk') {
      if (S.sg && S.sg.diSG) return 'Kamu masih di Singapura.';
      var N = NEGARA[ke], ketVoa = '';
      if (N.voaUsd > 0) {
        var eUsd = g.KK_EKO && g.KK_EKO.siapkan ? g.KK_EKO.siapkan(S) : null;
        if (eUsd && (eUsd.tabunganUsd || 0) >= N.voaUsd) {
          eUsd.tabunganUsd = Math.round((eUsd.tabunganUsd - N.voaUsd) * 100) / 100;
          ketVoa = ' Biaya Visa on Arrival $' + N.voaUsd + ' USD dipotong dari Dompet USD.';
        } else {
          var kursV = (g.KK_EKO && g.KK_EKO.kursLn) ? g.KK_EKO.kursLn(S, 'USD') : 14500;
          var rpVoa = Math.round(N.voaUsd * kursV);
          var byV = g.KK_UANG.bayarPilihan(S, rpVoa, 'Visa on Arrival ' + N.nama + ' ($' + N.voaUsd + ')', S._metodeBayar || 'bank');
          if (byV !== true) return 'Butuh $' + N.voaUsd + ' USD (atau Rp' + rpVoa.toLocaleString('id-ID') + ') untuk Visa on Arrival ' + N.nama + '.';
          ketVoa = ' Visa on Arrival $' + N.voaUsd + ' (Rp' + rpVoa.toLocaleString('id-ID') + ') terbayar.';
        }
      }
      pindahKe(S, p.luar[0], p.luar[1]);
      ln.neg = ke; ln.masuk = S.hari; ln.batas = S.hari + N.hari;
      setAksesLn(ke);
      return { ok: true, menit: 90, teks: N.bendera + ' Lolos imigrasi ' + p.nama + '!' + ketVoa + ' Izin tinggal ' + N.hari + ' hari (sampai hari ke-' + ln.batas + '). Transaksi di ' + N.nama + ' memakai ' + N.mata + ' (' + N.simbol + ').' };
    }
    if (arah === 'pulang') {
      if (rumahDiLN(S)) return 'Rumah/basecamp kamu masih di luar negeri. Pindahkan domisili ke Indonesia dulu.';
      pindahKe(S, p.indo[0], p.indo[1]);
      ln.neg = 'id'; ln.batas = -1; setAksesLn('id');
      if (S.ojek) S.ojek.lokasi = g.KK_WILAYAH.titikAwal(p.indo[0], p.indo[1]);
      return { ok: true, menit: 90, teks: '🇮🇩 Kembali ke Indonesia lewat ' + p.nama + '. Pemilih wilayah luar negeri ditutup lagi.' };
    }
    var Nb = NEGARA[ke], ketVoaL = '';
    var stVL = (g.KK_VISA && g.KK_VISA.statusVisa) ? g.KK_VISA.statusVisa(S, ke) : 'belum';
    if (Nb && Nb.voaUsd > 0 && stVL !== 'warga' && stVL !== 'siap') {
      var eUsdL = g.KK_EKO && g.KK_EKO.siapkan ? g.KK_EKO.siapkan(S) : null;
      if (eUsdL && (eUsdL.tabunganUsd || 0) >= Nb.voaUsd) {
        eUsdL.tabunganUsd = Math.round((eUsdL.tabunganUsd - Nb.voaUsd) * 100) / 100;
        ketVoaL = ' Visa on Arrival $' + Nb.voaUsd + ' USD dipotong dari Dompet USD.';
      } else {
        var kursVL = (g.KK_EKO && g.KK_EKO.kursLn) ? g.KK_EKO.kursLn(S, 'USD') : 14500;
        var rpVoaL = Math.round(Nb.voaUsd * kursVL);
        var byVL = g.KK_UANG.bayarPilihan(S, rpVoaL, 'Visa on Arrival ' + Nb.nama + ' ($' + Nb.voaUsd + ')', S._metodeBayar || 'bank', { tanpaIndeks: true });
        if (byVL !== true) return 'Butuh $' + Nb.voaUsd + ' USD (atau Rp' + rpVoaL.toLocaleString('id-ID') + ') untuk Visa on Arrival ' + Nb.nama + '.';
        ketVoaL = ' Visa on Arrival $' + Nb.voaUsd + ' terbayar.';
      }
    }
    pindahKe(S, (ke === p.neg ? p.luar : p.luar2)[0], (ke === p.neg ? p.luar : p.luar2)[1]);
    ln.neg = ke; ln.masuk = S.hari; ln.batas = S.hari + Nb.hari;
    setAksesLn(ke);
    return { ok: true, menit: 60, teks: Nb.bendera + ' Masuk ' + Nb.nama + ' lewat ' + p.nama + '.' + ketVoaL + ' Izin tinggal ' + Nb.hari + ' hari (sampai hari ke-' + ln.batas + ').' };
  }
  function infoNegaraLn(kode) {
    return NEGARA[kode] || { nama: NAMA_NEGARA_ID[kode] || String(kode || 'Luar Negeri').toUpperCase(), hari: 30, bendera: '🌍' };
  }
  function deportasi(S, sebab, hariIni) {
    var ln = S.ln, neg = ln.neg, N = infoNegaraLn(neg);
    ln.ban[neg] = (hariIni != null ? hariIni : (S.hari || 0)) + BAN_HARI;
    ln.neg = 'id'; ln.batas = -1; setAksesLn('id');
    if (S.rumah) delete S.rumah.wilayah;
    if (S.ojek) { S.ojek.lokasi = null; S.ojek.online = false; }
    return '🚨 DIDEPORTASI dari ' + N.nama + ' (' + sebab + '). Dilarang masuk ' + BAN_HARI + ' hari. Kamu dipulangkan ke kota asal di Indonesia.';
  }
  function gantiHari(S, nLama, nBaru) {
    var ln = siapkan(S), kabar = [];
    if (!diLN(S)) return kabar;
    var N = infoNegaraLn(ln.neg);
    var stVis = (g.KK_VISA && g.KK_VISA.statusVisa) ? g.KK_VISA.statusVisa(S, ln.neg) : 'belum';
    var punyaIzinTinggal = rumahDiLN(S) || stVis === 'warga' || stVis === 'siap';
    if (punyaIzinTinggal || !ln.batas || ln.batas <= 0) return kabar;
    var sisa = ln.batas - nBaru;
    if (nBaru > ln.batas) { kabar.push(deportasi(S, 'overstay bebas visa ' + N.hari + ' hari', nBaru)); return kabar; }
    if (sisa <= 3 && sisa >= 0) kabar.push('⚠️ Imigrasi ' + N.nama + ': izin tinggal bebas visamu habis ' + (sisa === 0 ? 'HARI INI' : sisa + ' hari lagi') + '. Pulang lewat pos lintas batas!');
    return kabar;
  }
  function larangOjol(S) {
    if (!diLN(S)) return null;
    return 'Pemegang paspor RI dengan bebas visa tidak boleh bekerja di ' + infoNegaraLn(S.ln.neg).nama + ' (ojol/taksi daring butuh izin kerja & lisensi setempat).';
  }
  function rumahJauh(S) {
    var kabRumah = (S && S.rumah && S.rumah.wilayah && S.rumah.wilayah.kabId) || (S && S.kota) || '';
    var negRumah = negaraKab(kabRumah) || 'id';
    var negAkt = negaraAktif(S) || 'id';
    if (negAkt === negRumah) return null;
    var nmRumah = negRumah === 'id' ? 'Indonesia' : infoNegaraLn(negRumah).nama;
    var nmAkt = negAkt === 'id' ? 'Indonesia' : infoNegaraLn(negAkt).nama;
    return '🏠 Hunianmu ada di ' + nmRumah + ', sedangkan kamu sedang berada di ' + nmAkt + '. Sewa kos/apartemen atau beli rumah di sini dulu.';
  }

  function sinkronNegaraLokasi(S, kabId) {
    if (!S || !kabId) return 'id';
    var negBaru = negaraKab(kabId) || 'id';
    var ln = siapkan(S);
    if (negBaru === 'sg') {
      ln.neg = 'id'; ln.batas = -1; setAksesLn('id');
      S.sg = S.sg || {}; S.sg.diSG = true; S.sg.masuk = S.hari || 1; S.sg.batas = (S.hari || 1) + 30;
      g.KK_SG_AKSES = true;
    } else if (negBaru !== 'id') {
      if (S.sg) S.sg.diSG = false;
      g.KK_SG_AKSES = false;
      var N = NEGARA[negBaru];
      ln.neg = negBaru; ln.masuk = S.hari || 1; ln.batas = (S.hari || 1) + ((N && N.hari) || 30);
      setAksesLn(negBaru);
    } else {
      if (S.sg) S.sg.diSG = false;
      g.KK_SG_AKSES = false;
      ln.neg = 'id'; ln.batas = -1; setAksesLn('id');
    }
    return negBaru;
  }

  /* 5 Bank asli terkemuka per negara (untuk transaksi & valas lokal sambil menjaga rekening Rupiah tetap di bank Indonesia) */
  var BANK_DUNIA = {
    sg: [['dbs', 'DBS Bank Singapore', 'DBS'], ['ocbc', 'OCBC Bank', 'OCBC'], ['uob', 'United Overseas Bank', 'UOB'], ['sc_sg', 'Standard Chartered SG', 'StanChart'], ['hsbc_sg', 'HSBC Singapore', 'HSBC SG']],
    my: [['maybank', 'Maybank Malaysia', 'Maybank'], ['cimb_my', 'CIMB Bank Malaysia', 'CIMB MY'], ['public', 'Public Bank Berhad', 'Public Bank'], ['rhb', 'RHB Bank', 'RHB'], ['hlb', 'Hong Leong Bank', 'HLB']],
    bn: [['bibd', 'Bank Islam Brunei Darussalam', 'BIBD'], ['baiduri', 'Baiduri Bank', 'Baiduri'], ['sc_bn', 'Standard Chartered Brunei', 'StanChart'], ['maybank_bn', 'Maybank Brunei', 'Maybank'], ['taib', 'Perbadanan TAIB', 'TAIB']],
    tl: [['bnu', 'BNU Timor-Leste', 'BNU'], ['mandiri_tl', 'Bank Mandiri Dili', 'Mandiri TL'], ['bri_tl', 'BRI Timor-Leste', 'BRI TL'], ['anz_tl', 'ANZ Timor-Leste', 'ANZ'], ['bctl', 'Banco Nacional de Comércio', 'BNCTL']],
    th: [['bbl', 'Bangkok Bank', 'Bangkok Bank'], ['kbank', 'Kasikornbank', 'KBank'], ['scb', 'Siam Commercial Bank', 'SCB'], ['ktb', 'Krungthai Bank', 'Krungthai'], ['bay', 'Krungsri (Bank of Ayudhya)', 'Krungsri']],
    mm: [['kbz', 'KBZ Bank', 'KBZ'], ['cb', 'CB Bank', 'CB Bank'], ['aya', 'AYA Bank', 'AYA'], ['yoma', 'Yoma Bank', 'Yoma'], ['mab', 'Myanma Apex Bank', 'MAB']],
    la: [['bcel', 'Banque Pour Le Commerce Exterieur Lao', 'BCEL'], ['ldb', 'Lao Development Bank', 'LDB'], ['jdb', 'Joint Development Bank', 'JDB'], ['phongsavanh', 'Phongsavanh Bank', 'Phongsavanh'], ['acleda_la', 'ACLEDA Bank Lao', 'ACLEDA']],
    kh: [['aba', 'ABA Bank Cambodia', 'ABA Bank'], ['acleda', 'ACLEDA Bank', 'ACLEDA'], ['canadia', 'Canadia Bank', 'Canadia'], ['wing', 'Wing Bank', 'Wing'], ['sathapana', 'Sathapana Bank', 'Sathapana']],
    vn: [['vcb', 'Vietcombank', 'Vietcombank'], ['bidv', 'BIDV', 'BIDV'], ['ctg', 'VietinBank', 'VietinBank'], ['tcb', 'Techcombank', 'Techcombank'], ['mb', 'MB Bank', 'MB Bank']],
    ph: [['bdo', 'BDO Unibank', 'BDO'], ['bpi', 'Bank of the Philippine Islands', 'BPI'], ['metrobank', 'Metrobank', 'Metrobank'], ['landbank', 'Land Bank of the Philippines', 'LandBank'], ['unionbank', 'UnionBank of the Philippines', 'UnionBank']],
    cn: [['icbc', 'ICBC China', 'ICBC'], ['ccb', 'China Construction Bank', 'CCB'], ['abc', 'Agricultural Bank of China', 'ABC'], ['boc', 'Bank of China', 'BOC'], ['cmb', 'China Merchants Bank', 'CMB']],
    hk: [['hsbc_hk', 'HSBC Hong Kong', 'HSBC HK'], ['bochk', 'Bank of China (Hong Kong)', 'BOCHK'], ['hangseng', 'Hang Seng Bank', 'Hang Seng'], ['sc_hk', 'Standard Chartered HK', 'StanChart'], ['bea', 'Bank of East Asia', 'BEA']],
    mo: [['boc_mo', 'Bank of China Macau', 'BOC Macau'], ['bnu_mo', 'Banco Nacional Ultramarino', 'BNU Macau'], ['icbc_mo', 'ICBC Macau', 'ICBC MO'], ['ocbc_mo', 'OCBC Bank Macau', 'OCBC MO'], ['luso', 'Luso International Banking', 'Luso Bank']],
    tw: [['bot', 'Bank of Taiwan', 'Bank Taiwan'], ['ctbc', 'CTBC Bank', 'CTBC'], ['cathay', 'Cathay United Bank', 'Cathay'], ['fubon', 'Taipei Fubon Bank', 'Fubon'], ['esun', 'E.SUN Bank', 'E.SUN']],
    kr: [['kb', 'KB Kookmin Bank', 'KB Bank'], ['shinhan', 'Shinhan Bank', 'Shinhan'], ['hana', 'Hana Bank', 'Hana'], ['woori', 'Woori Bank', 'Woori'], ['nh', 'NH NongHyup Bank', 'NongHyup']],
    jp: [['mufg', 'MUFG Bank', 'MUFG'], ['smbc', 'Sumitomo Mitsui Banking Corp', 'SMBC'], ['mizuho', 'Mizuho Bank', 'Mizuho'], ['jpbank', 'Japan Post Bank', 'JP Bank'], ['rakuten', 'Rakuten Bank', 'Rakuten']],
    mn: [['khan', 'Khan Bank', 'Khan Bank'], ['tdb', 'Trade and Development Bank', 'TDB'], ['golomt', 'Golomt Bank', 'Golomt'], ['xac', 'XacBank', 'XacBank'], ['state_mn', 'State Bank of Mongolia', 'State Bank']],
    kp: [['ftb', 'Foreign Trade Bank of DPRK', 'FTB DPRK'], ['golden', 'Golden Star Bank', 'Golden Star'], ['koryo', 'Koryo Bank', 'Koryo Bank'], ['daesong', 'Daesong Bank', 'Daesong'], ['cbc_kp', 'Central Bank of DPRK', 'CB DPRK']],
    'in': [['sbi', 'State Bank of India', 'SBI'], ['hdfc', 'HDFC Bank', 'HDFC'], ['icici', 'ICICI Bank', 'ICICI'], ['axis', 'Axis Bank', 'Axis Bank'], ['kotak', 'Kotak Mahindra Bank', 'Kotak']],
    pk: [['hbl', 'Habib Bank Limited', 'HBL'], ['nbp', 'National Bank of Pakistan', 'NBP'], ['ubl', 'United Bank Limited', 'UBL'], ['mcb', 'MCB Bank', 'MCB'], ['meezan', 'Meezan Bank', 'Meezan']],
    bd: [['sonali', 'Sonali Bank', 'Sonali'], ['dbbl', 'Dutch-Bangla Bank', 'DBBL'], ['brac', 'BRAC Bank', 'BRAC'], ['ibbl', 'Islami Bank Bangladesh', 'Islami Bank'], ['city_bd', 'City Bank Bangladesh', 'City Bank']],
    lk: [['boc_lk', 'Bank of Ceylon', 'BoC'], ['peoples', 'People’s Bank Sri Lanka', 'Peoples'], ['combank', 'Commercial Bank of Ceylon', 'ComBank'], ['hnb', 'Hatton National Bank', 'HNB'], ['sampath', 'Sampath Bank', 'Sampath']],
    np: [['nabil', 'Nabil Bank', 'Nabil'], ['nibl', 'Nepal Investment Mega Bank', 'NIMB'], ['rbb', 'Rastriya Banijya Bank', 'RBB'], ['global_ime', 'Global IME Bank', 'Global IME'], ['himalayan', 'Himalayan Bank', 'Himalayan']],
    bt: [['bob_bt', 'Bank of Bhutan', 'BoB'], ['bnb', 'Bhutan National Bank', 'BNB'], ['tbank', 'T Bank Ltd', 'T Bank'], ['dpnb', 'Druk PNB Bank', 'Druk PNB'], ['bdb', 'Bhutan Development Bank', 'BDB']],
    mv: [['bml', 'Bank of Maldives', 'BML'], ['mib', 'Maldives Islamic Bank', 'MIB'], ['cbm', 'Commercial Bank of Maldives', 'CBM'], ['hbl_mv', 'Habib Bank Maldives', 'HBL MV'], ['sbi_mv', 'SBI Maldives', 'SBI MV']],
    af: [['aib', 'Afghanistan International Bank', 'AIB'], ['azizi', 'Azizi Bank', 'Azizi'], ['bankmillie', 'Bank-e-Millie Afghan', 'BMA'], ['ghazanfar', 'Ghazanfar Bank', 'Ghazanfar'], ['islamic_af', 'Islamic Bank of Afghanistan', 'IBA']],
    kz: [['halyk', 'Halyk Bank', 'Halyk'], ['kaspi', 'Kaspi Bank', 'Kaspi'], ['bcc', 'Bank CenterCredit', 'BCC'], ['forte', 'ForteBank', 'Forte'], ['jusan', 'Jusan Bank', 'Jusan']],
    uz: [['nbu', 'National Bank of Uzbekistan', 'NBU'], ['agrobank', 'Agrobank Uzbekistan', 'Agrobank'], ['ipoteka', 'Ipoteka Bank', 'Ipoteka'], ['sqb', 'Uzpromstroybank', 'SQB'], ['kapital_uz', 'Kapitalbank', 'Kapitalbank']],
    kg: [['optima', 'Optima Bank', 'Optima'], ['demir', 'DemirBank Kyrgyzstan', 'DemirBank'], ['rsk', 'Eldik Bank (RSK)', 'Eldik Bank'], ['ayil', 'Aiyl Bank', 'Aiyl Bank'], ['kicb', 'KICB Bank', 'KICB']],
    tj: [['amonat', 'Amonatbonk', 'Amonatbonk'], ['orien', 'Orienbank', 'Orienbank'], ['eskhata', 'Bank Eskhata', 'Eskhata'], ['alif', 'Alif Bank', 'Alif'], ['spitamen', 'Spitamen Bank', 'Spitamen']],
    tm: [['dayhan', 'Dayhanbank', 'Dayhanbank'], ['turkmenbashi', 'Turkmenbashi Bank', 'Turkmenbashi'], ['senagat', 'Senagat Bank', 'Senagat'], ['rys', 'Rysgal Bank', 'Rysgal'], ['veb_tm', 'State Foreign Economic Bank', 'TVEB']],
    sa: [['alrajhi', 'Al Rajhi Bank', 'Al Rajhi'], ['snb', 'Saudi National Bank (SNB)', 'SNB'], ['riyad', 'Riyad Bank', 'Riyad Bank'], ['alinma', 'Alinma Bank', 'Alinma'], ['anb', 'Arab National Bank', 'ANB']],
    ae: [['fab', 'First Abu Dhabi Bank', 'FAB'], ['enbd', 'Emirates NBD', 'Emirates NBD'], ['adcb', 'Abu Dhabi Commercial Bank', 'ADCB'], ['dib', 'Dubai Islamic Bank', 'DIB'], ['mashreq', 'Mashreq Bank', 'Mashreq']],
    qa: [['qnb', 'Qatar National Bank (QNB)', 'QNB'], ['qib', 'Qatar Islamic Bank', 'QIB'], ['cbq', 'Commercial Bank of Qatar', 'CBQ'], ['masraf', 'Dukhan Bank', 'Dukhan'], ['ahli_qa', 'Ahli Bank Qatar', 'Ahli Bank']],
    kw: [['nbk', 'National Bank of Kuwait', 'NBK'], ['kfh', 'Kuwait Finance House', 'KFH'], ['burgan', 'Burgan Bank', 'Burgan'], ['gulf_kw', 'Gulf Bank Kuwait', 'Gulf Bank'], ['boubyan', 'Boubyan Bank', 'Boubyan']],
    bh: [['nbb', 'National Bank of Bahrain', 'NBB'], ['bbk', 'Bank of Bahrain and Kuwait', 'BBK'], ['ahli_bh', 'Ahli United Bank', 'AUB'], ['bisb', 'Bahrain Islamic Bank', 'BisB'], ['albaraka', 'Al Baraka Islamic Bank', 'Al Baraka']],
    om: [['bankmuscat', 'Bank Muscat', 'Bank Muscat'], ['nbo', 'National Bank of Oman', 'NBO'], ['sohar', 'Sohar International', 'Sohar'], ['ahli_om', 'Ahli Bank Oman', 'Ahli OM'], ['dhofar', 'Bank Dhofar', 'Bank Dhofar']],
    ye: [['cac', 'CAC Bank Yemen', 'CAC Bank'], ['kuraimi', 'Al-Kuraimi Islamic Bank', 'Kuraimi'], ['tadhamon', 'Tadhamon Bank', 'Tadhamon'], ['ykb', 'Yemen Kuwait Bank', 'YKB'], ['saba', 'Saba Islamic Bank', 'Saba Bank']],
    ir: [['melli', 'Bank Melli Iran', 'Melli'], ['mellat', 'Bank Mellat', 'Mellat'], ['saderat', 'Bank Saderat Iran', 'Saderat'], ['tejarat', 'Bank Tejarat', 'Tejarat'], ['parsian', 'Parsian Bank', 'Parsian']],
    iq: [['rafidain', 'Rafidain Bank', 'Rafidain'], ['rasheed', 'Rasheed Bank', 'Rasheed'], ['tbi', 'Trade Bank of Iraq', 'TBI'], ['nbo_iq', 'National Bank of Iraq', 'NBI'], ['ashur', 'Ashur International Bank', 'Ashur']],
    jo: [['arabbank', 'Arab Bank Jordan', 'Arab Bank'], ['hbtf', 'Housing Bank for Trade & Finance', 'HBTF'], ['etihad', 'Bank al Etihad', 'Etihad'], ['jib', 'Jordan Islamic Bank', 'JIB'], ['cab', 'Cairo Amman Bank', 'CAB']],
    sy: [['cbs', 'Commercial Bank of Syria', 'CBS'], ['bsmo', 'Banque BEMO Saudi Fransi', 'BBSF'], ['sgb_sy', 'Syria Gulf Bank', 'SGB'], ['cham', 'Cham Bank', 'Cham Bank'], ['albaraka_sy', 'Al Baraka Bank Syria', 'Al Baraka']],
    lb: [['audi', 'Bank Audi', 'Bank Audi'], ['blom', 'BLOM Bank', 'BLOM Bank'], ['byblos', 'Byblos Bank', 'Byblos'], ['fransabank', 'Fransabank', 'Fransabank'], ['sgbl', 'SGBL Lebanon', 'SGBL']],
    ps: [['bop', 'Bank of Palestine', 'BoP'], ['quds', 'Quds Bank', 'Quds Bank'], ['arab_ps', 'Arab Bank Palestine', 'Arab Bank'], ['aib_ps', 'Arab Islamic Bank', 'AIB PS'], ['tnb', 'The National Bank', 'TNB']],
    az: [['abb', 'International Bank of Azerbaijan', 'ABB'], ['kapital_az', 'Kapital Bank Azerbaijan', 'Kapital'], ['pasha', 'PASHA Bank', 'PASHA'], ['xalq', 'Xalq Bank', 'Xalq'], ['unibank', 'Unibank Azerbaijan', 'Unibank']],
    ge: [['bog', 'Bank of Georgia', 'BoG'], ['tbc', 'TBC Bank', 'TBC Bank'], ['liberty', 'Liberty Bank Georgia', 'Liberty'], ['basis', 'BasisBank', 'BasisBank'], ['credo', 'Credo Bank', 'Credo']],
    am: [['ameria', 'Ameriabank', 'Ameriabank'], ['acba', 'ACBA Bank', 'ACBA'], ['ardshin', 'Ardshinbank', 'Ardshin'], ['ineco', 'Inecobank', 'Inecobank'], ['converse', 'Converse Bank', 'Converse']],
    cx: [['cba_cx', 'Commonwealth Bank (AUD)', 'CommBank'], ['westpac_cx', 'Westpac Banking (AUD)', 'Westpac'], ['nab_cx', 'National Australia Bank', 'NAB'], ['anz_cx', 'ANZ Bank', 'ANZ'], ['ing_cx', 'ING Australia', 'ING AU']],
    cc: [['cba_cc', 'Commonwealth Bank (AUD)', 'CommBank'], ['westpac_cc', 'Westpac Banking (AUD)', 'Westpac'], ['nab_cc', 'National Australia Bank', 'NAB'], ['anz_cc', 'ANZ Bank', 'ANZ'], ['macq_cc', 'Macquarie Bank', 'Macquarie']],
    tr: [['ziraat', 'Ziraat Bankası', 'Ziraat'], ['isbank', 'Türkiye İş Bankası', 'İş Bankası'], ['garanti', 'Garanti BBVA', 'Garanti'], ['akbank', 'Akbank', 'Akbank'], ['yapikredi', 'Yapı Kredi', 'Yapı Kredi']],
    cy: [['boc_cy', 'Bank of Cyprus', 'BoC'], ['hellenic', 'Hellenic Bank', 'Hellenic'], ['eurobank_cy', 'Eurobank Cyprus', 'Eurobank'], ['alpha_cy', 'Alpha Bank Cyprus', 'Alpha'], ['astro', 'AstroBank', 'AstroBank']],
    gr: [['nbg', 'National Bank of Greece', 'NBG'], ['eurobank', 'Eurobank Greece', 'Eurobank'], ['alpha', 'Alpha Bank', 'Alpha'], ['piraeus', 'Piraeus Bank', 'Piraeus'], ['attica', 'Attica Bank', 'Attica']],
    bg: [['unicredit_bg', 'UniCredit Bulbank', 'UniCredit'], ['dsk', 'DSK Bank', 'DSK Bank'], ['ubb', 'United Bulgarian Bank', 'UBB'], ['postbank', 'Postbank Bulgaria', 'Postbank'], ['fibank', 'First Investment Bank', 'Fibank']],
    ro: [['bt_ro', 'Banca Transilvania', 'BT'], ['bcr', 'BCR (Erste Romania)', 'BCR'], ['brd', 'BRD Groupe Société Générale', 'BRD'], ['cec', 'CEC Bank', 'CEC Bank'], ['raiffeisen_ro', 'Raiffeisen Bank Romania', 'Raiffeisen']],
    rs: [['banca_intesa_rs', 'Banca Intesa Beograd', 'Intesa'], ['otp_rs', 'OTP Banka Srbija', 'OTP'], ['nlb_rs', 'NLB Komercijalna Banka', 'NLB'], ['raiffeisen_rs', 'Raiffeisen Banka Srbija', 'Raiffeisen'], ['aik', 'AIK Banka', 'AIK Banka']],
    mk: [['nlb_mk', 'NLB Banka Skopje', 'NLB'], ['komercijalna_mk', 'Komercijalna Banka Skopje', 'Komercijalna'], ['stopanska', 'Stopanska Banka', 'Stopanska'], ['halk_mk', 'Halkbank Macedonia', 'Halkbank'], ['sparkasse_mk', 'Sparkasse Banka', 'Sparkasse']],
    al: [['bkt', 'Banka Kombëtare Tregtare', 'BKT'], ['raiffeisen_al', 'Raiffeisen Bank Albania', 'Raiffeisen'], ['credins', 'Credins Bank', 'Credins'], ['intesa_al', 'Intesa Sanpaolo Albania', 'Intesa'], ['otp_al', 'OTP Bank Albania', 'OTP']],
    me: [['ckb', 'Crnogorska Komercijalna Banka', 'CKB'], ['nlb_me', 'NLB Banka Podgorica', 'NLB'], ['hipotekarna', 'Hipotekarna Banka', 'Hipotekarna'], ['erste_me', 'Erste Bank Montenegro', 'Erste'], ['prva', 'Prva Banka Crne Gore', 'Prva Banka']],
    ba: [['unicredit_ba', 'UniCredit Bank Mostar', 'UniCredit'], ['raiffeisen_ba', 'Raiffeisen Bank BiH', 'Raiffeisen'], ['nlb_ba', 'NLB Banka Sarajevo', 'NLB'], ['intesa_ba', 'Intesa Sanpaolo BiH', 'Intesa'], ['sparkasse_ba', 'Sparkasse Bank BiH', 'Sparkasse']],
    hr: [['zaba', 'Zagrebačka banka', 'ZABA'], ['pbz', 'Privredna banka Zagreb', 'PBZ'], ['erste_hr', 'Erste & Steiermärkische Bank', 'Erste'], ['otp_hr', 'OTP banka Hrvatska', 'OTP'], ['hpb', 'Hrvatska poštanska banka', 'HPB']],
    si: [['nlb_si', 'NLB Group Slovenia', 'NLB'], ['otp_si', 'OTP banka Slovenia', 'OTP'], ['unicredit_si', 'UniCredit Banka Slovenija', 'UniCredit'], ['intesa_si', 'Intesa Sanpaolo Bank', 'Intesa'], ['gorenjska', 'Gorenjska banka', 'Gorenjska']],
    hu: [['otp', 'OTP Bank Hungary', 'OTP Bank'], ['kh_hu', 'K&H Bank', 'K&H'], ['mbh', 'MBH Bank', 'MBH'], ['erste_hu', 'Erste Bank Hungary', 'Erste'], ['raiffeisen_hu', 'Raiffeisen Bank Hungary', 'Raiffeisen']],
    at: [['erste', 'Erste Bank Austria', 'Erste Bank'], ['raiffeisen_at', 'Raiffeisen Bank International', 'Raiffeisen'], ['bawag', 'BAWAG P.S.K.', 'BAWAG'], ['unicredit_at', 'UniCredit Bank Austria', 'Bank Austria'], ['volksbank', 'Volksbank Wien', 'Volksbank']],
    cz: [['csas', 'Česká spořitelna', 'Česká sp.'], ['csob', 'ČSOB', 'ČSOB'], ['kb_cz', 'Komerční banka', 'Komerční'], ['raiffeisen_cz', 'Raiffeisenbank Czechia', 'Raiffeisen'], ['moneta', 'MONETA Money Bank', 'MONETA']],
    sk: [['slsp', 'Slovenská sporiteľňa', 'SLSP'], ['vub', 'VÚB Banka', 'VÚB'], ['tatrabanka', 'Tatra banka', 'Tatra'], ['csob_sk', 'ČSOB Slovakia', 'ČSOB'], ['unicredit_sk', 'UniCredit Bank Slovakia', 'UniCredit']],
    pl: [['pko', 'PKO Bank Polski', 'PKO BP'], ['pekao', 'Bank Pekao', 'Pekao'], ['santander_pl', 'Santander Bank Polska', 'Santander'], ['ing_pl', 'ING Bank Śląski', 'ING PL'], ['mbank_pl', 'mBank', 'mBank']],
    de: [['deutsche', 'Deutsche Bank', 'Deutsche'], ['commerz', 'Commerzbank', 'Commerzbank'], ['sparkasse', 'Sparkasse', 'Sparkasse'], ['dzbank', 'DZ Bank / Volksbank', 'Volksbank'], ['ing_de', 'ING Deutschland', 'ING DE']],
    ch: [['ubs', 'UBS Switzerland', 'UBS'], ['raiffeisen_ch', 'Raiffeisen Switzerland', 'Raiffeisen'], ['zkb', 'Zürcher Kantonalbank', 'ZKB'], ['postfinance', 'PostFinance', 'PostFinance'], ['juliusbaer', 'Julius Baer', 'Julius Baer']],
    li: [['lgt', 'LGT Bank', 'LGT'], ['llb', 'Liechtensteinische Landesbank', 'LLB'], ['vpbank', 'VP Bank', 'VP Bank'], ['sigmabnk', 'Sigma Bank', 'Sigma'], ['neuebank', 'Neue Bank AG', 'Neue Bank']],
    it: [['intesa', 'Intesa Sanpaolo', 'Intesa'], ['unicredit', 'UniCredit Italy', 'UniCredit'], ['banco_bpm', 'Banco BPM', 'Banco BPM'], ['bper', 'BPER Banca', 'BPER'], ['poste_it', 'BancoPosta', 'BancoPosta']],
    va: [['ior', 'Istituto per le Opere di Religione (IOR)', 'IOR'], ['intesa_va', 'Intesa Sanpaolo Roma', 'Intesa'], ['unicredit_va', 'UniCredit Roma', 'UniCredit'], ['bnl_va', 'BNL BNP Paribas', 'BNL'], ['poste_va', 'Poste Italiane', 'Poste']],
    sm: [['banca_sm', 'Banca di San Marino', 'BSM'], ['carisp_sm', 'Cassa di Risparmio RSM', 'Carisp SM'], ['bac_sm', 'Banca Agricola Commerciale', 'BAC'], ['asset_sm', 'Banca CIS / Asset', 'Asset SM'], ['poste_sm', 'Poste San Marino', 'Poste SM']],
    mt: [['bov', 'Bank of Valletta', 'BoV'], ['hsbc_mt', 'HSBC Bank Malta', 'HSBC MT'], ['aps', 'APS Bank Malta', 'APS'], ['lombard', 'Lombard Bank Malta', 'Lombard'], ['medirect', 'MeDirect Bank Malta', 'MeDirect']],
    nl: [['ing_nl', 'ING Bank Nederland', 'ING NL'], ['rabobank', 'Rabobank', 'Rabobank'], ['abnamro', 'ABN AMRO', 'ABN AMRO'], ['sns', 'SNS Bank / de Volksbank', 'SNS Bank'], ['bunq', 'bunq', 'bunq']],
    be: [['kbc', 'KBC Bank', 'KBC'], ['bnp_be', 'BNP Paribas Fortis', 'BNP Fortis'], ['belfius', 'Belfius Bank', 'Belfius'], ['ing_be', 'ING Belgium', 'ING BE'], ['argenta', 'Argenta Bank', 'Argenta']],
    lu: [['bgl', 'BGL BNP Paribas', 'BGL BNP'], ['spuerkeess', 'Spuerkeess (BCEE)', 'Spuerkeess'], ['bil', 'Banque Internationale à Luxembourg', 'BIL'], ['ing_lu', 'ING Luxembourg', 'ING LU'], ['raiffeisen_lu', 'Banque Raiffeisen Luxembourg', 'Raiffeisen']],
    fr: [['bnp', 'BNP Paribas', 'BNP Paribas'], ['ca', 'Crédit Agricole', 'Cr. Agricole'], ['sg_fr', 'Société Générale', 'SocGen'], ['bpce', 'Caisse d’Épargne (BPCE)', 'Caisse Ép.'], ['cm', 'Crédit Mutuel', 'Cr. Mutuel']],
    mc: [['cfm', 'CFM Indosuez Wealth', 'CFM'], ['bnp_mc', 'BNP Paribas Monaco', 'BNP MC'], ['cmb_mc', 'CMB Monaco', 'CMB'], ['sg_mc', 'Société Générale Private Monaco', 'SG Monaco'], ['jpm_mc', 'Barclays / Julius Baer Monaco', 'JB Monaco']],
    ad: [['andbank', 'Andbank Andorra', 'Andbank'], ['mora', 'MoraBanc', 'MoraBanc'], ['creand', 'Creand (Crèdit Andorrà)', 'Creand'], ['sabadell_ad', 'BancSabadell d’Andorra', 'Sabadell AD'], ['bbva_ad', 'BBVA Andorra', 'BBVA AD']],
    es: [['santander', 'Banco Santander', 'Santander'], ['bbva', 'BBVA Spain', 'BBVA'], ['caixabank', 'CaixaBank', 'CaixaBank'], ['sabadell', 'Banco Sabadell', 'Sabadell'], ['bankinter', 'Bankinter', 'Bankinter']],
    pt: [['cgd', 'Caixa Geral de Depósitos', 'CGD'], ['bcp', 'Millennium bcp', 'Millennium'], ['santander_pt', 'Santander Portugal', 'Santander'], ['novobanco', 'Novo Banco', 'Novo Banco'], ['bpi_pt', 'Banco BPI', 'BPI']],
    gb: [['hsbc', 'HSBC UK', 'HSBC UK'], ['barclays', 'Barclays', 'Barclays'], ['lloyds', 'Lloyds Bank', 'Lloyds'], ['natwest', 'NatWest', 'NatWest'], ['santander_uk', 'Santander UK', 'Santander']],
    ie: [['aib_ie', 'Allied Irish Banks (AIB)', 'AIB'], ['boi', 'Bank of Ireland', 'BoI'], ['ptsb', 'Permanent TSB', 'PTSB'], ['revolut_ie', 'Revolut Bank Ireland', 'Revolut'], ['ebs', 'EBS d.a.c.', 'EBS']],
    dk: [['danske', 'Danske Bank', 'Danske'], ['nykredit', 'Nykredit Bank', 'Nykredit'], ['jyske', 'Jyske Bank', 'Jyske'], ['sydbank', 'Sydbank', 'Sydbank'], ['nordea_dk', 'Nordea Danmark', 'Nordea DK']],
    se: [['seb', 'SEB (Skandinaviska Enskilda Banken)', 'SEB'], ['handelsbanken', 'Handelsbanken', 'Handelsb.'], ['swedbank', 'Swedbank', 'Swedbank'], ['nordea_se', 'Nordea Sverige', 'Nordea SE'], ['skandia', 'Skandiabanken', 'Skandia']],
    no: [['dnb', 'DNB Bank', 'DNB'], ['nordea_no', 'Nordea Norge', 'Nordea NO'], ['sparebank1', 'SpareBank 1', 'SpareBank 1'], ['sbanken', 'Sbanken', 'Sbanken'], ['handelsbanken_no', 'Handelsbanken Norge', 'Handelsb.']],
    fi: [['op', 'OP Financial Group', 'OP Bank'], ['nordea_fi', 'Nordea Finland', 'Nordea FI'], ['danske_fi', 'Danske Bank Finland', 'Danske FI'], ['aktia', 'Aktia Bank', 'Aktia'], ['spankki', 'S-Pankki', 'S-Pankki']],
    is: [['landsbankinn', 'Landsbankinn', 'Landsbank.'], ['arion', 'Arion Bank', 'Arion'], ['islandsbanki', 'Íslandsbanki', 'Íslandsb.'], ['kvika', 'Kvika Bank', 'Kvika'], ['indobank', 'Indó Savings Bank', 'Indó']],
    lt: [['swedbank_lt', 'Swedbank Lietuva', 'Swedbank'], ['seb_lt', 'SEB Lietuva', 'SEB'], ['luminor_lt', 'Luminor Bank Lithuania', 'Luminor'], ['siauliu', 'Šiaulių bankas', 'Šiaulių'], ['citadele_lt', 'Citadele Bank Lithuania', 'Citadele']],
    lv: [['swedbank_lv', 'Swedbank Latvia', 'Swedbank'], ['seb_lv', 'SEB Latvia', 'SEB'], ['citadele_lv', 'Citadele Banka', 'Citadele'], ['luminor_lv', 'Luminor Bank Latvia', 'Luminor'], ['rietumu', 'Rietumu Banka', 'Rietumu']],
    ee: [['swedbank_ee', 'Swedbank Estonia', 'Swedbank'], ['seb_ee', 'SEB Estonia', 'SEB'], ['lhv', 'LHV Pank', 'LHV Pank'], ['luminor_ee', 'Luminor Bank Estonia', 'Luminor'], ['coop_ee', 'Coop Pank', 'Coop Pank']],
    ua: [['privatbank', 'PrivatBank', 'PrivatBank'], ['oschadbank', 'Oschadbank', 'Oschadbank'], ['monobank', 'Monobank', 'Monobank'], ['ukrsib', 'UkrSibbank', 'UkrSib'], ['pumb', 'PUMB Bank', 'PUMB']],
    md: [['maib', 'maib (Moldova Agroindbank)', 'maib'], ['moldindcon', 'Moldindconbank', 'MICB'], ['victoria', 'Victoriabank', 'Victoria'], ['otp_md', 'OTP Bank Moldova', 'OTP MD'], ['fincombank', 'FinComBank', 'FinCom']],
    by: [['belarusbank', 'Belarusbank', 'Belarusbank'], ['belagroprom', 'Belagroprombank', 'Belagro'], ['priorbank', 'Priorbank', 'Priorbank'], ['bsb', 'BSB Bank', 'BSB Bank'], ['alfabank_by', 'Alfa-Bank Belarus', 'Alfa BY']],
    ru: [['sber', 'Sberbank', 'Sberbank'], ['vtb', 'VTB Bank', 'VTB'], ['tbank_ru', 'T-Bank (Tinkoff)', 'T-Bank'], ['alfabank', 'Alfa-Bank', 'Alfa-Bank'], ['gazprom', 'Gazprombank', 'Gazpromb.']],
    au: [['cba', 'Commonwealth Bank', 'CommBank'], ['westpac', 'Westpac', 'Westpac'], ['nab', 'National Australia Bank', 'NAB'], ['anz', 'ANZ Bank', 'ANZ'], ['macquarie', 'Macquarie Bank', 'Macquarie']],
    us: [['chase', 'JPMorgan Chase', 'Chase'], ['bofa', 'Bank of America', 'BofA'], ['wells', 'Wells Fargo', 'Wells Fargo'], ['citi', 'Citibank', 'Citibank'], ['usbank', 'U.S. Bank', 'U.S. Bank']],
    ca: [['rbc', 'Royal Bank of Canada (RBC)', 'RBC'], ['td', 'TD Canada Trust', 'TD Bank'], ['scotiabank', 'Scotiabank', 'Scotiabank'], ['bmo', 'Bank of Montreal (BMO)', 'BMO'], ['cibc', 'CIBC', 'CIBC']],
    /* Afrika Utara */
    eg: [['nbe', 'National Bank of Egypt (NBE)', 'NBE'], ['bm_eg', 'Banque Misr', 'Banque Misr'], ['cib_eg', 'Commercial International Bank (CIB)', 'CIB Egypt'], ['qnb_eg', 'QNB Alahli Egypt', 'QNB Egypt'], ['bdc_eg', 'Banque du Caire', 'Banque Caire']],
    ma: [['awb', 'Attijariwafa Bank', 'Attijariwafa'], ['bcp_ma', 'Banque Populaire (BCP)', 'BCP Maroc'], ['boa_ma', 'Bank of Africa (BMCE)', 'BMCE BoA'], ['cih_ma', 'CIH Bank', 'CIH Bank'], ['sg_ma', 'Société Générale Maroc', 'SG Maroc']],
    dz: [['bea_dz', 'Banque Extérieure d\'Algérie (BEA)', 'BEA'], ['bna_dz', 'Banque Nationale d\'Algérie (BNA)', 'BNA DZ'], ['cpa_dz', 'Crédit Populaire d\'Algérie (CPA)', 'CPA'], ['badr_dz', 'BADR Bank Algérie', 'BADR'], ['agb_dz', 'Gulf Bank Algérie (AGB)', 'AGB']],
    tn: [['biat', 'BIAT Tunisie', 'BIAT'], ['bna_tn', 'Banque Nationale Agricole (BNA)', 'BNA TN'], ['attijari_tn', 'Attijari Bank Tunisie', 'Attijari TN'], ['amen_tn', 'Amen Bank', 'Amen Bank'], ['stb_tn', 'Société Tunisienne de Banque (STB)', 'STB']],
    ly: [['jumhouria', 'Jumhouria Bank', 'Jumhouria'], ['wahda', 'Wahda Bank', 'Wahda'], ['ncb_ly', 'National Commercial Bank Libya', 'NCB Libya'], ['sahara_ly', 'Sahara Bank', 'Sahara Bank'], ['bcd_ly', 'Bank of Commerce & Development', 'BCD Libya']],
    sd: [['bok_sd', 'Bank of Khartoum', 'BoK'], ['fib_sd', 'Faisal Islamic Bank Sudan', 'Faisal SD'], ['onb_sd', 'Omdurman National Bank', 'ONB'], ['nilein', 'Al-Nilein Bank', 'Al-Nilein'], ['tadamon', 'Tadamon Islamic Bank', 'Tadamon']],
    mr: [['bmci_mr', 'BMCI Mauritanie', 'BMCI'], ['bnm_mr', 'Banque Nationale de Mauritanie', 'BNM'], ['attijari_mr', 'Attijari Bank Mauritanie', 'Attijari MR'], ['sg_mr', 'Société Générale Mauritanie', 'SG MR'], ['orabank_mr', 'Orabank Mauritanie', 'Orabank']],
    /* Afrika Barat (15 negara × 5 bank) */
    ng: [['access_ng', 'Access Bank Nigeria', 'Access'], ['zenith_ng', 'Zenith Bank', 'Zenith'], ['fbn_ng', 'First Bank of Nigeria', 'FirstBank'], ['gtb_ng', 'Guaranty Trust Bank (GTBank)', 'GTBank'], ['uba_ng', 'United Bank for Africa (UBA)', 'UBA']],
    gh: [['gcb_gh', 'GCB Bank Ghana', 'GCB Bank'], ['eco_gh', 'Ecobank Ghana', 'Ecobank GH'], ['fid_gh', 'Fidelity Bank Ghana', 'Fidelity GH'], ['cal_gh', 'CalBank Ghana', 'CalBank'], ['stanbic_gh', 'Stanbic Bank Ghana', 'Stanbic GH']],
    ci: [['sg_ci', 'Société Générale Côte d\'Ivoire', 'SGCI'], ['sib_ci', 'Société Ivoirienne de Banque (SIB)', 'SIB'], ['nsia_ci', 'NSIA Banque Côte d\'Ivoire', 'NSIA CI'], ['eco_ci', 'Ecobank Côte d\'Ivoire', 'Ecobank CI'], ['boa_ci', 'Bank of Africa Côte d\'Ivoire', 'BOA CI']],
    sn: [['cba_sn', 'CBAO Groupe Attijariwafa', 'CBAO'], ['sg_sn', 'Société Générale Sénégal', 'SG Sénégal'], ['eco_sn', 'Ecobank Sénégal', 'Ecobank SN'], ['bhs_sn', 'Banque de l\'Habitat du Sénégal', 'BHS'], ['boa_sn', 'Bank of Africa Sénégal', 'BOA SN']],
    ml: [['bdm_ml', 'Banque de Développement du Mali (BDM)', 'BDM-SA'], ['bnda_ml', 'BNDA Mali', 'BNDA'], ['boa_ml', 'Bank of Africa Mali', 'BOA Mali'], ['eco_ml', 'Ecobank Mali', 'Ecobank ML'], ['bms_ml', 'Banque Malienne de Solidarité', 'BMS']],
    bf: [['coris_bf', 'Coris Bank International', 'Coris Bank'], ['eco_bf', 'Ecobank Burkina', 'Ecobank BF'], ['boa_bf', 'Bank of Africa Burkina Faso', 'BOA BF'], ['sg_bf', 'Société Générale Burkina Faso', 'SG BF'], ['uba_bf', 'UBA Burkina Faso', 'UBA BF']],
    ne: [['sonibank', 'Sonibank Niger', 'Sonibank'], ['boa_ne', 'Bank of Africa Niger', 'BOA Niger'], ['eco_ne', 'Ecobank Niger', 'Ecobank NE'], ['bia_ne', 'BIA Niger', 'BIA Niger'], ['orabank_ne', 'Orabank Niger', 'Orabank NE']],
    gn: [['bicigui', 'VistaGui (ex-BICIGUI)', 'VistaGui'], ['sg_gn', 'Société Générale Guinée', 'SG Guinée'], ['eco_gn', 'Ecobank Guinée', 'Ecobank GN'], ['uba_gn', 'UBA Guinée', 'UBA GN'], ['orabank_gn', 'Orabank Guinée', 'Orabank GN']],
    gw: [['eco_gw', 'Ecobank Guiné-Bissau', 'Ecobank GW'], ['bao_gw', 'Banco da África Ocidental (BAO)', 'BAO'], ['bdu_gw', 'Banco da União (BDU)', 'BDU'], ['orabank_gw', 'Orabank Guiné-Bissau', 'Orabank GW'], ['coris_gw', 'Coris Bank Guiné-Bissau', 'Coris GW']],
    sl: [['slcb_sl', 'Sierra Leone Commercial Bank', 'SLCB'], ['rcb_sl', 'Rokel Commercial Bank', 'Rokel Bank'], ['eco_sl', 'Ecobank Sierra Leone', 'Ecobank SL'], ['gtb_sl', 'GTBank Sierra Leone', 'GTBank SL'], ['uba_sl', 'UBA Sierra Leone', 'UBA SL']],
    lr: [['lbdi_lr', 'Liberian Bank for Dev. & Inv. (LBDI)', 'LBDI'], ['eco_lr', 'Ecobank Liberia', 'Ecobank LR'], ['gtb_lr', 'GTBank Liberia', 'GTBank LR'], ['uba_lr', 'UBA Liberia', 'UBA LR'], ['ib_lr', 'International Bank (Liberia)', 'IB Liberia']],
    tg: [['eco_tg', 'Ecobank Togo (Headquarters)', 'Ecobank TG'], ['orabank_tg', 'Orabank Togo', 'Orabank TG'], ['utb_tg', 'Union Togolaise de Banque (UTB)', 'UTB'], ['bia_tg', 'BIA Togo', 'BIA Togo'], ['boa_tg', 'Bank of Africa Togo', 'BOA Togo']],
    bj: [['boa_bj', 'Bank of Africa Bénin', 'BOA Bénin'], ['eco_bj', 'Ecobank Bénin', 'Ecobank BJ'], ['nsia_bj', 'NSIA Banque Bénin', 'NSIA BJ'], ['orabank_bj', 'Orabank Bénin', 'Orabank BJ'], ['uba_bj', 'UBA Bénin', 'UBA Bénin']],
    gm: [['tb_gm', 'Trust Bank Gambia', 'Trust Bank'], ['gtb_gm', 'GTBank Gambia', 'GTBank GM'], ['eco_gm', 'Ecobank Gambia', 'Ecobank GM'], ['access_gm', 'Access Bank Gambia', 'Access GM'], ['sc_gm', 'Standard Chartered Gambia', 'StanChart GM']],
    cv: [['bca_cv', 'Banco Comercial do Atlântico (BCA)', 'BCA'], ['cecv_cv', 'Caixa Económica de Cabo Verde', 'CECV'], ['bcn_cv', 'Banco Caboverdiano de Negócios', 'BCN'], ['bi_cv', 'Banco Interatlântico', 'BI CV'], ['eco_cv', 'Ecobank Cabo Verde', 'Ecobank CV']],
    /* Afrika Timur (18 negara × 5 bank) */
    ke: [['kcb_ke', 'KCB Bank Kenya', 'KCB Bank'], ['equity_ke', 'Equity Bank Kenya', 'Equity Bank'], ['coop_ke', 'Co-operative Bank of Kenya', 'Co-op Bank'], ['ncba_ke', 'NCBA Bank Kenya', 'NCBA'], ['absa_ke', 'Absa Bank Kenya', 'Absa KE']],
    tz: [['crdb_tz', 'CRDB Bank Tanzania', 'CRDB'], ['nmb_tz', 'NMB Bank Tanzania', 'NMB Bank'], ['nbc_tz', 'National Bank of Commerce (NBC)', 'NBC TZ'], ['stanbic_tz', 'Stanbic Bank Tanzania', 'Stanbic TZ'], ['kcb_tz', 'KCB Bank Tanzania', 'KCB TZ']],
    ug: [['stanbic_ug', 'Stanbic Bank Uganda', 'Stanbic UG'], ['centenary_ug', 'Centenary Bank Uganda', 'Centenary'], ['dfcu_ug', 'dfcu Bank Uganda', 'dfcu Bank'], ['absa_ug', 'Absa Bank Uganda', 'Absa UG'], ['equity_ug', 'Equity Bank Uganda', 'Equity UG']],
    et: [['cbe_et', 'Commercial Bank of Ethiopia (CBE)', 'CBE'], ['awash_et', 'Awash International Bank', 'Awash Bank'], ['dashen_et', 'Dashen Bank Ethiopia', 'Dashen'], ['abyssinia_et', 'Bank of Abyssinia', 'Abyssinia'], ['wegagen_et', 'Wegagen Bank', 'Wegagen']],
    rw: [['bk_rw', 'Bank of Kigali (BK)', 'Bank Kigali'], ['im_rw', 'I&M Bank Rwanda', 'I&M RW'], ['bpr_rw', 'BPR Bank Rwanda (KCB)', 'BPR Bank'], ['equity_rw', 'Equity Bank Rwanda', 'Equity RW'], ['cogebanque', 'Access / Cogebanque Rwanda', 'Access RW']],
    bi: [['bancobu', 'BANCOBU Burundi', 'BANCOBU'], ['ibb_bi', 'Interbank Burundi (IBB)', 'IBB'], ['crdb_bi', 'CRDB Bank Burundi', 'CRDB BI'], ['kcb_bi', 'KCB Bank Burundi', 'KCB BI'], ['bcb_bi', 'Banque de Crédit de Bujumbura', 'BCB']],
    so: [['salam_so', 'Salaam Somali Bank', 'Salaam Bank'], ['dahabshiil', 'Dahabshiil Bank International', 'Dahabshiil'], ['premier_so', 'Premier Bank Somalia', 'Premier SO'], ['ibs_so', 'IBS Bank Somalia', 'IBS Bank'], ['amal_so', 'Amal Bank Somalia', 'Amal Bank']],
    dj: [['bcimr', 'BCIMR Djibouti', 'BCIMR'], ['cac_dj', 'CAC International Bank', 'CAC Bank'], ['saba_dj', 'Saba African Bank', 'Saba Bank'], ['salam_dj', 'Salaam African Bank', 'Salaam DJ'], ['exim_dj', 'Exim Bank Djibouti', 'Exim DJ']],
    er: [['cbe_er', 'Commercial Bank of Eritrea', 'CBE Eritrea'], ['hcb_er', 'Housing & Commerce Bank Eritrea', 'HCB ER'], ['edib_er', 'Eritrean Development & Inv. Bank', 'EDIB'], ['boe_er', 'Bank of Eritrea', 'BoE'], ['himbol_er', 'Himbol Financial Services', 'Himbol']],
    ss: [['kcb_ss', 'KCB Bank South Sudan', 'KCB SS'], ['equity_ss', 'Equity Bank South Sudan', 'Equity SS'], ['ivory_ss', 'Ivory Bank South Sudan', 'Ivory Bank'], ['stanbic_ss', 'Stanbic Bank South Sudan', 'Stanbic SS'], ['eco_ss', 'Ecobank South Sudan', 'Ecobank SS']],
    mg: [['bfv_mg', 'Société Générale Madagasikara', 'SG Mada'], ['bni_mg', 'BNI Madagascar', 'BNI Mada'], ['boa_mg', 'Bank of Africa Madagascar', 'BOA Mada'], ['bm_mg', 'BMOI Madagascar', 'BMOI'], ['baobab_mg', 'Baobab Banque Madagascar', 'Baobab']],
    mu: [['mcb_mu', 'Mauritius Commercial Bank (MCB)', 'MCB'], ['sbm_mu', 'State Bank of Mauritius (SBM)', 'SBM'], ['absa_mu', 'Absa Bank Mauritius', 'Absa MU'], ['afrasia_mu', 'AfrAsia Bank Mauritius', 'AfrAsia'], ['hsbc_mu', 'HSBC Mauritius', 'HSBC MU']],
    km: [['bic_km', 'BIC Comores', 'BIC KM'], ['exim_km', 'Exim Bank Comores', 'Exim KM'], ['bdc_km', 'Banque de Développement des Comores', 'BDC'], ['meck_km', 'MECK Moroni', 'MECK'], ['afg_km', 'AFG Bank Comores', 'AFG KM']],
    sc: [['nouvobanq', 'Nouvobanq Seychelles', 'Nouvobanq'], ['absa_sc', 'Absa Bank Seychelles', 'Absa SC'], ['mcb_sc', 'MCB Seychelles', 'MCB SC'], ['sbm_sc', 'Seychelles Commercial Bank', 'SCB'], ['bob_sc', 'Bank of Baroda Seychelles', 'BoB SC']],
    mw: [['nbm_mw', 'National Bank of Malawi (NBM)', 'NBM'], ['std_mw', 'Standard Bank Malawi', 'Std Bank MW'], ['fdh_mw', 'FDH Bank Malawi', 'FDH Bank'], ['nbs_mw', 'NBS Bank Malawi', 'NBS Bank'], ['fcb_mw', 'First Capital Bank Malawi', 'FCB MW']],
    mz: [['bim_mz', 'Millennium bim Moçambique', 'Millennium'], ['bci_mz', 'BCI Moçambique', 'BCI'], ['std_mz', 'Standard Bank Moçambique', 'Std Bank MZ'], ['absa_mz', 'Absa Bank Moçambique', 'Absa MZ'], ['fnb_mz', 'FNB Moçambique', 'FNB MZ']],
    zm: [['zanaco', 'Zanaco Bank Zambia', 'Zanaco'], ['stanbic_zm', 'Stanbic Bank Zambia', 'Stanbic ZM'], ['absa_zm', 'Absa Bank Zambia', 'Absa ZM'], ['fnb_zm', 'FNB Zambia', 'FNB ZM'], ['indo_zm', 'Indo-Zambia Bank', 'Indo-Zambia']],
    zw: [['cbz_zw', 'CBZ Bank Zimbabwe', 'CBZ Bank'], ['stanbic_zw', 'Stanbic Bank Zimbabwe', 'Stanbic ZW'], ['fbc_zw', 'FBC Bank Zimbabwe', 'FBC Bank'], ['nmb_zw', 'NMB Bank Zimbabwe', 'NMB ZW'], ['cabs_zw', 'CABS Zimbabwe', 'CABS']],
    /* Afrika Tengah (9 negara × 5 bank) */
    cd: [['rawbank', 'Rawbank RD Congo', 'Rawbank'], ['equity_cd', 'Equity BCDC Congo', 'Equity BCDC'], ['tmb_cd', 'Trust Merchant Bank (TMB)', 'TMB'], ['sofibanque', 'Sofibanque Congo', 'Sofibanque'], ['eco_cd', 'Ecobank RD Congo', 'Ecobank CD']],
    cg: [['bgfi_cg', 'BGFIBank Congo', 'BGFI CG'], ['lcb_cg', 'LCB Bank Congo', 'LCB Bank'], ['eco_cg', 'Ecobank Congo', 'Ecobank CG'], ['bsic_cg', 'BSIC Congo', 'BSIC CG'], ['uba_cg', 'UBA Congo', 'UBA CG']],
    cm: [['afriland', 'Afriland First Bank', 'Afriland'], ['sg_cm', 'Société Générale Cameroun', 'SG CM'], ['bicec_cm', 'BICEC Cameroun', 'BICEC'], ['eco_cm', 'Ecobank Cameroun', 'Ecobank CM'], ['bgfi_cm', 'BGFIBank Cameroun', 'BGFI CM']],
    ga: [['bgfi_ga', 'BGFIBank Gabon', 'BGFI Gabon'], ['ugb_ga', 'Union Gabonaise de Banque (UGB)', 'UGB'], ['bicig_ga', 'BICIG Gabon', 'BICIG'], ['eco_ga', 'Ecobank Gabon', 'Ecobank GA'], ['orabank_ga', 'Orabank Gabon', 'Orabank GA']],
    gq: [['bange_gq', 'BANGE (Banco Nacional de Guinea Ec.)', 'BANGE'], ['ccie_gq', 'CCEI Bank GE', 'CCEI GE'], ['bgfi_gq', 'BGFIBank Guinea Ecuatorial', 'BGFI GQ'], ['sg_gq', 'Société Générale GE', 'SG GQ'], ['eco_gq', 'Ecobank Guinea Ecuatorial', 'Ecobank GQ']],
    td: [['eco_td', 'Ecobank Tchad', 'Ecobank TD'], ['sg_td', 'Société Générale Tchad', 'SG Tchad'], ['cbt_td', 'Commercial Bank Tchad (CBT)', 'CBT'], ['bcc_td', 'Banque Commerciale du Chari', 'BCC'], ['orabank_td', 'Orabank Tchad', 'Orabank TD']],
    cf: [['bgfi_cf', 'BGFIBank Centrafrique', 'BGFI CF'], ['eco_cf', 'Ecobank Centrafrique', 'Ecobank CF'], ['cbca_cf', 'CBCA Centrafrique', 'CBCA'], ['bsic_cf', 'BSIC Centrafrique', 'BSIC CF'], ['bpmc_cf', 'BPMC Bangui', 'BPMC']],
    st: [['bistp', 'BISTP São Tomé', 'BISTP'], ['afriland_st', 'Afriland First Bank STP', 'Afriland ST'], ['eco_st', 'Ecobank São Tomé', 'Ecobank ST'], ['bgfi_st', 'BGFIBank São Tomé', 'BGFI ST'], ['energy_st', 'Energy Bank São Tomé', 'Energy ST']],
    ao: [['bai_ao', 'Banco Angolano de Investimentos (BAI)', 'BAI'], ['bfa_ao', 'Banco de Fomento Angola (BFA)', 'BFA'], ['bic_ao', 'Banco BIC Angola', 'Banco BIC'], ['millennium_ao', 'Banco Millennium Atlântico', 'Atlântico'], ['std_ao', 'Standard Bank Angola', 'Std Bank AO']],
    /* Afrika Selatan (5 negara × 5 bank) */
    za: [['std_za', 'Standard Bank South Africa', 'Std Bank ZA'], ['fnb_za', 'First National Bank (FNB)', 'FNB ZA'], ['absa_za', 'Absa Bank South Africa', 'Absa ZA'], ['nedbank_za', 'Nedbank South Africa', 'Nedbank'], ['capitec_za', 'Capitec Bank', 'Capitec']],
    na: [['windhoek_na', 'Bank Windhoek Namibia', 'Bank Windhoek'], ['fnb_na', 'FNB Namibia', 'FNB NA'], ['std_na', 'Standard Bank Namibia', 'Std Bank NA'], ['nedbank_na', 'Nedbank Namibia', 'Nedbank NA'], ['letshego_na', 'Letshego Bank Namibia', 'Letshego']],
    bw: [['fnb_bw', 'FNB Botswana', 'FNB BW'], ['absa_bw', 'Absa Bank Botswana', 'Absa BW'], ['stanbic_bw', 'Stanbic Bank Botswana', 'Stanbic BW'], ['sc_bw', 'Standard Chartered Botswana', 'StanChart BW'], ['gaborone_bw', 'Bank Gaborone', 'Bank Gaborone']],
    sz: [['std_sz', 'Standard Bank Eswatini', 'Std Bank SZ'], ['fnb_sz', 'FNB Eswatini', 'FNB SZ'], ['nedbank_sz', 'Nedbank Eswatini', 'Nedbank SZ'], ['eswatinibank', 'EswatiniBank', 'EswatiniBank'], ['sbs_sz', 'Eswatini Building Society', 'SBS']],
    ls: [['std_ls', 'Standard Lesotho Bank', 'Std Bank LS'], ['fnb_ls', 'FNB Lesotho', 'FNB LS'], ['nedbank_ls', 'Nedbank Lesotho', 'Nedbank LS'], ['postbank_ls', 'Lesotho PostBank', 'PostBank LS'], ['boliba_ls', 'Boliba Savings & Credit', 'Boliba']],
    /* Amerika Utara (Meksiko; AS & Kanada sudah terdaftar di atas) */
    mx: [['bbva_mx', 'BBVA México', 'BBVA MX'], ['banorte', 'Banorte México', 'Banorte'], ['citibanamex', 'Banamex (Citibanamex)', 'Banamex'], ['santander_mx', 'Santander México', 'Santander MX'], ['hsbc_mx', 'HSBC México', 'HSBC MX']],
    /* Amerika Tengah (7 negara × 5 bank) */
    gt: [['bi_gt', 'Banco Industrial Guatemala', 'Banco Ind.'], ['banrural', 'Banrural Guatemala', 'Banrural'], ['gt_cont', 'Banco G&T Continental', 'G&T Cont.'], ['bac_gt', 'BAC Credomatic Guatemala', 'BAC GT'], ['bam_gt', 'BAM Guatemala', 'BAM']],
    bz: [['belizebank', 'The Belize Bank', 'Belize Bank'], ['atlantic_bz', 'Atlantic Bank Belize', 'Atlantic BZ'], ['heritage_bz', 'Heritage Bank Belize', 'Heritage BZ'], ['nbb_bz', 'National Bank of Belize', 'NBB'], ['scotiabank_bz', 'Belize Bank Intl', 'BBI']],
    sv: [['agricola_sv', 'Banco Agrícola El Salvador', 'Agrícola'], ['cuscatlan', 'Banco Cuscatlán', 'Cuscatlán'], ['davivienda_sv', 'Banco Davivienda Salvadoreño', 'Davivienda'], ['bac_sv', 'BAC Credomatic El Salvador', 'BAC SV'], ['promerica_sv', 'Banco Promerica SV', 'Promerica']],
    hn: [['ficohsa', 'Banco Ficohsa Honduras', 'Ficohsa'], ['atlantida', 'Banco Atlántida', 'Atlántida'], ['occidente_hn', 'Banco de Occidente HN', 'Occidente'], ['bac_hn', 'BAC Credomatic Honduras', 'BAC HN'], ['banpais', 'Banpaís Honduras', 'Banpaís']],
    ni: [['lafise', 'Banco LAFISE Bancentro', 'LAFISE'], ['banpro', 'Banpro Grupo Promerica', 'Banpro'], ['bac_ni', 'BAC Credomatic Nicaragua', 'BAC NI'], ['bdf_ni', 'Banco de Finanzas (BDF)', 'BDF'], ['avanz_ni', 'Banco Avanz Nicaragua', 'Avanz']],
    cr: [['bncr', 'Banco Nacional de Costa Rica', 'BNCR'], ['bcr_cr', 'Banco de Costa Rica (BCR)', 'BCR'], ['bac_cr', 'BAC Credomatic Costa Rica', 'BAC CR'], ['popular_cr', 'Banco Popular Costa Rica', 'Popular CR'], ['davivienda_cr', 'Davivienda Costa Rica', 'Davivienda']],
    pa: [['bgeneral', 'Banco General Panamá', 'B. General'], ['banistmo', 'Banistmo Panamá', 'Banistmo'], ['bnp_pa', 'Banco Nacional de Panamá', 'BNP PA'], ['global_pa', 'Global Bank Panamá', 'Global Bank'], ['bac_pa', 'BAC Credomatic Panamá', 'BAC PA']],
    /* Karibia (13 negara × 5 bank) */
    cu: [['bpa_cu', 'Banco Popular de Ahorro', 'BPA Cuba'], ['bandec', 'BANDEC Cuba', 'BANDEC'], ['banmet', 'Banco Metropolitano', 'Banmet'], ['bfi_cu', 'Banco Financiero Internacional', 'BFI Cuba'], ['bic_cu', 'BICSA Cuba', 'BICSA']],
    jm: [['ncb_jm', 'National Commercial Bank (NCB)', 'NCB JM'], ['scotia_jm', 'Scotiabank Jamaica', 'Scotia JM'], ['sagicor_jm', 'Sagicor Bank Jamaica', 'Sagicor'], ['jn_jm', 'JN Bank Jamaica', 'JN Bank'], ['fcib_jm', 'CIBC FirstCaribbean JM', 'CIBC JM']],
    ht: [['sogebank', 'Sogebank Haïti', 'Sogebank'], ['unibank_ht', 'Unibank Haïti', 'Unibank'], ['buh_ht', 'Banque de l\'Union Haïtienne', 'BUH'], ['capital_ht', 'Capital Bank Haïti', 'Capital HT'], ['bnc_ht', 'Banque Nationale de Crédit', 'BNC HT']],
    do: [['banreservas', 'Banreservas Rep. Dominicana', 'Banreservas'], ['popular_do', 'Banco Popular Dominicano', 'BPD'], ['bhd_do', 'Banco BHD', 'Banco BHD'], ['scotia_do', 'Scotiabank RD', 'Scotia DO'], ['santacruz_do', 'Banco Santa Cruz', 'Santa Cruz']],
    bs: [['rbc_bs', 'RBC Royal Bank Bahamas', 'RBC BS'], ['cibc_bs', 'CIBC Caribbean Bahamas', 'CIBC BS'], ['scotia_bs', 'Scotiabank Bahamas', 'Scotia BS'], ['bob_bs', 'Bank of The Bahamas', 'BoB BS'], ['cb_bs', 'Commonwealth Bank Bahamas', 'CommBank BS']],
    tt: [['rbl_tt', 'Republic Bank Trinidad', 'Republic TT'], ['fc_tt', 'First Citizens Bank TT', 'FirstCit TT'], ['scotia_tt', 'Scotiabank Trinidad & Tobago', 'Scotia TT'], ['rbc_tt', 'RBC Royal Bank TT', 'RBC TT'], ['jmmb_tt', 'JMMB Bank Trinidad', 'JMMB TT']],
    bb: [['cibc_bb', 'CIBC Caribbean Barbados', 'CIBC BB'], ['rbl_bb', 'Republic Bank Barbados', 'Republic BB'], ['scotia_bb', 'Scotiabank Barbados', 'Scotia BB'], ['rbc_bb', 'RBC Royal Bank Barbados', 'RBC BB'], ['fc_bb', 'First Citizens Barbados', 'FirstCit BB']],
    lc: [['bosl', 'Bank of Saint Lucia (BOSL)', 'BOSL'], ['stluciabank', '1st National Bank St. Lucia', '1st Nat LC'], ['cibc_lc', 'CIBC Caribbean St. Lucia', 'CIBC LC'], ['rbl_lc', 'Republic Bank St. Lucia', 'Republic LC'], ['rbc_lc', 'RBC Royal Bank St. Lucia', 'RBC LC']],
    vc: [['bosvg', 'Bank of St. Vincent & Grenadines', 'BOSVG'], ['cibc_vc', 'CIBC Caribbean St. Vincent', 'CIBC VC'], ['rbl_vc', 'Republic Bank EC St. Vincent', 'Republic VC'], ['rbc_vc', 'RBC St. Vincent', 'RBC VC'], ['geccu_vc', 'GECCU St. Vincent', 'GECCU']],
    gd: [['rbl_gd', 'Republic Bank Grenada', 'Republic GD'], ['grenadacoop', 'Grenada Co-operative Bank', 'Co-op GD'], ['cibc_gd', 'CIBC Caribbean Grenada', 'CIBC GD'], ['rbc_gd', 'RBC Royal Bank Grenada', 'RBC GD'], ['ari_gd', 'Ariza Credit Union Grenada', 'Ariza']],
    ag: [['ecab_ag', 'Eastern Caribbean Amalgamated Bank', 'ECAB'], ['acb_ag', 'ACB Caribbean Antigua', 'ACB AG'], ['cibc_ag', 'CIBC Caribbean Antigua', 'CIBC AG'], ['rbc_ag', 'RBC Antigua & Barbuda', 'RBC AG'], ['global_ag', 'Global Bank of Commerce', 'GBC AG']],
    dm: [['nbd_dm', 'National Bank of Dominica', 'NBD'], ['rbl_dm', 'Republic Bank Dominica', 'Republic DM'], ['cibc_dm', 'CIBC Caribbean Dominica', 'CIBC DM'], ['firstdom', 'First Domestic Bank', 'FirstDom'], ['nccu_dm', 'NCCU Dominica', 'NCCU']],
    kn: [['sknanb', 'St. Kitts-Nevis-Anguilla National Bank', 'SKNANB'], ['bon_kn', 'Bank of Nevis International', 'Bank Nevis'], ['rbl_kn', 'Republic Bank St. Kitts', 'Republic KN'], ['cibc_kn', 'CIBC Caribbean St. Kitts', 'CIBC KN'], ['rbc_kn', 'RBC St. Kitts & Nevis', 'RBC KN']],
    /* Amerika Selatan (12 negara × 5 bank) */
    co: [['bancolombia', 'Bancolombia', 'Bancolombia'], ['davivienda_co', 'Banco Davivienda Colombia', 'Davivienda'], ['bogota_co', 'Banco de Bogotá', 'B. Bogotá'], ['bbva_co', 'BBVA Colombia', 'BBVA CO'], ['occidente_co', 'Banco de Occidente CO', 'Occidente']],
    ve: [['bdv', 'Banco de Venezuela', 'BDV'], ['banesco', 'Banesco Venezuela', 'Banesco'], ['mercantil', 'Banco Mercantil', 'Mercantil'], ['provincial', 'BBVA Provincial', 'Provincial'], ['bnc_ve', 'Banco Nacional de Crédito VE', 'BNC VE']],
    gy: [['rbl_gy', 'Republic Bank Guyana', 'Republic GY'], ['gbti', 'Guyana Bank for Trade & Industry', 'GBTI'], ['demerara', 'Demerara Bank Guyana', 'Demerara'], ['citizens_gy', 'Citizens Bank Guyana', 'Citizens GY'], ['scotia_gy', 'Scotiabank Guyana', 'Scotia GY']],
    sr: [['dsb_sr', 'De Surinaamsche Bank (DSB)', 'DSB'], ['hakrinbank', 'Hakrinbank Suriname', 'Hakrinbank'], ['rbl_sr', 'Republic Bank Suriname', 'Republic SR'], ['finabank', 'Finabank Suriname', 'Finabank'], ['vc_sr', 'Volkscredietbank (VCB)', 'VCB SR']],
    ec: [['pichincha', 'Banco Pichincha Ecuador', 'Pichincha'], ['guayaquil', 'Banco Guayaquil', 'Guayaquil'], ['produbanco', 'Produbanco Ecuador', 'Produbanco'], ['pacifico_ec', 'Banco del Pacífico', 'Pacífico'], ['internacional_ec', 'Banco Internacional EC', 'B. Intl EC']],
    pe: [['bcp_pe', 'Banco de Crédito del Perú (BCP)', 'BCP Perú'], ['bbva_pe', 'BBVA Perú', 'BBVA PE'], ['interbank', 'Interbank Perú', 'Interbank'], ['scotia_pe', 'Scotiabank Perú', 'Scotia PE'], ['nacion_pe', 'Banco de la Nación Perú', 'B. Nación']],
    br: [['itau', 'Itaú Unibanco Brasil', 'Itaú'], ['bb_br', 'Banco do Brasil', 'Banco Brasil'], ['bradesco', 'Banco Bradesco', 'Bradesco'], ['caixa_br', 'Caixa Econômica Federal', 'Caixa'], ['nubank', 'Nubank Brasil', 'Nubank']],
    bo: [['union_bo', 'Banco Unión Bolivia', 'B. Unión'], ['bms_bo', 'Banco Mercantil Santa Cruz', 'BMSC'], ['bnb_bo', 'Banco Nacional de Bolivia', 'BNB BO'], ['bisa_bo', 'Banco BISA', 'BISA'], ['bcp_bo', 'Banco de Crédito Bolivia', 'BCP BO']],
    py: [['itau_py', 'Banco Itaú Paraguay', 'Itaú PY'], ['continental_py', 'Banco Continental Paraguay', 'Continental'], ['bnf_py', 'Banco Nacional de Fomento', 'BNF PY'], ['sudameris', 'Sudameris Bank Paraguay', 'Sudameris'], ['familiar_py', 'Banco Familiar', 'Familiar']],
    cl: [['santander_cl', 'Banco Santander Chile', 'Santander CL'], ['bchile', 'Banco de Chile', 'Banco Chile'], ['bci_cl', 'BCI (Banco de Crédito e Inv.)', 'BCI Chile'], ['bestado', 'BancoEstado Chile', 'BancoEstado'], ['scotia_cl', 'Scotiabank Chile', 'Scotia CL']],
    ar: [['bna_ar', 'Banco de la Nación Argentina', 'BNA AR'], ['galicia', 'Banco Galicia Argentina', 'Galicia'], ['santander_ar', 'Santander Argentina', 'Santander AR'], ['bbva_ar', 'BBVA Argentina', 'BBVA AR'], ['macro_ar', 'Banco Macro Argentina', 'Macro AR']],
    uy: [['brou', 'Banco República (BROU)', 'BROU'], ['santander_uy', 'Santander Uruguay', 'Santander UY'], ['itau_uy', 'Itaú Uruguay', 'Itaú UY'], ['bbva_uy', 'BBVA Uruguay', 'BBVA UY'], ['scotia_uy', 'Scotiabank Uruguay', 'Scotia UY']],
    /* Oseania & Pasifik (Australia sudah terdaftar di atas) */
    nz: [['anz_nz', 'ANZ Bank New Zealand', 'ANZ NZ'], ['asb_nz', 'ASB Bank', 'ASB'], ['bnz_nz', 'Bank of New Zealand (BNZ)', 'BNZ'], ['westpac_nz', 'Westpac New Zealand', 'Westpac NZ'], ['kiwibank', 'Kiwibank', 'Kiwibank']],
    pg: [['bsp_pg', 'Bank South Pacific (BSP)', 'BSP PNG'], ['kina_pg', 'Kina Bank PNG', 'Kina Bank'], ['westpac_pg', 'Westpac PNG', 'Westpac PG'], ['anz_pg', 'ANZ Papua New Guinea', 'ANZ PNG'], ['ndb_pg', 'National Development Bank PNG', 'NDB PNG']],
    fj: [['bsp_fj', 'BSP Bank Fiji', 'BSP Fiji'], ['anz_fj', 'ANZ Fiji', 'ANZ Fiji'], ['westpac_fj', 'Westpac Fiji', 'Westpac FJ'], ['bred_fj', 'BRED Bank Fiji', 'BRED Fiji'], ['hfc_fj', 'HFC Bank Fiji', 'HFC Fiji']],
    sb: [['bsp_sb', 'BSP Solomon Islands', 'BSP SB'], ['anz_sb', 'ANZ Solomon Islands', 'ANZ SB'], ['bred_sb', 'BRED Bank Solomon', 'BRED SB'], ['pob_sb', 'Pan Oceanic Bank', 'POB SB'], ['dbsi', 'Development Bank of Solomon Islands', 'DBSI']],
    vu: [['nbv_vu', 'National Bank of Vanuatu', 'NBV'], ['bred_vu', 'BRED Bank Vanuatu', 'BRED VU'], ['bsp_vu', 'BSP Vanuatu', 'BSP VU'], ['anz_vu', 'ANZ Vanuatu', 'ANZ VU'], ['wanfuteng', 'Wanfuteng Bank Vanuatu', 'Wanfuteng']],
    nc: [['bci_nc', 'Banque Calédonienne d\'Inv. (BCI)', 'BCI NC'], ['sg_nc', 'Société Générale Calédonienne', 'SGCB'], ['bnc_nc', 'Banque de Nouvelle-Calédonie', 'BNC'], ['ce_nc', 'Caisse d\'Épargne NC', 'CE NC'], ['opt_nc', 'OPT Nouvelle-Calédonie', 'OPT NC']],
    ws: [['bsp_ws', 'BSP Samoa', 'BSP WS'], ['nbs_ws', 'National Bank of Samoa', 'NBS'], ['anz_ws', 'ANZ Samoa', 'ANZ WS'], ['scb_ws', 'Samoa Commercial Bank', 'SCB WS'], ['dbs_ws', 'Development Bank of Samoa', 'DBS WS']],
    to: [['bsp_to', 'BSP Tonga', 'BSP TO'], ['mb_to', 'MBf Bank Tonga', 'MBf Tonga'], ['anz_to', 'ANZ Tonga', 'ANZ TO'], ['tdb_to', 'Tonga Development Bank', 'TDB TO'], ['pnb_to', 'Pacific National Bank Tonga', 'PNB TO']],
    tv: [['nbt_tv', 'National Bank of Tuvalu (NBT)', 'NBT'], ['dbt_tv', 'Development Bank of Tuvalu', 'DBT'], ['bsp_tv', 'BSP Pacific Tuvalu', 'BSP TV'], ['anz_tv', 'ANZ Pacific Tuvalu', 'ANZ TV'], ['comm_tv', 'Commonwealth Pacific AUD', 'Comm TV']],
    pf: [['socredo', 'Banque Socredo Tahiti', 'Socredo'], ['bdt_pf', 'Banque de Tahiti', 'B. Tahiti'], ['bdp_pf', 'Banque de Polynésie', 'B. Polynésie'], ['opt_pf', 'OPT Polynésie Française', 'OPT PF'], ['bnp_pf', 'BNP Paribas Pacifique', 'BNP PF']],
    ck: [['bsp_ck', 'BSP Cook Islands', 'BSP CK'], ['anz_ck', 'ANZ Cook Islands', 'ANZ CK'], ['bci_ck', 'Bank of the Cook Islands (BCI)', 'BCI CK'], ['cap_ck', 'Capital Security Bank', 'CSB CK'], ['kiwi_ck', 'Kiwibank Pacific NZD', 'Kiwi CK']],
    nu: [['kiwi_nu', 'Kiwibank Niue', 'Kiwibank NU'], ['ndb_nu', 'Niue Development Bank', 'NDB NU'], ['anz_nu', 'ANZ Pacific Niue', 'ANZ NU'], ['bnz_nu', 'BNZ Pacific Niue', 'BNZ NU'], ['asb_nu', 'ASB Pacific Niue', 'ASB NU']],
    'as': [['tb_as', 'Territorial Bank of American Samoa', 'TBAS'], ['anz_as', 'ANZ Amerika Samoa Bank', 'ANZ AS'], ['boh_as', 'Bank of Hawaii Pacific', 'BoH AS'], ['fhb_as', 'First Hawaiian Bank Pacific', 'FHB AS'], ['db_as', 'Development Bank of American Samoa', 'DBAS']],
    pw: [['boh_pw', 'Bank of Hawaii Palau', 'BoH PW'], ['bop_pw', 'Bank of the Pacific Palau', 'BoP PW'], ['ndbp_pw', 'National Development Bank of Palau', 'NDBP'], ['apcb_pw', 'Asia Pacific Commercial Bank', 'APCB PW'], ['bog_pw', 'Bank of Guam Palau', 'BoG PW']],
    fm: [['bofsm', 'Bank of the Federated States of Micronesia', 'BoFSM'], ['bog_fm', 'Bank of Guam Micronesia', 'BoG FM'], ['fsm_db', 'FSM Development Bank', 'FSMDB'], ['boh_fm', 'Bank of Hawaii Micronesia', 'BoH FM'], ['fhb_fm', 'First Hawaiian Pacific', 'FHB FM']],
    mh: [['bomi', 'Bank of Marshall Islands (BOMI)', 'BOMI'], ['bog_mh', 'Bank of Guam Majuro', 'BoG MH'], ['midb', 'Marshall Islands Development Bank', 'MIDB'], ['boh_mh', 'Bank of Hawaii Pacific', 'BoH MH'], ['fhb_mh', 'First Hawaiian Pacific', 'FHB MH']],
    ki: [['anz_ki', 'ANZ Kiribati', 'ANZ KI'], ['dbk_ki', 'Development Bank of Kiribati', 'DBK'], ['bsp_ki', 'BSP Pacific Kiribati', 'BSP KI'], ['westpac_ki', 'Westpac Pacific AUD', 'Westpac KI'], ['comm_ki', 'Commonwealth Pacific AUD', 'Comm KI']],
    nr: [['bendigo_nr', 'Bendigo Bank Nauru', 'Bendigo NR'], ['cba_nr', 'Commonwealth Pacific Nauru', 'Comm NR'], ['anz_nr', 'ANZ Pacific Nauru', 'ANZ NR'], ['bsp_nr', 'BSP Pacific Nauru', 'BSP NR'], ['ndb_nr', 'Nauru Commercial Banking', 'NCB NR']],
    gu: [['bog_gu', 'Bank of Guam', 'Bank Guam'], ['fhb_gu', 'First Hawaiian Bank Guam', 'FHB GU'], ['boh_gu', 'Bank of Hawaii Guam', 'BoH GU'], ['bop_gu', 'BankPacific Guam', 'BankPacific'], ['cbg_gu', 'Coast360 / Community First Guam', 'Coast360']],
    mp: [['bog_mp', 'Bank of Guam Saipan', 'BoG MP'], ['fhb_mp', 'First Hawaiian Bank Saipan', 'FHB MP'], ['boh_mp', 'Bank of Hawaii Saipan', 'BoH MP'], ['bosaipan', 'Bank of Saipan', 'Bank Saipan'], ['bop_mp', 'BankPacific Saipan', 'BankPacific']],
    /* Pelengkap 195/195 PBB, Kepulauan Dunia & Antartika */
    il: [['leumi', 'Bank Leumi', 'Leumi'], ['hapoalim', 'Bank Hapoalim', 'Hapoalim'], ['mizrahi', 'Mizrahi-Tefahot Bank', 'Mizrahi'], ['discount_il', 'Israel Discount Bank', 'Discount'], ['fibi_il', 'First International Bank (FIBI)', 'FIBI']],
    xk: [['raiffeisen_xk', 'Raiffeisen Bank Kosovo', 'Raiffeisen'], ['procredit_xk', 'ProCredit Bank Kosovo', 'ProCredit'], ['nlb_xk', 'NLB Banka Prishtina', 'NLB XK'], ['teb_xk', 'TEB Bank Kosovo', 'TEB XK'], ['bkt_xk', 'BKT Kosova', 'BKT XK']],
    fo: [['betri', 'Betri Banki Faroe', 'Betri'], ['banknordik', 'Føroya Banki (BankNordik)', 'Føroya'], ['nor_fo', 'Norðoya Sparikassi', 'Norðoya'], ['sud_fo', 'Suðuroyar Sparikassi', 'Suðuroyar'], ['danske_fo', 'Danske Bank Nordik', 'Danske FO']],
    gi: [['gib_int', 'Gibraltar International Bank', 'GIB'], ['natwest_gi', 'NatWest International Gibraltar', 'NatWest GI'], ['jyske_gi', 'Trusted Novus Bank', 'Novus GI'], ['turicum', 'Turicum Private Bank', 'Turicum'], ['barclays_gi', 'Barclays Gibraltar', 'Barclays GI']],
    sj: [['sparebank1_sj', 'SpareBank 1 Nord-Norge (Svalbard)', 'SB1 Nord'], ['dnb_sj', 'DNB Bank Norway Arctic', 'DNB SJ'], ['nordea_sj', 'Nordea Norge', 'Nordea SJ'], ['sbanken_sj', 'Sbanken Norge', 'Sbanken SJ'], ['handels_sj', 'Handelsbanken Norge', 'Handelsb.']],
    gl: [['gronlandsb', 'GrønlandsBANKEN (Bank of Greenland)', 'GrønlandsB.'], ['banknordik_gl', 'BankNordik Greenland', 'BankNordik'], ['danske_gl', 'Danske Bank Greenland', 'Danske GL'], ['jyske_gl', 'Jyske Bank Nordik', 'Jyske GL'], ['nordea_gl', 'Nordea Danmark', 'Nordea GL']],
    bm: [['butterfield', 'Bank of N.T. Butterfield', 'Butterfield'], ['hsbc_bm', 'HSBC Bank Bermuda', 'HSBC BM'], ['clarien', 'Clarien Bank Bermuda', 'Clarien'], ['bcb_bm', 'Bermuda Commercial Bank', 'BCB'], ['rbc_bm', 'RBC Wealth Bermuda', 'RBC BM']],
    pr: [['popular_pr', 'Banco Popular de Puerto Rico', 'Popular PR'], ['firstbank_pr', 'FirstBank Puerto Rico', 'FirstBank'], ['oriental_pr', 'Oriental Bank Puerto Rico', 'Oriental'], ['citibank_pr', 'Citibank Puerto Rico', 'Citi PR'], ['chase_pr', 'JPMorgan Chase PR', 'Chase PR']],
    ky: [['butterfield_ky', 'Butterfield Bank Cayman', 'Butterfield'], ['cayman_nat', 'Cayman National Bank', 'Cayman Nat'], ['cibc_ky', 'CIBC Caribbean Cayman', 'CIBC KY'], ['scotia_ky', 'Scotiabank Cayman Islands', 'Scotia KY'], ['rbc_ky', 'RBC Royal Bank Cayman', 'RBC KY']],
    aw: [['arubabank', 'Aruba Bank', 'Aruba Bank'], ['cmb_aw', 'Caribbean Mercantile Bank (CMB)', 'CMB Aruba'], ['rbc_aw', 'RBC Royal Bank Aruba', 'RBC AW'], ['cibc_aw', 'CIBC Caribbean Aruba', 'CIBC AW'], ['bdv_aw', 'Banco di Caribe Aruba', 'BdC AW']],
    cw: [['mcb_cw', 'Maduro & Curiel\'s Bank (MCB)', 'MCB CW'], ['orcobank', 'Orco Bank Curaçao', 'Orco Bank'], ['bdc_cw', 'Banco di Caribe Curaçao', 'BdC CW'], ['rbc_cw', 'RBC Royal Bank Curaçao', 'RBC CW'], ['vidanova', 'Vidanova Bank Curaçao', 'Vidanova']],
    gp: [['bnp_gp', 'BNP Paribas Antilles-Guyane', 'BNP GP'], ['ca_gp', 'Crédit Agricole Guadeloupe/Martinique', 'CA GP'], ['bred_gp', 'BRED Banque Populaire Antilles', 'BRED GP'], ['sg_gp', 'SG Banque des Antilles', 'SG GP'], ['cm_gp', 'Crédit Mutuel Antilles', 'CM GP']],
    gf: [['bnp_gf', 'BNP Paribas Guyane', 'BNP GF'], ['ca_gf', 'Crédit Agricole Martinique-Guyane', 'CA GF'], ['bred_gf', 'BRED Guyane', 'BRED GF'], ['ce_gf', 'Caisse d\'Épargne CEPAC Guyane', 'CEPAC GF'], ['lp_gf', 'La Banque Postale Guyane', 'Postale GF']],
    fk: [['sc_fk', 'Standard Chartered Falkland Islands', 'StanChart FK'], ['barclays_fk', 'Barclays South Atlantic', 'Barclays FK'], ['lloyds_fk', 'Lloyds International GBP', 'Lloyds FK'], ['hsbc_fk', 'HSBC UK Overseas', 'HSBC FK'], ['natwest_fk', 'NatWest Offshore', 'NatWest FK']],
    re: [['bdr_re', 'Banque de La Réunion (CEPAC)', 'CEPAC RE'], ['ca_re', 'Crédit Agricole de La Réunion', 'CA RE'], ['bnp_re', 'BNP Paribas Réunion', 'BNP RE'], ['bred_re', 'BRED Banque Populaire Réunion', 'BRED RE'], ['bfcoi', 'BFCOI Société Générale Réunion', 'BFCOI']],
    eh: [['awb_eh', 'Attijariwafa Bank Laâyoune', 'Attijariwafa'], ['bcp_eh', 'Banque Populaire Sahara', 'BCP EH'], ['boa_eh', 'Bank of Africa Dakhla', 'BoA EH'], ['cih_eh', 'CIH Bank Laâyoune', 'CIH EH'], ['sg_eh', 'Société Générale Laâyoune', 'SG EH']],
    aq: [['wellsfargo_aq', 'Wells Fargo McMurdo ATM (USD)', 'Wells Fargo'], ['anz_aq', 'ANZ Scott Base Research Fund', 'ANZ AQ'], ['cba_aq', 'CommBank Antarctic Division', 'CommBank AQ'], ['bna_aq', 'BNA Base Esperanza Polar', 'BNA AQ'], ['chase_aq', 'Chase Expedition USD', 'Chase AQ']]
  };
  function daftarBankNegara(neg) {
    var list = BANK_DUNIA[neg] || [
      ['hsbc_intl', 'HSBC International', 'HSBC'],
      ['citi_intl', 'Citibank Global', 'Citibank'],
      ['sc_intl', 'Standard Chartered', 'StanChart'],
      ['db_intl', 'Deutsche Bank', 'Deutsche'],
      ['bnp_intl', 'BNP Paribas', 'BNP']
    ];
    return list.map(function (b) { return { id: b[0], nama: b[1], singkat: b[2], neg: neg }; });
  }
  function bankLnAktif(S, neg) {
    var l = siapkan(S);
    if (!l || !neg || neg === 'id') return null;
    var im = infoMataUang(S, neg);
    var rec = l.bankLn[neg];
    var list = daftarBankNegara(neg);
    if (!rec) {
      rec = { id: list[0].id, nama: list[0].nama, singkat: list[0].singkat, neg: neg, mata: im.mata, saldo: 0, buka: false, rekening: {} };
      l.bankLn[neg] = rec;
    } else {
      rec.mata = im.mata;
      if (!rec.nama) {
        var found = list.filter(function (x) { return x.id === rec.id; })[0] || list[0];
        rec.id = found.id; rec.nama = found.nama; rec.singkat = found.singkat;
      }
    }
    if (!rec.rekening || typeof rec.rekening !== 'object') rec.rekening = {};
    list.forEach(function (bk) {
      if (typeof rec.rekening[bk.id] !== 'number' || isNaN(rec.rekening[bk.id])) rec.rekening[bk.id] = 0;
    });
    if ((rec.saldo || 0) > 0 && rec.rekening[rec.id] === 0 && !rec._migratedRek) {
      rec.rekening[rec.id] = rec.saldo;
    }
    rec._migratedRek = true;
    rec.rekening[rec.id] = Math.max(0, Math.round((rec.saldo || 0) * 100) / 100);
    return rec;
  }
  function daftarRekeningBankNegara(S, neg) {
    var rec = bankLnAktif(S, neg);
    var list = daftarBankNegara(neg);
    return list.map(function (b) {
      var sal = rec && rec.rekening ? (rec.rekening[b.id] || 0) : 0;
      return { id: b.id, nama: b.nama, singkat: b.singkat, neg: neg, saldo: sal, aktif: !!(rec && rec.buka && rec.id === b.id), buka: !!(rec && rec.buka && (rec.id === b.id || sal > 0)) };
    });
  }
  function pilihBankLn(S, neg, bankId) {
    if (!neg || neg === 'id') return 'Pilih negara tujuan terlebih dahulu.';
    var list = daftarBankNegara(neg);
    var found = list.filter(function (x) { return x.id === bankId; })[0] || list[0];
    var rec = bankLnAktif(S, neg);
    rec.rekening[rec.id] = Math.max(0, Math.round((rec.saldo || 0) * 100) / 100);
    rec.id = found.id; rec.nama = found.nama; rec.singkat = found.singkat; rec.buka = true;
    rec.saldo = rec.rekening[found.id] || 0;
    return { ok: true, bank: rec };
  }
  function transferAntarBankLn(S, neg, dariId, keId, lokJml) {
    if (!neg || neg === 'id') return 'Pilih negara terlebih dahulu.';
    if (!dariId || !keId || dariId === keId) return 'Pilih bank asal dan tujuan yang berbeda.';
    var list = daftarBankNegara(neg);
    var bD = list.filter(function (x) { return x.id === dariId; })[0];
    var bK = list.filter(function (x) { return x.id === keId; })[0];
    if (!bD || !bK) return 'Bank tidak ditemukan.';
    var rec = bankLnAktif(S, neg), im = infoMataUang(S, neg);
    var sD = rec.rekening[dariId] || 0;
    var nom = lokJml === 'semua' ? sD : Math.max(0, +lokJml || 0);
    if (nom <= 0 || sD < nom) return 'Saldo di ' + bD.nama + ' tidak cukup.';
    rec.rekening[dariId] = Math.max(0, Math.round((sD - nom) * 100) / 100);
    rec.rekening[keId] = Math.round(((rec.rekening[keId] || 0) + nom) * 100) / 100;
    rec.saldo = rec.rekening[rec.id] || 0;
    rec.buka = true;
    return { ok: true, jml: nom, dari: bD, ke: bK, info: im };
  }
  /* Estimasi transfer internasional dari Bank Indonesia → Bank Negara Asing (spread kurs ~1,75% + biaya kawat SWIFT Rp35.000) */
  function estimasiTukarBankKeLn(S, neg, targetLok) {
    var im = infoMataUang(S, neg);
    var lok = im.des >= 2 ? Math.round(Math.max(0.01, +targetLok || 0) * 100) / 100 : Math.max(1, Math.round(+targetLok || 0));
    var kurs = Math.max(0.05, im.kurs || 1);
    var rpPokok = Math.max(1000, Math.round(lok * kurs));
    var biayaSpread = Math.round(rpPokok * 0.0175);
    var biayaTransfer = 35000;
    var totalBiaya = biayaSpread + biayaTransfer;
    return { lok: lok, rpPokok: rpPokok, biayaSpread: biayaSpread, biayaTransfer: biayaTransfer, totalBiaya: totalBiaya, totalRp: rpPokok + totalBiaya, kurs: kurs, info: im };
  }
  function tukarRupiahKeBankLn(S, neg, rpJml, bankIndoId, pakaiBiayaIntl) {
    if (!neg || neg === 'id') return 'Pilih negara tujuan yang bukan Indonesia.';
    var rp = Math.max(0, Math.round(+rpJml || 0));
    if (rp <= 0) return 'Nominal Rupiah tidak valid.';
    var im = infoMataUang(S, neg);
    var bLn = bankLnAktif(S, neg);
    var spreadPct = pakaiBiayaIntl ? 0.0175 : 0.01;
    var swiftFee = pakaiBiayaIntl ? 35000 : 0;
    var biayaTot = Math.round(rp * spreadPct) + swiftFee;
    var totalDebit = rp + biayaTot;
    var kurs = Math.max(0.05, im.kurs || 1);
    var lok = im.des >= 2 ? Math.round((rp / kurs) * 100) / 100 : Math.max(1, Math.round(rp / kurs));
    if (g.KK_UANG && g.KK_UANG.bayarDariBankIndo) {
      var rb = g.KK_UANG.bayarDariBankIndo(S, bankIndoId || (S.bank && S.bank.id), totalDebit, 'Transfer Valas → ' + bLn.singkat + ' (' + im.mata + ', biaya Rp' + biayaTot.toLocaleString('id-ID') + ')');
      if (rb !== true && !(rb && rb.ok)) return rb;
    } else {
      if (!S.bank || (S.bank.saldo || 0) < totalDebit) return 'Saldo bank Indonesia tidak mencukupi (butuh Rp' + totalDebit.toLocaleString('id-ID') + ').';
      S.bank.saldo -= totalDebit;
      if (g.KK_UANG && g.KK_UANG.catat) g.KK_UANG.catat(S, 'Tukar ke ' + bLn.singkat + ' (' + im.mata + ')', -totalDebit);
    }
    bLn.buka = true;
    bLn.saldo = Math.round(((bLn.saldo || 0) + lok) * 100) / 100;
    bLn.rekening[bLn.id] = bLn.saldo;
    return { ok: true, rp: rp, biaya: biayaTot, totalDebit: totalDebit, lok: lok, bank: bLn, info: im };
  }
  function transferBankIndoKeBankLn(S, bankIndoId, neg, targetLok) {
    if (!neg || neg === 'id') return 'Negara tujuan harus di luar negeri.';
    var est = estimasiTukarBankKeLn(S, neg, targetLok);
    var bLn = bankLnAktif(S, neg);
    if (g.KK_UANG && g.KK_UANG.bayarDariBankIndo) {
      var rb = g.KK_UANG.bayarDariBankIndo(S, bankIndoId, est.totalRp, 'Transfer Int\'l → ' + bLn.singkat + ' (' + est.info.mata + ' · spread+SWIFT Rp' + est.totalBiaya.toLocaleString('id-ID') + ')');
      if (rb !== true && !(rb && rb.ok)) return rb;
    } else {
      if (!S.bank || (S.bank.saldo || 0) < est.totalRp) return 'Saldo bank tidak mencukupi.';
      S.bank.saldo -= est.totalRp;
    }
    bLn.buka = true;
    bLn.saldo = Math.round(((bLn.saldo || 0) + est.lok) * 100) / 100;
    bLn.rekening[bLn.id] = bLn.saldo;
    return { ok: true, rp: est.rpPokok, biaya: est.totalBiaya, totalDebit: est.totalRp, lok: est.lok, bank: bLn, info: est.info };
  }
  function tukarBankLnKeRupiah(S, neg, lokJml, bankIndoId) {
    if (!neg || neg === 'id') return 'Pilih negara tujuan yang bukan Indonesia.';
    var bLn = bankLnAktif(S, neg);
    var im = infoMataUang(S, neg);
    var lok = lokJml === 'semua' ? (bLn.saldo || 0) : Math.max(0, +lokJml || 0);
    if (lok <= 0 || (bLn.saldo || 0) < lok) return 'Saldo di ' + bLn.nama + ' tidak mencukupi.';
    var rp = Math.max(100, Math.round(lok * Math.max(0.05, im.kurs) * 0.99));
    bLn.saldo = Math.max(0, Math.round(((bLn.saldo || 0) - lok) * 100) / 100);
    bLn.rekening[bLn.id] = bLn.saldo;
    var tid = bankIndoId || (S.bank && S.bank.id);
    if (g.KK_UANG && g.KK_UANG.sinkronRekeningIndo && S.bank) {
      var rek = g.KK_UANG.sinkronRekeningIndo(S);
      rek[tid] = (rek[tid] || 0) + rp;
      if (S.bank.id === tid) S.bank.saldo = rek[tid];
    } else if (S.bank) {
      S.bank.saldo = (S.bank.saldo || 0) + rp;
    }
    if (g.KK_UANG && g.KK_UANG.catat) g.KK_UANG.catat(S, 'Tarik/Tukar dari ' + bLn.singkat + ' (' + im.mata + ')', rp);
    return { ok: true, rp: rp, lok: lok, bank: bLn, info: im };
  }
  function pindahBankLnDompet(S, neg, arah, lokJml, bankId) {
    if (!neg || neg === 'id') return 'Hanya untuk rekening bank negara asing.';
    if (bankId) pilihBankLn(S, neg, bankId);
    var bLn = bankLnAktif(S, neg);
    var im = infoMataUang(S, neg);
    var e = (g.KK_EKO && g.KK_EKO.siapkan) ? g.KK_EKO.siapkan(S) : (S.eko = S.eko || {});
    if (arah === 'tarik') {
      var nomT = lokJml === 'semua' ? (bLn.saldo || 0) : (+lokJml || 0);
      if (!isFinite(nomT) || nomT <= 0 || (bLn.saldo || 0) < nomT) return 'Saldo ' + bLn.nama + ' (' + im.mata + ') tidak cukup.';
      bLn.saldo = Math.max(0, Math.round(((bLn.saldo || 0) - nomT) * 100) / 100);
      bLn.rekening[bLn.id] = bLn.saldo;
      e[im.kunci] = Math.round(((e[im.kunci] || 0) + nomT) * 100) / 100;
      return { ok: true, jml: nomT, bank: bLn, info: im };
    }
    var saldoDom = e[im.kunci] || 0;
    var nomS = lokJml === 'semua' ? saldoDom : (+lokJml || 0);
    if (!isFinite(nomS) || nomS <= 0 || saldoDom < nomS) return 'Saldo dompet tunai ' + im.mata + ' tidak cukup.';
    e[im.kunci] = Math.max(0, Math.round((saldoDom - nomS) * 100) / 100);
    bLn.buka = true;
    bLn.saldo = Math.round(((bLn.saldo || 0) + nomS) * 100) / 100;
    bLn.rekening[bLn.id] = bLn.saldo;
    return { ok: true, jml: nomS, bank: bLn, info: im };
  }
  function saldoTabunganBankLn(S, neg, bankId) {
    var bLn = bankLnAktif(S, neg);
    if (!bLn) return 0;
    bLn.tabungan = bLn.tabungan || {};
    var bid = bankId || bLn.id;
    return Math.max(0, Math.round((bLn.tabungan[bid] || 0) * 100) / 100);
  }
  function tabunganBankLn(S, neg, bankId, arah, lokJml) {
    if (!neg || neg === 'id') return 'Hanya untuk tabungan bank negara asing.';
    if (bankId) pilihBankLn(S, neg, bankId);
    var bLn = bankLnAktif(S, neg);
    var im = infoMataUang(S, neg);
    bLn.tabungan = bLn.tabungan || {};
    var bid = bLn.id;
    var tabNow = bLn.tabungan[bid] || 0;
    if (arah === 'tarik') {
      var nomT = lokJml === 'semua' ? tabNow : Math.max(0, +lokJml || 0);
      if (nomT <= 0 || tabNow < nomT) return 'Saldo Tabungan Khusus di ' + bLn.nama + ' (' + im.mata + ') tidak cukup.';
      bLn.tabungan[bid] = Math.max(0, Math.round((tabNow - nomT) * 100) / 100);
      bLn.saldo = Math.round(((bLn.saldo || 0) + nomT) * 100) / 100;
      bLn.rekening[bid] = bLn.saldo;
      return { ok: true, jml: nomT, bank: bLn, info: im, tabungan: bLn.tabungan[bid] };
    }
    var nomS = lokJml === 'semua' ? (bLn.saldo || 0) : Math.max(0, +lokJml || 0);
    if (nomS <= 0 || (bLn.saldo || 0) < nomS) return 'Saldo ' + bLn.nama + ' (' + im.mata + ') tidak cukup untuk ditabung.';
    bLn.saldo = Math.max(0, Math.round(((bLn.saldo || 0) - nomS) * 100) / 100);
    bLn.rekening[bid] = bLn.saldo;
    bLn.buka = true;
    bLn.tabungan[bid] = Math.round((tabNow + nomS) * 100) / 100;
    return { ok: true, jml: nomS, bank: bLn, info: im, tabungan: bLn.tabungan[bid] };
  }

  /* ---------- P602 (Tahap 5): Pembayaran & Tarik/Setor Lintas Bank/Mata Uang Realistis (Spread FX + Biaya Penanganan) ---------- */
  function infoMataUniversal(S, neg) {
    if (!neg || neg === 'id') {
      return { neg: 'id', asing: false, mata: 'IDR', simbol: 'Rp', nama: 'Rupiah', namaNegara: 'Indonesia', kurs: 1, des: 0, saldo: (S && S.uang && S.uang.dompet) || 0, kunci: 'dompet' };
    }
    return infoMataUang(S, neg);
  }
  function estimasiBayarLintasMata(S, srcNeg, dstNeg, targetDstLok, mode) {
    srcNeg = srcNeg || 'id';
    dstNeg = dstNeg || 'id';
    var srcInfo = infoMataUniversal(S, srcNeg);
    var dstInfo = infoMataUniversal(S, dstNeg);
    var dstLok = dstInfo.des >= 2 ? Math.round(Math.max(0.01, +targetDstLok || 0) * 100) / 100 : Math.max(1, Math.round(+targetDstLok || 0));
    if (srcNeg === dstNeg) {
      return { sama: true, srcNeg: srcNeg, dstNeg: dstNeg, srcInfo: srcInfo, dstInfo: dstInfo, dstLok: dstLok, srcPokok: dstLok, biayaSrc: 0, totalSrc: dstLok, biayaRp: 0, totalRp: Math.round(dstLok * (dstInfo.kurs || 1)), spreadPct: 0, adminRp: 0 };
    }
    var kursDst = dstNeg === 'id' ? 1 : Math.max(0.05, dstInfo.kurs || 1);
    var kursSrc = srcNeg === 'id' ? 1 : Math.max(0.05, srcInfo.kurs || 1);
    var rpNilai = Math.max(100, Math.round(dstLok * kursDst));
    /* P703: Sistem biaya konversi valas dunia nyata (1,75% spread kurs + 0,5% pajak/kliring valas + admin transaksi proporsional) */
    var spreadPct = 0.0175;
    var pajakPct = 0.005;
    var adminRp = mode === 'atm' ? 25000 : Math.min(15000, Math.max(2500, Math.round(rpNilai * 0.004)));
    var spreadRp = Math.round(rpNilai * spreadPct);
    var pajakRp = Math.round(rpNilai * pajakPct);
    var biayaRp = spreadRp + pajakRp + adminRp;
    var totalRp = rpNilai + biayaRp;
    var keSrc = function (rpV) {
      if (srcNeg === 'id') return Math.round(rpV);
      return srcInfo.des >= 2 ? Math.round((rpV / kursSrc) * 100) / 100 : Math.max(1, Math.round(rpV / kursSrc));
    };
    var srcPokok = keSrc(rpNilai);
    var biayaSrc = keSrc(biayaRp);
    var totalSrc = srcNeg === 'id' ? totalRp : (srcInfo.des >= 2 ? Math.round((srcPokok + biayaSrc) * 100) / 100 : Math.round(srcPokok + biayaSrc));
    return { sama: false, srcNeg: srcNeg, dstNeg: dstNeg, srcInfo: srcInfo, dstInfo: dstInfo, dstLok: dstLok, srcPokok: srcPokok, biayaSrc: biayaSrc, totalSrc: totalSrc, biayaRp: biayaRp, spreadRp: spreadRp, pajakRp: pajakRp, totalRp: totalRp, spreadPct: 1.75, pajakPct: 0.5, adminRp: adminRp };
  }
  function bayarLangsungLintasBank(S, srcNeg, srcBankId, dstNeg, targetDstLok, ket, mode) {
    srcNeg = srcNeg || 'id';
    dstNeg = dstNeg || 'id';
    var est = estimasiBayarLintasMata(S, srcNeg, dstNeg, targetDstLok, mode);
    var bankNama = '';
    if (srcNeg === 'id') {
      var listId = (g.KK_UANG && g.KK_UANG.daftarBankIndo) ? g.KK_UANG.daftarBankIndo(S) : [];
      var bId = listId.filter(function (x) { return x.id === srcBankId; })[0] || listId[0];
      bankNama = bId ? bId.nama : 'Bank Indonesia';
      var lblMut = (ket || 'Transaksi') + (est.sama ? '' : (' (Convert → ' + est.dstInfo.mata + ', biaya FX Rp' + est.biayaRp.toLocaleString('id-ID') + ')'));
      if (g.KK_UANG && g.KK_UANG.bayarDariBankIndo) {
        var rb = g.KK_UANG.bayarDariBankIndo(S, srcBankId || (S.bank && S.bank.id), est.totalSrc, lblMut);
        if (rb !== true && !(rb && rb.ok)) return rb;
      } else {
        if (!S.bank || (S.bank.saldo || 0) < est.totalSrc) return 'Saldo ' + bankNama + ' tidak cukup (butuh Rp' + est.totalSrc.toLocaleString('id-ID') + ').';
        S.bank.saldo -= est.totalSrc;
      }
    } else {
      var dRek = daftarRekeningBankNegara(S, srcNeg);
      var rekS = dRek.filter(function (x) { return x.id === srcBankId; })[0] || dRek[0];
      if (!rekS) return 'Rekening bank sumber tidak ditemukan.';
      bankNama = rekS.nama;
      var bLn = bankLnAktif(S, srcNeg);
      var salNow = (bLn && bLn.rekening && bLn.rekening[rekS.id]) || 0;
      if (salNow < est.totalSrc) {
        return 'Saldo ' + rekS.nama + ' tidak cukup (butuh ' + formatNominalLokal(est.totalSrc, est.srcInfo) + ').';
      }
      bLn.rekening[rekS.id] = Math.max(0, Math.round((salNow - est.totalSrc) * 100) / 100);
      if (bLn.id === rekS.id) bLn.saldo = bLn.rekening[rekS.id];
    }
    /* Kreditkan tepat nominal mata uang negara tempat berada ke dompet lokal */
    if (dstNeg === 'id') {
      S.uang = S.uang || { dompet: 0, kecil: 0, besar: 0 };
      S.uang.dompet = Math.round((S.uang.dompet || 0) + est.dstLok);
    } else {
      var e = (g.KK_EKO && g.KK_EKO.siapkan) ? g.KK_EKO.siapkan(S) : (S.eko = S.eko || {});
      e[est.dstInfo.kunci] = Math.round(((e[est.dstInfo.kunci] || 0) + est.dstLok) * 100) / 100;
    }
    return { ok: true, est: est, bankNama: bankNama };
  }
  function setorDompetLokalKeBankLain(S, dstBankNeg, dstBankId, srcLokNeg, lokJml) {
    srcLokNeg = srcLokNeg || 'id';
    dstBankNeg = dstBankNeg || 'id';
    if (srcLokNeg === dstBankNeg && srcLokNeg !== 'id') {
      return pindahBankLnDompet(S, dstBankNeg, 'setor', lokJml, dstBankId);
    }
    var srcInfo = infoMataUniversal(S, srcLokNeg);
    var dstInfo = infoMataUniversal(S, dstBankNeg);
    var e = (g.KK_EKO && g.KK_EKO.siapkan) ? g.KK_EKO.siapkan(S) : (S.eko = S.eko || {});
    var salDom = srcLokNeg === 'id' ? ((S.uang && S.uang.dompet) || 0) : (e[srcInfo.kunci] || 0);
    var nomSrc = lokJml === 'semua' ? salDom : Math.max(0, +lokJml || 0);
    if (nomSrc <= 0 || salDom < nomSrc) return 'Saldo dompet tunai ' + srcInfo.mata + ' tidak cukup.';
    var kursSrc = srcLokNeg === 'id' ? 1 : Math.max(0.05, srcInfo.kurs || 1);
    var kursDst = dstBankNeg === 'id' ? 1 : Math.max(0.05, dstInfo.kurs || 1);
    var rpBruto = Math.round(nomSrc * kursSrc);
    var biayaRp = Math.round(rpBruto * 0.0175) + 25000; /* spread 1,75% + biaya kirim valas Rp25rb */
    if (rpBruto <= biayaRp) return 'Nominal setor terlalu kecil untuk menutup biaya konversi valas (Rp' + biayaRp.toLocaleString('id-ID') + ').';
    var rpNet = rpBruto - biayaRp;
    var dstNet = dstBankNeg === 'id' ? rpNet : (dstInfo.des >= 2 ? Math.round((rpNet / kursDst) * 100) / 100 : Math.max(1, Math.round(rpNet / kursDst)));
    /* Potong dompet tunai negara setempat */
    if (srcLokNeg === 'id') S.uang.dompet = Math.max(0, Math.round(salDom - nomSrc));
    else e[srcInfo.kunci] = Math.max(0, Math.round((salDom - nomSrc) * 100) / 100);
    /* Kreditkan bank tujuan */
    var bankNama = '';
    if (dstBankNeg === 'id') {
      var tid = dstBankId || (S.bank && S.bank.id);
      if (g.KK_UANG && g.KK_UANG.sinkronRekeningIndo && S.bank) {
        var rekI = g.KK_UANG.sinkronRekeningIndo(S);
        rekI[tid] = (rekI[tid] || 0) + dstNet;
        if (S.bank.id === tid) S.bank.saldo = rekI[tid];
      } else if (S.bank) {
        S.bank.saldo = (S.bank.saldo || 0) + dstNet;
      }
      var listId2 = (g.KK_UANG && g.KK_UANG.daftarBankIndo) ? g.KK_UANG.daftarBankIndo(S) : [];
      var fId2 = listId2.filter(function (x) { return x.id === tid; })[0];
      bankNama = fId2 ? fId2.nama : 'Bank Indonesia';
      if (g.KK_UANG && g.KK_UANG.catat) g.KK_UANG.catat(S, 'Setor Valas ' + formatNominalLokal(nomSrc, srcInfo) + ' → ' + bankNama + ' (biaya FX Rp' + biayaRp.toLocaleString('id-ID') + ')', dstNet);
    } else {
      if (dstBankId) pilihBankLn(S, dstBankNeg, dstBankId);
      var bLnDst = bankLnAktif(S, dstBankNeg);
      bLnDst.buka = true;
      bLnDst.saldo = Math.round(((bLnDst.saldo || 0) + dstNet) * 100) / 100;
      bLnDst.rekening[bLnDst.id] = bLnDst.saldo;
      bankNama = bLnDst.nama;
    }
    return { ok: true, nomSrc: nomSrc, srcInfo: srcInfo, dstNet: dstNet, dstInfo: dstInfo, biayaRp: biayaRp, bankNama: bankNama };
  }
  function daftarBankSumberBayar(S, dstNeg, targetDstLok) {
    dstNeg = dstNeg || 'id';
    var hasil = [];
    /* 1. Bank lokal negara tempat berada (biaya FX 0%) */
    if (dstNeg !== 'id') {
      var dLok = daftarRekeningBankNegara(S, dstNeg);
      dLok.forEach(function (rk) {
        if ((rk.saldo || 0) <= 0 && !rk.aktif) return;
        var est = estimasiBayarLintasMata(S, dstNeg, dstNeg, targetDstLok, 'bayar');
        hasil.push({ srcNeg: dstNeg, bankId: rk.id, nama: rk.nama, singkat: rk.singkat, saldo: rk.saldo || 0, lokal: true, est: est, cukup: (rk.saldo || 0) >= est.totalSrc });
      });
    }
    /* 2. Bank Indonesia (IDR) -> jika dstNeg !== 'id', otomatis convert + biaya FX */
    var dIndo = (g.KK_UANG && g.KK_UANG.daftarBankIndo) ? g.KK_UANG.daftarBankIndo(S) : [];
    dIndo.forEach(function (bk) {
      if (dstNeg !== 'id' && (bk.saldo || 0) <= 0) return;
      if (dstNeg === 'id' && (bk.saldo || 0) <= 0 && !bk.aktif) return;
      var estI = estimasiBayarLintasMata(S, 'id', dstNeg, targetDstLok, 'bayar');
      hasil.push({ srcNeg: 'id', bankId: bk.id, nama: bk.nama, singkat: bk.nama, saldo: bk.saldo || 0, lokal: dstNeg === 'id', est: estI, cukup: (bk.saldo || 0) >= estI.totalSrc });
    });
    /* 3. Bank negara asing lain yang punya saldo */
    var l = siapkan(S);
    if (l && l.bankLn) {
      Object.keys(l.bankLn).forEach(function (nk) {
        if (nk === 'id' || nk === dstNeg) return;
        var dAsg = daftarRekeningBankNegara(S, nk);
        dAsg.forEach(function (rk) {
          if ((rk.saldo || 0) <= 0) return;
          var estA = estimasiBayarLintasMata(S, nk, dstNeg, targetDstLok, 'bayar');
          hasil.push({ srcNeg: nk, bankId: rk.id, nama: rk.nama, singkat: rk.singkat, saldo: rk.saldo || 0, lokal: false, est: estA, cukup: (rk.saldo || 0) >= estA.totalSrc });
        });
      });
    }
    return hasil;
  }

  /* P703: Daftar Dompet Tunai Multi-Mata Uang yang bisa dipakai bayar langsung (auto-convert FX) */
  function daftarDompetSumberBayar(S, dstNeg, targetDstLok) {
    dstNeg = dstNeg || 'id';
    var dmv = daftarDompetMultiValas(S);
    var out = [];
    dmv.forEach(function (dm) {
      if ((dm.saldo || 0) <= 0) return;
      var est = estimasiBayarLintasMata(S, dm.neg, dstNeg, targetDstLok, 'bayar');
      out.push({
        srcNeg: dm.neg, mata: dm.mata, simbol: dm.simbol, namaNegara: dm.namaNegara,
        saldo: dm.saldo || 0, lokal: dm.neg === dstNeg, est: est,
        cukup: (dm.saldo || 0) + 1e-6 >= est.totalSrc
      });
    });
    return out;
  }
  function bayarLangsungLintasDompet(S, srcNeg, dstNeg, targetDstLok, ket, kreditKeLok) {
    srcNeg = srcNeg || 'id';
    dstNeg = dstNeg || 'id';
    var est = estimasiBayarLintasMata(S, srcNeg, dstNeg, targetDstLok, 'bayar');
    var e = (g.KK_EKO && g.KK_EKO.siapkan) ? g.KK_EKO.siapkan(S) : (S.eko = S.eko || {});
    if (srcNeg === 'id') {
      S.uang = S.uang || { dompet: 0, kecil: 0, besar: 0 };
      var sId = Math.max(0, Number(S.uang.dompet) || 0);
      if (sId < est.totalSrc) return 'Saldo Dompet IDR tidak cukup (butuh Rp' + Math.round(est.totalSrc).toLocaleString('id-ID') + ').';
      S.uang.dompet = Math.max(0, Math.round(sId - est.totalSrc));
    } else {
      var sLn = Math.max(0, Number(e[est.srcInfo.kunci]) || 0);
      if (sLn + 1e-6 < est.totalSrc) return 'Saldo Dompet ' + est.srcInfo.mata + ' tidak cukup (butuh ' + formatNominalLokal(est.totalSrc, est.srcInfo) + ').';
      e[est.srcInfo.kunci] = Math.max(0, Math.round((sLn - est.totalSrc) * 100) / 100);
    }
    if (kreditKeLok) {
      if (dstNeg === 'id') {
        S.uang = S.uang || { dompet: 0, kecil: 0, besar: 0 };
        S.uang.dompet = Math.round((S.uang.dompet || 0) + est.dstLok);
      } else {
        e[est.dstInfo.kunci] = Math.round(((e[est.dstInfo.kunci] || 0) + est.dstLok) * 100) / 100;
      }
    }
    if (g.KK_UANG && g.KK_UANG.catat && !est.sama) {
      var potT = srcNeg === 'id' ? ('Rp' + Math.round(est.totalSrc).toLocaleString('id-ID')) : formatNominalLokal(est.totalSrc, est.srcInfo);
      g.KK_UANG.catat(S, '💱 ' + (ket || 'Bayar Lintas Mata Uang') + ' · Dompet ' + est.srcInfo.mata + ' −' + potT + ' (FX+Pajak Rp' + est.biayaRp.toLocaleString('id-ID') + ')', 0);
    }
    return { ok: true, est: est, sumberNama: 'Dompet ' + est.srcInfo.mata };
  }
  /* P703: Mesin Pembayaran Universal Auto-FX — tidak pernah gagal/tertunda hanya karena beda mata uang! */
  function bayarAutoFxUniversal(S, targetNeg, targetNomLok, ket, preferTipe) {
    targetNeg = targetNeg || 'id';
    var dstInfo = infoMataUniversal(S, targetNeg);
    var nomDst = dstInfo.des >= 2 ? Math.round(Math.max(0.01, +targetNomLok || 0) * 100) / 100 : Math.max(1, Math.round(+targetNomLok || 0));
    var kandidat = [];
    /* 1. Semua rekening bank (lokal, Indonesia, luar negeri) */
    var bankList = daftarBankSumberBayar(S, targetNeg, nomDst);
    bankList.forEach(function (bk) {
      if (!bk.cukup) return;
      var prio = bk.lokal ? 10 : ((S.hudBank && S.hudBank.neg === bk.srcNeg && S.hudBank.id === bk.bankId) ? 20 : 30);
      if (preferTipe === 'dompet') prio += 15;
      kandidat.push({ tipe: 'bank', prio: prio, eqRp: Math.round((bk.saldo || 0) * Math.max(0.05, bk.est.srcInfo.kurs || 1)), data: bk });
    });
    /* 2. Semua dompet tunai multi-valas */
    var domList = daftarDompetSumberBayar(S, targetNeg, nomDst);
    domList.forEach(function (dm) {
      if (!dm.cukup) return;
      var prio = dm.lokal ? 12 : 45;
      if (preferTipe === 'dompet') prio -= 10;
      kandidat.push({ tipe: 'dompet', prio: prio, eqRp: Math.round((dm.saldo || 0) * Math.max(0.05, dm.est.srcInfo.kurs || 1)), data: dm });
    });
    kandidat.sort(function (a, b) { return a.prio !== b.prio ? (a.prio - b.prio) : (b.eqRp - a.eqRp); });
    if (!kandidat.length) return { ok: false };
    var pil = kandidat[0];
    if (pil.tipe === 'bank') {
      var bkP = pil.data;
      var estB = bkP.est;
      if (bkP.srcNeg === 'id') {
        var lblM = (ket || 'Pembayaran') + (estB.sama ? '' : (' (Auto-FX → ' + estB.dstInfo.mata + ', biaya FX+admin Rp' + estB.biayaRp.toLocaleString('id-ID') + ')'));
        var rbI = (g.KK_UANG && g.KK_UANG.bayarDariBankIndo) ? g.KK_UANG.bayarDariBankIndo(S, bkP.bankId, estB.totalSrc, lblM) : null;
        if (rbI !== true && !(rbI && rbI.ok)) return { ok: false };
      } else {
        var bLnP = bankLnAktif(S, bkP.srcNeg);
        var salN = (bLnP && bLnP.rekening && bLnP.rekening[bkP.bankId]) || 0;
        if (salN + 1e-6 < estB.totalSrc) return { ok: false };
        bLnP.rekening[bkP.bankId] = Math.max(0, Math.round((salN - estB.totalSrc) * 100) / 100);
        if (bLnP.id === bkP.bankId) bLnP.saldo = bLnP.rekening[bkP.bankId];
        if (g.KK_UANG && g.KK_UANG.catat) {
          g.KK_UANG.catat(S, '💱 ' + (ket || 'Pembayaran') + ' · ' + bkP.nama + ' −' + formatNominalLokal(estB.totalSrc, estB.srcInfo) + (estB.sama ? '' : ' (Auto-FX → ' + estB.dstInfo.mata + ')'), 0);
        }
      }
      var potB = bkP.srcNeg === 'id' ? ('Rp' + Math.round(estB.totalSrc).toLocaleString('id-ID')) : formatNominalLokal(estB.totalSrc, estB.srcInfo);
      if (S) S._lastFxBayar = { sama: estB.sama, sumber: bkP.nama, potongan: potB, biayaRp: estB.biayaRp, srcMata: estB.srcInfo.mata, dstMata: estB.dstInfo.mata, ts: Date.now() };
      return { ok: true, sama: estB.sama, sumber: bkP.nama, potongan: potB, est: estB };
    } else {
      var dmP = pil.data;
      var rDm = bayarLangsungLintasDompet(S, dmP.srcNeg, targetNeg, nomDst, ket, false);
      if (!rDm || !rDm.ok) return { ok: false };
      var potD = dmP.srcNeg === 'id' ? ('Rp' + Math.round(rDm.est.totalSrc).toLocaleString('id-ID')) : formatNominalLokal(rDm.est.totalSrc, rDm.est.srcInfo);
      if (S) S._lastFxBayar = { sama: rDm.est.sama, sumber: rDm.sumberNama, potongan: potD, biayaRp: rDm.est.biayaRp, srcMata: rDm.est.srcInfo.mata, dstMata: rDm.est.dstInfo.mata, ts: Date.now() };
      return { ok: true, sama: rDm.est.sama, sumber: rDm.sumberNama, potongan: potD, est: rDm.est };
    }
  }
  function totalDanaGlobalRp(S, includeEtoll) {
    if (!S) return 0;
    var tot = 0;
    if (g.KK_UANG && g.KK_UANG.totalBankIndo) tot += g.KK_UANG.totalBankIndo(S);
    else if (S.bank) tot += Math.max(0, S.bank.saldo || 0);
    if (g.KK_UANG && g.KK_UANG.tersedia) tot += g.KK_UANG.tersedia(S);
    var dmv = daftarDompetMultiValas(S);
    dmv.forEach(function (dm) {
      if ((dm.saldo || 0) > 0) tot += Math.round(dm.saldo * Math.max(0.05, dm.kurs || 1));
    });
    if (S.ln && S.ln.bankLn) {
      Object.keys(S.ln.bankLn).forEach(function (nk) {
        if (nk === 'id') return;
        var imK = infoMataUang(S, nk);
        var dRk = daftarRekeningBankNegara(S, nk);
        dRk.forEach(function (rk) {
          if ((rk.saldo || 0) > 0) tot += Math.round(rk.saldo * Math.max(0.05, imK.kurs || 1));
        });
      });
    }
    if (includeEtoll && S.etoll && S.etoll.saldo > 0) tot += Math.round(S.etoll.saldo);
    return Math.max(0, Math.round(tot));
  }

  /* ---------- P669: Transfer Antar Bank Seluruh Dunia (Biaya Admin Asli) & Dompet Multi-Valas ---------- */
  function biayaTransferGlobal(S, srcNeg, srcId, dstNeg, dstId, nominalSrc) {
    var imSrc = srcNeg === 'id' ? { neg: 'id', mata: 'IDR', simbol: 'Rp', kurs: 1, des: 0, namaNegara: 'Indonesia' } : infoMataUang(S, srcNeg);
    var imDst = dstNeg === 'id' ? { neg: 'id', mata: 'IDR', simbol: 'Rp', kurs: 1, des: 0, namaNegara: 'Indonesia' } : infoMataUang(S, dstNeg);
    var nom = Math.max(0, +nominalSrc || 0);
    var samaBank = srcNeg === dstNeg && srcId === dstId;
    var samaNeg = srcNeg === dstNeg;
    var kursSrc = Math.max(0.05, imSrc.kurs || 1);
    var kursDst = Math.max(0.05, imDst.kurs || 1);
    var pokokRp = Math.round(nom * kursSrc);
    var feeRp = 0, spreadRp = 0, jaringan = 'Internal';
    if (samaBank) {
      feeRp = 0; spreadRp = 0; jaringan = 'Sesama Bank';
    } else if (samaNeg && srcNeg === 'id') {
      var bankS = (g.KK_NYATA && g.KK_NYATA.bank) ? g.KK_NYATA.bank.filter(function (b) { return b.id === srcId; })[0] : null;
      var gratis = !!(bankS && bankS.gratisTransfer && ((S.bank && S.bank.transferBulanIni) || 0) < bankS.gratisTransfer);
      feeRp = gratis ? 0 : ((g.KK_NYATA && g.KK_NYATA.biFast) || 2500);
      jaringan = gratis ? 'BI-FAST (Kuota Gratis)' : 'BI-FAST';
    } else if (samaNeg) {
      if (srcNeg === 'sg' || srcNeg === 'my' || srcNeg === 'bn') { feeRp = srcNeg === 'sg' ? 0 : 1500; jaringan = srcNeg === 'sg' ? 'FAST SG' : 'DuitNow'; }
      else if (imSrc.mata === 'EUR') { feeRp = 5000; jaringan = 'SEPA Instant'; }
      else { feeRp = 18000; jaringan = 'Kliring Lokal'; }
    } else {
      var asiaKode = ['id', 'sg', 'my', 'bn', 'th', 'vn', 'ph', 'kh', 'la', 'mm', 'tl', 'jp', 'kr', 'cn', 'tw', 'in', 'pk', 'bd', 'lk', 'np'];
      var samaAsia = asiaKode.indexOf(srcNeg) >= 0 && asiaKode.indexOf(dstNeg) >= 0;
      feeRp = samaAsia ? 65000 : 125000;
      spreadRp = imSrc.mata === imDst.mata ? 0 : Math.round(pokokRp * 0.0125);
      jaringan = samaAsia ? 'SWIFT Regional' : 'SWIFT Internasional';
    }
    var totalBiayaRp = feeRp + spreadRp;
    var feeSrc = imSrc.des >= 2 ? Math.round((totalBiayaRp / kursSrc) * 100) / 100 : Math.round(totalBiayaRp / kursSrc);
    var totalDebitSrc = imSrc.des >= 2 ? Math.round((nom + feeSrc) * 100) / 100 : Math.round(nom + feeSrc);
    var terimaDst = imDst.des >= 2 ? Math.round((pokokRp / kursDst) * 100) / 100 : Math.max(1, Math.round(pokokRp / kursDst));
    return {
      nomSrc: nom, feeRp: feeRp, spreadRp: spreadRp, totalBiayaRp: totalBiayaRp, feeSrc: feeSrc, totalDebitSrc: totalDebitSrc,
      terimaDst: terimaDst, jaringan: jaringan, imSrc: imSrc, imDst: imDst, lintasNegara: !samaNeg
    };
  }
  function transferGlobalBank(S, srcNeg, srcId, dstNeg, dstId, nominalSrc) {
    if (!srcId || !dstId) return 'Pilih bank pengirim dan bank tujuan.';
    if (srcNeg === dstNeg && srcId === dstId) return 'Bank pengirim dan tujuan tidak boleh sama.';
    var nom = +nominalSrc || 0;
    if (!isFinite(nom) || nom <= 0) return 'Nominal transfer harus lebih dari 0.';
    var est = biayaTransferGlobal(S, srcNeg, srcId, dstNeg, dstId, nom);
    if (!est || !isFinite(est.totalDebitSrc) || est.totalDebitSrc <= 0 || !isFinite(est.terimaDst) || est.terimaDst <= 0) {
      return 'Nominal transfer terlalu kecil atau tidak valid.';
    }
    var nmSrc = srcId, nmDst = dstId;
    /* 1. Cek & debit rekening asal */
    if (srcNeg === 'id') {
      if (!g.KK_UANG || !g.KK_UANG.bayarDariBankIndo) return 'Sistem bank Indonesia belum siap.';
      var dId = g.KK_UANG.daftarBankIndo ? g.KK_UANG.daftarBankIndo(S) : [];
      var bS = dId.filter(function (x) { return x.id === srcId; })[0];
      nmSrc = bS ? bS.nama : srcId;
      if (!bS || (bS.saldo || 0) < est.totalDebitSrc) return 'Saldo ' + nmSrc + ' kurang (butuh Rp' + Math.round(est.totalDebitSrc).toLocaleString('id-ID') + ' termasuk admin ' + est.jaringan + ').';
      var rDeb = g.KK_UANG.bayarDariBankIndo(S, srcId, est.totalDebitSrc, 'Transfer ' + est.jaringan + ' → ' + dstId.toUpperCase() + ' (' + est.imDst.mata + ', admin Rp' + est.totalBiayaRp.toLocaleString('id-ID') + ')');
      if (rDeb !== true && !(rDeb && rDeb.ok)) return typeof rDeb === 'string' ? rDeb : 'Gagal debit rekening asal.';
      if (dstNeg === 'id' && g.KK_UANG.catatTransfer) g.KK_UANG.catatTransfer(S);
    } else {
      var recS = bankLnAktif(S, srcNeg);
      var dRekS = daftarRekeningBankNegara(S, srcNeg);
      var bS2 = dRekS.filter(function (x) { return x.id === srcId; })[0];
      nmSrc = bS2 ? bS2.nama : srcId;
      var sS2 = (recS && recS.rekening && recS.rekening[srcId]) || 0;
      if (sS2 < est.totalDebitSrc) return 'Saldo ' + nmSrc + ' kurang (butuh ' + formatNominalLokal(est.totalDebitSrc, est.imSrc) + ').';
      recS.rekening[srcId] = Math.max(0, Math.round((sS2 - est.totalDebitSrc) * 100) / 100);
      if (recS.id === srcId) recS.saldo = recS.rekening[srcId];
    }
    /* 2. Kredit rekening tujuan (otomatis buka rekening jika belum terbuka) */
    if (dstNeg === 'id') {
      var rekId = g.KK_UANG && g.KK_UANG.sinkronRekeningIndo ? g.KK_UANG.sinkronRekeningIndo(S) : null;
      var bD = (g.KK_NYATA && g.KK_NYATA.bank) ? g.KK_NYATA.bank.filter(function (x) { return x.id === dstId; })[0] : null;
      nmDst = bD ? bD.nama : dstId;
      if (rekId) {
        rekId[dstId] = Math.round((rekId[dstId] || 0) + est.terimaDst);
        if (S.bank && S.bank.id === dstId) S.bank.saldo = rekId[dstId];
      } else if (S.bank) {
        S.bank.saldo = Math.round((S.bank.saldo || 0) + est.terimaDst);
      }
      if (g.KK_UANG && g.KK_UANG.catat) g.KK_UANG.catat(S, 'Terima ' + est.jaringan + ' dari ' + nmSrc, est.terimaDst);
    } else {
      var recD = bankLnAktif(S, dstNeg);
      var dBankD = daftarBankNegara(dstNeg);
      var bD2 = dBankD.filter(function (x) { return x.id === dstId; })[0] || dBankD[0];
      nmDst = bD2 ? bD2.nama : dstId;
      recD.buka = true;
      recD.rekening[bD2.id] = Math.round(((recD.rekening[bD2.id] || 0) + est.terimaDst) * 100) / 100;
      if (recD.id === bD2.id) recD.saldo = recD.rekening[bD2.id];
    }
    return { ok: true, est: est, nmSrc: nmSrc, nmDst: nmDst };
  }
  function daftarDompetMultiValas(S) {
    var list = [{ neg: 'id', mata: 'IDR', simbol: 'Rp', namaNegara: 'Indonesia', saldo: (g.KK_UANG && g.KK_UANG.dompet) ? g.KK_UANG.dompet(S) : ((S.uang && S.uang.dompet) || 0), kurs: 1, des: 0 }];
    var populer = ['us', 'de', 'sg', 'my', 'jp', 'gb', 'sa', 'ae', 'au', 'kr', 'cn', 'th'];
    var negAkt = negaraAktif(S);
    var mataSudah = { IDR: true };
    /* P677: Pindai seluruh dompet valas nyata (S.eko[im.kunci] > 0) + negara aktif agar semua mata uang (ZAR, IRR, TRY, CHF, dll.) selalu tampil! */
    var semuaNeg = Object.keys(NEGARA || {});
    if (negAkt && negAkt !== 'id' && semuaNeg.indexOf(negAkt) < 0) semuaNeg.unshift(negAkt);
    semuaNeg.forEach(function (nk) {
      if (nk === 'id') return;
      var im = infoMataUang(S, nk);
      if (im && im.asing && !mataSudah[im.mata] && ((im.saldo || 0) > 0 || nk === negAkt)) {
        mataSudah[im.mata] = true;
        list.push({ neg: nk, mata: im.mata, simbol: im.simbol, namaNegara: im.namaNegara, saldo: im.saldo || 0, kurs: im.kurs, des: im.des });
      }
    });
    populer.forEach(function (nk) {
      if (NEGARA[nk]) {
        var im = infoMataUang(S, nk);
        if (im && im.asing && !mataSudah[im.mata]) {
          mataSudah[im.mata] = true;
          list.push({ neg: nk, mata: im.mata, simbol: im.simbol, namaNegara: im.namaNegara, saldo: im.saldo || 0, kurs: im.kurs, des: im.des });
        }
      }
    });
    return list;
  }
  function maksTransferGlobal(S, tipe, srcNeg, srcId, dstNeg, dstId) {
    /* Hitung nominal maksimum yang bisa dikirim (sudah memperhitungkan biaya admin + spread FX agar tombol Semua selalu pas & tidak melebihi saldo!) */
    var saldoTersedia = 0;
    if (tipe === 'dompet') {
      if (srcNeg === 'id') saldoTersedia = (g.KK_UANG && g.KK_UANG.dompet) ? g.KK_UANG.dompet(S) : ((S.uang && S.uang.dompet) || 0);
      else {
        var imS0 = infoMataUang(S, srcNeg);
        saldoTersedia = (imS0 && imS0.saldo) || 0;
      }
    } else if (srcNeg === 'id') {
      var dId0 = (g.KK_UANG && g.KK_UANG.daftarBankIndo) ? g.KK_UANG.daftarBankIndo(S) : [];
      var bS0 = dId0.filter(function (x) { return x.id === srcId; })[0];
      saldoTersedia = (bS0 && bS0.saldo) || 0;
    } else {
      var recS0 = bankLnAktif(S, srcNeg);
      saldoTersedia = (recS0 && recS0.rekening && recS0.rekening[srcId]) || 0;
    }
    if (!isFinite(saldoTersedia) || saldoTersedia <= 0) return 0;
    var imSrc0 = srcNeg === 'id' ? { des: 0 } : infoMataUang(S, srcNeg);
    var est0 = biayaTransferGlobal(S, srcNeg, tipe === 'dompet' ? 'dompet' : srcId, dstNeg, dstId, saldoTersedia);
    var lo = 0, hi = saldoTersedia;
    if (est0.totalDebitSrc <= saldoTersedia) return saldoTersedia;
    for (var it = 0; it < 28; it++) {
      var mid = (lo + hi) / 2;
      var estM = biayaTransferGlobal(S, srcNeg, tipe === 'dompet' ? 'dompet' : srcId, dstNeg, dstId, mid);
      if (estM.totalDebitSrc <= saldoTersedia) lo = mid;
      else hi = mid;
    }
    return imSrc0.des >= 2 ? Math.floor(lo * 100) / 100 : Math.floor(lo);
  }
  function tukarDompetMultiValas(S, srcNeg, dstNeg, nominalSrc) {
    if (!srcNeg || !dstNeg || srcNeg === dstNeg) return 'Pilih dua mata uang dompet yang berbeda.';
    var nom = +nominalSrc || 0;
    if (!isFinite(nom) || nom <= 0) return 'Nominal tukar harus lebih dari 0.';
    var imSrc = srcNeg === 'id' ? { neg: 'id', mata: 'IDR', simbol: 'Rp', kurs: 1, des: 0 } : infoMataUang(S, srcNeg);
    var imDst = dstNeg === 'id' ? { neg: 'id', mata: 'IDR', simbol: 'Rp', kurs: 1, des: 0 } : infoMataUang(S, dstNeg);
    var kursSrc = Math.max(0.05, imSrc.kurs || 1), kursDst = Math.max(0.05, imDst.kurs || 1);
    var rpNilai = Math.round(nom * kursSrc);
    var spread = Math.round(rpNilai * 0.015);
    var rpBersih = rpNilai - spread;
    if (rpBersih < 100) return 'Nominal tukar terlalu kecil setelah biaya kurs.';
    var terimaDst = imDst.des >= 2 ? Math.round((rpBersih / kursDst) * 100) / 100 : Math.floor(rpBersih / kursDst);
    if (!isFinite(terimaDst) || terimaDst <= 0) return 'Nominal tukar terlalu kecil untuk dikonversi ke ' + imDst.mata + '.';
    var e = (g.KK_EKO && g.KK_EKO.siapkan) ? g.KK_EKO.siapkan(S) : (S.eko = S.eko || {});
    /* P677: Debit atomik & eksplisit (tidak pernah pakai bayarDompet yang belok ke valas asing saat di luar negeri!) */
    if (srcNeg === 'id') {
      S.uang = S.uang || { kecil: 0, besar: 0, dompet: 0 };
      var dRp = Math.max(0, Number(S.uang.dompet) || 0);
      var nomRp = Math.round(nom);
      if (dRp < nomRp) return 'Uang tunai Rupiah di dompet tidak cukup (tersedia Rp' + Math.round(dRp).toLocaleString('id-ID') + ').';
      S.uang.dompet = Math.max(0, Math.round(dRp - nomRp));
    } else {
      var salSrc = Math.max(0, Number(e[imSrc.kunci]) || 0);
      if (salSrc + 1e-6 < nom) return 'Tunai ' + imSrc.mata + ' di dompet tidak cukup (tersedia ' + formatNominalLokal(salSrc, imSrc) + ').';
      e[imSrc.kunci] = Math.max(0, Math.round((salSrc - nom) * 100) / 100);
    }
    if (dstNeg === 'id') {
      S.uang = S.uang || { kecil: 0, besar: 0, dompet: 0 };
      S.uang.dompet = Math.round((Number(S.uang.dompet) || 0) + terimaDst);
    } else {
      e[imDst.kunci] = Math.round(((Number(e[imDst.kunci]) || 0) + terimaDst) * 100) / 100;
    }
    return { ok: true, nomSrc: nom, terimaDst: terimaDst, spreadRp: spread, imSrc: imSrc, imDst: imDst };
  }
  function setorDompetGlobal(S, srcDompetNeg, dstBankNeg, dstBankId, nominalSrc) {
    if (!dstBankId) return 'Pilih bank tujuan.';
    var nom = +nominalSrc || 0;
    if (!isFinite(nom) || nom <= 0) return 'Nominal setor/transfer harus lebih dari 0.';
    var est = biayaTransferGlobal(S, srcDompetNeg, 'dompet', dstBankNeg, dstBankId, nom);
    if (!est || !isFinite(est.totalDebitSrc) || est.totalDebitSrc <= 0 || !isFinite(est.terimaDst) || est.terimaDst <= 0) {
      return 'Nominal terlalu kecil atau tidak valid.';
    }
    var e = (g.KK_EKO && g.KK_EKO.siapkan) ? g.KK_EKO.siapkan(S) : (S.eko = S.eko || {});
    /* P677: Debit dompet sumber secara KETAT & ATOMIK (mencegah bug transfer tanpa batas saat di luar negeri!) */
    if (srcDompetNeg === 'id') {
      S.uang = S.uang || { kecil: 0, besar: 0, dompet: 0 };
      var dRp = Math.max(0, Number(S.uang.dompet) || 0);
      var debRp = Math.round(est.totalDebitSrc);
      if (dRp < debRp) return 'Uang tunai Rupiah di dompet kurang (tersedia Rp' + Math.round(dRp).toLocaleString('id-ID') + ', butuh Rp' + debRp.toLocaleString('id-ID') + ' termasuk biaya admin).';
      S.uang.dompet = Math.max(0, Math.round(dRp - debRp));
    } else {
      var imS = infoMataUang(S, srcDompetNeg);
      if (!imS || !imS.kunci) return 'Dompet mata uang asal tidak ditemukan.';
      var salDomS = Math.max(0, Number(e[imS.kunci]) || 0);
      if (salDomS + 1e-6 < est.totalDebitSrc) return 'Tunai ' + imS.mata + ' di dompet kurang (tersedia ' + formatNominalLokal(salDomS, imS) + ', butuh ' + formatNominalLokal(est.totalDebitSrc, imS) + ' termasuk biaya admin).';
      e[imS.kunci] = Math.max(0, Math.round((salDomS - est.totalDebitSrc) * 100) / 100);
    }
    /* Kredit bank tujuan */
    var nmDst = dstBankId;
    if (dstBankNeg === 'id') {
      var rekId = g.KK_UANG && g.KK_UANG.sinkronRekeningIndo ? g.KK_UANG.sinkronRekeningIndo(S) : null;
      var bD = (g.KK_NYATA && g.KK_NYATA.bank) ? g.KK_NYATA.bank.filter(function (x) { return x.id === dstBankId; })[0] : null;
      nmDst = bD ? bD.nama : dstBankId;
      if (rekId) {
        rekId[dstBankId] = Math.round((rekId[dstBankId] || 0) + est.terimaDst);
        if (S.bank && S.bank.id === dstBankId) S.bank.saldo = rekId[dstBankId];
      } else if (S.bank) S.bank.saldo = Math.round((S.bank.saldo || 0) + est.terimaDst);
      if (g.KK_UANG && g.KK_UANG.catat) g.KK_UANG.catat(S, 'Setor/Kirim dari Dompet ' + est.imSrc.mata, est.terimaDst);
    } else {
      var recD = bankLnAktif(S, dstBankNeg);
      var bD2 = daftarBankNegara(dstBankNeg).filter(function (x) { return x.id === dstBankId; })[0] || daftarBankNegara(dstBankNeg)[0];
      nmDst = bD2 ? bD2.nama : dstBankId;
      recD.buka = true;
      recD.rekening[bD2.id] = Math.round(((recD.rekening[bD2.id] || 0) + est.terimaDst) * 100) / 100;
      if (recD.id === bD2.id) recD.saldo = recD.rekening[bD2.id];
    }
    return { ok: true, est: est, nmDst: nmDst };
  }

  g.KK_LN = {
    NEGARA: NEGARA, NAMA_NEGARA_ID: NAMA_NEGARA_ID, BANK_DUNIA: BANK_DUNIA, POS: POS, BAN_HARI: BAN_HARI, siapkan: siapkan, setAksesLn: setAksesLn, sinkronNegaraLokasi: sinkronNegaraLokasi,
    negaraKab: negaraKab, negaraAktif: negaraAktif, diLN: diLN, mataAktif: mataAktif, punyaPaspor: punyaPaspor,
    infoMataUang: infoMataUang, kursMata: kursMata, dariRupiah: dariRupiah, formatNominalLokal: formatNominalLokal, formatDariRp: formatDariRp,
    daftarBankNegara: daftarBankNegara, daftarRekeningBankNegara: daftarRekeningBankNegara, bankLnAktif: bankLnAktif, pilihBankLn: pilihBankLn, transferAntarBankLn: transferAntarBankLn,
    estimasiTukarBankKeLn: estimasiTukarBankKeLn, transferBankIndoKeBankLn: transferBankIndoKeBankLn, tukarRupiahKeBankLn: tukarRupiahKeBankLn, tukarBankLnKeRupiah: tukarBankLnKeRupiah, pindahBankLnDompet: pindahBankLnDompet, saldoTabunganBankLn: saldoTabunganBankLn, tabunganBankLn: tabunganBankLn,
    estimasiBayarLintasMata: estimasiBayarLintasMata, bayarLangsungLintasBank: bayarLangsungLintasBank, setorDompetLokalKeBankLain: setorDompetLokalKeBankLain, daftarBankSumberBayar: daftarBankSumberBayar,
    daftarDompetSumberBayar: daftarDompetSumberBayar, bayarLangsungLintasDompet: bayarLangsungLintasDompet, bayarAutoFxUniversal: bayarAutoFxUniversal, totalDanaGlobalRp: totalDanaGlobalRp,
    biayaTransferGlobal: biayaTransferGlobal, maksTransferGlobal: maksTransferGlobal, transferGlobalBank: transferGlobalBank, daftarDompetMultiValas: daftarDompetMultiValas, tukarDompetMultiValas: tukarDompetMultiValas, setorDompetGlobal: setorDompetGlobal,
    zonaWaktu: zonaWaktu, labelZonaWaktu: labelZonaWaktu, apakahDst: apakahDst, indeksHargaNegara: indeksHargaNegara,
    UMR_LOKAL_SERI: UMR_LOKAL_SERI, TARIF_TRAVEL_LOKAL: TARIF_TRAVEL_LOKAL, tahunGame: tahunGame,
    umrIndoRef: umrIndoRef, faktorTahunHargaNegara: faktorTahunHargaNegara, umrNegara: umrNegara,
    faktorGajiNegara: faktorGajiNegara, tarifTravelNegara: tarifTravelNegara,
    faktorTarifTransport: faktorTarifTransport, tarifOjolNegara: tarifOjolNegara,
    daftarPos: daftarPos, posUntukKab: posUntukKab, lintas: lintas, bayarBus: bayarBus, gantiHari: gantiHari, deportasi: deportasi,
    larangOjol: larangOjol, rumahJauh: rumahJauh
  };
})(typeof window !== 'undefined' ? window : globalThis);
