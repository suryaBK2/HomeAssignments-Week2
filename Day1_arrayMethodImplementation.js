function arrayMethods()
{
    let course=[1,"java",2,"selenium",3,"javascript"]
    console.log("Original Array:",course);
    course.push(4,"Playwright"); // Push to Add elements to end of the array
    console.log("Added new elements to the array:",course);
    course.pop(); // pop used to remove the last element from the array
    console.log("Deleted the last element of the array: ",course);
    course.unshift(0,"c++"); // unshift used to add element to
    //  the start of the array and return the current size of array
    console.log("Add new element to the started of the array",course)
    course.shift();
    console.log("Delete element from start of the array",course);
    console.log("Search the element from the array:",course.includes("javascript",2));
    console.log("Find the index of the element:",course.indexOf(3,2));
    console.log("join the array as string and use the given delimiter",course.join("--"));
    console.log("Reverse the array:",course.reverse());
    console.log("Sort the array:",course.sort());
    
}
arrayMethods();