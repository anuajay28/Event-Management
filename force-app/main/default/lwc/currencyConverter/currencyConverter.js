import { LightningElement } from 'lwc';
import {countryCodeList} from 'c/countryCodeList';
import currencyConverterAssets from '@salesforce/resourceUrl/currencyConverterAssets';

export default class CurrencyConverter extends LightningElement {
currencyImage=currencyConverterAssets+'/currencyConverterAssets/currency.svg'
countryList=countryCodeList;
amount='';
countryFrom="USD";
countryTo="AUD";
result;
error;

 handleChange(event){
  const {name,value} =event.target;
  console.log('name',name);
  console.log('value',value);
 this[name]=value;
 this.result='';
 this.error='';
 }
 submitHandler(event){
    event.preventDefault();
    this.convert();
 }

 async convert(){
    const API_KEY = 'e538800c55825ab294e83730';
    const API_URL = `https://v6.exchangerate-api.com/v6/${API_KEY}/pair/${this.countryFrom}/${this.countryTo}`
    try{
      const data =  await fetch(API_URL);
      const jsonData = await data.json();
      console.log('jsonData',jsonData);
      this.result= (Number(this.amount) * jsonData.conversion_rate).toFixed(2);
      console.log('amountresult',this.amount);
      console.log('result',this.result);
    }
    catch{
      console.log('error');
      this.error="an error occured";
    }
 }
}