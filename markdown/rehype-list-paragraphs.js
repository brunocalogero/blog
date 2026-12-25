const convertListParagraphs = (node) => {
  for (const child of node.children ?? []) {
    if (node.tagName === 'li' && child.tagName === 'p') {
      child.tagName = 'div'
    }
    convertListParagraphs(child)
  }
}

export default () => convertListParagraphs
