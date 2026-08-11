import DocPage from '@/components/DocPage';
import Reveal from '@/components/Reveal';
import { Icon } from '@/components/Icons';
import { DOCS } from '@/lib/legal';
import { CHANNELS, SITE } from '@/lib/site';

export const metadata = {
  title: 'التواصل والدعم',
  description:
    'قنوات الدعم الرسمية لتطبيق G2P: واتساب، تيليغرام، إنستغرام، والبريد الرسمي — ومتى تستخدم كل قناة.',
};

/** بطاقة قناة واحدة. اللون يأتي من القناة نفسها لا من هوية الموقع. */
function ChannelCard({ icon, label, value, href, note, color, external }) {
  const IconTag = Icon[icon];
  return (
    <a
      className="channel"
      href={href}
      target={external ? '_blank' : undefined}
      rel={external ? 'noopener noreferrer' : undefined}
      style={{ '--ch': color }}
    >
      <span className="channel-icon">
        <IconTag size={21} />
      </span>
      <span className="channel-body">
        <b>{label}</b>
        <span className="channel-value latin">{value}</span>
        <span className="channel-note">{note}</span>
      </span>
      <span className="channel-go">
        <Icon.arrow />
      </span>
    </a>
  );
}

export default function Page() {
  return (
    <DocPage doc={DOCS.support}>
      <Reveal className="doc-section">
        <h2>
          <span className="n">✳</span>
          قنواتنا الرسمية
        </h2>
        <p style={{ marginBottom: 16 }}>
          هذه هي القنوات المعتمدة الوحيدة. أي رقم أو حساب غير مذكور هنا لا يمثّلنا، ولا ترسل
          بيانات دخولك في أي رسالة مهما كان مصدرها.
        </p>

        <div className="channel-grid">
          {CHANNELS.map((c) => (
            <ChannelCard key={c.id} icon={c.id} external {...c} />
          ))}
          <ChannelCard
            icon="mail"
            label="البريد الرسمي"
            value={SITE.supportEmail}
            href={`mailto:${SITE.supportEmail}`}
            note="للحساب والرصيد وطلبات الخصوصية وحذف البيانات. راسلنا من البريد المسجّل في حسابك واذكر معرّف حسابك."
            color="#FF6A00"
          />
        </div>
      </Reveal>
    </DocPage>
  );
}
