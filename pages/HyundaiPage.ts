import {Page} from 'playwright';
import { BasePage } from './BasePage';
import allLocators from '../locators/locators.json';


export class HyundaiPage extends BasePage {

    //private locators = allLocators.HyundaiPage;
    constructor(page: Page) {
        super(page);
    }
}    