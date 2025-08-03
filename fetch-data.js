// ✅ Step 1: Create an async function to fetch user data
async function fetchUserData() {
    // ✅ Step 2: Define the API URL
    const apiUrl = 'https://jsonplaceholder.typicode.com/users';
    
    // ✅ Step 3: Select the container where data will appear
    const dataContainer = document.getElementById('api-data');

    try {
        // ✅ Step 4: Fetch data from API
        const response = await fetch(apiUrl);
        const users = await response.json();

        // ✅ Step 5: Clear the "Loading..." message
        dataContainer.innerHTML = '';

        // ✅ Step 6: Create a list to display user names
        const userList = document.createElement('ul');

        // ✅ Step 7: Loop through users and add them to the list
        users.forEach(user => {
            const listItem = document.createElement('li');
            listItem.textContent = user.name;
            userList.appendChild(listItem);
        });

        // ✅ Step 8: Add the list to the page
        dataContainer.appendChild(userList);

    } catch (error) {
        // ✅ Step 9: Handle errors if fetch fails
        dataContainer.innerHTML = 'Failed to load user data.';
        console.error('Error fetching data:', error);
    }
}

// ✅ Step 10: Run the function when the page finishes loading
document.addEventListener('DOMContentLoaded', fetchUserData);
