const form = document.querySelector(".glass-form");
  const emailInput = document.querySelector(".glass-input[type='email']");
  const passwordInput = document.querySelector(".glass-input[type='password']");

  form.addEventListener("submit", async (e) => {
    e.preventDefault();

    const user = {
      email: emailInput.value,
      password: passwordInput.value,
    };

    try {
      const response = await fetch("https://reqres.in/api/login", {
        method: "POST",
        body: JSON.stringify(user),
        headers: {
          "Content-Type": "application/json",
          "x-api-key": "reqres-free-v1",
        },
      });

      const data = await response.json();
      console.log("Server response:", data);

    } catch (error) {
      console.error("Something went wrong:", error);
    }
  });
