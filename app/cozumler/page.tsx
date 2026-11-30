import type { Metadata } from "next";
import { InnerPage, type QuickAnswer } from "@/components/InnerPage";
import { SECTORS_DATA } from "@/content/sectorsData";
const ANSWERS: QuickAnswer[] = [
    { question: "Erpovy hangi sektörlere uygun?", answer: `Erpovy ${SECTORS_DATA.length} sektör için hazır modül setleri sunar. Her sette o sektörün günlük akışına uygun modüller öne çıkar.`, list: SECTORS_DATA.map(x => x.isComingSoon ? `${x.title} (yakında)` : x.title) },
    { question: "Sektörel çözüm nasıl belirlenir?", answer: "Kapsam, hazır bir paket dayatılmadan üç adımda belirlenir:", list: ["İhtiyacı anlamak: ekibin günlük akışı, darboğazlar ve büyüme hedefleri konuşulur.", "Akışı birlikte görmek: ilgili modüller, işinize yakın örnek bir süreç üzerinden incelenir.", "Geçişi planlamak: veri aktarımı, kullanıcılar ve kurulum kapsamı netleştirilir."] },
    { question: "Sektörüm listede yoksa ne olur?", answer: "Erpovy modüler olduğu için listede olmayan işletmeler de ihtiyaç duydukları modülleri seçerek başlayabilir. Sektörünüzü ve ihtiyacınızı demo talebinde paylaşmanız yeterlidir." },
];
import { SectorCatalog } from "@/components/InnerPageInteractive";
import s from "@/components/InnerPages.module.css";
export const metadata: Metadata = {
    title: "Erpovy Sektörel Çözümler | İmalat, Ticaret, Lojistik ERP",
    description: "İmalat, perakende, lojistik, otomotiv, gıda ve tarım sektörlerine özel bulut ERP çözümleri. İşletmenizin dinamiklerine uygun sektörel modülleri keşfedin.",
    alternates: {
        canonical: "https://www.erpovy.com/cozumler/",
    },
};
export default function Page() {
    return (<InnerPage label="Çözümler" title="İşinizi anlıyoruz." accent="Düzenini birlikte kuruyoruz." description="Erpovy sektörel çözümleri; üretim, ticaret, lojistik, otomotiv servis, restoran ve tarım işletmelerinin süreçlerine göre seçilmiş bulut ERP modül setleridir." answers={ANSWERS}><section className={s.content}><div className={s.container}><SectorCatalog /><div className={s.sectionHead}><div><span className={s.eyebrow}>SEKTÖRÜNÜZDEN BAŞLAYAN BİR YOL HARİTASI</span><h2>Önce işinizi dinliyoruz.</h2></div><p>Hazır bir kapsam dayatmak yerine, mevcut süreçlerinizi ve önceliklerinizi birlikte değerlendiriyoruz.</p></div><div className={s.valueGrid}>{[{ title: "İhtiyacı anlayalım", text: "Ekibinizin günlük akışını, darboğazları ve büyüme hedeflerini konuşalım." }, { title: "Akışı birlikte görelim", text: "İlgili modülleri, sizin işinize yakın örnek bir süreç üzerinden inceleyelim." }, { title: "Geçişi planlayalım", text: "Veri aktarımı, kullanıcılar ve kurulum kapsamı için net bir başlangıç belirleyelim." }].map((item, i) => <article key={item.title}><span>0{i + 1}</span><h3>{item.title}</h3><p>{item.text}</p></article>)}</div></div></section></InnerPage>);
}
