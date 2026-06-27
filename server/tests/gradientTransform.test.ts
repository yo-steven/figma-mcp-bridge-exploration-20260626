import { describe, it, expect } from 'vitest';
import { validateRpc } from '../src/schema';

describe('gradientTransform flattening', () => {
  it('should accept a flat 6-element array after leader sanitization', () => {
    const params = {
      nodeId: '1234:567',
      gradientStops: [{ position: 0, hex: '#FF0000' }, { position: 1, hex: '#0000FF' }],
      gradientTransform: [1, 0, 0, 0, 1, 0],
    };
    const error = validateRpc('set_gradient_fill', undefined, params);
    expect(error).toBeNull();
  });

  it('should reject a 2x3 nested array (tuple-style) as invalid after leader sanitization', () => {
    // The leader will have flattened it before validation, but if not, it should fail
    const params = {
      nodeId: '1234:567',
      gradientStops: [{ position: 0, hex: '#FF0000' }, { position: 1, hex: '#0000FF' }],
      gradientTransform: [[1, 0, 0], [0, 1, 0]],
    };
    const error = validateRpc('set_gradient_fill', undefined, params);
    expect(error).not.toBeNull();
    expect(error).toContain('items'); // tuple-style items error
  });
});
