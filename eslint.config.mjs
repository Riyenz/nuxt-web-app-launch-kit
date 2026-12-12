// @ts-check
import withNuxt from './.nuxt/eslint.config.mjs'
import tailwindcss from 'eslint-plugin-better-tailwindcss'
import storybook from 'eslint-plugin-storybook'
import noComments from './eslint-rules/no-comments.mjs'

const NUXT_UI_COMPONENT = '/^U(?!Icon$)[A-Z]/'

const NATIVE_ELEMENTS = [
  ['button', 'UButton'],
  ['a', 'ULink or UButton'],
  ['input', 'UInput, UCheckbox, USwitch or URadioGroup'],
  ['select', 'USelect or USelectMenu'],
  ['textarea', 'UTextarea'],
  ['form', 'UForm'],
  ['label', 'UFormField'],
  ['table', 'UTable'],
  ['hr', 'USeparator'],
  ['progress', 'UProgress'],
  ['kbd', 'UKbd'],
  ['dialog', 'UModal']
]

const STYLE_OVERRIDE = 'Nuxt UI components take no custom styling. Change the look for every use in app/app.config.ts, or wrap the component in a <div> for layout.'

const PINIA = 'Shared state lives in a Pinia setup store in app/stores/<name>.ts. See docs/tech-stack.md, Client State.'

const STATE_RULES = [
  {
    selector: 'CallExpression[callee.name="useState"]',
    message: `Don't use useState. ${PINIA}`
  },
  {
    selector: 'CallExpression[callee.name="defineStore"]',
    message: `Define stores only in app/stores/. ${PINIA}`
  }
]

const MODULE_STATE_RULE = {
  selector: ':matches(Program, ExportNamedDeclaration) > VariableDeclaration > VariableDeclarator > CallExpression[callee.name=/^(ref|reactive|shallowRef|shallowReactive)$/]',
  message: `Module-level reactive state is a hand-rolled store. ${PINIA}`
}

const INSPIRA_COMPONENTS = 'app/components/inspira/**'

const CUSTOM_COMPONENT_RULE = {
  selector: 'Program',
  message: 'Don\'t create custom components. Compose Nuxt UI components in the page or layout. Only Inspira UI copies may live in app/components/inspira/.'
}

const OPTIONS_STORE_RULE = {
  selector: 'CallExpression[callee.name="defineStore"][arguments.1.type="ObjectExpression"]',
  message: 'Write a setup store: defineStore(\'name\', () => { ... }).'
}

function restrictElement([element, replacement]) {
  return { element, message: `Use ${replacement} from Nuxt UI instead of <${element}>.` }
}

function restrictStaticAttribute(key) {
  return { key, element: NUXT_UI_COMPONENT, message: STYLE_OVERRIDE }
}

function restrictBoundAttribute(argument) {
  return { argument, element: NUXT_UI_COMPONENT, message: STYLE_OVERRIDE }
}

export default withNuxt([
  {
    ignores: ['.design-lab/**', '.claude/skills/design-lab/**']
  },
  {
    plugins: {
      'better-tailwindcss': tailwindcss
    },
    settings: {
      'better-tailwindcss': {
        entryPoint: 'app/assets/css/main.css'
      }
    },
    rules: {
      ...tailwindcss.configs.recommended.rules,
      'better-tailwindcss/no-unknown-classes': ['error', { ignore: ['^dark$'] }]
    }
  },
  ...storybook.configs['flat/recommended'],
  {
    plugins: {
      'launch-kit': {
        rules: {
          'no-comments': noComments
        }
      }
    },
    rules: {
      'launch-kit/no-comments': 'error',
      'no-empty': ['error', { allowEmptyCatch: true }]
    }
  },
  {
    files: ['app/**/*.vue'],
    ignores: [INSPIRA_COMPONENTS],
    rules: {
      'vue/no-restricted-html-elements': ['error', ...NATIVE_ELEMENTS.map(restrictElement)],
      'vue/no-restricted-static-attribute': ['error', ...['class', 'style'].map(restrictStaticAttribute)],
      'vue/no-restricted-v-bind': ['error', ...['class', 'style', 'ui'].map(restrictBoundAttribute)]
    }
  },
  {
    files: ['app/**/*.vue'],
    ignores: ['app/components/**'],
    rules: {
      'no-restricted-syntax': ['error', ...STATE_RULES]
    }
  },
  {
    files: ['app/**/*.ts'],
    ignores: ['app/stores/**'],
    rules: {
      'no-restricted-syntax': ['error', ...STATE_RULES, MODULE_STATE_RULE]
    }
  },
  {
    files: ['app/components/**/*.vue'],
    ignores: [INSPIRA_COMPONENTS],
    rules: {
      'no-restricted-syntax': ['error', CUSTOM_COMPONENT_RULE, ...STATE_RULES]
    }
  },
  {
    files: [`${INSPIRA_COMPONENTS}/*.vue`],
    rules: {
      'no-restricted-syntax': ['error', ...STATE_RULES]
    }
  },
  {
    files: ['app/stores/**/*.ts'],
    rules: {
      'no-restricted-syntax': ['error', OPTIONS_STORE_RULE]
    }
  }
])
