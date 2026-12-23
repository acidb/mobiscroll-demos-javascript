import * as mobiscroll from '@mobiscroll/javascript';

export default {
  // eslint-disable-next-line es5/no-shorthand-properties
  init() {
    mobiscroll.setOptions({
      // locale,
      // theme
    });

    mobiscroll.datepicker('#demo-external-input', {
      controls: ['calendar'],
      select: 'range',
      display: 'anchored',
    });

    mobiscroll.datepicker('#demo-one-input', {
      controls: ['calendar'],
      select: 'range',
      display: 'anchored',
    });

    mobiscroll.datepicker('#demo-start-end', {
      controls: ['calendar'],
      select: 'range',
      display: 'anchored',
      startInput: '#demo-init-start',
      endInput: '#demo-init-end',
    });

    var inlinePicker = mobiscroll.datepicker('#demo-init-inline', {
      controls: ['calendar'],
      select: 'range',
      display: 'inline',
      inlineStyle: 'outline',
    });

    document.querySelectorAll('.demo-picker-style').forEach(function (elm) {
      elm.addEventListener('change', function (ev) {
        var pickerStyle = ev.target.value;
        var inputStyle = pickerStyle === 'standard' ? 'underline' : pickerStyle;
        // The form control instances of the inputs, not the datepickers initialized on them
        ['demo-one-input', 'demo-init-start', 'demo-init-end'].forEach(function (id) {
          mobiscroll.getInst(document.getElementById(id), true).setOptions({ inputStyle: inputStyle });
        });
        inlinePicker.setOptions({ inlineStyle: pickerStyle });
      });
    });
  },
  // eslint-disable-next-line es5/no-template-literals
  markup: `
<div class="mbsc-padding">
    <label>
        External input
        <input id="demo-external-input" placeholder="Please select..." />
    </label>
</div>
<div mbsc-segmented-group>
    <label>
        Standard
        <input mbsc-segmented type="radio" name="demo-picker-style" value="standard" class="demo-picker-style" />
    </label>
    <label>
        Outline
        <input mbsc-segmented type="radio" name="demo-picker-style" value="outline" class="demo-picker-style" checked />
    </label>
    <label>
        Box
        <input mbsc-segmented type="radio" name="demo-picker-style" value="box" class="demo-picker-style" />
    </label>
</div>
<div>
    <label>
        Range
        <input id="demo-one-input" mbsc-input data-input-style="outline" data-label-style="stacked" placeholder="Please select..." />
    </label>
    <div id="demo-start-end"></div>
    <div class="mbsc-grid mbsc-no-padding">
        <div class="mbsc-row">
            <div class="mbsc-col-6">
                <label>
                    Start
                    <input id="demo-init-start" mbsc-input data-input-style="outline" data-label-style="stacked" placeholder="Please select..." />
                </label>
            </div>
            <div class="mbsc-col-6">
                <label>
                    End
                    <input id="demo-init-end" mbsc-input data-input-style="outline" data-label-style="stacked" placeholder="Please select..." />
                </label>
            </div>
        </div>
    </div>
    <div id="demo-init-inline"></div>
</div>
  `,
};
