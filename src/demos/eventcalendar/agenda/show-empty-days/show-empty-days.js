import * as mobiscroll from '@mobiscroll/javascript';

export default {
  // eslint-disable-next-line es5/no-shorthand-properties
  init() {
    mobiscroll.setOptions({
      // locale,
      // theme
    });

    var agenda = mobiscroll.eventcalendar('#demo-show-empty-days', {
      view: {
        agenda: {
          type: 'month',
          showEmptyDays: true,
        },
      },
    });

    mobiscroll.getJson('https://node.mobiscroll.com/trial/events/?vers=5', function (events) {
      agenda.setEvents(events);
    });
  },
  // eslint-disable-next-line es5/no-template-literals
  markup: `
<div id="demo-show-empty-days"></div>
`,
};
