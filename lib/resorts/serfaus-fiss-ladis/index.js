// closureState: 0 - open, 2 - closed; combinedState is set outside of operating hours
export default function parse(lifts) {
  return lifts.reduce((ls, { name, closureState, combinedState }) => {
    if (name) {
      if (closureState === 2) {
        ls[name] = 'closed';
      } else if (combinedState?.operationalState) {
        ls[name] = 'scheduled';
      } else {
        ls[name] = 'open';
      }
    }
    return ls;
  }, {});
}
