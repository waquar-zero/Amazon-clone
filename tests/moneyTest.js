import {formatCurrency} from '../scripts/utils/money.js';

console.log('test suite: formatCurrency');

console.log('Converts cents to dollars');

if (formatCurrency(2095) === '20.95'){
    console.log('moneyTest passed');
}else{
    console.log('moneyTest failed');
}

console.log('wroks with 0')

if(formatCurrency(0) === '0.00') {
    console.log('moneyTest passed');
}else{
    console.log('moneyTest failed');
}

console.log('rounds correctly');

if(formatCurrency(2000.5)==='20.01'){
    console.log('moneyTest passed');
} else{
    console.log('moneyTest failed');    
}