import {Page} from 'playwright';
import { BasePage } from './BasePage';
import allLocators from '../locators/locators.json';


export class HondaPage extends BasePage {

    //private locators = allLocators.HondaPage;
    constructor(page: Page) {
        super(page);
    }
}    