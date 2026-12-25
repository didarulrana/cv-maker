import { Children } from 'react';
import { arrange } from '../core/layout.js';

// One column of a template. Children with a `sid` follow the user's section order.
export default function Arrange({ order = [], children }) {
  return arrange(Children.toArray(children), order, (child) => child.props?.sid);
}
