import { RuleTester, type Rule } from 'eslint'
import vueParser from 'vue-eslint-parser'
import { describe, it } from 'vitest'
import noComments from '../../eslint-rules/no-comments.mjs'

RuleTester.describe = describe
RuleTester.it = it
RuleTester.itOnly = it.only

const rule = noComments as unknown as Rule.RuleModule
const scriptTester = new RuleTester()
const vueTester = new RuleTester({ languageOptions: { parser: vueParser } })
const error = { messageId: 'comment' }

scriptTester.run('no-comments', rule, {
  valid: [
    '// @ts-check\nconst a = 1',
    '/* eslint-disable no-console */\nconsole.log(1)',
    '// eslint-disable-next-line no-console\nconsole.log(1)',
    '// @ts-expect-error wrong on purpose\nconst a = missing',
    '/// <reference types="vite/client" />\nconst a = 1',
    'const url = "http://example.com"'
  ],
  invalid: [
    {
      code: 'const a = 1\n// why b exists\nconst b = 2',
      output: 'const a = 1\nconst b = 2',
      errors: [error]
    },
    {
      code: 'const a = 1 // why a exists',
      output: 'const a = 1',
      errors: [error]
    },
    {
      code: 'call(/* first */ value)',
      output: 'call(value)',
      errors: [error]
    },
    {
      code: '/**\n * Does a thing.\n */\nfunction thing() {}',
      output: 'function thing() {}',
      errors: [error]
    }
  ]
})

vueTester.run('no-comments in templates', rule, {
  valid: [
    '<template>\n  <!-- eslint-disable-next-line vue/no-v-html -->\n  <div v-html="html" />\n</template>'
  ],
  invalid: [
    {
      code: '<template>\n  <!-- the card -->\n  <div />\n</template>',
      output: '<template>\n  <div />\n</template>',
      errors: [error]
    },
    {
      code: '<script setup lang="ts">\n// the count\nconst count = 1\n</script>',
      output: '<script setup lang="ts">\nconst count = 1\n</script>',
      errors: [error]
    }
  ]
})
