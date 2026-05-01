/// <reference types="react-scripts" />

// добавляем поддержку scss
declare module '*.scss' {
  const content: Record<string, string>
  export default content
}
