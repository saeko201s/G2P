import Link from 'next/link';
import Reveal from '@/components/Reveal';
import StoreButtons from '@/components/StoreButtons';
import { Signature } from '@/components/Logo';
import { Icon } from '@/components/Icons';
import { SITE } from '@/lib/site';

/* ========================================================================== */

function PhoneMockup() {
  return (
    <div className="phone-stage">
      <div className="phone">
        <div className="phone-notch" />
        <div className="phone-screen">
          <div className="ui">
            <div className="ui-top">
              <div className="ui-wallet">
                <Icon.wallet size={12} /> 45,000 د.ع
              </div>
              <span style={{ fontSize: 11, fontWeight: 900, color: 'var(--orange)' }}>G2P</span>
            </div>

            <div className="ui-search">
              <Icon.eye size={12} /> ابحث عن بطاقة أو خدمة…
            </div>

            <div className="ui-pills">
              <span className="ui-pill on">الكل</span>
              <span className="ui-pill">بلايستيشن</span>
              <span className="ui-pill">ستيم</span>
              <span className="ui-pill">اكسبوكس</span>
            </div>

            <div className="ui-banner">
              <b>عروض التجار الموثوقين</b>
              <span>قارن السعر قبل ما تشتري</span>
            </div>

            <div className="ui-row-head">
              <span>الأكثر مبيعاً</span>
              <i>عرض الكل ›</i>
            </div>

            <div className="ui-cards">
              <div className="ui-card">
                <div className="ui-card-art">PSN</div>
                <div className="ui-card-body">
                  <span className="ui-card-title">بطاقة بلايستيشن 10$</span>
                  <span className="ui-card-price">18,000 IQD</span>
                </div>
              </div>
              <div className="ui-card">
                <div className="ui-card-art">UC</div>
                <div className="ui-card-body">
                  <span className="ui-card-title">شدات PUBG 660</span>
                  <span className="ui-card-price">12,500 IQD</span>
                </div>
              </div>
              <div className="ui-card">
                <div className="ui-card-art">STEAM</div>
                <div className="ui-card-body">
                  <span className="ui-card-title">بطاقة ستيم 20$</span>
                  <span className="ui-card-price">33,000 IQD</span>
                </div>
              </div>
              <div className="ui-card">
                <div className="ui-card-art">XBOX</div>
                <div className="ui-card-body">
                  <span className="ui-card-title">اشتراك Game Pass</span>
                  <span className="ui-card-price">24,000 IQD</span>
                </div>
              </div>
            </div>

            <div className="ui-nav">
              <i className="on" />
              <i />
              <i />
              <i />
            </div>
          </div>
        </div>
      </div>

      <div className="float-chip float-chip-a">
        <span className="chip-icon">
          <Icon.shield size={16} />
        </span>
        <span>
          المبلغ محجوز بالضمان
          <small>ما يوصل التاجر قبل ما تستلم</small>
        </span>
      </div>

      <div className="float-chip float-chip-b">
        <span className="chip-icon">
          <Icon.compare size={16} />
        </span>
        <span>
          7 عروض لنفس البطاقة
          <small>اختر الأرخص أو الأعلى تقييماً</small>
        </span>
      </div>
    </div>
  );
}

/* ========================================================================== */

const FEATURES = [
  {
    icon: 'compare',
    title: 'قارن قبل ما تدفع',
    body: 'نفس البطاقة معروضة من أكثر من تاجر بأسعار مختلفة. تشوفهم كلهم بصفحة وحدة مع تقييم كل تاجر ومدة تسليمه، وتختار أنت — لا نحن.',
    wide: true,
  },
  {
    icon: 'shield',
    title: 'ضمان محتجز',
    body: 'مبلغك ينحجز لحظة الطلب ولا يصل التاجر إلا لما تضغط «تم التسليم». لا تحرير تلقائي بمرور الوقت.',
    wide: true,
  },
  {
    icon: 'chat',
    title: 'محادثة داخل الطلب',
    body: 'كل طلب له محادثته الخاصة مع التاجر. تبقى محفوظة، وترجع لها الإدارة عند أي نزاع.',
  },
  {
    icon: 'badge',
    title: 'تجار مراجَعون',
    body: 'التاجر ما ينشر بحرية: يقدّم طلبه بهويته، ويمر كل عرض بمراجعة إدارية قبل ما يظهر لك.',
  },
  {
    icon: 'star',
    title: 'تقييمات من طلبات حقيقية',
    body: 'ما تقدر تقيّم تاجراً ما اشتريت منه. التقييم مربوط بطلب مكتمل، فالسمعة تنبني من المبيعات لا من الحسابات الوهمية.',
  },
  {
    icon: 'wallet',
    title: 'محفظة واحدة',
    body: 'تشحن مرة وتشتري من أي تاجر. السعر المعروض شامل العمولة، فما ينضاف عليه شي بعد التأكيد.',
  },
  {
    icon: 'refresh',
    title: 'استرجاع كامل',
    body: 'إذا قررت الإدارة إرجاع مبلغ طلب، يرجع كاملاً مع العمولة إلى رصيدك ويصير جاهز للشراء فوراً.',
  },
  {
    icon: 'bolt',
    title: 'عروض ومنافسة',
    body: 'التجار يتنافسون بخصومات وعروض محدودة بوقت. المنافسة تنزّل السعر عليك أنت.',
  },
];

