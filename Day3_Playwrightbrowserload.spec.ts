import { chromium,webkit ,test} from "@playwright/test";
test('Launch browser using browser instance',async()=>
{
  const browser=await chromium.launch({headless:false,channel:'msedge'})
  const context=await browser.newContext();
  const page=await context.newPage();
  await page.goto(' https://www.redbus.in')
  const pageTitle=await page.title();
  console.log(pageTitle);
  const pageurl=page.url()
  console.log(pageurl);
//second instance
  const browser1=await webkit.launch({headless:false,channel:'webkit'})
  const context1=await browser1.newContext();
  const page1=await context1.newPage();
  await page1.goto('https://www.flipkart.com/')
  const pageTitle1=await page1.title();
  console.log(pageTitle1);
  const pageurl1=page.url()
  console.log(pageurl1);

})


