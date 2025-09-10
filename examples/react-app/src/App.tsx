import React, { useState } from 'react';
import { Prism as SyntaxHighlighter } from 'react-syntax-highlighter';
import { tomorrow } from 'react-syntax-highlighter/dist/esm/styles/prism';

import FlipClockCountdown from 'react-flip-clock-countdown';

const App = () => {
  const [selectedDate, setSelectedDate] = useState(new Date().toISOString().split('T')[0]);
  const [isCompleted, setIsCompleted] = useState(false);

  // Copy to clipboard function
  const copyToClipboard = (text: string) => {
    navigator.clipboard
      .writeText(text)
      .then(() => {
        // You can replace this with a toast notification if you have one
        console.log('Code copied to clipboard!');
      })
      .catch((err) => {
        console.error('Failed to copy: ', err);
      });
  };

  // Enhanced Code showcase component with syntax highlighting
  const CodeShowcase = ({
    children,
    code,
    language = 'jsx'
  }: {
    children: React.ReactNode;
    code: string;
    language?: string;
  }) => {
    const [copied, setCopied] = useState(false);

    const handleCopy = () => {
      copyToClipboard(code);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    };

    return (
      <div style={{ marginBottom: '20px' }}>
        {children}
        <div style={{ marginTop: '15px', position: 'relative' }}>
          <button
            onClick={handleCopy}
            style={{
              position: 'absolute',
              top: '10px',
              right: '10px',
              padding: '8px 12px',
              backgroundColor: copied ? '#4CAF50' : '#667eea',
              color: 'white',
              border: 'none',
              borderRadius: '6px',
              cursor: 'pointer',
              fontSize: '12px',
              fontWeight: '500',
              zIndex: 10,
              transition: 'all 0.2s ease',
              boxShadow: '0 2px 4px rgba(0,0,0,0.1)'
            }}
            onMouseEnter={(e) => {
              if (!copied) {
                e.currentTarget.style.backgroundColor = '#5a6fd8';
              }
            }}
            onMouseLeave={(e) => {
              if (!copied) {
                e.currentTarget.style.backgroundColor = '#667eea';
              }
            }}
          >
            {copied ? '✅ Copied!' : '📋 Copy'}
          </button>
          <SyntaxHighlighter
            language={language}
            style={tomorrow}
            customStyle={{
              margin: 0,
              borderRadius: '8px',
              fontSize: '13px',
              lineHeight: '1.5',
              padding: '20px',
              paddingTop: '50px'
            }}
            showLineNumbers={false}
            wrapLines={true}
            wrapLongLines={true}
          >
            {code}
          </SyntaxHighlighter>
        </div>
      </div>
    );
  };

  const handleComplete = () => {
    setIsCompleted(true);
    console.log('Countdown completed!');
  };

  const handleTick = (state: any) => {
    console.log('Tick:', state);
  };

  return (
    <div style={{ display: 'flex', fontFamily: 'Arial, sans-serif', minHeight: '100vh' }}>
      <style>
        {`
          html {
            scroll-behavior: smooth;
          }
          a[href^="#"] {
            transition: color 0.2s ease;
          }
          a[href^="#"]:hover {
            color: #667eea !important;
          }
        `}
      </style>
      {/* Sidebar */}
      <div
        style={{
          width: '250px',
          backgroundColor: '#f8f9fa',
          padding: '20px',
          borderRight: '1px solid #dee2e6',
          position: 'fixed',
          height: '100vh',
          overflowY: 'auto'
        }}
      >
        <h3 style={{ color: '#333', marginBottom: '20px', fontSize: '16px' }}>📚 Table of Contents</h3>
        <nav>
          <div style={{ marginBottom: '15px' }}>
            <h4 style={{ color: '#667eea', margin: '0 0 8px 0', fontSize: '14px' }}>Countdown</h4>
            <ul style={{ listStyle: 'none', padding: 0, margin: 0 }}>
              <li style={{ marginBottom: '4px' }}>
                <a href='#basic-countdown' style={{ color: '#666', textDecoration: 'none', fontSize: '13px' }}>
                  1. Basic Countdown
                </a>
              </li>
              <li style={{ marginBottom: '4px' }}>
                <a href='#countdown-handler' style={{ color: '#666', textDecoration: 'none', fontSize: '13px' }}>
                  2. With Completion Handler
                </a>
              </li>
              <li style={{ marginBottom: '4px' }}>
                <a href='#countdown-children' style={{ color: '#666', textDecoration: 'none', fontSize: '13px' }}>
                  3. With Children
                </a>
              </li>
            </ul>
          </div>

          <div style={{ marginBottom: '15px' }}>
            <h4 style={{ color: '#667eea', margin: '0 0 8px 0', fontSize: '14px' }}>Countup</h4>
            <ul style={{ listStyle: 'none', padding: 0, margin: 0 }}>
              <li style={{ marginBottom: '4px' }}>
                <a href='#countup-timer' style={{ color: '#666', textDecoration: 'none', fontSize: '13px' }}>
                  4. Basic Countup
                </a>
              </li>
              <li style={{ marginBottom: '4px' }}>
                <a href='#countup-date' style={{ color: '#666', textDecoration: 'none', fontSize: '13px' }}>
                  5. From Specific Date
                </a>
              </li>
            </ul>
          </div>

          <div style={{ marginBottom: '15px' }}>
            <h4 style={{ color: '#667eea', margin: '0 0 8px 0', fontSize: '14px' }}>Styling</h4>
            <ul style={{ listStyle: 'none', padding: 0, margin: 0 }}>
              <li style={{ marginBottom: '4px' }}>
                <a href='#custom-styling' style={{ color: '#666', textDecoration: 'none', fontSize: '13px' }}>
                  6. Custom Styling
                </a>
              </li>
              <li style={{ marginBottom: '4px' }}>
                <a href='#color-themes' style={{ color: '#666', textDecoration: 'none', fontSize: '13px' }}>
                  7. Color Themes
                </a>
              </li>
            </ul>
          </div>

          <div style={{ marginBottom: '15px' }}>
            <h4 style={{ color: '#667eea', margin: '0 0 8px 0', fontSize: '14px' }}>Other Usages</h4>
            <ul style={{ listStyle: 'none', padding: 0, margin: 0 }}>
              <li style={{ marginBottom: '4px' }}>
                <a href='#show-hide' style={{ color: '#666', textDecoration: 'none', fontSize: '13px' }}>
                  8. Show/Hide Sections
                </a>
              </li>
              <li style={{ marginBottom: '4px' }}>
                <a href='#labels-separators' style={{ color: '#666', textDecoration: 'none', fontSize: '13px' }}>
                  9. Labels & Separators
                </a>
              </li>
              <li style={{ marginBottom: '4px' }}>
                <a href='#animation-speed' style={{ color: '#666', textDecoration: 'none', fontSize: '13px' }}>
                  10. Animation Speed
                </a>
              </li>
              <li style={{ marginBottom: '4px' }}>
                <a href='#days-in-hours' style={{ color: '#666', textDecoration: 'none', fontSize: '13px' }}>
                  11. Days in Hours
                </a>
              </li>
              <li style={{ marginBottom: '4px' }}>
                <a href='#hide-complete' style={{ color: '#666', textDecoration: 'none', fontSize: '13px' }}>
                  12. Hide on Complete
                </a>
              </li>
              <li style={{ marginBottom: '4px' }}>
                <a href='#custom-spacing' style={{ color: '#666', textDecoration: 'none', fontSize: '13px' }}>
                  13. Custom Spacing
                </a>
              </li>
            </ul>
          </div>

          <div style={{ marginBottom: '15px' }}>
            <h4 style={{ color: '#667eea', margin: '0 0 8px 0', fontSize: '14px' }}>Props Table</h4>
            <ul style={{ listStyle: 'none', padding: 0, margin: 0 }}>
              <li style={{ marginBottom: '4px' }}>
                <a href='#props-table' style={{ color: '#666', textDecoration: 'none', fontSize: '13px' }}>
                  Complete Props Reference
                </a>
              </li>
            </ul>
          </div>
        </nav>
      </div>

      {/* Main Content */}
      <div style={{ marginLeft: '250px', padding: '20px', flex: 1 }}>
        <h1 style={{ textAlign: 'center', color: '#333', marginBottom: '40px' }}>
          React Flip Clock Countdown and Countup Usage Examples
        </h1>

        {/* 1. BASIC COUNTDOWN */}
        <section id='basic-countdown' style={{ marginBottom: '40px' }}>
          <h2 style={{ color: '#667eea', borderBottom: '2px solid #667eea', paddingBottom: '10px' }}>
            1. Basic Countdown
          </h2>
          <p style={{ color: '#666', marginBottom: '20px' }}>
            Simple countdown to a future date (24 hours + 5 seconds from now)
          </p>
          <CodeShowcase
            code={`<FlipClockCountdown to={new Date().getTime() + 24 * 3600 * 1000 + 5000} />`}
            language='jsx'
          >
            <FlipClockCountdown to={new Date().getTime() + 24 * 3600 * 1000 + 5000} />
          </CodeShowcase>
        </section>

        {/* 2. COUNTDOWN WITH COMPLETION HANDLER */}
        <section id='countdown-handler' style={{ marginBottom: '40px' }}>
          <h2 style={{ color: '#667eea', borderBottom: '2px solid #667eea', paddingBottom: '10px' }}>
            2. Countdown with Completion Handler
          </h2>
          <p style={{ color: '#666', marginBottom: '20px' }}>
            Countdown that triggers a callback when completed (3 seconds from now)
          </p>
          <CodeShowcase
            code={`const handleComplete = () => {
  console.log('Countdown completed!');
};

const handleTick = (state) => {
  console.log('Tick:', state);
};

          <FlipClockCountdown
  to={new Date().getTime() + 3000} 
  onComplete={handleComplete} 
  onTick={handleTick} 
/>`}
            language='jsx'
          >
            <FlipClockCountdown to={new Date().getTime() + 3000} onComplete={handleComplete} onTick={handleTick} />
            {isCompleted && (
              <div
                style={{
                  marginTop: '20px',
                  padding: '15px',
                  backgroundColor: '#4CAF50',
                  color: 'white',
                  borderRadius: '5px'
                }}
              >
                ✅ Countdown completed! Check console for tick logs.
              </div>
            )}
          </CodeShowcase>
        </section>

        {/* 3. COUNTDOWN WITH CHILDREN (COMPLETION MESSAGE) */}
        <section id='countdown-children' style={{ marginBottom: '40px' }}>
          <h2 style={{ color: '#667eea', borderBottom: '2px solid #667eea', paddingBottom: '10px' }}>
            3. Countdown with Children (Completion Message)
          </h2>
          <p style={{ color: '#666', marginBottom: '20px' }}>
            Shows a custom message when countdown completes (5 seconds from now)
          </p>
          <CodeShowcase
            code={`<FlipClockCountdown to={new Date().getTime() + 5000}>
  <div style={{
    padding: '20px',
    backgroundColor: '#f44336',
    color: 'white',
    borderRadius: '10px',
    textAlign: 'center',
    fontSize: '18px',
    fontWeight: 'bold'
  }}>
    🎉 Time's Up! Event Started!
  </div>
</FlipClockCountdown>`}
            language='jsx'
          >
            <FlipClockCountdown to={new Date().getTime() + 5000}>
              <div
                style={{
                  padding: '20px',
                  backgroundColor: '#f44336',
                  color: 'white',
                  borderRadius: '10px',
                  textAlign: 'center',
                  fontSize: '18px',
                  fontWeight: 'bold'
                }}
              >
                🎉 Time's Up! Event Started!
              </div>
            </FlipClockCountdown>
          </CodeShowcase>
        </section>

        {/* 4. COUNTUP TIMER */}
        <section id='countup-timer' style={{ marginBottom: '40px' }}>
          <h2 style={{ color: '#667eea', borderBottom: '2px solid #667eea', paddingBottom: '10px' }}>
            4. Countup Timer (Stopwatch)
          </h2>
          <p style={{ color: '#666', marginBottom: '20px' }}>
            Timer that counts up from zero (starts when component mounts)
          </p>
          <CodeShowcase
            code={`<FlipClockCountdown
  isCountUp={true}
  to={0}
  countUpFrom={new Date().getTime()}
            labels={['DAYS', 'HOURS', 'MINUTES', 'SECONDS']}
/>`}
            language='jsx'
          >
            <FlipClockCountdown
              isCountUp={true}
              to={0}
              countUpFrom={new Date(selectedDate).getTime()}
              labels={['DAYS', 'HOURS', 'MINUTES', 'SECONDS']}
            />
          </CodeShowcase>
        </section>

        {/* 5. COUNTUP FROM SPECIFIC DATE */}
        <section id='countup-date' style={{ marginBottom: '40px' }}>
          <h2 style={{ color: '#667eea', borderBottom: '2px solid #667eea', paddingBottom: '10px' }}>
            5. Countup from Specific Date
          </h2>
          <p style={{ color: '#666', marginBottom: '20px' }}>Countup timer starting from a selected date</p>
          <CodeShowcase
            code={`const [selectedDate, setSelectedDate] = useState(new Date().toISOString().split('T')[0]);

          <div>
            <label htmlFor='datePicker'>Select Start Date:</label>
            <input
              id='datePicker'
              type='date'
              value={selectedDate}
              onChange={(e) => setSelectedDate(e.target.value)}
            />
                  </div>

          <FlipClockCountdown
            isCountUp={true}
            countUpFrom={new Date(selectedDate).getTime()}
            to={0}
            labels={['DAYS', 'HOURS', 'MINUTES', 'SECONDS']}
          />`}
            language='jsx'
          >
            <div style={{ marginBottom: '20px' }}>
              <label htmlFor='datePicker' style={{ display: 'block', marginBottom: '10px', fontWeight: 'bold' }}>
                Select Start Date:
              </label>
              <input
                id='datePicker'
                type='date'
                value={selectedDate}
                onChange={(e) => setSelectedDate(e.target.value)}
                style={{
                  padding: '10px',
                  fontSize: '16px',
                  border: '2px solid #667eea',
                  borderRadius: '5px',
                  backgroundColor: 'white'
                }}
              />
            </div>
            <div style={{ marginBottom: '10px' }}>
              <p style={{ margin: '5px 0', color: '#666' }}>
                <strong>Start Date:</strong> {new Date(selectedDate).toLocaleDateString()}
              </p>
              <p style={{ margin: '5px 0', color: '#666' }}>
                <strong>Elapsed Time:</strong>
              </p>
            </div>
            <FlipClockCountdown
              isCountUp={true}
              countUpFrom={new Date(selectedDate).getTime()}
              to={0}
              labels={['DAYS', 'HOURS', 'MINUTES', 'SECONDS']}
            />
          </CodeShowcase>
        </section>

        {/* 6. CUSTOM STYLING */}
        <section id='custom-styling' style={{ marginBottom: '40px' }}>
          <h2 style={{ color: '#667eea', borderBottom: '2px solid #667eea', paddingBottom: '10px' }}>
            6. Custom Styling
          </h2>
          <p style={{ color: '#666', marginBottom: '20px' }}>Custom colors, sizes, and animations</p>
          <CodeShowcase
            code={`<FlipClockCountdown
  to={new Date().getTime() + 2 * 60 * 60 * 1000}
  labels={['', 'HOURS', 'MINUTES', 'SECONDS']}
  renderMap={[false, true, true, true]}
  digitBlockStyle={{
    width: 60,
    height: 80,
    fontSize: 40,
    background: 'linear-gradient(45deg, #667eea 0%, #764ba2 100%)',
    color: 'white',
    borderRadius: '10px',
    boxShadow: '0 4px 8px rgba(0,0,0,0.3)'
  }}
  labelStyle={{
    fontSize: 14,
    fontWeight: 600,
    color: '#333',
    textTransform: 'uppercase'
  }}
  separatorStyle={{ color: '#667eea', size: '10px' }}
  dividerStyle={{ color: '#667eea', height: '2px' }}
  duration={0.8}
/>`}
            language='jsx'
          >
            <FlipClockCountdown
              to={new Date().getTime() + 2 * 60 * 60 * 1000}
              labels={['', 'HOURS', 'MINUTES', 'SECONDS']}
              renderMap={[false, true, true, true]}
              digitBlockStyle={{
                width: 60,
                height: 80,
                fontSize: 40,
                background: 'linear-gradient(45deg, #667eea 0%, #764ba2 100%)',
                color: 'white',
                borderRadius: '10px',
                boxShadow: '0 4px 8px rgba(0,0,0,0.3)'
              }}
              labelStyle={{
                fontSize: 14,
                fontWeight: 600,
                color: '#333',
                textTransform: 'uppercase'
              }}
              separatorStyle={{ color: '#667eea', size: '10px' }}
              dividerStyle={{ color: '#667eea', height: '2px' }}
              duration={0.8}
            />
          </CodeShowcase>
        </section>

        {/* 7. DIFFERENT COLOR THEMES */}
        <section id='color-themes' style={{ marginBottom: '40px' }}>
          <h2 style={{ color: '#667eea', borderBottom: '2px solid #667eea', paddingBottom: '10px' }}>
            7. Different Color Themes
          </h2>
          <p style={{ color: '#666', marginBottom: '20px' }}>Various color schemes and themes</p>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '20px' }}>
            {/* Pink Theme */}
            <div>
              <h3 style={{ color: '#f5576c', marginBottom: '10px' }}>Pink Theme</h3>
              <FlipClockCountdown
                to={new Date().getTime() + 30 * 60 * 1000}
                labels={['', 'MINUTES', 'SECONDS', '']}
                renderMap={[false, false, true, true]}
                digitBlockStyle={{
                  width: 45,
                  height: 65,
                  fontSize: 32,
                  background: 'linear-gradient(135deg, #f093fb 0%, #f5576c 100%)',
                  color: 'white',
                  borderRadius: '6px'
                }}
                labelStyle={{
                  fontSize: 11,
                  fontWeight: 500,
                  color: '#666'
                }}
                separatorStyle={{ color: '#f5576c', size: '7px' }}
                duration={0.6}
              />
            </div>

            {/* Green Theme */}
            <div>
              <h3 style={{ color: '#4CAF50', marginBottom: '10px' }}>Green Theme</h3>
              <FlipClockCountdown
                to={new Date().getTime() + 30 * 60 * 1000}
                labels={['', 'MINUTES', 'SECONDS', '']}
                renderMap={[false, false, true, true]}
                digitBlockStyle={{
                  width: 45,
                  height: 65,
                  fontSize: 32,
                  background: 'linear-gradient(135deg, #4CAF50 0%, #45a049 100%)',
                  color: 'white',
                  borderRadius: '6px'
                }}
                labelStyle={{
                  fontSize: 11,
                  fontWeight: 500,
                  color: '#666'
                }}
                separatorStyle={{ color: '#4CAF50', size: '7px' }}
                duration={0.6}
              />
            </div>

            {/* Orange Theme */}
            <div>
              <h3 style={{ color: '#ff9800', marginBottom: '10px' }}>Orange Theme</h3>
              <FlipClockCountdown
                to={new Date().getTime() + 30 * 60 * 1000}
                labels={['', 'MINUTES', 'SECONDS', '']}
                renderMap={[false, false, true, true]}
                digitBlockStyle={{
                  width: 45,
                  height: 65,
                  fontSize: 32,
                  background: 'linear-gradient(135deg, #ff9800 0%, #f57c00 100%)',
                  color: 'white',
                  borderRadius: '6px'
                }}
                labelStyle={{
                  fontSize: 11,
                  fontWeight: 500,
                  color: '#666'
                }}
                separatorStyle={{ color: '#ff9800', size: '7px' }}
                duration={0.6}
              />
            </div>
          </div>
        </section>

        {/* 8. SHOW/HIDE SECTIONS */}
        <section id='show-hide' style={{ marginBottom: '40px' }}>
          <h2 style={{ color: '#667eea', borderBottom: '2px solid #667eea', paddingBottom: '10px' }}>
            8. Show/Hide Sections
          </h2>
          <p style={{ color: '#666', marginBottom: '20px' }}>Control which time units to display using renderMap</p>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '20px' }}>
            <div>
              <h3 style={{ color: '#333', marginBottom: '10px' }}>Days + Hours + Minutes + Seconds</h3>
              <FlipClockCountdown
                to={new Date().getTime() + 2 * 24 * 60 * 60 * 1000}
                renderMap={[true, true, true, true]}
                labels={['DAYS', 'HOURS', 'MINUTES', 'SECONDS']}
              />
            </div>

            <div>
              <h3 style={{ color: '#333', marginBottom: '10px' }}>Hours + Minutes + Seconds</h3>
              <FlipClockCountdown
                to={new Date().getTime() + 2 * 60 * 60 * 1000}
                renderMap={[false, true, true, true]}
                labels={['', 'HOURS', 'MINUTES', 'SECONDS']}
              />
            </div>

            <div>
              <h3 style={{ color: '#333', marginBottom: '10px' }}>Minutes + Seconds</h3>
              <FlipClockCountdown
                to={new Date().getTime() + 5 * 60 * 1000}
                renderMap={[false, false, true, true]}
                labels={['', '', 'MINUTES', 'SECONDS']}
              />
            </div>

            <div>
              <h3 style={{ color: '#333', marginBottom: '10px' }}>Seconds Only</h3>
              <FlipClockCountdown
                to={new Date().getTime() + 30 * 1000}
                renderMap={[false, false, false, true]}
                labels={['', '', '', 'SECONDS']}
              />
            </div>
          </div>
        </section>

        {/* 9. LABELS AND SEPARATORS */}
        <section id='labels-separators' style={{ marginBottom: '40px' }}>
          <h2 style={{ color: '#667eea', borderBottom: '2px solid #667eea', paddingBottom: '10px' }}>
            9. Labels and Separators
          </h2>
          <p style={{ color: '#666', marginBottom: '20px' }}>Control visibility of labels and separators</p>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '20px' }}>
            <div>
              <h3 style={{ color: '#333', marginBottom: '10px' }}>With Labels & Separators</h3>
              <FlipClockCountdown
                to={new Date().getTime() + 2 * 60 * 60 * 1000}
                showLabels={true}
                showSeparators={true}
                labels={['', 'HOURS', 'MINUTES', 'SECONDS']}
                renderMap={[false, true, true, true]}
              />
            </div>

            <div>
              <h3 style={{ color: '#333', marginBottom: '10px' }}>No Labels</h3>
              <FlipClockCountdown
                to={new Date().getTime() + 2 * 60 * 60 * 1000}
                showLabels={false}
                showSeparators={true}
                renderMap={[false, true, true, true]}
              />
            </div>

            <div>
              <h3 style={{ color: '#333', marginBottom: '10px' }}>No Separators</h3>
              <FlipClockCountdown
                to={new Date().getTime() + 2 * 60 * 60 * 1000}
                showLabels={true}
                showSeparators={false}
                labels={['', 'HOURS', 'MINUTES', 'SECONDS']}
                renderMap={[false, true, true, true]}
              />
            </div>

            <div>
              <h3 style={{ color: '#333', marginBottom: '10px' }}>No Labels & No Separators</h3>
              <FlipClockCountdown
                to={new Date().getTime() + 2 * 60 * 60 * 1000}
                showLabels={false}
                showSeparators={false}
                renderMap={[false, true, true, true]}
              />
            </div>
          </div>
        </section>

        {/* 10. ANIMATION SPEED */}
        <section id='animation-speed' style={{ marginBottom: '40px' }}>
          <h2 style={{ color: '#667eea', borderBottom: '2px solid #667eea', paddingBottom: '10px' }}>
            10. Animation Speed
          </h2>
          <p style={{ color: '#666', marginBottom: '20px' }}>Different animation durations (0.3s to 1.0s)</p>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '20px' }}>
            <div>
              <h3 style={{ color: '#333', marginBottom: '10px' }}>Fast (0.3s)</h3>
              <FlipClockCountdown
                to={new Date().getTime() + 30 * 1000}
                duration={0.3}
                labels={['', '', 'SECONDS', '']}
                renderMap={[false, false, false, true]}
              />
            </div>

            <div>
              <h3 style={{ color: '#333', marginBottom: '10px' }}>Normal (0.7s)</h3>
              <FlipClockCountdown
                to={new Date().getTime() + 30 * 1000}
                duration={0.7}
                labels={['', '', 'SECONDS', '']}
                renderMap={[false, false, false, true]}
              />
            </div>

            <div>
              <h3 style={{ color: '#333', marginBottom: '10px' }}>Slow (1.0s)</h3>
              <FlipClockCountdown
                to={new Date().getTime() + 30 * 1000}
                duration={1.0}
                labels={['', '', 'SECONDS', '']}
                renderMap={[false, false, false, true]}
              />
            </div>
          </div>
        </section>

        {/* 11. DAYS IN HOURS */}
        <section id='days-in-hours' style={{ marginBottom: '40px' }}>
          <h2 style={{ color: '#667eea', borderBottom: '2px solid #667eea', paddingBottom: '10px' }}>
            11. Days in Hours
          </h2>
          <p style={{ color: '#666', marginBottom: '20px' }}>Convert days to hours for more precise time display</p>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '20px' }}>
            <div>
              <h3 style={{ color: '#333', marginBottom: '10px' }}>Normal (Days + Hours)</h3>
              <FlipClockCountdown
                to={new Date().getTime() + 3 * 24 * 60 * 60 * 1000 + 5 * 60 * 60 * 1000}
                daysInHours={false}
                labels={['DAYS', 'HOURS', 'MINUTES', 'SECONDS']}
              />
            </div>

            <div>
              <h3 style={{ color: '#333', marginBottom: '10px' }}>Days in Hours</h3>
              <FlipClockCountdown
                to={new Date().getTime() + 3 * 24 * 60 * 60 * 1000 + 5 * 60 * 60 * 1000}
                daysInHours={true}
                labels={['', 'HOURS', 'MINUTES', 'SECONDS']}
                renderMap={[true, true, true, true]}
              />
            </div>
          </div>
        </section>

        {/* 12. HIDE ON COMPLETE */}
        <section id='hide-complete' style={{ marginBottom: '40px' }}>
          <h2 style={{ color: '#667eea', borderBottom: '2px solid #667eea', paddingBottom: '10px' }}>
            12. Hide on Complete
          </h2>
          <p style={{ color: '#666', marginBottom: '20px' }}>
            Control whether to hide the timer when countdown completes
          </p>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '20px' }}>
            <div>
              <h3 style={{ color: '#333', marginBottom: '10px' }}>Hide on Complete (Default)</h3>
              <FlipClockCountdown
                to={new Date().getTime() + 10 * 1000}
                hideOnComplete={true}
                labels={['', '', 'SECONDS', '']}
                renderMap={[false, false, false, true]}
              />
            </div>

            <div>
              <h3 style={{ color: '#333', marginBottom: '10px' }}>Keep Showing (Stuck at 00)</h3>
              <FlipClockCountdown
                to={new Date().getTime() + 10 * 1000}
                hideOnComplete={false}
                labels={['', '', 'SECONDS', '']}
                renderMap={[false, false, false, true]}
              />
            </div>
          </div>
        </section>

        {/* 13. CUSTOM SPACING */}
        <section id='custom-spacing' style={{ marginBottom: '40px' }}>
          <h2 style={{ color: '#667eea', borderBottom: '2px solid #667eea', paddingBottom: '10px' }}>
            13. Custom Spacing
          </h2>
          <p style={{ color: '#666', marginBottom: '20px' }}>Custom spacing between clock units and digit blocks</p>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '20px' }}>
            <div>
              <h3 style={{ color: '#333', marginBottom: '10px' }}>Default Spacing</h3>
              <FlipClockCountdown
                to={new Date().getTime() + 2 * 60 * 60 * 1000}
                labels={['', 'HOURS', 'MINUTES', 'SECONDS']}
                renderMap={[false, true, true, true]}
              />
            </div>

            <div>
              <h3 style={{ color: '#333', marginBottom: '10px' }}>Increased Spacing</h3>
              <FlipClockCountdown
                to={new Date().getTime() + 2 * 60 * 60 * 1000}
                labels={['', 'HOURS', 'MINUTES', 'SECONDS']}
                renderMap={[false, true, true, true]}
                spacing={{
                  clock: '20px',
                  digitBlock: '8px'
                }}
              />
            </div>
          </div>
        </section>

        {/* Props Table */}
        <section id='props-table' style={{ marginBottom: '40px' }}>
          <h2 style={{ color: '#667eea', borderBottom: '2px solid #667eea', paddingBottom: '10px' }}>
            Complete Props Reference
          </h2>
          <p style={{ color: '#666', marginBottom: '20px' }}>
            All available props for the FlipClockCountdown component
          </p>
          <div style={{ overflowX: 'auto' }}>
            <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '14px' }}>
              <thead>
                <tr style={{ backgroundColor: '#f8f9fa' }}>
                  <th style={{ padding: '12px', border: '1px solid #dee2e6', textAlign: 'left' }}>Name</th>
                  <th style={{ padding: '12px', border: '1px solid #dee2e6', textAlign: 'left' }}>Type</th>
                  <th style={{ padding: '12px', border: '1px solid #dee2e6', textAlign: 'left' }}>Required</th>
                  <th style={{ padding: '12px', border: '1px solid #dee2e6', textAlign: 'left' }}>Default</th>
                  <th style={{ padding: '12px', border: '1px solid #dee2e6', textAlign: 'left' }}>Description</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td style={{ padding: '12px', border: '1px solid #dee2e6' }}>
                    <strong>to</strong>
                  </td>
                  <td style={{ padding: '12px', border: '1px solid #dee2e6' }}>Date | string | number</td>
                  <td style={{ padding: '12px', border: '1px solid #dee2e6' }}>Yes</td>
                  <td style={{ padding: '12px', border: '1px solid #dee2e6' }}>-</td>
                  <td style={{ padding: '12px', border: '1px solid #dee2e6' }}>
                    Target date for countdown or start date for countup
                  </td>
                </tr>
                <tr>
                  <td style={{ padding: '12px', border: '1px solid #dee2e6' }}>
                    <strong>isCountUp</strong>
                  </td>
                  <td style={{ padding: '12px', border: '1px solid #dee2e6' }}>boolean</td>
                  <td style={{ padding: '12px', border: '1px solid #dee2e6' }}>No</td>
                  <td style={{ padding: '12px', border: '1px solid #dee2e6' }}>false</td>
                  <td style={{ padding: '12px', border: '1px solid #dee2e6' }}>
                    Enable countup mode instead of countdown
                  </td>
                </tr>
                <tr>
                  <td style={{ padding: '12px', border: '1px solid #dee2e6' }}>
                    <strong>countUpFrom</strong>
                  </td>
                  <td style={{ padding: '12px', border: '1px solid #dee2e6' }}>Date | string | number</td>
                  <td style={{ padding: '12px', border: '1px solid #dee2e6' }}>No</td>
                  <td style={{ padding: '12px', border: '1px solid #dee2e6' }}>mount time</td>
                  <td style={{ padding: '12px', border: '1px solid #dee2e6' }}>Starting point for count up</td>
                </tr>
                <tr>
                  <td style={{ padding: '12px', border: '1px solid #dee2e6' }}>
                    <strong>labels</strong>
                  </td>
                  <td style={{ padding: '12px', border: '1px solid #dee2e6' }}>[string, string, string, string]</td>
                  <td style={{ padding: '12px', border: '1px solid #dee2e6' }}>No</td>
                  <td style={{ padding: '12px', border: '1px solid #dee2e6' }}>
                    ['Days', 'Hours', 'Minutes', 'Seconds']
                  </td>
                  <td style={{ padding: '12px', border: '1px solid #dee2e6' }}>Custom labels for each time unit</td>
                </tr>
                <tr>
                  <td style={{ padding: '12px', border: '1px solid #dee2e6' }}>
                    <strong>showLabels</strong>
                  </td>
                  <td style={{ padding: '12px', border: '1px solid #dee2e6' }}>boolean</td>
                  <td style={{ padding: '12px', border: '1px solid #dee2e6' }}>No</td>
                  <td style={{ padding: '12px', border: '1px solid #dee2e6' }}>true</td>
                  <td style={{ padding: '12px', border: '1px solid #dee2e6' }}>Show/hide the labels</td>
                </tr>
                <tr>
                  <td style={{ padding: '12px', border: '1px solid #dee2e6' }}>
                    <strong>showSeparators</strong>
                  </td>
                  <td style={{ padding: '12px', border: '1px solid #dee2e6' }}>boolean</td>
                  <td style={{ padding: '12px', border: '1px solid #dee2e6' }}>No</td>
                  <td style={{ padding: '12px', border: '1px solid #dee2e6' }}>true</td>
                  <td style={{ padding: '12px', border: '1px solid #dee2e6' }}>
                    Show/hide separators (colons) between units
                  </td>
                </tr>
                <tr>
                  <td style={{ padding: '12px', border: '1px solid #dee2e6' }}>
                    <strong>renderMap</strong>
                  </td>
                  <td style={{ padding: '12px', border: '1px solid #dee2e6' }}>[boolean, boolean, boolean, boolean]</td>
                  <td style={{ padding: '12px', border: '1px solid #dee2e6' }}>No</td>
                  <td style={{ padding: '12px', border: '1px solid #dee2e6' }}>[true, true, true, true]</td>
                  <td style={{ padding: '12px', border: '1px solid #dee2e6' }}>Show/hide each time section</td>
                </tr>
                <tr>
                  <td style={{ padding: '12px', border: '1px solid #dee2e6' }}>
                    <strong>digitBlockStyle</strong>
                  </td>
                  <td style={{ padding: '12px', border: '1px solid #dee2e6' }}>React.CSSProperties</td>
                  <td style={{ padding: '12px', border: '1px solid #dee2e6' }}>No</td>
                  <td style={{ padding: '12px', border: '1px solid #dee2e6' }}>-</td>
                  <td style={{ padding: '12px', border: '1px solid #dee2e6' }}>Styles for digit blocks</td>
                </tr>
                <tr>
                  <td style={{ padding: '12px', border: '1px solid #dee2e6' }}>
                    <strong>labelStyle</strong>
                  </td>
                  <td style={{ padding: '12px', border: '1px solid #dee2e6' }}>React.CSSProperties</td>
                  <td style={{ padding: '12px', border: '1px solid #dee2e6' }}>No</td>
                  <td style={{ padding: '12px', border: '1px solid #dee2e6' }}>-</td>
                  <td style={{ padding: '12px', border: '1px solid #dee2e6' }}>Styles for labels</td>
                </tr>
                <tr>
                  <td style={{ padding: '12px', border: '1px solid #dee2e6' }}>
                    <strong>separatorStyle</strong>
                  </td>
                  <td style={{ padding: '12px', border: '1px solid #dee2e6' }}>object</td>
                  <td style={{ padding: '12px', border: '1px solid #dee2e6' }}>No</td>
                  <td style={{ padding: '12px', border: '1px solid #dee2e6' }}>-</td>
                  <td style={{ padding: '12px', border: '1px solid #dee2e6' }}>Styles for separators</td>
                </tr>
                <tr>
                  <td style={{ padding: '12px', border: '1px solid #dee2e6' }}>
                    <strong>dividerStyle</strong>
                  </td>
                  <td style={{ padding: '12px', border: '1px solid #dee2e6' }}>object</td>
                  <td style={{ padding: '12px', border: '1px solid #dee2e6' }}>No</td>
                  <td style={{ padding: '12px', border: '1px solid #dee2e6' }}>-</td>
                  <td style={{ padding: '12px', border: '1px solid #dee2e6' }}>Styles for dividers</td>
                </tr>
                <tr>
                  <td style={{ padding: '12px', border: '1px solid #dee2e6' }}>
                    <strong>duration</strong>
                  </td>
                  <td style={{ padding: '12px', border: '1px solid #dee2e6' }}>number</td>
                  <td style={{ padding: '12px', border: '1px solid #dee2e6' }}>No</td>
                  <td style={{ padding: '12px', border: '1px solid #dee2e6' }}>0.7</td>
                  <td style={{ padding: '12px', border: '1px solid #dee2e6' }}>Animation duration (0-1)</td>
                </tr>
                <tr>
                  <td style={{ padding: '12px', border: '1px solid #dee2e6' }}>
                    <strong>hideOnComplete</strong>
                  </td>
                  <td style={{ padding: '12px', border: '1px solid #dee2e6' }}>boolean</td>
                  <td style={{ padding: '12px', border: '1px solid #dee2e6' }}>No</td>
                  <td style={{ padding: '12px', border: '1px solid #dee2e6' }}>true</td>
                  <td style={{ padding: '12px', border: '1px solid #dee2e6' }}>Hide timer when countdown completes</td>
                </tr>
                <tr>
                  <td style={{ padding: '12px', border: '1px solid #dee2e6' }}>
                    <strong>onComplete</strong>
                  </td>
                  <td style={{ padding: '12px', border: '1px solid #dee2e6' }}>function</td>
                  <td style={{ padding: '12px', border: '1px solid #dee2e6' }}>No</td>
                  <td style={{ padding: '12px', border: '1px solid #dee2e6' }}>-</td>
                  <td style={{ padding: '12px', border: '1px solid #dee2e6' }}>Callback when countdown completes</td>
                </tr>
                <tr>
                  <td style={{ padding: '12px', border: '1px solid #dee2e6' }}>
                    <strong>onTick</strong>
                  </td>
                  <td style={{ padding: '12px', border: '1px solid #dee2e6' }}>function</td>
                  <td style={{ padding: '12px', border: '1px solid #dee2e6' }}>No</td>
                  <td style={{ padding: '12px', border: '1px solid #dee2e6' }}>-</td>
                  <td style={{ padding: '12px', border: '1px solid #dee2e6' }}>Callback on every tick</td>
                </tr>
                <tr>
                  <td style={{ padding: '12px', border: '1px solid #dee2e6' }}>
                    <strong>daysInHours</strong>
                  </td>
                  <td style={{ padding: '12px', border: '1px solid #dee2e6' }}>boolean</td>
                  <td style={{ padding: '12px', border: '1px solid #dee2e6' }}>No</td>
                  <td style={{ padding: '12px', border: '1px solid #dee2e6' }}>false</td>
                  <td style={{ padding: '12px', border: '1px solid #dee2e6' }}>Convert days to hours</td>
                </tr>
                <tr>
                  <td style={{ padding: '12px', border: '1px solid #dee2e6' }}>
                    <strong>spacing</strong>
                  </td>
                  <td style={{ padding: '12px', border: '1px solid #dee2e6' }}>object</td>
                  <td style={{ padding: '12px', border: '1px solid #dee2e6' }}>No</td>
                  <td style={{ padding: '12px', border: '1px solid #dee2e6' }}>-</td>
                  <td style={{ padding: '12px', border: '1px solid #dee2e6' }}>Custom spacing configuration</td>
                </tr>
              </tbody>
            </table>
          </div>
        </section>

        {/* Footer */}
        <footer
          style={{
            marginTop: '60px',
            padding: '20px',
            backgroundColor: '#f5f5f5',
            borderRadius: '10px',
            textAlign: 'center'
          }}
        >
          <p style={{ color: '#666', margin: '0' }}>
            🎉 This demo showcases all available features of <strong>react-flip-clock-countdownup</strong> by{' '}
            <a href='https://github.com/pandaofhead' style={{ color: '#667eea', textDecoration: 'none' }}>
              pandaofhead
            </a>
          </p>
          <p style={{ color: '#999', margin: '10px 0 0 0', fontSize: '14px' }}>
            Install: <code>npm install react-flip-clock-countdownup</code>
          </p>
        </footer>
      </div>
    </div>
  );
};

export default App;
