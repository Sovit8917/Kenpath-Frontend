import { describe, expect, it } from 'vitest';
import { validateLogin, validateRegister } from './validation';

const valid = { name: 'Asha', email: 'asha@example.com', password: 'password1' };

describe('auth validation', () => {
  it('accepts valid input', () => {
    expect(validateRegister(valid)).toEqual({});
    expect(validateLogin(valid)).toEqual({});
  });

  it('reports every empty field', () => {
    expect(Object.keys(validateRegister({ name: ' ', email: '', password: '' }))).toEqual([
      'name',
      'email',
      'password',
    ]);
  });

  it('enforces the password limits in characters and bytes', () => {
    expect(validateRegister({ ...valid, password: 'short' }).password).toMatch(/at least 8/);
    expect(validateRegister({ ...valid, password: 'é'.repeat(37) }).password).toMatch(/too long/);
  });
});
