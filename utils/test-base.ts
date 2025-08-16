import { test as baseTest, expect} from '@playwright/test';
import { PageFixtures } from '../fixtures/page-fixtures';   

type Fixtures = {
    pages: PageFixtures;
};

export const test = baseTest.extend<Fixtures>({
    pages: async ({ page }, use) => {
        const pageFixtures = new PageFixtures(page);
        await use(pageFixtures);
    },
});

export { expect };


