import type { types } from 'react-bricks/frontend'

const renderAiImageLabel: types.RenderAiImageLabel = ({ image, children }) => {
  if (!image.aiDeepFake) return children

  return (
    <span className="ai-image">
      {children}
      <span className="ai-image-label">AI-generated</span>
    </span>
  )
}

export default renderAiImageLabel
