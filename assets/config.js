/* הגדרות משותפות לכל דפי האתר — למלא כאן בלבד */
window.SITE_CFG = {
  whatsapp: "",          // מספר בפורמט בינלאומי בלי + ובלי מקפים, למשל 972501234567
  email: "office.hocmaa@ez-commerce.net",
  checkoutApi: "",       // כתובת ה-Worker שיוצר עמוד תשלום ב-SUMIT, למשל https://pay.ez-commerce.net/checkout
  payUrl: "",            // חלופה: קישור קבוע לדף תשלום שנוצר בממשק של SUMIT
  groupUrl: "",          // קישור הצטרפות לקבוצת הוואטסאפ של הקורס (מוצג בעמוד התודה)
  price: 499,
  course: "קורס פרומפטים — מחזור ינואר 2027",
  sessions: [
    { label: "מפגש 1", date: "2027-01-05", text: "יום ג׳ 5.1.2027", from: "20:00", to: "22:30" },
    { label: "מפגש 2", date: "2027-01-12", text: "יום ג׳ 12.1.2027", from: "20:00", to: "22:30" }
  ]
};
