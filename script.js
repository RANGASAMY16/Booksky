document.addEventListener("DOMContentLoaded", () => {
    // Screen Elements
    const loginScreen = document.getElementById("login-screen");
    const mainApp = document.getElementById("main-app");
    
    // Login Elements
    const useridInput = document.getElementById("userid");
    const passwordInput = document.getElementById("password");
    const loginBtn = document.getElementById("login-btn");
    const loginError = document.getElementById("login-error");
    const logoutBtn = document.getElementById("logout-btn");

    // Book App Elements
    const addButton = document.getElementById("add-popup-btn");
    const overlay = document.getElementById("popup-overlay");
    const popup = document.getElementById("add-book-popup");
    const cancelBtn = document.querySelector(".cancel");
    const saveBookBtn = document.querySelector(".add");
    const bookContainer = document.getElementById("book-container-grid");

    const bookNameInput = document.getElementById("book-name");
    const authorInput = document.getElementById("author-name");
    const descInput = document.getElementById("book-desc");

    // --- NAVIGATION LOGIC ---
    loginBtn.addEventListener("click", () => {
        const uid = useridInput.value.trim();
        const pwd = passwordInput.value.trim();

        if (uid !== "" && pwd !== "") {
            // Fake Authentication Success
            loginScreen.classList.remove("active");
            loginScreen.style.display = 'none';

            // Show Main App
            mainApp.style.display = 'block';
            setTimeout(() => {
                mainApp.classList.add("active");
            }, 50);

            loginError.textContent = "";

            // Set up background blobs to adjust visually for main app
            document.querySelector('.shape-1').style.transform = 'translate(-200px, -200px)';
        } else {
            loginError.textContent = "Please enter both User ID and Password.";
        }
    });

    logoutBtn.addEventListener("click", () => {
        useridInput.value = '';
        passwordInput.value = '';
        mainApp.classList.remove("active");
        
        setTimeout(() => {
            mainApp.style.display = 'none';
            loginScreen.style.display = 'flex';
            setTimeout(() => {
                loginScreen.classList.add("active");
            }, 50);
        }, 500);
    });

    // --- BOOK APP LOGIC ---

    const openPopup = () => {
        overlay.style.display = "block";
        popup.style.display = "block";
        setTimeout(() => {
            overlay.classList.add("show");
            popup.classList.add("show");
        }, 10);
    };

    const closePopup = () => {
        overlay.classList.remove("show");
        popup.classList.remove("show");
        setTimeout(() => {
            overlay.style.display = "none";
            popup.style.display = "none";
            // Reset fields
            bookNameInput.value = "";
            authorInput.value = "";
            descInput.value = "";
        }, 400); // match transition time
    };

    addButton.addEventListener("click", openPopup);
    cancelBtn.addEventListener("click", closePopup);
    overlay.addEventListener("click", closePopup);

    // Add new book
    saveBookBtn.addEventListener("click", () => {
        const bookName = bookNameInput.value.trim();
        const author = authorInput.value.trim();
        const desc = descInput.value.trim();

        if (bookName && author && desc) {
            const newBook = document.createElement("div");
            newBook.classList.add("book-container", "glass-card");
            // Set initial invisible state for animation
            newBook.style.opacity = "0";
            newBook.style.transform = "scale(0.8)";
            newBook.style.transition = "all 0.5s cubic-bezier(0.175, 0.885, 0.32, 1.275)";

            newBook.innerHTML = `
                <h1>${bookName}</h1>
                <h2>${author}</h2>
                <p>${desc}</p>
                <button class="delete-button">Delete</button>
            `;

            // delete button event inner
            newBook.querySelector(".delete-button").addEventListener("click", (e) => {
                const card = e.target.parentElement;
                card.style.transform = "scale(0.8)";
                card.style.opacity = "0";
                setTimeout(() => {
                    card.remove();
                }, 400);
            });

            bookContainer.appendChild(newBook);
            
            // trigger animation
            setTimeout(() => {
                newBook.style.opacity = "1";
                newBook.style.transform = "scale(1)";
            }, 50);

            closePopup();
        } else {
            alert("Please fill in all fields!");
        }
    });

    // Enable delete for existing static book
    document.querySelectorAll(".delete-button").forEach(btn => {
        btn.addEventListener("click", (e) => {
            const card = e.target.parentElement;
            card.style.transform = "scale(0.8)";
            card.style.opacity = "0";
            setTimeout(() => {
                card.remove();
            }, 400);
        });
    });
});
