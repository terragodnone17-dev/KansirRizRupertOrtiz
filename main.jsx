import React, { useRef, useState } from 'react';
import { createRoot } from 'react-dom/client';
import { validate } from './validator.js';
import { cases } from './cases.js';
import './style.css';

function App() {
  const [source, setSource] = useState('');
  const [result, setResult] = useState(null);
  const [suite, setSuite] = useState(null);
  const input = useRef(null);

  function showPosition() {
    const index = result.position - 1;
    input.current.focus();
    input.current.setSelectionRange(index, index + 1);
  }

  return <>
    <header className="top">
      <div className="wrap top-inner">
        <a className="brand" href="#validator">


          <span aria-hidden="true">⎛⎝( ` ᢍ ´ )⎠⎞ᵐᵘʰᵃʰᵃ</span> Arithmetic Syntax Validator
          
        </a>
        <nav aria-label="Sections">
          <a href="#grammar">Grammar</a>
          <a href="#test-suite">Test suite</a>
        </nav>
      </div>
    </header>
    
    <main className="wrap">
      <div className="wrapfooterandheader">
        <h1>Deterministic Acceptor</h1>
        <p>Check whether an expression belongs to the arithmetic context-free language defined by the grammar.</p>
      </div>
      
      <div className="layout">
        
        <section className="card" id="validator" aria-labelledby="validator-title">
          <h2 id="validator-title">Validate an expression</h2>
          
          <form onSubmit={(event) => { event.preventDefault(); setResult(validate(source)); }}>
            <label htmlFor="expression">Arithmetic expression</label>
            <textarea id="expression" ref={input} rows="4" spellCheck="false" placeholder="e.g. 8 * (4 + 2)" value={source} onChange={(event) => {setSource(event.target.value); setResult(null);}} />
            <div className="actions">
              <button>Validate syntax</button>
              <button type="button" className="secondary" onClick={() => { setSource(''); setResult(null); input.current.focus(); }}>Clear</button>
            </div>
          </form>
          
          <div className="samples">
            <span>Try an example</span>{['8*(4+2)', '7+*2', '(5+3', '8 / 0'].map((example) => <button type="button" key={example} className="chip" onClick={() => {setSource(example); setResult(validate(example));}}>{example}</button>)}
          </div>
          
          <div aria-live="polite">
            {result && <div className={'result ' + (result.valid === true ? 'valid' : 'invalid')}>
              <strong>{result.valid === null ? 'Runtime limit reached' : result.valid ? 'Accepted · Valid syntax' : 'Rejected · Invalid syntax'}</strong>
              <p>{result.valid ? 'The expression follows the grammar.' : result.message}</p>
              {result.position && <button className="chip" onClick={showPosition}>Go to character {result.position}{result.position === source.length + 1 ? ' (end of input)' : ''}</button>}
            </div>}
          </div>
          {result?.tokens.length > 0 && <details>
                                          <summary>Scanned tokens ({result.tokens.length})</summary>
                                          <div className="table">
                                            <table>
                                              <thead>
                                                <tr>
                                                  <th>Type</th>
                                                  <th>Value</th>
                                                  <th>Position</th>
                                                </tr>
                                              </thead>
                                              <tbody>
                                                {result.tokens.map((token) => (
                                                  <tr key={token.position}>
                                                    <td>{token.type}</td>
                                                    <td>{token.value || '—'}</td>
                                                    <td>{token.position}</td>
                                                  </tr>
                                                ))}
                                              </tbody>
                                            </table>
                                          </div>
                                        </details>}
        
        </section>
        
        <aside className="card" id="grammar">
          <h2>Grammar</h2>
          
          <pre>{'Expr   → Term { ("+" | "-") Term }\nTerm   → Factor { ("*" | "/") Factor }\nFactor → NUMBER | "(" Expr ")"'}</pre>
          
          <p>
            <code>NUMBER</code> accepts integers and decimals with digits on both sides of the decimal point.
          </p>
          
          <p>The lexer skips whitespace. The parser checks syntax only. For example, 
            <code>8 / 0</code> is accepted.
          </p>
          
          <h3>How it works</h3>
          
          <p>The lexer scans characters into tokens. The recursive descent parser uses one-token lookahead and checks for end of input after parsing the expression.</p>
        </aside>
      
      </div>
      <section className="card lower" id="test-suite">
        <h2>Test suite</h2>
        <p>{cases.length} cases cover valid expressions, malformed input, and boundary conditions.</p>
        <button onClick={() => setSuite(cases.map(({ source, valid, position }) => { const actual = validate(source); return actual.valid === valid && actual.position === position; }))}>Run test suite</button>
            {suite && 
              <p role="status">
                <strong>{suite.filter(Boolean).length} of {suite.length} tests passed</strong>
              </p>
            }
        <details open={suite !== null}>
          <summary>View test cases</summary>
          <div className="table">
            <table>
              <thead>
                <tr>
                  <th>Expression</th>
                  <th>Expected</th><th>Error position</th><th>Test</th></tr></thead><tbody>{cases.map(({ source, valid, position }, index) => <tr key={source}><td><code>{JSON.stringify(source)}</code></td><td>{valid ? 'Accepted' : 'Rejected'}</td><td>{position ?? '—'}</td><td>{suite ? suite[index] ? 'Pass' : 'Fail' : '—'}</td></tr>)}</tbody></table></div></details>
      </section>
      

    
    </main>
    
    <footer className="wrapfooterandheader">
      © 2026 Marc Cabili & Seth Jackson • BSCS 3A • All Rights Reserved
    </footer>
  </>;
}

createRoot(document.getElementById('root')).render(<App />);
