"use client";

import { landingContent } from "@/data/content";
import { ENABLE_PREMIUM_THEME } from "@/lib/featureFlags";
import { useMemo, useState } from "react";

type ToolRow = {
  object: string;
  source: string;
  type: string;
  area: string;
  check: string;
  materials: string;
  install: string;
  other: string;
  rest: string;
  margin: string;
  teamDays: string;
  profitM2: string;
  profitDay: string;
  status: string;
  reason: string;
};

function downloadText(filename: string, text: string, type: string) {
  const blob = new Blob([text], { type });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = filename;
  document.body.appendChild(link);
  link.click();
  link.remove();
  URL.revokeObjectURL(url);
}

export function ToolStory() {
  const story = landingContent.toolStory;
  const demo = landingContent.toolDemo;
  const [rows, setRows] = useState<ToolRow[]>([...demo.rows]);
  const [notice, setNotice] = useState("Демо-режим: данные обезличены и никуда не отправляются.");

  const metrics = useMemo(() => {
    const count = rows.length;
    const revenue = rows.reduce(
      (sum, row) => sum + Number(row.check.replace(/\D/g, "")),
      0
    );
    const rest = rows.reduce(
      (sum, row) => sum + Number(row.rest.replace(/\D/g, "")),
      0
    );
    const avgMargin = revenue > 0 ? (rest / revenue) * 100 : 0;
    const avgRest = count > 0 ? rest / count : 0;

    return [
      ["Объектов", String(count)],
      ["Выручка", `${revenue.toLocaleString("ru-RU")} ₽`],
      ["Валовая прибыль", `${rest.toLocaleString("ru-RU")} ₽`],
      ["Средняя маржа", `${avgMargin.toFixed(1).replace(".", ",")}%`],
      ["Средняя прибыль / объект", `${Math.round(avgRest).toLocaleString("ru-RU")} ₽`]
    ];
  }, [rows]);

  function addDemoRow() {
    setRows((current) => [
      ...current,
      {
        object: `Объект ${current.length + 1}`,
        source: "Источник A",
        type: "Стандарт",
        area: "44 м2",
        check: "260 000 ₽",
        materials: "112 000 ₽",
        install: "82 000 ₽",
        other: "14 000 ₽",
        rest: "52 000 ₽",
        margin: "20,0%",
        teamDays: "2 дня",
        profitM2: "1 182 ₽",
        profitDay: "26 000 ₽",
        status: "Норма",
        reason: "демо-строка"
      }
    ]);
    setNotice("Добавлен обезличенный объект. В реальном инструменте строка появляется после закрытия заказа.");
  }

  function saveDemo() {
    setNotice("Сохранение показано как demo-логика. На лендинге данные не отправляются наружу.");
  }

  function exportCsv() {
    const header = [
      "Объект",
      "Источник",
      "Тип",
      "Чек",
      "Материалы",
      "Монтаж",
      "Прочие",
      "Остаток",
      "Маржа",
      "Статус",
      "Причина"
    ];
    const body = rows.map((row) =>
      [
        row.object,
        row.source,
        row.type,
        row.check,
        row.materials,
        row.install,
        row.other,
        row.rest,
        row.margin,
        row.status,
        row.reason
      ]
        .map((value) => `"${value.replace(/"/g, '""')}"`)
        .join(";")
    );
    downloadText("orders-demo.csv", `\ufeff${[header.join(";"), ...body].join("\n")}`, "text/csv;charset=utf-8;");
    setNotice("CSV выгружен из обезличенных demo-данных.");
  }

  function exportJson() {
    downloadText(
      "orders-demo.json",
      JSON.stringify(rows, null, 2),
      "application/json;charset=utf-8;"
    );
    setNotice("JSON выгружен из обезличенных demo-данных.");
  }

  return (
    <section className="sectionPad mutedBand" id="examples">
      <div className="container">
        <div className="sectionHeader wideHeader">
          <p className="eyebrow">Главный блок</p>
          <h2>{story.headline}</h2>
          <p>{story.intro}</p>
        </div>

        <div className="storyGrid">
          {story.stages.map((stage) => (
            <article className="storyCard" key={stage.title}>
              <span>{stage.title}</span>
              <p>{stage.text}</p>
              <ul>
                {stage.items.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </article>
          ))}
        </div>

        <div className="formulaStrip" aria-label="Формула страницы">
          {story.formula.map((item) => (
            <span key={item}>{item}</span>
          ))}
        </div>

        <div className={ENABLE_PREMIUM_THEME ? "toolDemo dashboard-frame" : "toolDemo"}>
          {ENABLE_PREMIUM_THEME ? (
            <div className="dashboard-frame-header">
              <div>
                <span>Демо-инструмент</span>
                <strong>{demo.title}</strong>
              </div>
              <div className="dashboard-frame-metrics" aria-label="Демо-метрики">
                {demo.metrics.slice(1, 4).map(([label, value]) => (
                  <span key={label}>
                    <small>{label}</small>
                    <b>{value}</b>
                  </span>
                ))}
              </div>
            </div>
          ) : null}

          <div className="toolDemoHeader">
            <div>
              <p className="eyebrow">Embedded demo</p>
              <h3>{demo.title}</h3>
              <p>{demo.subtitle}</p>
            </div>
            <p className="toolDemoNote">{demo.note}</p>
          </div>

          <div className="toolMetrics">
            {metrics.map(([label, value]) => (
              <div className="toolMetric" key={label}>
                <span>{label}</span>
                <strong>{value}</strong>
              </div>
            ))}
          </div>

          <div className="toolActions" aria-label="Demo actions">
            <button type="button" onClick={addDemoRow}>
              + Добавить объект
            </button>
            <button type="button" onClick={saveDemo}>
              Сохранить
            </button>
            <button type="button" onClick={exportCsv}>
              Экспорт CSV
            </button>
            <button type="button" onClick={exportJson}>
              JSON
            </button>
            <span>{notice}</span>
          </div>

          <div className="demoTableWrap">
            <table className="demoTable">
              <thead>
                <tr>
                  <th>Объект</th>
                  <th>Источник</th>
                  <th>Тип</th>
                  <th>Площадь</th>
                  <th>Чек</th>
                  <th>Материалы</th>
                  <th>Монтаж</th>
                  <th>Прочие</th>
                  <th>Остаток</th>
                  <th>Маржа</th>
                  <th>Прибыль / м2</th>
                  <th>Прибыль / день</th>
                  <th>Статус</th>
                  <th>Причина</th>
                </tr>
              </thead>
              <tbody>
                {rows.map((row) => (
                  <tr key={`${row.object}-${row.check}`}>
                    <td>{row.object}</td>
                    <td>{row.source}</td>
                    <td>{row.type}</td>
                    <td>{row.area}</td>
                    <td>{row.check}</td>
                    <td>{row.materials}</td>
                    <td>{row.install}</td>
                    <td>{row.other}</td>
                    <td className="calcCell">{row.rest}</td>
                    <td className="calcCell">{row.margin}</td>
                    <td>{row.profitM2}</td>
                    <td>{row.profitDay}</td>
                    <td>
                      <span
                        className={
                          row.status === "Слабый"
                            ? "statusPill risk"
                            : row.status === "Сильный"
                              ? "statusPill ok"
                              : "statusPill neutral"
                        }
                      >
                        {row.status}
                      </span>
                    </td>
                    <td>{row.reason}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="analyticsGrid">
            <div>
              <h4>По типам объектов</h4>
              <MiniAnalyticsTable rows={demo.byType} firstColumn="Тип" />
            </div>
            <div>
              <h4>По источникам</h4>
              <MiniAnalyticsTable rows={demo.bySource} firstColumn="Источник" />
            </div>
            <div className="watchPanel">
              <h4>Что смотреть</h4>
              <ul>
                {demo.watch.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        <div className="storyClosing">
          <p>{story.keyPhrase}</p>
          <p>{story.funnel}</p>
          <ol>
            {story.funnelSteps.map((step) => (
              <li key={step}>{step}</li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}

function MiniAnalyticsTable({
  rows,
  firstColumn
}: {
  rows: readonly (readonly string[])[];
  firstColumn: string;
}) {
  return (
    <div className="miniAnalyticsWrap">
      <table className="miniAnalytics">
        <thead>
          <tr>
            <th>{firstColumn}</th>
            <th>Кол-во</th>
            <th>Выручка</th>
            <th>Прибыль</th>
            <th>Маржа</th>
            <th>Вывод</th>
          </tr>
        </thead>
        <tbody>
          {rows.map((row) => (
            <tr key={row.join("-")}>
              {row.map((cell) => (
                <td key={cell}>{cell}</td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
