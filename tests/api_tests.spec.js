import { test, expect } from '@playwright/test';
//import {APIClient} from '../lib/api_client';    

test('API Tests: GET request', async ({ request }) => {

    const response = await request.get('https://reqres.in/api/users/2', {
        headers: {
            'x-api-key': 'reqres_11390e8d44db4030b76b942f7f0320e0'
        }
    });
    expect(response.status()).toBe(200);

    const responseBody = await response.text();
    const responseJson = await response.json();
    expect(responseBody).toContain('Janet');
    //expect(responseBody).toContain('Weaver');

    console.log(responseJson);
    // expect(responseBody).toHaveProperty('id', 1);
    // expect(responseBody).toHaveProperty('title');
    // expect(responseBody).toHaveProperty('body');

})

test('API Tests: POST request', async ({ request }) => {

    const response = await request.post('https://reqres.in/api/users', {
        data: {
            name: 'John Doe',
            job: 'Software Engineer'
        },
        headers: {
            'x-api-key': 'reqres_11390e8d44db4030b76b942f7f0320e0'
        }
    });
    expect(response.status()).toBe(201);
    const responseBody = await response.json() 
    console.log(responseBody)
})

test('API Tests: PUT request', async ({ request }) => {

    const response = await request.put('https://reqres.in/api/users/2', {
        data: {
            name: 'John Doel',
            job: 'Senior Software Engineer'
        },
        headers: {
            'x-api-key': 'reqres_11390e8d44db4030b76b942f7f0320e0'
        }
    });
    expect(response.status()).toBe(200);
    const responseBody = await response.json();
    console.log(responseBody);
})  