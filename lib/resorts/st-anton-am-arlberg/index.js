import { parseHtml } from '../../lifts/parser.js';
import * as domutil from '../../tools/domutil.js';

const selector = '.facilities-map-table__table tbody tr';
const descriptor = {
  name: '0/0',
  status: node => {
    const state = domutil.child(node, '1/0');
    return state && domutil.allText(state).trim();
  }
};

// the endpoint returns the whole table (all regions' lifts) as HTML inside JSON
export default function parse(body, fn) {
  parseHtml(body?.html ?? '', dom => domutil.collect(dom, selector, descriptor), fn);
}
