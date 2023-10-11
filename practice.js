// fibinochi numebrs: 0, 1,1,2,3,5,8

function fibinotchi(n){
  var result;
  if(n=0){
  result=0;
}
  else if (n=1){
  result=[0,1]; }
else {
for (n>2;n<result.length;n++){
  result=result[n-2]+result[n-1];
}
}

console.log(result);

}

fibinotchi(10);

 
