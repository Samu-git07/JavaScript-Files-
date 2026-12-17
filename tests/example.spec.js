

const username = "Sam";
const password = "Test123";

if (username === "Sam" && password === "Test123") {
    console.log("Login successful");
} else {
    console.log("Invalid username or password");
}
await expect(page).toHaveScreenshot('landing.png');