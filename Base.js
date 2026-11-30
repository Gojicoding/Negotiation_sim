
import{openingPitch, ownerDialogue} from './dialogue.js';
import{} from './stats&states';
import{} from './';

let LBOwner = document.getElementById('LabelOwner');
var ComplianceLVL = 0;

let Lev = document.getElementById('Leverage');
let CFree = document.getElementById('Freedom');
let Rylty = document.getElementById('Royalty');
let Cash = document.getElementById('Cash');


let roundTick = 0;
setInterval( () => {

if(roundTick <= 0){
 console.log('Round 1 has not started.');

}else if(roundTick = 1 ){

 console.log('Round 1 started.');
}else if(roundTick = 2 ){
 console.log('Round 2 started.');
}else if(roundTick = 3 ){
 console.log('Round 3 started.');
}else if(roundTick = 4 ){
 console.log('Round 4 started.');
}

roundTick +=1;
console.log(roundTick);


 ; }, 1200);
