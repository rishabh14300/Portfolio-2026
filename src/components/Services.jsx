import React from "react";
import { FiCheck, FiCpu, FiDatabase, FiLayout, FiZap } from "react-icons/fi";
import SectionHead from "./SectionHead";
import { sectionMeta, servicesData } from "../data/portfolioData";
import "../css/Services.css";

const ICONS = {
  cpu: FiCpu,
  layout: FiLayout,
  zap: FiZap,
  database: FiDatabase,
};

const Services = () => (
  <section id="services" className="section section--band services">
    <div className="shell">
      <SectionHead {...sectionMeta.services} />

      <ul className="services__grid">
        {servicesData.map((service, i) => {
          const Icon = ICONS[service.icon];
          return (
            <li
              className="service"
              key={service.id}
              data-reveal
              style={{ "--reveal-delay": `${i * 80}ms` }}
            >
              <div className="service__top">
                <span className="service__icon" aria-hidden="true">
                  {Icon && <Icon />}
                </span>
                <span className="service__no label">{service.no}</span>
              </div>

              <h3 className="service__title">{service.title}</h3>
              <p className="service__body">{service.body}</p>

              <ul className="service__points">
                {service.points.map((point) => (
                  <li key={point}>
                    <FiCheck aria-hidden="true" />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            </li>
          );
        })}
      </ul>
    </div>
  </section>
);

export default Services;
