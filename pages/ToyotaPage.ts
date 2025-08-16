import {Page} from 'playwright';
import { BasePage } from './BasePage';
import allLocators from '../locators/locators.json';


export class ToyotaPage extends BasePage {

    //private locators = allLocators.ToyotaPage;
    constructor(page: Page) {
        super(page);
    }
}
  