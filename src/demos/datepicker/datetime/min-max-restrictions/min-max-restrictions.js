import * as mobiscroll from '@mobiscroll/javascript';
import { dyndatetime } from '../../../../dyndatetime';

export default {
  // eslint-disable-next-line es5/no-shorthand-properties
  init() {
    mobiscroll.setOptions({
      // locale,
      // theme
    });

    mobiscroll.datepicker('#demo-date', {
      controls: ['date'],
      display: 'inline',
      min: dyndatetime('y,m,d-2'),
      max: dyndatetime('y,m,d+14'),
    });

    mobiscroll.datepicker('#demo-time', {
      controls: ['time'],
      display: 'inline',
      min: '10:30',
      max: '19:30',
    });

    mobiscroll.datepicker('#demo-timegrid', {
      controls: ['timegrid'],
      display: 'inline',
      min: '10:30',
      max: '19:30',
    });

    mobiscroll.datepicker('#demo-datetime', {
      controls: ['datetime'],
      display: 'inline',
      min: dyndatetime('y,m,d-2,12'),
      max: dyndatetime('y,m,d+14,12'),
    });
  },
  // eslint-disable-next-line es5/no-template-literals
  markup: `
<div id="demo-date"></div>
<div id="demo-time"></div>
<div id="demo-timegrid"></div>
<div id="demo-datetime"></div>
  `,
};
