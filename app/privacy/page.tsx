import { site } from "@/lib/site";

export default function PrivacyPage() {
  return (
    <section className="container" style={{ padding: "40px 0 70px" }}>
      <div className="panel">
        <div className="eyebrow">פרטיות</div>
        <h1 style={{ marginTop: 8 }}>מדיניות פרטיות</h1>
        <p className="muted" style={{ marginTop: 12 }}>
          המסמך הזה מסביר איזה מידע נאסף, למה הוא נאסף, כמה זמן נשמור אותו, ואיך אפשר
          לפנות אלינו. האתר מיועד למידע חינוכי בלבד ואינו תחליף לייעוץ רפואי מקצועי.
        </p>

        <div className="divider" />

        <div className="stack">
          <div className="product">
            <strong>מפעיל האתר</strong>
            <p className="muted">{site.operatorName}</p>
          </div>
          <div className="product">
            <strong>בעל האתר</strong>
            <p className="muted">{site.ownerName}</p>
          </div>
          <div className="product">
            <strong>יצירת קשר</strong>
            <p className="muted">{site.contactEmail}</p>
          </div>
        </div>

        <div className="divider" />

        <div className="stack">
          <div className="product">
            <strong>איזה מידע נאסף</strong>
            <p className="muted">
              אימייל, שם פרטי, תשובות לשאלון, hero_variant, אירועי שימוש, וקליקים על
              קישורי שותפים.
            </p>
          </div>
          <div className="product">
            <strong>למה אנחנו משתמשים במידע</strong>
            <p className="muted">
              כדי לשלוח את התוצאה, להתאים את ההמלצה, לשפר את השירות, ולבחון ביצועים של
              גרסאות שונות של האתר.
            </p>
          </div>
          <div className="product">
            <strong>כמה זמן נשמור</strong>
            <p className="muted">
              Leads: {site.retention.leadsMonths} חודשים. Analytics: {site.retention.analyticsMonths} חודשים.
              נתוני outbox נשמרים רק לצורכי תפעול ושחזור.
            </p>
          </div>
          <div className="product">
            <strong>ספקים ושירותים</strong>
            <p className="muted">
              {site.vendors.join(", ")}.
            </p>
          </div>
          <div className="product">
            <strong>עוגיות ו-localStorage</strong>
            <p className="muted">
              האתר משתמש ב-cookie של hero_variant וב-localStorage לצורכי שיוך וריאנט,
              וכן עשוי להשתמש בכלי מדידה כדי להבין אילו גרסאות ממירות טוב יותר.
            </p>
          </div>
          <div className="product">
            <strong>זכויות שלך</strong>
            <p className="muted">
              אפשר לבקש גישה, תיקון או מחיקה של מידע אישי דרך {site.contactEmail}.
            </p>
          </div>
          <div className="product">
            <strong>הסכמה לאימייל</strong>
            <p className="muted">
              הטופס מפריד בין אישור קבלת התוצאה למייל, אישור שקראת את מדיניות הפרטיות,
              ואישור עתידי לתכנים ועדכונים אם וכאשר נשלח תכנים שיווקיים.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

