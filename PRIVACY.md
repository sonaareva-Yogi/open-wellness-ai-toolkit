# Privacy and data handling

This version runs in the browser. Form values and computed results exist in the current page's memory/DOM. No health information is requested beyond the anonymous inputs necessary for the tools. There are no names, contacts, precise dates, accounts, cookies, local storage, remote scripts, analytics, APIs or databases.

The page implements a Content Security Policy blocking network connections, form submissions and third-party resources. Script and stylesheet files load from the same location as the page. The CDC link is an optional external navigation; it does not contain form data.

The Clear all answers button resets every form and result. Closing or refreshing the page normally removes entered information, but browser session restoration, screenshots, extensions, device monitoring, or autofill can retain data outside the app's control. Use a trusted device and private browsing if appropriate.

If hosted online, the hosting provider may log ordinary page requests (such as IP address and browser information) according to its own privacy policy. The app doesn't send health answers in these requests.

Never upload real patient information to the repository, issue tracker, tests, screenshots or pull requests. Example data must be synthetic. Any future persistence, analytics or AI-model integration must undergo privacy and security review and require appropriate user disclosure and consent. This design is not a claim of legal or regulatory compliance.
