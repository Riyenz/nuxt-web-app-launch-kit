const TOOL_DIRECTIVE = /^\s*(?:eslint-|eslint\s|globals?\s|@ts-|\/\s*<reference\b)/

function isBlank(character) {
  return character === ' ' || character === '\t'
}

function isLineBreak(character) {
  return character === '\n' || character === '\r'
}

function removalRange(text, [start, end]) {
  let before = start
  while (before > 0 && isBlank(text[before - 1])) {
    before--
  }

  let after = end
  while (after < text.length && isBlank(text[after])) {
    after++
  }

  const isAloneOnLine = (before === 0 || isLineBreak(text[before - 1])) && (after === text.length || isLineBreak(text[after]))

  if (isAloneOnLine) {
    if (text[after] === '\r') {
      after++
    }
    if (text[after] === '\n') {
      after++
    }
    return [before, after]
  }

  if (after === text.length || isLineBreak(text[after])) {
    return [before, end]
  }

  return [start, after]
}

export default {
  meta: {
    type: 'suggestion',
    fixable: 'code',
    schema: [],
    messages: {
      comment: 'Remove this comment. Put the meaning in a name, a type or a test.'
    }
  },
  create(context) {
    const { sourceCode } = context

    function report(comment) {
      if (TOOL_DIRECTIVE.test(comment.value)) {
        return
      }

      context.report({
        loc: comment.loc,
        messageId: 'comment',
        fix(fixer) {
          return fixer.removeRange(removalRange(sourceCode.text, comment.range))
        }
      })
    }

    return {
      'Program:exit'() {
        const scriptComments = sourceCode.getAllComments().filter(function isComment(comment) {
          return comment.type === 'Line' || comment.type === 'Block'
        })
        const templateComments = sourceCode.ast.templateBody?.comments ?? []

        scriptComments.forEach(report)
        templateComments.forEach(report)
      }
    }
  }
}
