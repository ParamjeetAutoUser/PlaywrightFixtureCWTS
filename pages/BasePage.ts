import { Page } from "@playwright/test";

export class BasePage {
    protected page: Page;

    constructor(page: Page) {
        this.page = page;
    }

    async click(selector: string) {
        await this.page.locator(selector).click;
    }


    async navigateTo(url: string) {
        await this.page.goto(url);
    }

    async waitForTimeout(milliseconds: number) {
        await this.page.waitForTimeout(milliseconds);
    }
    async setViewportSize(width: number, height: number) {
        await this.page.setViewportSize({ width, height });
    }

    async waitForElement(selector: string) {
        await this.page.waitForSelector(selector);
    }

    async clickElement(selector: string) {
        await this.page.click(selector);
    }

    async fillInput(selector: string, value: string) {
        await this.page.locator(selector).fill(value);
    }

    async getText(selector: string) {
        return await this.page.locator(selector).innerText();
    }

    async hoverElement(selector: string) {
        await this.page.locator(selector).hover();
    }

}
