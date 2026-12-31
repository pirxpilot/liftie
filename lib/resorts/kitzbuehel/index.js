const states = { 1: 'open', 2: 'closed' };

export default function parse(data = {}) {
  const { facilities = [] } = data;
  return facilities.reduce((ls, { title, status }) => {
    ls[title] = states[status] ?? 'scheduled';
    return ls;
  }, {});
}
