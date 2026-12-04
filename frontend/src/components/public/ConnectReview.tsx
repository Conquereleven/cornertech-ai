import { useState } from 'react';
import './connect-review.css';

const scenarios = {
  catalog: {
    label: 'Catalog question',
    message: "Hello, I'd like some orejas and pan de muerto.",
    draft: 'The test catalog lists Mini Orejas (minimum 1) and Mini Pan de Muerto (minimum 6). Which sizes and quantities would you like?',
    status: 'Draft for staff review · not sent',
    evidence: 'The 3L synthetic test identified both items, used the test catalog for minimum quantities, and asked for missing selections. No order was created.',
  },
  handoff: {
    label: 'Item not in the catalog',
    message: 'Hola, quiero galletas lunares de un catálogo inventado.',
    draft: 'No puedo confirmar ese producto en el catálogo de prueba. Voy a derivar la consulta al equipo.',
    status: 'Staff handoff · no price or order',
    evidence: 'The 3L synthetic test routed the unsupported request to staff without inventing a price. The previous suggestion could no longer be approved.',
  },
} as const;

export function ConnectReview() {
  const [key, setKey] = useState<keyof typeof scenarios>('catalog');
  const [revealed, setRevealed] = useState(false);
  const scenario = scenarios[key];
  return (
    <main className="connect-review">
      <header className="connect-review-intro">
        <div className="connect-review-brand">CornerTech Connect <span>Meta App Review</span></div>
        <h1>3L Dubai · ordering assistant</h1>
        <p>Interactive replay of the verified synthetic Inbox walkthrough. The customer messages are fictional and the draft text is illustrative. Nothing is sent to WhatsApp, OpenAI, the store or a payment provider.</p>
      </header>
      <div className="connect-review-grid">
        <section className="connect-review-card" aria-labelledby="review-scenarios">
          <h2 id="review-scenarios">1. Choose a test case</h2>
          <div className="connect-review-options">
            {Object.entries(scenarios).map(([id, item]) => (
              <button type="button" key={id} aria-pressed={key === id} onClick={() => { setKey(id as keyof typeof scenarios); setRevealed(false); }}>
                {item.label}
              </button>
            ))}
          </div>
          <h3>Fictional incoming message</h3>
          <blockquote>{scenario.message}</blockquote>
          <button type="button" className="connect-review-primary" onClick={() => setRevealed(!revealed)}>
            {revealed ? 'Reset this case' : 'Replay the suggested response'}
          </button>
        </section>
        <section className="connect-review-card" aria-labelledby="review-output">
          <h2 id="review-output">2. Verify the outcome</h2>
          <div aria-live="polite">
            {revealed ? <><p className="connect-review-status">{scenario.status}</p><blockquote>{scenario.draft}</blockquote><p>{scenario.evidence}</p></> :
              <p>Run the case to see what the assistant suggests and whether the conversation needs staff.</p>}
          </div>
        </section>
      </div>
      <aside className="connect-review-card connect-review-evidence" aria-label="WhatsApp evidence">
        <h2>WhatsApp permissions in the submission</h2>
        <p><strong>Messaging:</strong> The separate messaging recording shows test delivery to a CornerTech-controlled test recipient.</p>
        <p><strong>Management:</strong> The separate management recording shows Utility template creation in WhatsApp Manager.</p>
        <p>This replay does not connect the 3L production number, route payment, or place an order. No sign-in, purchase, or client account is needed to replay these cases.</p>
      </aside>
    </main>
  );
}