const STEPS = [
  {
    n: '01',
    t: 'أنشئ حسابك',
    d: 'بريد وكلمة مرور. تقرأ الشروط قبل الموافقة، وتوصلك رسالة تفعيل.',
  },
  {
    n: '02',
    t: 'اشحن محفظتك',
    d: 'حوّل عبر زين كاش أو البطاقة، أرفق إشعار التحويل، وتراجعه الإدارة قبل إضافته.',
  },
  {
    n: '03',
    t: 'اختر عرضك',
    d: 'قارن أسعار التجار وتقييماتهم ومدة التسليم، وأرسل الطلب. المبلغ ينحجز بالضمان.',
  },
  {
    n: '04',
    t: 'استلم وأكّد',
    d: 'تستلم داخل محادثة الطلب، تفحص، وبعدها تضغط «تم التسليم» ليصل المبلغ للتاجر.',
  },
];

/**
 * الرتب.
 *
 * المزايا منسوخة حرفياً من مصفوفة perks في
 * supabase/migrations/35_subscription_benefits_enforcement.sql — وهي أحدث
 * من 34 وتعيد كتابتها. التطبيق يعرض هذه النصوص كما هي من قاعدة البيانات
 * (انظر lib/widgets/rank_card.dart)، فأي إعادة صياغة هنا تعني أن الموقع
 * يعد التاجر بشيء والتطبيق يعرض غيره.
 *
 * الأساسي وحده لم يُحدَّث نصه منذ migration 21.
 */
const RANKS = [
  {
    name: 'أساسي',
    latin: 'BASE',
    level: 1,
    color: '#9AA3B2',
    rate: '10',
    price: 'مجاني',
    perks: ['طلب سحب الأرباح كل 7 أيام'],
  },
  {
    name: 'فضي',
    latin: 'SILVER',
    level: 2,
    color: '#C7CED9',
    rate: '8',
    price: '3,500 د.ع / شهرياً',
    perks: ['طلب سحب الأرباح كل 4 أيام'],
  },
  {
    name: 'ذهبي',
    latin: 'GOLD',
    level: 3,
    color: '#E3B341',
    rate: '6',
    price: '5,500 د.ع / شهرياً',
    perks: [
      '3 فرص شهرياً لخفض عمولة التطبيق من 6% إلى 1%',
      'كل فرصة تدوم 3 ساعات — 9 ساعات شهرياً',
      'طلب سحب الأرباح كل 24 ساعة',
    ],
  },
  {
    name: 'ماسي',
    latin: 'DIAMOND',
    level: 4,
    color: '#79D7FF',
    rate: '2',
    price: '10,000 د.ع / شهرياً',
    featured: true,
    perks: [
      '5 فرص شهرياً لخفض عمولة التطبيق من 2% إلى 0%',
      'كل فرصة تدوم 3 ساعات — 15 ساعة شهرياً',
      'جلستان فلاش سيل شهرياً بخصم 25%، مدة كل جلسة 7 ساعات',
      'الفلاش سيل للعروض بسعر 50,000 د.ع فأقل',
      'طلب سحب الأرباح فوراً بلا فترة انتظار',
    ],
  },
];

const ESCROW = [
  {
    t: 'ترسل الطلب',
    d: 'يُخصم المبلغ من رصيدك فوراً ويُحجز في الضمان. لا التاجر يمسّه ولا نحن.',
  },
  {
    t: 'التاجر يسلّم',
    d: 'التسليم يصير داخل محادثة الطلب، محفوظاً كسجل يرجع له أي طرف.',
  },
  {
    t: 'تفحص وتؤكد',
    d: 'ما تضغط «تم التسليم» إلا بعد ما تتأكد أن الخدمة تشتغل حسب الوصف.',
  },
  {
    t: 'يُحرَّر المبلغ',
    d: 'ساعتها فقط ينزل بمحفظة التاجر. وإذا اختلفتم، الإدارة تفتح السجل وتقرر بقرار موثق.',
  },
];

