/* eslint-env jest */

import stylelint from 'stylelint'

import cssRules from '../css.js'
import scssRules from '../scss.js'

describe.each([
  ['CSS', cssRules],
  ['SCSS', scssRules]
])('%s value-keyword-case', (name, config) => {
  it('preserves currentColor and currentcolor when fixing other keywords', async () => {
    const code = '.icon {\n  color: currentColor;\n  fill: currentcolor;\n  display: BLOCK;\n}\n'
    const result = await stylelint.lint({ config, code, fix: true })

    expect(result.code).toBe(code.replace('BLOCK', 'block'))
  })
})
