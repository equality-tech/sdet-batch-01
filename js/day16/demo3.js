console.log("program starred");

try {
    console.log("connected to the DB");
    console.log(eval("'2+2"));
    console.log("query the DB");
} catch (error) {
    console.log("DB error is handled");
} finally {
    console.log("close the DB connection");
}

console.log("program ended");