export default {
  selector: '.facilities-accordion-item__header > .facilities-accordion-grid',
  parse: {
    name: 2,
    status: {
      child: '0/0',
      attribute: 'class',
      regex: /status-icon--(\w+)/
    }
  }
};
