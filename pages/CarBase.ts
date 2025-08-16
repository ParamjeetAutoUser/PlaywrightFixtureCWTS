import {Page} from 'playwright';
import { BasePage } from './BasePage';
import allLocators from '../locators/locators.json';

export class CarBase extends BasePage {
    private locators = allLocators.CarBase;
    constructor(page: Page) {
        super(page);
    }

    async getCarTitle() : Promise<string | null> {
        return await this.getText(this.locators.carTitle);
    }

    async getCarNameAndPrice() {
        const carName = this.page.locator(this.locators.carName);
        const carPrice = this.page.locator(this.locators.carPrice);

        const carCount = await carPrice.count();
        const cars: {name: string , price: string}[]= [];

        for (let i = 0; i < carCount; i++) {
            const cname = await carName.nth(i).textContent();    
            const cprice = await carPrice.nth(i).textContent();
            console.log(`Car Name: ${cname}, Car Price: ${cprice}`);
            cars.push({ name: cname ?? '', price: cprice ?? '' });
        }
        
    }   
}   

