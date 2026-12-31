let num=[56,78,90,76,43,56]
 
function duplicateArray()
{
    for(let i=0;i< num.length;i++)
    {
        for(let j=i+1;j< num.length;j++)  
        {
            if(num[i]===num[j])
            {
            console.log(num[i]);
            }
            
        }
    }   
}
duplicateArray();