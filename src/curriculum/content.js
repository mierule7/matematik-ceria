// Shared Malaysian context used inside word problems. Add freely.
import { P } from '../lib/helpers.js';
export const CONTENT = {
  names: ['Aiman', 'Siti', 'Mei Ling', 'Kumar', 'Adam', 'Nurul', 'Wei Jie', 'Priya'],
  food: ['nasi lemak', 'teh tarik', 'roti canai', 'kuih lapis'],
  sweets: ['kuih seri muka', 'pau', 'biskut'],
};
export const nm = () => P(CONTENT.names);
