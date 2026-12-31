import * as mobiscroll from '@mobiscroll/javascript';

export default {
  // eslint-disable-next-line es5/no-shorthand-properties
  init() {
    var lastRequest = 0;

    mobiscroll.eventcalendar('#demo', {
      // locale,
      // theme,
      // drag,
      view: {
        scheduler: { type: 'day' },
      },
      onPageLoading: function (event, inst) {
        var request = ++lastRequest;
        var year = event.firstDay.getFullYear();
        var month = event.firstDay.getMonth();
        var day = event.firstDay.getDate();

        mobiscroll.getJson(
          'https://node.mobiscroll.com/trial/weeklyevents/?year=' + year + '&month=' + month + '&day=' + day,
          function (data) {
            // Skip outdated answers: only the last request counts
            if (request !== lastRequest) {
              return;
            }

            var events = [];

            for (var i = 0; i < data.length; i++) {
              events.push({
                start: data[i].start,
                end: data[i].end || '',
                allDay: data[i].allDay,
                title: data[i].title,
                color: data[i].color,
              });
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
<div id="demo"></div>
  `,
};
