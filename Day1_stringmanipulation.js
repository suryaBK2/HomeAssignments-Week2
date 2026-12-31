function stringfunction()
{
  let example1="Hello World"
  let exarray=example1.split(" ");
  console.log(exarray);
    let lastword=exarray[exarray.length-1];
   console.log("The last word is :",lastword," and length of the last word is :",lastword.length);
   //Example 2
   let example2 =" fly me to the moon "  
   let exarray2=example2.trim().split(" ");
   console.log(exarray2);
   let lastword2=exarray2[exarray2.length-1]
   console.log("The last word is :",lastword2," and length of the last word is :",lastword2.length);
   
}

stringfunction()
//example 3 anagram
function isanagrams(str1,str2)
{
  let string1=str1.trim().toLowerCase().split('');
  console.log(string1)
  let sort1=string1.sort().join('')
  console.log(sort1);
  let string2=str2.trim().toLowerCase().split('');
  console.log(string2)
  let sort2=string2.sort().join('')
  console.log(sort2);
  //console.log(sort1.isanagrams(sort1,sort2));
  if(sort1===sort2)
  {
   
    console.log("The given strings are anagram , given words are",str1,"And" ,str2);
    
  }
  else{
   
    console.log("The give strings are not anagram ,given words are",str1,"And" ,str2);
   
  }
}



isanagrams('Listen ','silent')
isanagrams('hello','world')