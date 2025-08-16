import {Page} from 'playwright';
import { BasePage } from './BasePage';
import allLocators from '../locators/locators.json';


export class BMWPage extends BasePage {

    //private locators = allLocators.BMWPage;
    constructor(page: Page) {
        super(page);
    }
}    