const BRANDS = [
  'PlayStation',
  'Xbox',
  'Steam',
  'PUBG Mobile',
  'Free Fire',
  'Google Play',
  'iTunes',
  'Netflix',
  'Spotify',
  'Roblox',
];

/* ========================================================================== */

export default function Home() {
  return (
    <>
      {/* ------------------------------------------------ البطل */}
      <section className="hero">
        <div className="container">
          <div className="hero-grid">
            <Reveal className="hero-copy">
              <span className="eyebrow">
                <span className="eyebrow-dot" />
                سوق رقمي عراقي — بطاقات وخدمات
              </span>

              <h1 className="display">
                خيارات أكثر.
                <br />
                <span className="gradient-text">أسعار أذكى.</span>
              </h1>

              <p className="lead">
                G2P يجمع لك عروض تجار موثوقين لنفس البطاقة بصفحة واحدة، تقارن وتختار وتدفع من
                محفظتك — ومبلغك يبقى محجوزاً في الضمان حتى تستلم وتتأكد بنفسك.
              </p>

              <div className="hero-actions">
                <StoreButtons />
              </div>

              <div className="hero-stats">
                <div>
                  <div className="stat-value latin">0%</div>
                  <div className="stat-label">إعلانات داخل التطبيق</div>
                </div>
                <div>
                  <div className="stat-value latin">100%</div>
                  <div className="stat-label">عروض مراجَعة إدارياً</div>
                </div>
                <div>
                  <div className="stat-value latin">24/7</div>
                  <div className="stat-label">استقبال البلاغات</div>
                </div>
              </div>
            </Reveal>

            <Reveal delay={150}>
              <PhoneMockup />
            </Reveal>
          </div>
        </div>
      </section>

      {/* ------------------------------------------------ شريط العلامات */}
      <div className="marquee" aria-hidden="true">
        <div className="marquee-track">
          {[...BRANDS, ...BRANDS].map((b, i) => (
            <span className="marquee-item" key={i}>
              {b}
            </span>
          ))}
        </div>
      </div>

      {/* ------------------------------------------------ المزايا */}
      <section className="section" id="features">
        <div className="container">
          <Reveal className="section-head">
            <span className="eyebrow">
              <span className="eyebrow-dot" />
              ليش G2P
            </span>
            <h2 className="h2">
              سوق مفتوح للتجار،
              <br />
              <span className="orange-text">محمي للمشتري.</span>
            </h2>
            <p className="lead">
              كل ميزة هنا موجودة لسبب واحد: أن تعرف بالضبط شنو تشتري، بكم، وممن — قبل ما تدفع
              دينار.
            </p>
          </Reveal>

          <div className="bento">
            {FEATURES.map((f, i) => {
              const IconTag = Icon[f.icon];
              return (
                <Reveal key={f.title} className={`card${f.wide ? ' wide' : ''}`} delay={i * 55}>
                  <div className="icon-box">
                    <IconTag size={24} />
                  </div>
                  <h3>{f.title}</h3>
                  <p>{f.body}</p>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* ------------------------------------------------ كيف يعمل */}
      <section className="section" id="how">
        <div className="container">
          <Reveal className="section-head">
            <span className="eyebrow">
              <span className="eyebrow-dot" />
              كيف يعمل
            </span>
            <h2 className="h2">أربع خطوات، بلا مفاجآت</h2>
            <p className="lead">
              من فتح الحساب إلى استلام البطاقة. كل خطوة مسجّلة، وكل مبلغ له مكان معروف.
            </p>
          </Reveal>

          <div className="steps">
            {STEPS.map((s, i) => (
              <Reveal key={s.n} className="step" delay={i * 110}>
                <div className="step-num">{s.n}</div>
                <h3>{s.t}</h3>
                <p>{s.d}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ------------------------------------------------ الضمان */}
      <section className="section" id="security">
        <div className="container">
          <div className="split">
            <Reveal>
              <span className="eyebrow">
                <span className="eyebrow-dot" />
                الضمان وحماية المشتري
              </span>
              <h2 className="h2" style={{ marginBlock: '18px 20px' }}>
                فلوسك ما تتحرك
                <br />
                <span className="orange-text">إلا بقرار.</span>
              </h2>
              <p className="lead">
                ما في تحرير تلقائي بمرور الوقت. المبلغ ينتقل بقرارك أنت، أو بقرار إداري موثق بعد
                مراجعة الطلب والمحادثة كاملة — ويُسجَّل باسم من اتخذه.
              </p>

              <ul className="checklist">
                <li>
                  <span className="check-badge">
                    <Icon.check />
                  </span>
                  <div>
                    <b>لا نطلب كلمة مرورك أبداً</b>
                    <span>
                      فريق G2P لا يطلب كلمة المرور ولا رمز التحقق، ولا تحويلاً لأي رقم غير الظاهر
                      داخل شاشة الشحن.
                    </span>
                  </div>
                </li>
                <li>
                  <span className="check-badge">
                    <Icon.check />
                  </span>
                  <div>
                    <b>هوية التاجر مُتحقَّق منها</b>
                    <span>
                      كل تاجر يقدّم مستنداته للمراجعة. تُحفظ في مخزن خاص، وتُحذف بعد 30 يوماً من
                      قرار القبول أو الرفض.
                    </span>
                  </div>
                </li>
                <li>
                  <span className="check-badge">
                    <Icon.check />
                  </span>
                  <div>
                    <b>بياناتك لا تُباع</b>
                    <span>
                      لا إعلانات، لا معرّفات إعلانية، ولا وسطاء بيانات. سجلات الطلبات تُحذف تلقائياً
                      بعد سبعة أيام من اكتمالها.
                    </span>
                  </div>
                </li>
              </ul>

              <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap', marginTop: 30 }}>
                <Link href="/warranty/" className="btn btn-primary">
                  اقرأ سياسة الضمان
                </Link>
                <Link href="/privacy/" className="btn btn-ghost">
                  سياسة الخصوصية
                </Link>
              </div>
            </Reveal>

            <Reveal delay={140}>
              <div className="escrow">
                <div style={{ marginBottom: 26 }}>
                  <div className="rank-latin">ESCROW FLOW</div>
                  <h3 className="h3" style={{ marginTop: 6 }}>
                    رحلة المبلغ داخل الضمان
                  </h3>
                </div>
                <div className="escrow-flow">
                  {ESCROW.map((e, i) => (
                    <div className="escrow-node" key={e.t}>
                      <div className="escrow-rail">
                        <span className="escrow-dot" />
                        {i < ESCROW.length - 1 && <span className="escrow-line" />}
                      </div>
                      <div>
                        <b>{e.t}</b>
                        <p>{e.d}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* ------------------------------------------------ التجار */}
      <section className="section" id="merchants">
        <div className="container">
          <Reveal className="section-head">
            <span className="eyebrow">
              <span className="eyebrow-dot" />
              للتجار
            </span>
            <h2 className="h2">كل رتبة تنزّل عمولتك وتفتح لك أدوات أكثر</h2>
            <p className="lead">
              كل تاجر يبدأ من الرتبة الأساسية مجاناً، ويعرض ما يشاء من البطاقات بلا حدّ في أي
              رتبة. الرتب الأعلى تخفّض العمولة من 10% حتى 2%، وتسرّع طلب سحب الأرباح من أسبوعي
              حتى فوري، وتفتح فرص خفض العمولة وجلسات الفلاش سيل. الأسعار والمزايا تُدار من لوحة
              الإدارة وتظهر داخل التطبيق.
            </p>
          </Reveal>

          <div className="ranks">
            {RANKS.map((r, i) => (
              <Reveal
                key={r.name}
                className="rank"
                delay={i * 110}
                style={{
                  borderColor: r.featured ? 'rgba(121,215,255,0.38)' : undefined,
                }}
              >
                <span className="rank-glow" style={{ background: r.color }} />
                <div style={{ position: 'relative' }}>
                  <div className="rank-top">
                    <div>
                      <div className="rank-latin">{r.latin}</div>
                      <div className="rank-name" style={{ color: r.color }}>
                        {r.name}
                      </div>
                    </div>
                    <span
                      className="rank-level"
                      style={{ color: r.color, borderColor: `${r.color}6B` }}
                    >
                      المستوى {r.level}
                    </span>
                  </div>

                  <div className="rank-rate" style={{ color: r.color }}>
                    {r.rate}%<small> عمولة على كل بيع</small>
                  </div>
                  <div style={{ fontSize: 13, color: 'var(--text-3)', fontWeight: 700 }}>
                    {r.price}
                  </div>

                  <ul>
                    {r.perks.map((p) => (
                      <li key={p}>
                        <span className="tick">
                          <Icon.check />
                        </span>
                        {p}
                      </li>
                    ))}
                  </ul>
                </div>
              </Reveal>
            ))}
          </div>

          <Reveal className="doc-note" style={{ marginTop: 22 }}>
            <b>خفض العمولة والفلاش سيل يعملان على بطاقات الشحن والاشتراكات،</b> والألعاب وحدها
            مستثناة. كل فرصة خفض عمولة تدوم 3 ساعات ثم تنتهي وحدها، والفلاش سيل للعروض بسعر
            50,000 د.ع فأقل.
            <br />
            <br />
            <b>عدد البطاقات التي تعرضها بلا حد في كل الرتب، لكن لكل بطاقة عرض واحد من متجرك.</b>{' '}
            لتغيير سعرك على بطاقة تبيعها استخدم «تعديل العرض» بدل إرسال عرض ثانٍ. القاعدة تشمل
            كل التجار بلا استثناء، ولا علاقة لها بالرتبة. أما عدد البطاقات المختلفة التي تعرضها
            فبلا سقف، مشتركاً كنت أو لا.
            <br />
            <br />
            <b>العمولة المثبتة وقت الطلب هي الحاكمة،</b> فترقية رتبتك لا تغيّر عمولة طلب سابق.
            الأسعار أعلاه شهرية، ويتوفر اشتراك ثلاثة أشهر وسنوي بكلفة شهرية أقل. النسب والمزايا
            المعتمدة هي الظاهرة داخل التطبيق وقت الاشتراك، ويُدفع الاشتراك من محفظة التاجر داخل
            التطبيق لا عبر متجري التطبيقات.
          </Reveal>
        </div>
      </section>

      {/* ------------------------------------------------ التحميل */}
      <section className="section" id="download">
        <div className="container">
          <Reveal className="cta">
            <span className="eyebrow">
              <span className="eyebrow-dot" />
              متوفر للأندرويد و iOS
            </span>
            <h2 className="h2">
              حمّل G2P وابدأ
              <br />
              <span className="gradient-text">تشتري بذكاء.</span>
            </h2>
            <p className="lead" style={{ textAlign: 'center' }}>
              حساب مجاني، بلا إعلانات، وبضمان يحمي كل طلب من أول ضغطة حتى الاستلام.
            </p>
            <StoreButtons />
            <div style={{ marginTop: 8 }}>
              <Signature size={13} />
            </div>
          </Reveal>
        </div>
      </section>

      {/* ------------------------------------------------ روابط قانونية */}
      <section className="section-sm">
        <div className="container">
          <Reveal>
            <h3 className="h3" style={{ marginBottom: 18 }}>
              السياسات والوثائق القانونية
            </h3>
            <div className="doc-more">
              <Link href="/privacy/">
                <b>سياسة الخصوصية</b>
                <span>ما نجمعه، لماذا، وكم نحتفظ به</span>
              </Link>
              <Link href="/terms/">
                <b>شروط الاستخدام</b>
                <span>الحساب، الطلبات، والالتزامات</span>
              </Link>
              <Link href="/warranty/">
                <b>الضمان وحماية المشتري</b>
                <span>متى يشمل الضمان طلبك ومتى لا</span>
              </Link>
              <Link href="/wallet/">
                <b>المحفظة والدفع</b>
                <span>الشحن، العمولة، والاسترجاع</span>
              </Link>
              <Link href="/safety/">
                <b>الاستخدام الآمن</b>
                <span>حماية حسابك والإبلاغ عن الإساءة</span>
              </Link>
              <Link href="/delete-account/">
                <b>حذف الحساب</b>
                <span>الخطوات وما يُحذف وما يبقى</span>
              </Link>
            </div>
          </Reveal>
        </div>
      </section>

      {/* بيانات منظّمة لمحركات البحث ومراجعي المتاجر */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            '@context': 'https://schema.org',
            '@type': 'MobileApplication',
            name: 'G2P',
            applicationCategory: 'ShoppingApplication',
            operatingSystem: 'Android, iOS',
            description: SITE.description,
            url: SITE.url,
            offers: { '@type': 'Offer', price: '0', priceCurrency: 'IQD' },
            inLanguage: 'ar',
          }),
        }}
      />
    </>
  );
}
