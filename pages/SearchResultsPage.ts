import { Page } from '@playwright/test';
import { BasePage } from './BasePage';
import allLocators from '../locators/locators.json';

export class SearchResultsPage extends BasePage {

  private locators = allLocators.SearchResultsPage;
  constructor(page: Page) {
     super(page);
  }

  async isProductVisible(productName: string) {
    return this.page.locator('.product_list .product-name', { hasText: productName }).isVisible();
  }
}