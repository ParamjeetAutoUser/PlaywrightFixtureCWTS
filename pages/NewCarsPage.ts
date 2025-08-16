import {Page} from 'playwright';
import { BasePage } from './BasePage';
import allLocators from '../locators/locators.json';

export class NewCarsPage extends BasePage {

    private locators = allLocators.NewCarsPage;
    
    constructor(page: Page) {
        super(page);
    }

    async getHeaderText(): Promise<string> {
        return (this.getText(this.locators.newCarsHeading));
    }
    
    async gotoBMWCarsPage() {
        await this.clickElement(this.locators.bmwCar);
        await this.waitForTimeout(2000); // Wait for the page to load
    }

    async gotoHyundaiCarsPage() {
        
        await this.clickElement(this.locators.hyundaiCar);
        await this.waitForTimeout(2000); // Wait for the page to load
    }

    async gotoToyotaCarsPage() {
        await this.clickElement(this.locators.toyotaCar);
        await this.waitForTimeout(2000); // Wait for the page to load
    }

    async gotoHondaCarsPage() {
        await this.clickElement(this.locators.hondaCar);
        await this.waitForTimeout(2000); // Wait for the page to load
    }

}
