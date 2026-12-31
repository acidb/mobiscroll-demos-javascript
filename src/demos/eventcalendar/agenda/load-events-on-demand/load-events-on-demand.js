import * as mobiscroll from '@mobiscroll/javascript';

export default {
  // eslint-disable-next-line es5/no-shorthand-properties
  init() {
    mobiscroll.setOptions({
      // locale,
      // theme
    });

    var lastRequest = 0;

    mobiscroll.eventcalendar('#demo-on-demand-api', {
      view: { agenda: { type: 'month' } },
      onPageLoading: function (event, inst) {
        var request = ++lastRequest;
        var year = event.firstDay.getFullYear();
        var month = event.firstDay.getMonth();

        mobiscroll.getJson(
          'https://node.mobiscroll.com/trial/monthlyevents/?year=' + year + '&month=' + month + '&vers=5',
          function (events) {
            // Skip outdated answers: only the last request counts
            if (request !== lastRequest) {
              return;
            }

            inst.setEvents(events);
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
<div id="demo-on-demand-api"></div>
  `,
};
