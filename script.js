// LANDING PAGE HEADER SHRINK ON SCROLL
const headerShrink = () => {
    const landingHeader = document.getElementById("landing-header")

    // if theres no 'landingHeader' on the page, just return
    if (!landingHeader) {
        return;
    }

    window.onscroll = function () { scrollFunction() };

    function scrollFunction() {
        if (document.body.scrollTop > 90 || document.documentElement.scrollTop > 90) {
            landingHeader.style.height = "150px";
        } else {
            landingHeader.style.height = "800px";
        }
    }
}

headerShrink();

// SPIRAL PAGE SCROLL
const inView = () => {
    const spiralImages = document.querySelectorAll(".spiral-image");

    // if theres no 'spiralImages' on the page, just return
    if (!spiralImages) {
        return;
    }

    const options = {
        threshold: 0.2,
    };

    const spiralObserver = new IntersectionObserver((entries, observer) => {
        // 'entries' are instances of elements being observed
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                // checks if previous spiralimages sibling has the in-view class yet
                if (entry.target.previousElementSibling &&
                    entry.target.previousElementSibling.classList.contains("in-view")) {
                    entry.target.classList.add("in-view");
                    observer.unobserve(entry.target);
                }
                if (entry.target.id ==="doggy-world-redirect") {
                    entry.target.classList.add("in-view");
                    document.querySelector(".spiral-container").classList.add("spiral-tail-in-view");
                }
            }
        });
    }, options);

    //going through each image with the IntersectionObserver 
    spiralImages.forEach(image => {
        spiralObserver.observe(image);
    });
};

inView();

