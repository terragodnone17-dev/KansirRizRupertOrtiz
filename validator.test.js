import { test } from 'node:test';
import assert from 'node:assert/strict';
import { cases } from './cases.js';
import { validate } from './validator.js';

for (const { source, valid, position } of cases) {
  test(JSON.stringify(source).slice(0, 70), () => {
    const result = validate(source);
    assert.equal(result.valid, valid);
    assert.equal(result.position, position);
  });
}

test('scanner preserves original character positions and emits EOF', () => {
  assert.deepEqual(validate('  12.3 +\n 4').tokens.map(({ value, position }) => [value, position]), [
    ['12.3', 3], ['+', 8], ['4', 11], ['', 12],
  ]);
});
