import {Page} from 'playwright';
import { BasePage } from './BasePage';
import allLocators from '../locators/locators.json';


export class HomePage extends BasePage {

    private locators = allLocators.HomePage;
    constructor(page: Page) {
        super(page);
    }

    //private newCarsMenu = () => this.page.locator('//div[normalize-space()="NEW CARS"]');
    //private findNewCarsMenu = () => this.page.locator('//div[contains(text(),"Find New Cars")]');

    async navigateToHomePage() {
        await this.page.setViewportSize({ width: 1800, height: 1080 });
        await this.page.goto('/');
    }

    async findNewCars() {
        await this.waitForTimeout(2000);
        await this.hoverElement(this.locators.newCars);
        
        await this.clickElement(this.locators.findNewCars);
        //await this.waitForTimeout(2000);

    }

    async searchForCar(carName: string) {
        const searchBox = this.page.locator('input[placeholder="Search for cars, bikes, etc."]');
        await searchBox.fill(carName);
        await searchBox.press('Enter');
        await this.page.waitForTimeout(2000); // Wait for search results to load
    }

    async upcomingCars() {
        await this.page.locator('text=Upcoming Cars').click();
        await this.page.waitForTimeout(2000);
    }



}