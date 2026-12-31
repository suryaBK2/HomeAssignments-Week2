
let browser="chrome"
function checkBrowserVersion(browsername)
{
  setTimeout(() => {
      browsername(browser)
  }, 2000);

}
function browserversion(b)
{
    console.log("Browser version using callback:",b);
    
}

checkBrowserVersion(browserversion)