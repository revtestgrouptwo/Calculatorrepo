"use client";

import { FormEvent, useState } from "react";

function playTone(frequency: number, duration = 0.12) {
  if (typeof window === "undefined") return;

  const AudioContextClass =
    window.AudioContext ||
    (window as typeof window & { webkitAudioContext?: typeof AudioContext })
      .webkitAudioContext;
  if (!AudioContextClass) return;

  const context = new AudioContextClass();
  const oscillator = context.createOscillator();
  const gain = context.createGain();
  oscillator.type = "sine";
  oscillator.frequency.setValueAtTime(frequency, context.currentTime);
  gain.gain.setValueAtTime(0.08, context.currentTime);
  gain.gain.exponentialRampToValueAtTime(0.001, context.currentTime + duration);
  oscillator.connect(gain);
  gain.connect(context.destination);
  oscillator.start();
  oscillator.stop(context.currentTime + duration);
  oscillator.addEventListener("ended", () => void context.close(), { once: true });
}

export default function Home() {
  const [firstNumber, setFirstNumber] = useState("");
  const [secondNumber, setSecondNumber] = useState("");
  const [result, setResult] = useState<number | null>(null);
  const [error, setError] = useState("");

  function handleCalculate(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const first = Number(firstNumber);
    const second = Number(secondNumber);

    if (!firstNumber.trim() || !secondNumber.trim() || !Number.isFinite(first) || !Number.isFinite(second)) {
      setError("Enter two valid numbers to calculate.");
      setResult(null);
      playTone(180, 0.18);
      return;
    }

    setError("");
    setResult(first + second);
    playTone(660);
  }

  function handleClear() {
    setFirstNumber("");
    setSecondNumber("");
    setResult(null);
    setError("");
    playTone(330, 0.1);
  }

  return (
    <main className="calculator-shell">
      <section className="calculator-card" aria-labelledby="page-title">
        <header className="calculator-header">
          <div className="brand-mark" aria-hidden="true">+</div>
          <div>
            <p className="eyebrow">Quick math, clear mind</p>
            <h1 id="page-title">Add it up.</h1>
          </div>
        </header>

        <p className="intro">A simple space for the numbers that need an answer.</p>

        <form className="calculator-form" onSubmit={handleCalculate} noValidate>
          <div className="input-row">
            <label className="number-field">
              <span>First number</span>
              <input
                type="number"
                inputMode="decimal"
                value={firstNumber}
                onChange={(event) => setFirstNumber(event.target.value)}
                placeholder="0"
                aria-label="First number"
              />
            </label>
            <span className="operator" aria-hidden="true">+</span>
            <label className="number-field">
              <span>Second number</span>
              <input
                type="number"
                inputMode="decimal"
                value={secondNumber}
                onChange={(event) => setSecondNumber(event.target.value)}
                placeholder="0"
                aria-label="Second number"
              />
            </label>
          </div>

          <div className="form-actions">
            <button className="calculate-button" type="submit">
              Calculate <span aria-hidden="true">→</span>
            </button>
            <button className="clear-button" type="button" onClick={handleClear}>Clear</button>
          </div>
        </form>

        <div className={`result-panel${result !== null ? " result-ready" : ""}`} aria-live="polite">
          <span className="result-label">Your result</span>
          {error ? <p className="error-message" role="alert">{error}</p> : <strong>{result ?? "—"}</strong>}
        </div>

        <footer className="calculator-footer">
          <span className="status-dot" aria-hidden="true" />
          <span>Sound feedback is on</span>
        </footer>
      </section>
    </main>
  );
}
