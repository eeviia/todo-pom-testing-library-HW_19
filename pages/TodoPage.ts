import {Page, Locator, expect} from '@playwright/test'

export class TodoPage {
    readonly page: Page
    readonly input: Locator
    readonly todoItems: Locator
    readonly toggle: Locator
    readonly editInput: Locator
    readonly completedLink: Locator
    readonly activeLink: Locator


    constructor(page: Page) {
        this.page = page
        this.input = page.getByTestId('text-input')
        this.todoItems = page.getByTestId('todo-item-label')
        this.toggle = page.getByTestId('todo-item-toggle')
        this.editInput = page.getByTestId('todo-item').getByTestId('text-input')
        this.completedLink = page.getByRole('link', {name: 'Completed'})
        this.activeLink = page.getByRole('link', {name: 'Active'})
    }

    async navigate(url: string) {
        console.log('Navigated to ' + url)
        await this.page.goto("")
    }

    async createTask(text: string) {
        console.log('Creating task: ' + text)
        await expect(this.input).toBeVisible()
        await this.input.fill(text)
        await this.input.press('Enter')
    }

    async renameTask(newText: string) {
        console.log('Renaming task: ' + newText)
        await expect(this.todoItems.first()).toBeVisible()
        await this.todoItems.first().dblclick()
        await expect(this.editInput).toBeVisible()
        await this.editInput.fill(newText)
        await this.editInput.press('Enter')
    }

    async completeTask() {
        console.log('Completing task')
        await expect(this.toggle.first()).toBeVisible()
        await this.toggle.first().click()
    }

    async getTasks(): Promise<Locator> {
        const count = await this.todoItems.count()
        expect(count).toBeGreaterThan(0)
        return this.todoItems
    }

    async getTaskCount(): Promise<number> {
        console.log('Task count: ' + await this.todoItems.count())
        return this.todoItems.count()
    }

    async clickCompletedLink() {
        console.log('Clicking completed link')
        await expect(this.completedLink).toBeVisible()
        await this.completedLink.click()
    }

    async clickActiveLink() {
        console.log('Clicking active link')
        await expect(this.activeLink).toBeVisible()
        await this.activeLink.click()
    }

    async assertToHaveText(text: string) {
        console.log('Asserting to have text: ' + text)
        const locator =  this.page.getByText(text)
        await expect(locator).toBeVisible()
        await expect(locator).toHaveText(text)
    }

}