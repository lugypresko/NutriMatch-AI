import Link from "next/link";

export default function AffiliateDisclosurePage() {
  return (
    <section className="container" style={{ padding: "40px 0 70px" }}>
      <div className="panel">
        <div className="eyebrow">גילוי נאות</div>
        <h1 style={{ marginTop: 8 }}>קישורי שותפים</h1>
        <p className="muted" style={{ marginTop: 12 }}>
          חלק מהקישורים באתר הם קישורי שותפים. ייתכן שנקבל עמלה אם תבחרי לרכוש דרכם,
          ללא עלות נוספת עבורך.
        </p>
        <div className="divider" />
        <p className="muted">
          הגילוי הזה מופיע גם ליד הקישור הראשון שבו יש כוונת רכישה, ולא רק בעמוד הזה.
        </p>
        <p className="small-note" style={{ marginTop: 14 }}>
          קראי גם את <Link href="/privacy">מדיניות הפרטיות</Link>.
        </p>
      </div>
    </section>
  );
}

