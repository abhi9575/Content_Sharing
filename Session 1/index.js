
const API_URL = "https://jsonplaceholder.typicode.com";

const teamContainer = document.getElementById("team-container");
const searchInput = document.getElementById("search");
const status = document.getElementById("status");

let members = [];

// 1. Fetch all team members
async function fetchMembers() {
  status.textContent = "Loading members...";

  try {
    const response = await fetch(`${API_URL}/users`);

    if (!response.ok) {
      throw new Error("Failed to fetch members");
    }

    members = await response.json();

    status.textContent = "";
    renderMembers(members);

  } catch (error) {
    status.textContent = "Unable to load members. Please try again.";
    console.error(error);
  }
}

// 2. Render member cards dynamically
function renderMembers(users) {
  teamContainer.innerHTML = "";

  if (users.length === 0) {
    status.textContent = "No members found.";
    return;
  }

  status.textContent = `Showing ${users.length} of ${members.length} members`;

  users.forEach((user) => {
    // Destructuring and optional chaining
    const {
      id,
      name,
      email,
      company,
      address
    } = user;

    const companyName = company?.name ?? "Not available";
    const city = address?.city ?? "Not available";

    // Create card
    const card = document.createElement("article");
    card.classList.add("member-card");

    // Card header
    const cardHeader = document.createElement("div");
    cardHeader.classList.add("card-header");

    const heading = document.createElement("h3");
    heading.textContent = name;

    const button = document.createElement("button");
    button.textContent = "View Posts";

    cardHeader.append(heading, button);

    // Member information
    const emailElement = document.createElement("p");
    emailElement.textContent = `Email: ${email}`;

    const companyElement = document.createElement("p");
    companyElement.textContent = `Company: ${companyName}`;

    const cityElement = document.createElement("p");
    cityElement.textContent = `City: ${city}`;

    // Posts container
    const postsContainer = document.createElement("div");
    postsContainer.classList.add("posts");
    postsContainer.hidden = true;

    // Append everything to card
    card.append(
      cardHeader,
      emailElement,
      companyElement,
      cityElement,
      postsContainer
    );

    teamContainer.append(card);

    // 3. View / Hide posts
    button.addEventListener("click", async () => {

      // If posts are already loaded, just toggle visibility
      if (user.postsLoaded) {
        postsContainer.hidden = !postsContainer.hidden;

        button.textContent = postsContainer.hidden
          ? "View Posts"
          : "Hide Posts";

        return;
      }

      // Avoid duplicate requests
      if (user.postsLoading) return;

      user.postsLoading = true;
      button.disabled = true;
      postsContainer.hidden = false;
      postsContainer.textContent = "Loading posts...";

      try {
        const response = await fetch(
          `${API_URL}/posts?userId=${id}`
        );

        if (!response.ok) {
          throw new Error("Failed to fetch posts");
        }

        const posts = await response.json();

        // Cache posts to avoid fetching again
        user.posts = posts.slice(0, 3);
        user.postsLoaded = true;

        // Render first 3 post titles
        const heading = document.createElement("h4");
        heading.textContent = "Latest Posts";

        const list = document.createElement("ul");

        user.posts.forEach((post) => {
          const item = document.createElement("li");
          item.textContent = post.title;
          list.append(item);
        });

        postsContainer.replaceChildren(heading, list);

        button.textContent = "Hide Posts";

      } catch (error) {
        postsContainer.textContent =
          "Unable to load posts. Please try again.";

        console.error(error);

      } finally {
        user.postsLoading = false;
        button.disabled = false;
      }
    });
  });
}

// 4. Live search with debounce
let debounceTimer;

searchInput.addEventListener("input", () => {
  clearTimeout(debounceTimer);

  debounceTimer = setTimeout(() => {
    const searchTerm = searchInput.value
      .trim()
      .toLowerCase();

    // Filter already fetched members
    const filteredMembers = members.filter((user) =>
      user.name.toLowerCase().includes(searchTerm)
    );

    renderMembers(filteredMembers);

  }, 300);
});

// 5. Initialize application
fetchMembers();
