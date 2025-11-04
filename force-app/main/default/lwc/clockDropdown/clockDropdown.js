import { LightningElement,api } from 'lwc';

export default class ClockDropdown extends LightningElement {
    @api label='';
    @api options=[];
    @api uniqueId='';
  
    changeHandler(event){
        //console.log('label',this.label);
       // console.log('event.target.value',event.target.value);
        this.callParent(event.target.value);
        
      }

      callParent(value){
         const selectedEvent =new CustomEvent('optionhandler',{detail: 
            {
                label:this.label,
                value:value
            }
         });  
        this.dispatchEvent(selectedEvent);
      }
      @api
      reset(value){
        this.template.querySelector('select').value=value;
        this.callParent(value);
      }
}
