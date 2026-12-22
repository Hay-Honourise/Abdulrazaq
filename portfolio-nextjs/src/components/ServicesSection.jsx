const services = [
  {
    icon: "bx bx-code-curly",
    title: "Web Development",
    desc: "Responsive, interactive websites and web apps built with modern technologies. Ultimate functionality tailored to every need.",
  },
  {
    icon: "bx bxs-colour",
    title: "Graphic Design",
    desc: "Banners, souvenirs, poster cards, ID cards, and flyers — any design you need, delivered with precision.",
  },
  {
    icon: "bx bx-trending-up",
    title: "Digital Marketing",
    desc: "Market your goods where the sales are. Digital strategies that convert even the most hesitant customers.",
  },
  {
    icon: "bx bx-mobile-alt",
    title: "App Development",
    desc: "System and mobile phone applications developed and managed with clean code and great user experience.",
  },
];

export default function ServicesSection() {
  return (
    <section className="services" id="services">
      <h2 className="heading srup">
        My <span>Services</span>
      </h2>
      <div className="services-container srbottom">
        {services.map((svc) => (
          <div className="service-box" key={svc.title}>
            <i className={svc.icon} />
            <h3>{svc.title}</h3>
            <p>{svc.desc}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
