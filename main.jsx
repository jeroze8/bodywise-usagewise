import React, { useMemo, useState } from 'react';
import { createRoot } from 'react-dom/client';
import { ArrowRight, CalendarDays, Check, ChevronDown, Clock3, Droplets, RotateCcw, Sparkles, Info, Package, Leaf } from 'lucide-react';
import './styles.css';

const productOptions = [
  { id: 'wash', name: 'Salicylic Acid Body Wash', subtitle: 'Body wash · example pack options', sizes: [100, 250, 375, 700], unit: 'ml' },
  { id: 'lotion', name: 'Urea Body Lotion', subtitle: 'Body lotion · example pack options', sizes: [200, 300], unit: 'ml' },
  { id: 'roll', name: 'Underarm Roll-On', subtitle: 'Targeted roll-on · example pack options', sizes: [50, 75], unit: 'ml' },
  { id: 'custom', name: 'My own product', subtitle: 'Enter the pack size you have', sizes: [], unit: 'ml' }
];

function App() {
  const [productId, setProductId] = useState('wash');
  const [packSize, setPackSize] = useState(250);
  const [customSize, setCustomSize] = useState('250');
  const [amount, setAmount] = useState('5');
  const [usesPerDay, setUsesPerDay] = useState('1');
  const [daysPerWeek, setDaysPerWeek] = useState('7');
  const [calculated, setCalculated] = useState(true);
  const [showInfo, setShowInfo] = useState(false);

  const product = productOptions.find(p => p.id === productId) || productOptions[0];
  const actualPack = productId === 'custom' ? Number(customSize) : Number(packSize);
  const valid = actualPack > 0 && Number(amount) > 0 && Number(usesPerDay) > 0 && Number(daysPerWeek) >= 1 && Number(daysPerWeek) <= 7;

  const result = useMemo(() => {
    const mlPerActiveDay = Number(amount) * Number(usesPerDay);
    const daysOfUse = actualPack / mlPerActiveDay;
    const calendarDays = daysOfUse * 7 / Number(daysPerWeek);
    return { daysOfUse, calendarDays, weekly: mlPerActiveDay * Number(daysPerWeek), uses: actualPack / Number(amount) };
  }, [actualPack, amount, usesPerDay, daysPerWeek]);

  const setProduct = (id) => {
    setProductId(id);
    const item = productOptions.find(p => p.id === id);
    if (item?.sizes?.length) setPackSize(item.sizes[Math.min(1, item.sizes.length - 1)]);
    else setCustomSize('250');
    setCalculated(false);
  };

  const calculate = () => { if (valid) setCalculated(true); };
  const reset = () => {
    setProductId('wash'); setPackSize(250); setCustomSize('250');
    setAmount('5'); setUsesPerDay('1'); setDaysPerWeek('7'); setCalculated(true);
  };

  const fmt = n => Number(n).toLocaleString(undefined, { maximumFractionDigits: 1 });

  return (
    <div className="app-shell">
      <nav className="topbar">
        <div className="brand-lockup"><div className="brand-mark"><Leaf size={18}/></div><span>usagewise</span></div>
        <div className="nav-note"><span className="dot"/> A Be Bodywise concept</div>
      </nav>

      <header className="hero">
        <div className="hero-copy">
          <div className="eyebrow"><Sparkles size={14}/> PERSONAL CARE, PLANNED</div>
          <h1>Know your routine.<br/><em>Know your product.</em></h1>
          <p>Get a simple estimate of how long your pack may last—based on the way you use it.</p>
          <div className="hero-pills"><span><Clock3 size={14}/> Duration estimate</span><span><Package size={14}/> Pack comparison</span></div>
        </div>
        <div className="hero-art" aria-hidden="true">
          <div className="art-sun"/><div className="art-leaf leaf-one"/><div className="art-leaf leaf-two"/>
          <div className="bottle"><div className="bottle-cap"/><div className="bottle-label"><span>body</span><b>care</b><small>daily ritual</small></div></div>
          <div className="art-caption">A little clarity<br/>for your everyday.</div>
        </div>
      </header>

      <main>
        <section className="section-heading">
          <div><div className="eyebrow">YOUR PERSONAL ESTIMATE</div><h2>Make your pack go further.</h2></div>
          <button className="reset-btn" onClick={reset}><RotateCcw size={15}/> Reset</button>
        </section>

        <div className="workspace">
          <section className="form-card">
            <div className="card-top"><div className="step-number">01</div><div><h3>Your product</h3><p>Choose a product or enter your own pack size.</p></div></div>
            <label htmlFor="product">Product type</label>
            <div className="select-wrap"><select id="product" value={productId} onChange={e => setProduct(e.target.value)}>{productOptions.map(p => <option key={p.id} value={p.id}>{p.name}</option>)}</select><ChevronDown size={17}/></div>
            <div className="product-note"><Droplets size={17}/><span>{product.subtitle}</span></div>

            <label htmlFor="pack">Pack quantity <span className="unit">ml</span></label>
            {productId === 'custom' ? <input id="pack" type="number" min="1" value={customSize} onChange={e => {setCustomSize(e.target.value);setCalculated(false)}} placeholder="e.g. 250"/> :
              <div className="size-options">{product.sizes.map(s => <button type="button" key={s} className={Number(packSize) === s ? 'size-chip active' : 'size-chip'} onClick={() => {setPackSize(s);setCalculated(false)}}>{s}<small>ml</small></button>)}</div>}
            <div className="divider"/>

            <div className="card-top second"><div className="step-number">02</div><div><h3>Your usage</h3><p>Use your own best estimate—this isn't a usage recommendation.</p></div></div>
            <div className="field-grid">
              <div><label htmlFor="amount">Amount per use</label><div className="input-with-unit"><input id="amount" type="number" min="0.1" step="0.1" value={amount} onChange={e => {setAmount(e.target.value);setCalculated(false)}}/><span>ml</span></div></div>
              <div><label htmlFor="frequency">Uses per day</label><input id="frequency" type="number" min="0.1" step="0.1" value={usesPerDay} onChange={e => {setUsesPerDay(e.target.value);setCalculated(false)}}/></div>
            </div>
            <label htmlFor="days">Days used per week</label>
            <div className="days-row">{[1,2,3,4,5,6,7].map(d => <button type="button" key={d} className={Number(daysPerWeek)===d?'day active':'day'} onClick={() => {setDaysPerWeek(String(d));setCalculated(false)}}>{['M','T','W','T','F','S','S'][d-1]}</button>)}</div>
            <div className="hint"><Info size={14}/> Estimates change with your inputs and actual product use.</div>
            <button className="primary-btn" disabled={!valid} onClick={calculate}>Calculate my estimate <ArrowRight size={17}/></button>
          </section>

          <section className="results-card">
            <div className="result-head"><div><div className="eyebrow">YOUR ROUTINE, IN PERSPECTIVE</div><h3>Estimated pack life</h3></div><div className="result-icon"><CalendarDays size={21}/></div></div>
            {!valid ? <div className="empty-state"><Package size={30}/><h4>Let's check those numbers</h4><p>Enter a pack size and positive usage values to calculate your estimate.</p></div> :
              <div className={`result-content ${calculated?'':'pending'}`}>
                <div className="result-number">{fmt(result.calendarDays)}<span> days</span></div>
                <p className="result-sub">Approximate calendar duration at your selected routine</p>
                {!calculated && <div className="changed-banner">Inputs changed. Tap calculate to refresh your estimate.</div>}
                <div className="result-stats"><div><span>Product used / week</span><b>{fmt(result.weekly)} ml</b></div><div><span>Estimated total uses</span><b>{fmt(result.uses)}</b></div></div>
                <div className="timeline"><div className="timeline-top"><span>Estimated pack timeline</span><b>{fmt(result.calendarDays/7)} weeks</b></div><div className="timeline-track"><div style={{width:`${Math.min(100,Math.max(8,result.calendarDays/56*100))}%`}}/></div><div className="timeline-labels"><span>Start</span><span>Estimated empty date</span></div></div>
                <div className="compare"><h4>Pack size comparison</h4><p>How long could other sizes last at the same routine?</p>{(product.sizes.length?product.sizes:[actualPack]).map(s=><div className="compare-row" key={s}><span>{s} ml</span><div className="compare-bar"><div style={{width:`${Math.min(100,(s/Math.max(...(product.sizes.length?product.sizes:[actualPack])))*100)}%`}}/></div><b>{fmt((s/(Number(amount)*Number(usesPerDay)))*7/Number(daysPerWeek)} days</b></div>)}</div>
              </div>}
            <div className="result-foot"><Check size={15}/><span>Personal estimate only. Actual product duration varies.</span></div>
          </section>
        </div>
        <section className="bottom-note">
          <div className="note-icon"><Info size={18}/></div><div><b>A helpful estimate, not a product instruction.</b><p>UsageWise uses the quantities and routine you enter to do simple arithmetic. It does not recommend how much to apply, assess skin concerns, or promise product results. Product sizes shown are illustrative and should be verified with current brand listings.</p><button className="text-button" onClick={() => setShowInfo(!showInfo)}>{showInfo?'Hide calculation details':'How is this calculated?'} <ArrowRight size={14}/></button>{showInfo && <div className="calculation-info">Pack quantity ÷ (amount per use × uses per active day) gives active-use days. We then adjust for the number of days you use the product each week to estimate calendar duration.</div>}</div>
        </section>
      </main>
      <footer><div className="footer-brand">usagewise <span>·</span> a Be Bodywise concept</div><p>Independent fellowship prototype—not an official Be Bodywise service.</p></footer>
    </div>
  );
}

createRoot(document.getElementById('root')).render(<App />);
