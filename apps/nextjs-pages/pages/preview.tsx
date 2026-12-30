import Head from 'next/head'
import React from 'react'
import { Preview, useReactBricksContext } from 'react-bricks/frontend'

const PagePreview: React.FC = () => {
  const { pageTypes } = useReactBricksContext()

  return (
    <>
      <Head>
        <title>Preview</title>
      </Head>
      <Preview
        renderWrapper={(args) => {
          const { page, children } = args
          const pageType = pageTypes.find((type) => type.name === page.type)
          return (
            <div data-ai-assisted={page.meta.aiAssisted ? 'true' : undefined}>
              {pageType?.renderWrapper?.(args) ?? children}
            </div>
          )
        }}
      />
    </>
  )
}

export default PagePreview
