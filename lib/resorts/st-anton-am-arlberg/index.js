import { parseHtml } from '../../lifts/parser.js';
import { collect } from '../../tools/domutil.js';

const selector = '.facilities-map-table__table tbody tr';
const descriptor = {
  name: '0/0',
  status: '1/0/1'
};

// the endpoint returns the whole table (all regions' lifts) as HTML inside JSON
export default function parse(body, fn) {
  parseHtml(body?.html ?? '', dom => collect(dom, selector, descriptor), fn);
}
