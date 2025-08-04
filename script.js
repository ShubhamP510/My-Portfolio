//  loader
  function hideLoader() {
    setTimeout(() => {
      document.querySelector(".loader-wrapper").style.display = "none";
      document.querySelector(".main-content").style.display = "block";
    }, 1500); 
  }
 
 //    navbar
        function toggleMenu() {
            const navLinks = document.getElementById("navLinks");
            const navOverlay = document.getElementById("navOverlay");
            navLinks.classList.toggle("show");      
            navOverlay.classList.toggle("show");
        }

        AOS.init({ duration: 1000 });
        function toggleMenu() {
            document.getElementById("navLinks").classList.toggle("show");
        }
        var typed = new Typed('.typed-role', {
            strings: ['Full Stack Developer', 'Python Developer', 'Data Analyst'],
            typeSpeed: 60,
            backSpeed: 40,
            loop: true
        });

        // Filtering Projects
        const filterButtons = document.querySelectorAll(".filter-btn");
        const projectItems = document.querySelectorAll(".project-item");

        filterButtons.forEach(button => {
            button.addEventListener("click", () => {
                const filter = button.dataset.filter;

                projectItems.forEach(item => {
                    item.style.display = (filter === "all" || item.classList.contains(filter)) ? "block" : "none";
                });
            });
        });

        // contact
        (function () {
            emailjs.init("0eiLR7CZwwA49njan"); 
        })();

        document.getElementById('contact-form').addEventListener('submit', function (event) {
            event.preventDefault();

            emailjs.send("service_noim5l7", "template_xoq1i8k", {
                from_name: document.getElementById('name').value,
                reply_to: document.getElementById('email').value,
                message: document.getElementById('message').value
            }).then(function (response) {
                alert('Message sent successfully!');
                document.getElementById('contact-form').reset();
            }, function (error) {
                alert('Failed to send message. Please try again later.');
                console.error(error);
            });
        });