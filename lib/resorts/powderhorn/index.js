export default {
  selector: '.pgri-clist--lifts .pgri-clist__row',
  parse: {
    name: '0',
    status: {
      child: '1',
      attribute: 'class',
      regex: /pill--(\w+)/
    }
  }
};
