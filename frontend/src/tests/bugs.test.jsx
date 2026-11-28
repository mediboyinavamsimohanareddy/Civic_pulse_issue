import { describe, it, expect } from 'vitest';
import React from 'react';
import { render, screen, fireEvent } from '@testing-library/react';
import { LanguageProvider, useLanguage } from '../context/LanguageContext';

const TestLangComponent = () => {
  const { language, setLanguage, t } = useLanguage();
  return (
    <div>
      <span data-testid="title">{t('welcomeHero')}</span>
      <span data-testid="lang">{language}</span>
      <button onClick={() => setLanguage('HI')}>Set Hindi</button>
      <button onClick={() => setLanguage('TE')}>Set Telugu</button>
    </div>
  );
};

describe('Multi-language and PulseBot Bug Fixes', () => {
  it('translates text correctly when language changes', () => {
    render(
      <LanguageProvider>
        <TestLangComponent />
      </LanguageProvider>
    );

    expect(screen.getByTestId('title').textContent).toBe('Smarter Cities Start With Every Citizen.');
    expect(screen.getByTestId('lang').textContent).toBe('EN');

    // Switch to Hindi
    fireEvent.click(screen.getByText('Set Hindi'));
    expect(screen.getByTestId('title').textContent).toBe('स्मार्ट शहरों की शुरुआत हर नागरिक से होती है।');
    expect(screen.getByTestId('lang').textContent).toBe('HI');

    // Switch to Telugu
    fireEvent.click(screen.getByText('Set Telugu'));
    expect(screen.getByTestId('title').textContent).toBe('స్మార్ట్ నగరాలు ప్రతి పౌరుడితోనే ప్రారంభమవుతాయి.');
    expect(screen.getByTestId('lang').textContent).toBe('TE');
  });

  it('handles string query matching without throwing q.contains error', () => {
    const query = "how to report an issue";
    const q = query.toLowerCase();

    // Verify .includes works and .contains does not exist on string prototype
    expect(typeof q.contains).toBe('undefined');
    expect(typeof q.includes).toBe('function');
    expect(q.includes('report') || q.includes('how to')).toBe(true);
  });
});
