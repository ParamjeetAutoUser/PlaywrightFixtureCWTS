import {test, expect} from '../utils/test-base';

test('Search for T-shirts and verify result', async ({ pages }) => {
  // Step 1: Navigate to the site
  await pages.homePageAutomation.navigate();

  // Step 2: Search for 'T-shirts'
  await pages.homePageAutomation.searchForItem('T-shirts');

  // Step 3: Verify "Faded Short Sleeve T-shirts" is in the list
  const productVisible = await pages.searchResultsPage.isProductVisible('Faded Short Sleeve T-shirts');
  expect(productVisible).toBe(true);
});
