import select from '../../select.js';
import coerce from '../../tools/coerce.js';

export default function parse(dom) {
  const [node] = select(dom, 'section.live-infos[data-data]');
  if (!node) {
    return {};
  }
  const { items = [] } = JSON.parse(node.attribs['data-data']);
  const lifts = items.find(({ detail }) => detail?.type === 'lifts');
  const groups = Object.values(lifts?.detail.data.groups ?? {});
  return groups
    .flatMap(({ items }) => items)
    .reduce((ls, { title, state }) => {
      ls[title] = coerce(state);
      return ls;
    }, {});
}
