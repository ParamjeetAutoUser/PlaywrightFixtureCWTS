//import {test, expect} from '@playwright/test';
//import {HomePage} from '../pages/HomePage';
//import {NewCarsPage} from '../pages/NewCarsPage';
import {test, expect} from '../utils/test-base';
import { readCSVData } from '../utils/readcsv';


test.describe('Find New Car', () => {
    //let homePage: HomePage;
    //let newCarsPage: NewCarsPage;

    test.beforeEach(async ({pages}) => {
        //homePage = new HomePage(page);
        //newCarsPage = new NewCarsPage(page);
        await pages.homePage.navigateToHomePage();
    });

    test('find a new car', async ({ pages }) => {

        await pages.homePage.findNewCars();
        await expect(pages.page).toHaveURL(/.*new-cars/);
        console.log("Header of New Cars Page: " + await pages.newCarsPage.getHeaderText());
        expect(await pages.newCarsPage.getHeaderText()).toBe('New Cars');
        await pages.newCarsPage.gotoBMWCarsPage();
        await expect(pages.page).toHaveURL(/.*bmw-cars/);

    });

    const testData = readCSVData('data/testdata.csv');
    test('Parameterized find a new car', async ({ pages }) => {
        
        for (const data of testData) {
            console.log(`Searching for car: ${data.carBrand}`);
            
            await pages.homePage.findNewCars();
            await expect(pages.page).toHaveURL(/.*new-cars/);
            console.log("Header of New Cars Page: " + await pages.newCarsPage.getHeaderText());
            expect(await pages.newCarsPage.getHeaderText()).toBe('New Cars');

            //await pages.page.waitForTimeout(4000);
            if(data.carBrand === 'bmw') {
                await pages.newCarsPage.gotoBMWCarsPage();
                await expect(pages.page).toHaveURL(/.*bmw-cars/);
                //console.log("Header of BMW Cars Page: " + await pages.newCarsPage.getHeaderText());
                //expect(await pages.newCarsPage.getHeaderText()).toBe('BMW Cars');
            }
            else if(data.carBrand === 'toyota') {
                await pages.newCarsPage.gotoToyotaCarsPage();
                await expect(pages.page).toHaveURL(/.*toyota-cars/);
                //console.log("Header of Toyota Cars Page: " + await pages.newCarsPage.getHeaderText());
                //expect(await pages.newCarsPage.getHeaderText()).toBe('Toyota Cars');
            }
            else if(data.carBrand === 'honda') {
                await pages.newCarsPage.gotoHondaCarsPage();
                await expect(pages.page).toHaveURL(/.*honda-cars/);
                //console.log("Header of Honda Cars Page: " + await pages.newCarsPage.getHeaderText());
                //expect(await pages.newCarsPage.getHeaderText()).toBe('Honda Cars');
            }
            else if(data.carBrand === 'hyundai') {
                await pages.newCarsPage.gotoHyundaiCarsPage();
                await expect(pages.page).toHaveURL(/.*hyundai-cars/);
                //console.log("Header of Hyundai Cars Page: " + await pages.newCarsPage.getHeaderText());
                //expect(await pages.newCarsPage.getHeaderText()).toBe('Hyundai Cars');
            }
            
            
            const carTitle = await pages.carBase.getCarTitle();
            console.log(`Car Title: ${carTitle}`);
            expect(carTitle).toContain(data.carTitle);

            //await pages.page.goto('/');
            //await pages.homePage.navigateToHomePage(); // Navigate back to the home page for the next iteration
        }
    });

   
    test('Get Car Name and Price of a new car', async ({ pages }) => {

        for (const data of testData) {
            console.log(`Searching for car: ${data.carBrand}`);
            
            await pages.homePage.findNewCars();
            await expect(pages.page).toHaveURL(/.*new-cars/);
            console.log("Header of New Cars Page: " + await pages.newCarsPage.getHeaderText());
            expect(await pages.newCarsPage.getHeaderText()).toBe('New Cars');
            
            //await pages.page.waitForTimeout(4000);
            if(data.carBrand === 'bmw') {
                await pages.newCarsPage.gotoBMWCarsPage();
                await expect(pages.page).toHaveURL(/.*bmw-cars/);
                //console.log("Header of BMW Cars Page: " + await pages.newCarsPage.getHeaderText());
                //expect(await pages.newCarsPage.getHeaderText()).toBe('BMW Cars');
            }
            else if(data.carBrand === 'toyota') {
                await pages.newCarsPage.gotoToyotaCarsPage();
                await expect(pages.page).toHaveURL(/.*toyota-cars/);
                //console.log("Header of Toyota Cars Page: " + await pages.newCarsPage.getHeaderText());
                //expect(await pages.newCarsPage.getHeaderText()).toBe('Toyota Cars');
            }
            else if(data.carBrand === 'honda') {
                await pages.newCarsPage.gotoHondaCarsPage();
                await expect(pages.page).toHaveURL(/.*honda-cars/);
                //console.log("Header of Honda Cars Page: " + await pages.newCarsPage.getHeaderText());
                //expect(await pages.newCarsPage.getHeaderText()).toBe('Honda Cars');
            }
            else if(data.carBrand === 'hyundai') {
                await pages.newCarsPage.gotoHyundaiCarsPage();
                await expect(pages.page).toHaveURL(/.*hyundai-cars/);
                //console.log("Header of Hyundai Cars Page: " + await pages.newCarsPage.getHeaderText());
                //expect(await pages.newCarsPage.getHeaderText()).toBe('Hyundai Cars');
            }
            
            
            const carTitle = await pages.carBase.getCarTitle();
            console.log(`Car Title: ${carTitle}`);
            expect(carTitle).toContain(data.carTitle);

            const cars= await pages.carBase.getCarNameAndPrice();
            console.log(cars);

            //await pages.page.goto('/');
            //await pages.homePage.navigateToHomePage(); // Navigate back to the home page for the next iteration
        }
    });


});
