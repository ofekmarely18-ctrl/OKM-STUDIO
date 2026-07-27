/* ------------------------------------------------------------------
   OKM STUDIO — פרטי קשר ופרטים משפטיים.
   מלא את legalId (ח.פ./ע.מ.) ואת address כשתפתח עוסק — חובה בחוק
   הגנת הצרכן בעסקת מכר מרחוק. השדות הריקים נשמטים בשקט עד שימולאו.
------------------------------------------------------------------ */
export const WHATSAPP_NUMBER = '972528935111' // קידומת בינלאומית, בלי + ובלי 0

export const CONTACT = {
  phone: '052-893-5111',
  phoneRaw: '+972528935111',
  email: 'ofekmarely18@gmail.com',
  area: 'כל הארץ · אפיון ופגישות בזום',
}

export const BUSINESS = {
  name: 'OKM STUDIO',
  owner: 'שהם',
  legalId: '', // ← ח.פ./ע.מ. (להשלים)
  address: '', // ← כתובת העסק (להשלים)
  updated: '28 ביולי 2026',
}

// למעקב נתונים: פתח GA4 והדבק מזהה בפורמט G-XXXXXXXXXX. ריק = לא נטען כלום.
export const GA_MEASUREMENT_ID = ''

export const businessLine = () =>
  [BUSINESS.name, BUSINESS.legalId && `ח.פ./ע.מ. ${BUSINESS.legalId}`, BUSINESS.address]
    .filter(Boolean)
    .join(' · ')

export const wa = (text) =>
  `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(text)}`
