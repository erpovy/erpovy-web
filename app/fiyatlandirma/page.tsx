import type { Metadata } from "next";
import { InnerPage, QuestionList, type QuickAnswer } from "@/components/InnerPage";
import { PRICING_PLANS } from "@/content/pricingData";
const ANSWERS: QuickAnswer[] = [
    { question: "Erpovy ne kadar?", answer: `Erpovy yıllık lisansla satılır ve ${PRICING_PLANS.length} paketi vardır. Yıllık fiyatlar KDV hariçtir; kurulum ve veri taşıma bedeli bir kez ödenir.`, list: PRICING_PLANS.map(p => `${p.name}: ${p.annualPrice} / yıl + KDV, ${p.usersIncluded} kullanıcı dahil. Kurulum: ${p.setupCost}`) },
    { question: "Hangi paket bana uygun?", answer: "Paket seçimi çalışan sayısına, şube ve depo yapısına ve üretim yapıp yapmadığınıza göre değişir.", list: PRICING_PLANS.map(p => `${p.name}: ${p.targetAudience}`) },
    { question: "Ek kullanıcı ne kadar?", answer: PRICING_PLANS.filter(p => p.additionalUserPrice).map(p => `${p.name} paketinde ek kullanıcı: ${p.additionalUserPrice}.`).join(" ") },
    { question: "Aboneliği bitirirsem verilerime ne olur?", answer: "Verileriniz size aittir. Aboneliğinizi dilediğiniz zaman sonlandırabilir, yasal süre içinde verilerinizi Excel, JSON veya XML biçiminde dışa aktarabilirsiniz." },
];
import s from "@/components/InnerPages.module.css";
import { PricingDetails } from "@/components/InnerPageInteractive";
import { PRICING_FAQ } from "@/content/pricingData";
export const metadata: Metadata = {
    title: "Erpovy Fiyatlandırma | Şeffaf ve Modüler Bulut ERP Paketleri",
    description: "Erpovy şeffaf yıllık lisans paketlerini inceleyin. Gizli LEM bakım bedeli ve sunucu yatırımı olmadan KOBİ ve kurumsal ölçekte işletmenizi hemen büyütün.",
    alternates: {
        canonical: "https://www.erpovy.com/fiyatlandirma/",
    },
};
export default function Page() {
    return (<InnerPage label="Fiyatlandırma" title="Büyümenize alan açın." accent="Bütçeniz net kalsın." description={`Erpovy fiyatlandırması yıllık lisans esaslıdır: paketler yıllık ${PRICING_PLANS[0].annualPrice} + KDV'den başlar, kurulum bedeli tek seferlik alınır ve gizli bakım ücreti yoktur.`} answers={ANSWERS}><section className={s.content}><div className={s.container}><PricingDetails /><div className={s.sectionHead}><div><span className={s.eyebrow}>LİSANSLAMA HAKKINDA</span><h2>Karar vermeden önce.</h2></div></div><QuestionList items={PRICING_FAQ}/></div></section></InnerPage>);
}
