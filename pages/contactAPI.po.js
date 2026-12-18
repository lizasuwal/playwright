
async function getToken(request, loginData) {

    const response = await request.post(
        'https://thinking-tester-contact-list.herokuapp.com/users/login',
        {
            data: loginData
        }
    );

    const responseBody = await response.json();

    return responseBody.token;
}

async function addContact(request, token, contactData) {

    const response = await request.post(
        'https://thinking-tester-contact-list.herokuapp.com/contacts',
        {
            headers: {
                Authorization: `Bearer ${token}`,
                'Content-Type': 'application/json'
            },
            data: contactData
        }
    );

    return response;
}

export { getToken, addContact };
