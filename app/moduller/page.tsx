import type { Metadata } from "next";
import { InnerPage, type QuickAnswer } from "@/components/InnerPage";
import { MODULES_DATA } from "@/content/modulesData";
const GROUPS = [...new Set(MODULES_DATA.map(m => m.group))];
const SOON = MODULES_DATA.filter(m => m.isComingSoon).length;
const ANSWERS: QuickAnswer[] = [
    { question: "Erpovy'de hangi modüller var?", answer: `Erpovy'de ${GROUPS.length} iş alanında toplam ${MODULES_DATA.length} modül bulunur; bunların ${MODULES_DATA.length - SOON} tanesi kullanıma hazır, ${SOON} tanesi yakında açılacak.`, list: GROUPS.map(g => `${g}: ${MODULES_DATA.filter(m => m.group === g).map(m => m.title).join(", ")}`) },
    { question: "Bütün modülleri almak zorunda mıyım?", answer: "Hayır. Erpovy modüler bir ERP'dir; işletmeniz yalnızca ihtiyaç duyduğu modüllerle başlar ve büyüdükçe yeni modül ekler. Başlangıç kapsamı ihtiyaç değerlendirmesinde netleşir." },
    { question: "Modüller birbiriyle nasıl çalışır?", answer: "Tüm modüller aynı kayıtlar üzerinde çalışır. Satışta açılan bir sipariş; depo, sevkiyat ve finans ekiplerine aynı bilgiyle ulaşır, böylece veriler farklı dosyalara tekrar girilmez." },
    { question: "e-Fatura ve e-Arşiv destekleniyor mu?", answer: "Evet. Erpovy; GİB e-Dönüşüm kapsamındaki e-Fatura, e-Arşiv ve e-İrsaliye süreçlerini, müşterinin seçtiği özel entegratör bağlantısı üzerinden yürütür.", source: { label: "Gelir İdaresi Başkanlığı e-Belge", href: "https://ebelge.gib.gov.tr/" } },
];
import { ModuleCatalog } from "@/components/InnerPageInteractive";
import s from "@/components/InnerPages.module.css";
export const metadata: Metadata = {
    title: "Erpovy Modülleri | Muhasebe, Finans, CRM, Stok ve WMS Depo",
    description: "Muhasebe, finans, satış, satın alma, WMS depo, üretim ve CRM modüllerini keşfedin. İhtiyacınıza uygun modülleri seçerek işletmenizi tek merkezden yönetin.",
    alternates: {
        canonical: "https://www.erpovy.com/moduller/",
    },
};
export default function Page() {
    return (<InnerPage label="Modüller" title="Her işin bir parçası." accent="Hepsi aynı düzenin içinde." description="Erpovy modülleri; finans, satış, stok, üretim, insan kaynakları ve entegrasyon süreçlerini aynı bulut ERP içinde yöneten, ihtiyaca göre seçilen uygulamalardır." answers={ANSWERS}><section className={s.content}><div className={s.container}><ModuleCatalog /></div></section></InnerPage>);
}
