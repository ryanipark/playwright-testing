const { test , expect } = require('@playwright/test')

const URL = 'https://jsonplaceholder.typicode.com';

test.describe('API check' , () =>{
    test('GET and POST on REST endpoint', async ({ request }) =>{
        const getResponse = await request.get(`${URL}/posts/1`);
        expect(getResponse.ok()).toBeTruthy();
        expect(getResponse.status()).toBe(200);

        const existingPost = await getResponse.json();
        expect(existingPost.id).toBe(1);
        expect(existingPost.userId).toBe(1);

        const postResponse =  await request.post(`${URL}/posts` , {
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
            body: 'hello world',
            userId: 7,
        });
    });

    test('PUT replacing existing post', async ({ request }) => {
        const updatedPayLoad = {
            id: 1,
            title: 'updated api check',
            body: 'hello earth',
            userId: 10,
        };

        const putResponse = await request.put(`${URL}/posts/1` , {
            data: updatedPayLoad,
        });
        expect(putResponse.ok()).toBeTruthy();
        expect(putResponse.status()).toBe(200);

        const updatedPost = await putResponse.json();
        expect(updatedPost).toMatchObject(updatedPayLoad);
    });

    test('PATCH partially updates a post', async ({ request }) => {
        const patchResponse = await request.patch(`${URL}/posts/1` , {
            data: {
                title: 'patched playwright api check',
            },
        });
        expect(patchResponse.ok()).toBeTruthy();
        expect(patchResponse.status()).toBe(200);

        const patchedPost = await patchResponse.json();
        expect(patchedPost).toMatchObject({
            id: 1,
            title: 'patched playwright api check',
        });
    });

    test('DELETE removes a post', async ({ request }) => {
        const deleteResponse = await request.delete(`${URL}/posts/1`);
        expect(deleteResponse.ok()).toBeTruthy();
        expect(deleteResponse.status()).toBe(200);
    });

    test('404 status check on non-existant post', async ({ request }) => {
        const notFoundResponse = await request.get(`${URL}/posts/9999999`);
        expect(notFoundResponse.ok()).toBeFalsy();
        expect(notFoundResponse.status()).toBe(404);
    });
});