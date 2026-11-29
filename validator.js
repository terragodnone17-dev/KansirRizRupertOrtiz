export function validate(source) {
  const tokens = [];
  let index = 0;
  let cursor = 0;
  const digit = (value) => value >= '0' && value <= '9';

  function fail(message, position) {
    throw Object.assign(new SyntaxError(message), { position });
  }

  function scan() {
    while (index < source.length && /\s/u.test(source[index])) index++;
    const start = index;
    const position = start + 1;
    if (start === source.length) return { type: 'EOF', value: '', position };
    const char = source[index++];
    if ('+-*/()'.includes(char)) return { type: char, value: char, position };
    if (!digit(char)) fail('Unsupported character ' + JSON.stringify(char) + '.', position);
    while (digit(source[index])) index++;
    if (source[index] === '.') {
      index++;
      if (!digit(source[index])) fail('Expected a digit after the decimal point.', index + 1);
      while (digit(source[index])) index++;
    }
    return { type: 'NUMBER', value: source.slice(start, index), position };
  }

  // Scan each token on demand and reuse it for one-token lookahead.
  function peek() {
    return tokens[cursor] ?? (tokens[cursor] = scan());
  }

  function parse() {
    expr();
    const token = peek();
    if (token.type !== 'EOF') {
      fail(token.type === ')' ? 'Unmatched closing parenthesis.' : 'Expected an operator between operands.', token.position);
    }
  }

  function expr() {
    term();
    while (peek().type === '+' || peek().type === '-') {
      cursor++;
      term();
    }
  }

  function term() {
    factor();
    while (peek().type === '*' || peek().type === '/') {
      cursor++;
      factor();
    }
  }

  function factor() {
    const token = peek();
    if (token.type === 'NUMBER') {
      cursor++;
      return;
    }
    if (token.type === '(') {
      cursor++;
      expr();
      const closing = peek();
      if (closing.type !== ')') fail('Expected a closing parenthesis.', closing.position);
      cursor++;
      return;
    }
    fail("Expected a number or '('.", token.position);
  }

  try {
    parse();
    return { valid: true, tokens };
  } catch (error) {
    if (error instanceof RangeError) {
      return { valid: null, message: 'Parenthesis nesting exceeded the JavaScript call stack limit.', position: tokens.at(-1)?.position, tokens };
    }
    if (!(error instanceof SyntaxError)) throw error;
    return { valid: false, message: error.message, position: error.position, tokens };
  }
}
