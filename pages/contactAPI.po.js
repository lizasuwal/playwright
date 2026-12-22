async function getToken(request, loginData) {

    const response = await request.post(
        'https://thinking-tester-contact-list.herokuapp.com/users/login',
        {
            data: loginData
        }
    );

    if (response.status() !== 200) {
        throw new Error(`Login failed: ${response.status()}`);
    }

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



async function editContact(request, token, contactId, updatedData) {

    const response = await request.patch(
        `https://thinking-tester-contact-list.herokuapp.com/contacts/${contactId}`,
        {
            headers: {
                Authorization: `Bearer ${token}`,
                'Content-Type': 'application/json'
            },
            data: updatedData
        }
    );

    return response;
}




async function deleteContact(request, token, contactId) {

    const response = await request.delete(
        `https://thinking-tester-contact-list.herokuapp.com/contacts/${contactId}`,
        {
            headers: {
                Authorization: `Bearer ${token}`
            }
        }
    );

    return response;
}




export { getToken, addContact, editContact, deleteContact };
