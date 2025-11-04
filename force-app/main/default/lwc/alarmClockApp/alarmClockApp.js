import { LightningElement } from 'lwc';
import AlarmClockAssets from '@salesforce/resourceUrl/AlarmClockAssets';
export default class AlarmClockApp extends LightningElement {
    clockImage= AlarmClockAssets+'/AlarmClockAssets/clock.png';
    ringtone= new  Audio (AlarmClockAssets+'/AlarmClockAssets/Clocksound.mp3');
    currentTime='';
    hours=[];
    minutes=[];
    meridiems=['AM','PM'];
    hourSelected;
    minuteSelected;
    meridiemSelected;
    alarmtime;
    isAlarmSet=false;
    alarmTriggered=false;
     
    get isFieldNotSelected(){
        return !(this.hourSelected && this.minuteSelected && this.meridiemSelected);
    }
    get shakeImage(){
        return this.alarmTriggered ? 'shake' : '';
        }
    connectedCallback(){
        this.createHoursOption();
        this.createMinutessOption();
        this.currentTimmeHandler();
    }
    currentTimmeHandler(){
        
    setInterval(() => {
      let dateTime = new Date();
      let hour = dateTime.getHours();
      let min = dateTime.getMinutes();
      let sec = dateTime.getSeconds();
      let ampm = "AM";
  
      if (hour === 0) {
        hour = 12;
        ampm = "AM";
      } else if (hour === 12) {
        ampm = "PM";
      } else if (hour >= 12) {
        hour = hour - 12;
        ampm = "PM";
      }
  
      hour = hour < 10 ? "0" + hour : hour;
      min = min < 10 ? "0" + min : min;
      sec = sec < 10 ? "0" + sec : sec;
  
      this.currentTime = `${hour}:${min}:${sec} ${ampm}`;
      if(this.alarmtime===`${hour}:${min} ${ampm}`){
        console.log('alarm triggered');
        this.alarmTriggered=true;
        this.ringtone.play();
        this.ringtone.loop=true;
      }
  
        }, 1000);
        
    
  }
  createHoursOption(){
    for(let i=1; i<=12; i++){
        let val= i<10 ? "0"+i : i;
        this.hours.push(val);
    }
  }
   createMinutessOption(){
    for(let i=0; i<=59; i++){
        let val= i<10 ? "0"+i  : i;
        this.minutes.push(val);
    }
  }
  optionhandler(event){
    const{label,value}= event.detail;
    if(label==="Hour(s)"){
        this.hourSelected=value;
    }
    else if(label==="Minute(s)"){
        this.minuteSelected=value;
    }
    else if (label==="AM/PM"){
        this.meridiemSelected=value;
    }
    else{

    }
    console.log(this.hourSelected, this.minuteSelected, this.meridiemSelected);
  }
  setAlarmHandler(){
    this.alarmtime= `${this.hourSelected}:${this.minuteSelected} ${this.meridiemSelected}`;
   // console.log('alarmset:',this.alarmtime);
    this.isAlarmSet=true;
  }
  clearAlarmHandler(){
    this.isAlarmSet=false;
    this.alarmtime='';
    this.alarmTriggered=false;
    this.ringtone.pause();
    const element =this.template.querySelectorAll('c-clock-dropdown');
    Array.from(element).forEach((element)=>{
        element.reset('');
    });
  }
}