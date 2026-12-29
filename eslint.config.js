import pluginVue from 'eslint-plugin-vue'

const production = process.env.NODE_ENV === 'production'

export default [
  { ignores: ['.nuxt/', '.output/', 'dist/', 'node_modules/'] },
  ...pluginVue.configs['flat/recommended'],
  {
    files: ['**/*.js', '**/*.vue'],
    rules: {
      'no-console': production ? 'error' : 'off',
      'no-debugger': production ? 'error' : 'off'
    }
  },
  {
    files: ['pages/**/*.vue', 'layouts/**/*.vue'],
    rules: {
      'vue/multi-word-component-names': 'off'
    }
  }
]
