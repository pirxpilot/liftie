import * as domutil from '../../tools/domutil.js';

export default {
  selector: '.wc-live--lifts .wc-live__item',
  parse(node) {
    const status = domutil.child(node, '0').attribs.class.match(/wc-live__status--(\w+)/);
    return {
      name: domutil.childText(node, '2/0'),
      status: status?.[1]
    };
  }
};
