import pluginVue from 'eslint-plugin-vue'

export default [
  { ignores: ['dist/**', 'node_modules/**'] },
  ...pluginVue.configs['flat/essential'],
  {
    rules: {
      'no-unused-vars': 'error',
      eqeqeq: 'error',
    },
  },
]
