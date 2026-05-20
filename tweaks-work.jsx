// PCG Work page — Tweaks panel
const { useEffect } = React;

function applyTweaks(t) {
  // Toggle UAE confidential case
  const uae = document.querySelector('[data-case="uae"]');
  if (uae) uae.classList.toggle('case--hidden', !t.showUae);

  // Toggle references in Tongaat case
  const refs = document.querySelector('[data-refs]');
  if (refs) refs.style.display = t.showReferences ? '' : 'none';
  const refsHeading = refs?.previousElementSibling;
  if (refsHeading) refsHeading.style.display = t.showReferences ? '' : 'none';

  // Bullet columns on responsibilities
  const tongaat = document.querySelector('[data-case="tongaat"]');
  if (tongaat) {
    tongaat.classList.remove('case--cols-1', 'case--cols-2', 'case--cols-3');
    tongaat.classList.add(`case--cols-${t.bulletColumns}`);
  }

  // Highlight first case
  if (tongaat) tongaat.classList.toggle('case--highlight', !!t.highlightFirst);
}

function WorkTweaks() {
  const defaults = window.__PCG_WORK_TWEAKS;
  const [t, setTweak] = useTweaks(defaults);

  useEffect(() => { applyTweaks(t); }, [t]);

  return (
    <TweaksPanel title="Tweaks">
      <TweakSection label="Visibility">
        <TweakToggle
          label="Show UAE confidential case"
          value={!!t.showUae}
          onChange={(v) => setTweak('showUae', v)}
        />
        <TweakToggle
          label="Show project references"
          value={!!t.showReferences}
          onChange={(v) => setTweak('showReferences', v)}
        />
      </TweakSection>
      <TweakSection label="Layout">
        <TweakRadio
          label="Responsibility columns"
          value={t.bulletColumns}
          options={[
            { label: '1', value: 1 },
            { label: '2', value: 2 },
            { label: '3', value: 3 },
          ]}
          onChange={(v) => setTweak('bulletColumns', v)}
        />
        <TweakToggle
          label="Highlight featured case"
          value={!!t.highlightFirst}
          onChange={(v) => setTweak('highlightFirst', v)}
        />
      </TweakSection>
    </TweaksPanel>
  );
}

ReactDOM.createRoot(document.getElementById('tweaks-root')).render(<WorkTweaks />);
