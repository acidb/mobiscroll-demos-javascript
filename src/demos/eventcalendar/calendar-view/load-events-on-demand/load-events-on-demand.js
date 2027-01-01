import * as mobiscroll from '@mobiscroll/javascript';

export default {
  // eslint-disable-next-line es5/no-shorthand-properties
  init() {
    mobiscroll.eventcalendar('#demo', {
      // locale,
      // theme,
      // drag,
      view: {
        calendar: {
          labels: true,
        },
      },
      onPageLoading: function (event, inst) {
        var year = event.month.getFullYear();
        var month = event.month.getMonth();

        mobiscroll.getJson(
          'https://node.mobiscroll.com/trial/monthlyevents/?year=' + year + '&month=' + month + '&vers=5',
          function (data) {
            inst.setEvents(data);

            mobiscroll.toast({
              message: 'New events loaded',
            });
          },
        );
      },
    });
  },
  // eslint-disable-next-line es5/no-template-literals
  markup: `
<div id="demo"></div>
  `,
};
