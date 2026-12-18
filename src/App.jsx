import { useState } from "react";
import Section from "./components/Section.jsx";
import FeatureCard from "./components/FeatureCard.jsx";
import { initialFeatures } from "./data/features.js";

const App = () => {
  const [expandedFeatureId, setExpandedFeatureId] = useState(null);

  const handleToggleFeature = (id) => {
    setExpandedFeatureId((prev) => (prev === id ? null : id));
  };

  const selectedFeature = initialFeatures.find(
    (feature) => feature.id === expandedFeatureId,
  );

  return (
    <main>
      <h1>CAFETAL — Café de Especialidad</h1>

      <Section eyebrow="Nuestra esencia" title="Origen y especificaciones">
        {initialFeatures.map((feature) => (
          <FeatureCard
            key={feature.id}
            feature={feature}
            isExpanded={expandedFeatureId === feature.id}
            onToggle={handleToggleFeature}
          />
        ))}
      </Section>

      <Section eyebrow="Detalle activo" title="Ficha seleccionada">
        <p aria-live="polite">
          {selectedFeature ? (
            <>
              <strong>{selectedFeature.title}:</strong> {selectedFeature.details}
            </>
          ) : (
            "Selecciona «Ver especificaciones» en cualquier ficha para consultar su detalle."
          )}
        </p>
      </Section>
    </main>
  );
};

export default App;
