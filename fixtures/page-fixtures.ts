import { Page } from "@playwright/test";
import { HomePage } from '../pages/HomePage';
import { NewCarsPage } from '../pages/NewCarsPage';
import { BMWPage } from '../pages/BMWPage'; 
import {HyundaiPage} from '../pages/HyundaiPage';
import {ToyotaPage} from '../pages/ToyotaPage';
import {HondaPage} from '../pages/HondaPage';
import { CarBase } from '../pages/CarBase';
import { HomePageAutomation } from "../pages/HomePageAutomation";
import { SearchResultsPage } from "../pages/SearchResultsPage";

export class PageFixtures {
    readonly homePage: HomePage;
    readonly newCarsPage: NewCarsPage;
    readonly bmwPage: BMWPage;
    readonly hyundaiPage: HyundaiPage;
    readonly toyotaPage: ToyotaPage;
    readonly hondaPage: HondaPage;
    readonly page: Page;
    readonly carBase: CarBase;
    readonly homePageAutomation: HomePageAutomation;
    readonly searchResultsPage: SearchResultsPage;
    

    constructor(page: Page) {
        this.page = page;
        this.homePage = new HomePage(page);
        this.newCarsPage = new NewCarsPage(page);
        this.bmwPage = new BMWPage(page);
        this.hyundaiPage = new HyundaiPage(page);
        this.toyotaPage = new ToyotaPage(page);
        this.hondaPage = new HondaPage(page);
        this.carBase = new CarBase(page);
        this.homePageAutomation = new HomePageAutomation(page);
        this.searchResultsPage = new SearchResultsPage(page);
    }

    get basePage(): Page{
        return this.page;
    }
    
}