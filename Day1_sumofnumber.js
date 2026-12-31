function sumofnumbers()
{
    let numbers=[23,45,12,67,12]
    let sumofno=0;
    for (let i=0;i<=numbers.length-1;i++)
    {
    
      sumofno+=numbers[i]; 
      
    }
    console.log("Sum of the numbers",sumofno);
}
sumofnumbers();