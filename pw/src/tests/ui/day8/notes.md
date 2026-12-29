## timeouts
* timeout: 5 * 60 * 1000  => how much time a test should, if it exceeds it fails. default time is 30sec
* globalTimeout: 5000 * 60 * 1000 => how much an entire test suit should take. default no time. means all tests should finish within this time.
* actiontimeout: click, wait, etc Default timeout for each Playwright action in milliseconds, defaults to 0 (no timeout).
* expect with timeout: this is for web 1st assertions, default 5 sec, if we specify this in config file then it will wait until that time
* navigationTimeout: for the navigational timeouts.  Defaults to 0 (no timeout).

* hooks timeout
* fixtures timeout

* any html ele, it is attached to DOM then we can see in on page based on css
* any html ele, we deattached from DOM 
* attached dettached visible hidden
