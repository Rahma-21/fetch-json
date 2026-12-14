// Task 1: userEmails (Easy)
// Make a list of emails from the users.
//
// - Fetch API + "/users".
// - Log the number of users.
// - Use map to get the emails and slice(0, 3) to take the first three. Log them as one text with join(", ").
//
// Expected result:
// 10
// Sincere@april.biz, Shanna@melissa.tv, Nathan@yesenia.net

const API = "https://jsonplaceholder.typicode.com";

// your code
async function main() {
    const response = await fetch(API + "/users");
    const user = await response.json();

    console.log(user.length);

    const emails = user.map((e)=> e.email).slice(0,3);
    console.log(emails.join(", "));
}
main();

