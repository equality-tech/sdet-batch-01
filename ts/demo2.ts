export function executeTest(name:string, test: () => void){
    console.log('starting the test ' + name);
    console.log("browser launched");    
    test();
    console.log('completed the test ' + name);
    console.log("browser closed");    
}