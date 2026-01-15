import React, { useState, useEffect } from 'react'
import * as Babel from '@babel/standalone'
import { 
  FlutterCupertinoButton, 
  FlutterCupertinoSlider, 
  FlutterCupertinoSwitch,
  FlutterCupertinoSlidingSegmentedControl,
  FlutterCupertinoSlidingSegmentedControlItem,
} from '@openwebf/react-cupertino-ui'
import { FlutterGestureDetector } from '@openwebf/react-core-ui'

interface DynamicJSXProps {
  jsxString: string
}

export function DynamicJSX({ jsxString }: DynamicJSXProps) {
  const [Component, setComponent] = useState<React.ComponentType | null>(null)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    try {
      // 用户现在直接提供一个函数字符串
      // 我们将其作为一个表达式赋值给变量，以便最后返回它
      const wrappedSource = `const DynamicComponent = ${jsxString}`

      // 将 JSX 字符串转换为 JavaScript
      const transformed = Babel.transform(wrappedSource, {
        presets: ['react'],
        filename: 'dynamic.jsx',
      }).code

      // 返回定义的组件函数
      const componentCode = `
        ${transformed}
        return DynamicComponent;
      `

      // 创建可用的上下文
      const ComponentConstructor = new Function(
        'React',
        'useState',
        'useEffect',
        'FlutterCupertinoButton',
        'FlutterCupertinoSlider',
        'FlutterCupertinoSwitch',
        'FlutterCupertinoSlidingSegmentedControl',
        'FlutterCupertinoSlidingSegmentedControlItem',
        'FlutterGestureDetector',
        componentCode
      )

      const NewComponent = ComponentConstructor(
        React,
        useState,
        useEffect,
        FlutterCupertinoButton,
        FlutterCupertinoSlider,
        FlutterCupertinoSwitch,
        FlutterCupertinoSlidingSegmentedControl,
        FlutterCupertinoSlidingSegmentedControlItem,
        FlutterGestureDetector
      )

      setComponent(() => NewComponent)
      setError(null)
    } catch (err) {
      console.error('Dynamic JSX Error:', err)
      setError(err instanceof Error ? err.message : String(err))
      setComponent(null)
    }
  }, [jsxString])

  if (error) {
    return (
      <div style={{ color: 'red', padding: '20px', border: '1px solid red', borderRadius: '8px' }}>
        <h3>❌ Error rendering dynamic JSX Here:</h3>
        <pre style={{ whiteSpace: 'pre-wrap' }}>{error}</pre>
      </div>
    )
  }

  if (!Component) {
    return <div>Loading...</div>
  }

  return <Component />
}
