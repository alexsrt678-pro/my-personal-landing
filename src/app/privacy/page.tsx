import { Footer } from "@/components/Footer";

export default function PrivacyPage() {
  return (
    <main>
      <section className="sectionPad">
        <div className="container narrowPage">
          <p className="eyebrow">Политика конфиденциальности</p>
          <h1>Обработка данных заявки</h1>
          <p>
            Данные из формы используются только для связи по поводу
            бизнес-завтрака: имя, контакт, сфера бизнеса и добровольно
            оставленный контекст.
          </p>
          <p>
            На сайте не размещаются исходные клиентские отчёты, таблицы,
            договоры, контакты, адреса и другие материалы, по которым можно
            узнать клиента.
          </p>
        </div>
      </section>
      <Footer />
    </main>
  );
}
