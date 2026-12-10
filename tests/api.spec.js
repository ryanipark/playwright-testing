const { test , expect } = require('@playwright/test')

test.describe('API check' , () =>{
    test('GET and POST on REST endpoint', async ({ request }) =>{
        const getResponse = await request.get("https://jsonplaceholder.typicode.com/posts/1");
        expect(getResponse.ok()).toBeTruthy();
        expect(getResponse.status()).toBe(200);

        const existingPost = await getResponse.json();
        expect(existingPost.id).toBe(1);
        expect(existingPost.userId).toBe(1);

        const postResponse =  await request.post('https://jsonplaceholder.typicode.com/posts' , {
            data: {
                title: 'playwright api check',
                body: 'hello world',
                userId: 7,
            },
        })
        expect(postResponse.status()).toBe(201);

        const simPost = await postResponse.json();
        expect(simPost).toMatchObject({
            title: 'playwright api check',
            userId: 7,
        });
    });
});