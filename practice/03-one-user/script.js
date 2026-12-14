// Task 3: oneUser (Easy)
// Read fields of a nested object.
//
// - Fetch API + "/users/1".
// - Log the name, the email and the city. The city is inside the address object.
//
// Expected result:
// Leanne Graham
// Sincere@april.biz
// Gwenborough

const API = "https://jsonplaceholder.typicode.com";

// your code
// async function main() {
//     const response = await fetch(API +  "/users/1");
//     const post = await response.json();
    
//     // const user =  post.map((u)=> u.name + u.email );
//     console.log(post.name);
//     console.log(post.email);
//     console.log(post.addres.city);


    
// }
// main();
 fetch(API +  "/users/1").then((response)=> response.json())
 .then((u)=> console.log(u.name, u.email, u.address.city))