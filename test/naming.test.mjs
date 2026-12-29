/* eslint-env jest */

import stylelint from 'stylelint'

import css from '../css.js'
import scss from '../scss.js'

async function lintRules (config, code) {
  const { results: [result] } = await stylelint.lint({ config, code })
  expect(result.parseErrors).toEqual([])
  expect(result.invalidOptionWarnings).toEqual([])
  return result.warnings.map(warning => warning.rule).sort()
}

describe.each([
  ['CSS', css, 'selector-class-pattern'],
  ['SCSS', scss, 'scss/selector-class-pattern']
])('%s selector names', (language, config, classRule) => {
  it.each([
    ['.govuk-button__icon--2', []],
    ['.govuk-\\!margin-top-0', []],
    ['.buttonIcon', [classRule]],
    ['._button', [classRule]],
    // IDs are disallowed independently of whether their names are valid.
    ['#section-2', ['selector-max-id']],
    ['#section_name', ['selector-id-pattern', 'selector-max-id']]
  ])('checks %s', async (selector, expected) => {
    const rules = await lintRules(config, `${selector} {\n  display: block;\n}\n`)
    expect(rules).toEqual(expected)
  })
})

describe('SCSS names', () => {
  it.each([
    ['at-function-pattern', '@function _size-2() {\n  @return 0;\n}', '@function size_two() {\n  @return 0;\n}'],
    ['at-mixin-pattern', '@mixin _size-2 {\n  display: block;\n}', '@mixin size_two {\n  display: block;\n}'],
    ['dollar-variable-pattern', '$_size-2: 1;', '$size_two: 1;'],
    ['percent-placeholder-pattern', '%size-2 {\n  display: block;\n}', '%_size-2 {\n  display: block;\n}']
  ])('checks scss/%s', async (rule, valid, invalid) => {
    expect(await lintRules(scss, valid + '\n')).toEqual([])
    expect(await lintRules(scss, invalid + '\n')).toEqual([`scss/${rule}`])
  })
})
