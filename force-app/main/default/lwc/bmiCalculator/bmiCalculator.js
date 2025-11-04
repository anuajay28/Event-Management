import { LightningElement } from 'lwc';

export default class BmiCalculator extends LightningElement {
    height='';
    weight='';
    bmivalue='';
    result='';

    handlechange(event){
        const{name, value}=event.target;
        if(name=='height'){
           this.height=value;
        }
        if(name==='weight'){
          this.weight=value;
        }
    }
    handlesubmit(event){
        event.preventDefault();
        console.log("height", this.height);
        console.log("weight", this.weight);
        this.calculate();
    }

    calculate(){
        let height= Number(this.height)/100;
        let bmi=Number(this.weight)/(height*height);
        
        this.bmivalue=Number(bmi.toFixed(2));
        
        if(this.bmivalue<18.5){
            this.result='Underweight';
        }
        else if(this.bmivalue>=18.5 && this.bmivalue<=24.9){
            this.result='Healthy';
        }
        else if(this.bmivalue>=25 && this.bmivalue<=29.9){
            this.result='Overweight';
        }
        else{
            this.result='Obese';
        }

        console.log("bmi: ", bmi);
        console.log("result: ", this.result);
    }
    recalculate(){
        this.height='';
        this.weight='';
        this.bmivalue='';
        this.result='';
    }
}