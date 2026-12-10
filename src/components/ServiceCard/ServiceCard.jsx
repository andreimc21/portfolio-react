{services.map((service) => (
  <ServiceCard
    key={service.title}
    {...service}
  />
))}