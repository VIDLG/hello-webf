import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import { FlutterCupertinoButton } from '@openwebf/react-cupertino-ui'
import { FlutterGestureDetector } from '@openwebf/react-core-ui'
import { DynamicJSX } from './components/DynamicJSX'

const DEFAULT_DYNAMIC_CODE = `function DynamicControlPanel() {
  const [sliderValue, setSliderValue] = useState(50);
  const [switchValue, setSwitchValue] = useState(true);
  const [selectedIndex, setSelectedIndex] = useState(0);

  return (
    <div style={{ padding: '20px', display: 'flex', flexDirection: 'column', gap: '20px', backgroundColor: '#f9f9f9', borderRadius: '12px' }}>
      <h3 style={{ margin: '0 0 10px 0' }}>🎛️ Dynamic Control Panel</h3>

      {/* Slider Section */}
      <div style={{ padding: '15px', background: 'white', borderRadius: '8px', boxShadow: '0 2px 4px rgba(0,0,0,0.05)' }}>
        <p style={{ margin: '0 0 10px 0', fontSize: '14px', color: '#666' }}>
          Brightness: {sliderValue.toFixed(0)}%
        </p>
        <FlutterCupertinoSlider 
          val={sliderValue}
          min={0}
          max={100}
          onChange={(e) => setSliderValue(e.detail)}
        />
      </div>

      {/* Switch Section */}
      <div style={{ padding: '15px', background: 'white', borderRadius: '8px', boxShadow: '0 2px 4px rgba(0,0,0,0.05)', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
        <span style={{ fontSize: '16px' }}>Notifications</span>
        <FlutterCupertinoSwitch 
          checked={switchValue}
          onChange={(e) => setSwitchValue(e.detail)}
        />
      </div>

      {/* Segmented Control Section */}
      <div style={{ padding: '15px', background: 'white', borderRadius: '8px', boxShadow: '0 2px 4px rgba(0,0,0,0.05)' }}>
        <p style={{ margin: '0 0 10px 0', fontSize: '14px', color: '#666' }}>View Mode</p>
        <FlutterCupertinoSlidingSegmentedControl
          currentIndex={selectedIndex}
          onChange={(e) => setSelectedIndex(e.detail)}
          style={{ width: '100%' }}
        >
          <FlutterCupertinoSlidingSegmentedControlItem title="Map" />
          <FlutterCupertinoSlidingSegmentedControlItem title="Transit" />
          <FlutterCupertinoSlidingSegmentedControlItem title="Satellite" />
        </FlutterCupertinoSlidingSegmentedControl>
      </div>

      <FlutterCupertinoButton 
        onClick={() => alert(\`Settings Saved:\\nBrightness: \${sliderValue.toFixed(0)}\\nNotifications: \${switchValue ? 'ON' : 'OFF'}\\nMode: \${['Map', 'Transit', 'Satellite'][selectedIndex]}\`)}
        filled={true}
        style={{ marginTop: '10px' }}
      >
        Save Settings
      </FlutterCupertinoButton>
    </div>
  )
}`

function App() {
  const [count, setCount] = useState(0)
  const [gestureInfo, setGestureInfo] = useState('')
  const [dynamicJSX, setDynamicJSX] = useState(DEFAULT_DYNAMIC_CODE)

  return (
    <>
      <div>
        <a href="https://vite.dev" target="_blank">
          <img src={viteLogo} className="logo" alt="Vite logo" />
        </a>
        <a href="https://react.dev" target="_blank">
          <img src={reactLogo} className="logo react" alt="React logo" />
        </a>
      </div>
      <h1>Vite + WebF Demo</h1>
      <div className="card">
        <button onClick={() => setCount((count) => count + 1)}>
          count is {count}
        </button>
        <FlutterCupertinoButton onClick={() => setCount((count) => count + 1)}>
          Flutter Button: {count}
        </FlutterCupertinoButton>
        
        <FlutterGestureDetector
          onTap={() => setGestureInfo('👆 Tap detected!')}
          onDoubletap={() => setGestureInfo('👆👆 Double tap!')}
          onLongpress={() => setGestureInfo('⏱️ Long press!')}
          onPanstart={(e) => setGestureInfo(`👉 Pan start at (${e.detail.x.toFixed(0)}, ${e.detail.y.toFixed(0)})`)}
          onPanupdate={(e) => setGestureInfo(`👉 Panning... delta: (${e.detail.deltaX.toFixed(0)}, ${e.detail.deltaY.toFixed(0)})`)}
          onPanend={() => setGestureInfo('👉 Pan ended')}
          onScalestart={() => setGestureInfo('🤏 Scale start')}
          onScaleupdate={(e) => setGestureInfo(`🤏 Scaling: ${e.detail.scale.toFixed(2)}x`)}
          onScaleend={() => setGestureInfo('🤏 Scale ended')}
          style={{
            marginTop: '20px',
            padding: '40px',
            backgroundColor: '#f0f0f0',
            borderRadius: '12px',
            cursor: 'pointer',
            userSelect: 'none',
          }}
        >
          <div style={{ textAlign: 'center' }}>
            <h3>🎯 Flutter Gesture Detector</h3>
            <p style={{ fontSize: '14px', color: '#666' }}>
              Try: Tap, Double Tap, Long Press, Pan, or Pinch to Scale
            </p>
            {gestureInfo && (
              <p style={{ fontSize: '18px', fontWeight: 'bold', color: '#2196F3', marginTop: '10px' }}>
                {gestureInfo}
              </p>
            )}
          </div>
        </FlutterGestureDetector>

        {/* 动态 JSX 渲染 */}
        <div style={{ marginTop: '30px' }}>
          <h3>📝 Dynamic JSX Renderer</h3>
          <textarea
            value={dynamicJSX}
            onChange={(e) => setDynamicJSX(e.target.value)}
            style={{
              width: '100%',
              minHeight: '150px',
              padding: '10px',
              fontFamily: 'monospace',
              fontSize: '14px',
              marginBottom: '10px',
              borderRadius: '4px',
              border: '1px solid #ccc',
            }}
            placeholder="Enter JSX code here..."
          />
          <DynamicJSX jsxString={dynamicJSX} />
        </div>
        
        <p>
          Edit <code>src/App.tsx</code> and save to test HMR
        </p>
      </div>
      <p className="read-the-docs">
        Click on the Vite and React logos to learn more
      </p>
    </>
  )
}

export default App
