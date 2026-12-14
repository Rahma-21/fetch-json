// Task 2: todosDone (Easy)
// Count how many todos of a user are done.
//
// - Fetch API + "/todos?userId=1".
// - Use filter to find the todos with completed equal to true.
// - Log "Done: " and the number of done todos, " of " and the total number of todos.
//
// Expected result:
// Done: 11 of 20

// const { use } = require("react");

const API = "https://jsonplaceholder.typicode.com";

// your code
async function main() {
    const re = await fetch( API + "/todos?userId=1");
    const user = await re.json();
    const todos = user.filter((to)=> to.completed === true);
    console.log("Done: " + todos.length + " of  " + user.length);
    
}
main();