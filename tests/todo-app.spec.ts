import { test, expect, Locator } from '@playwright/test'
import{TodoPage} from "../pages/TodoPage"


const URL = 'https://todo-app.tallinn-learning.ee/'
let todoPage: TodoPage

test.describe('CRUD operations', () => {
    test.beforeEach(async ({page}) => {
        todoPage = new TodoPage(page)
        await todoPage.navigate(URL)
    })

    test('create a task', async ({page}) => {

        await todoPage.createTask('my first task')
        await todoPage.createTask('my second task')
        await todoPage.createTask('my third task')

        const todoTasks: Locator = await todoPage.getTasks()
        const count = await todoPage.getTaskCount()
        await expect(todoTasks).toHaveCount(count)

        await todoPage.clickCompletedLink()
        const countCompleted = await todoPage.getTaskCount()
        await expect(todoTasks).toHaveCount(countCompleted)
    })


    test('create a task and mark is completed', async ({page}) => {

        await todoPage.createTask('my first task')

        const todoTask: Locator = await todoPage.getTasks()

        await todoPage.completeTask()

        //check activated 2 tasks
        await todoPage.clickCompletedLink()
        const count = await todoPage.getTaskCount()
        await expect(todoTask).toHaveCount(count)

        await todoPage.clickActiveLink()
        const countActive = await todoPage.getTaskCount()
        await expect(todoTask).toHaveCount(countActive)

    });

    test('create a task and rename it', async ({page}) => {

        await todoPage.createTask('my first task')

        //duble click to return item
        const updatedTitle = "my first task updated"
        await todoPage.renameTask(updatedTitle)

        //verify that the task is actually renamed?
        await todoPage.assertToHaveText(updatedTitle)
    })
})


