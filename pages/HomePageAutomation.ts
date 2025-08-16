import { Page } from '@playwright/test';
import { BasePage } from './BasePage';

export class HomePageAutomation extends BasePage {
 
  constructor(page: Page) {
    super(page);
  }
  
  async navigate() {
    await this.page.goto('http://www.automationpractice.pl/index.php');
  }

  async searchForItem(item: string) {
    await this.page.fill('input[name="search_query"]', item);
    await this.page.click('button[name="submit_search"]');
  }
}

