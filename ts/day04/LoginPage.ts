import { BasePage, func1, val} from "./BasePage";
//import * as SomeFile from "./BasePage";

import Util from "./BasePage";

class LoginPage extends BasePage {
    constructor() {
        super();
        console.log(" login page");
    }
}

func1();

console.log(val);