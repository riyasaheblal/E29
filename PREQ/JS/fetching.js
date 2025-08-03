//! fetching of data using fetch() and handling with then()
let fetchData=fetch("https://api.github.com/users")   //returns a promise
fetchData.then((response)=>{
console.log(response);
return response.json()   //converts object into json format

}).then((data)=>{
    console.log("final data",data);
})


//! fetching of data using fetch() and handling async & await
// async function getData() {
//     let response=await fetch("https://api.github.com/users")
//     console.log(response)
//     let finaldata=await response.json()
//     console.log(finaldata);
// }
// getData();