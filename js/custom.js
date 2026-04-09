// to get current year
function getYear() {
    var currentDate = new Date();
    var currentYear = currentDate.getFullYear();
    document.querySelector("#displayYear").innerHTML = currentYear;
}

getYear();


// isotope js
$(window).on('load', function () {
    $('.filters_menu li').click(function () {
        $('.filters_menu li').removeClass('active');
        $(this).addClass('active');

        var data = $(this).attr('data-filter');
        $grid.isotope({
            filter: data
        })
    });

    var $grid = $(".grid").isotope({
        itemSelector: ".all",
        percentPosition: false,
        masonry: {
            columnWidth: ".all"
        }
    })
});

// nice select
$(document).ready(function() {
    $('select').niceSelect();
  });

// booking form validation
(function setupBookingForm() {
    var form = document.getElementById('bookingForm');
    if (!form) {
        return;
    }

    var nameInput = document.getElementById('bookingName');
    var phoneInput = document.getElementById('bookingPhone');
    var emailInput = document.getElementById('bookingEmail');
    var guestsInput = document.getElementById('bookingGuests');
    var dateInput = document.getElementById('bookingDate');
    var messageEl = document.getElementById('bookingFormMessage');
    var today = new Date().toISOString().split('T')[0];

    dateInput.setAttribute('min', today);

    function setInvalid(el) {
        if (el) {
            el.classList.add('is-invalid');
        }
    }

    function clearInvalid(el) {
        if (el) {
            el.classList.remove('is-invalid');
        }
    }

    function showMessage(text, isSuccess) {
        messageEl.textContent = text;
        messageEl.style.color = isSuccess ? '#28a745' : '#dc3545';
    }

    [nameInput, phoneInput, emailInput, guestsInput, dateInput].forEach(function (el) {
        el.addEventListener('input', function () {
            clearInvalid(el);
            if (messageEl.textContent) {
                messageEl.textContent = '';
            }
        });
        el.addEventListener('change', function () {
            clearInvalid(el);
            if (messageEl.textContent) {
                messageEl.textContent = '';
            }
        });
    });

    form.addEventListener('submit', function (event) {
        event.preventDefault();

        var nameValue = nameInput.value.trim();
        var phoneValue = phoneInput.value.trim();
        var emailValue = emailInput.value.trim();
        var guestsValue = guestsInput.value;
        var dateValue = dateInput.value;

        var isValid = true;
        var phonePattern = /^[0-9+\-\s()]{7,20}$/;
        var emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

        [nameInput, phoneInput, emailInput, guestsInput, dateInput].forEach(clearInvalid);

        if (nameValue.length < 2) {
            setInvalid(nameInput);
            isValid = false;
        }

        if (!phonePattern.test(phoneValue)) {
            setInvalid(phoneInput);
            isValid = false;
        }

        if (!emailPattern.test(emailValue)) {
            setInvalid(emailInput);
            isValid = false;
        }

        if (!guestsValue) {
            setInvalid(guestsInput);
            isValid = false;
        }

        if (!dateValue || dateValue < today) {
            setInvalid(dateInput);
            isValid = false;
        }

        if (!isValid) {
            showMessage('Please provide valid booking details and try again.', false);
            return;
        }

        showMessage('Booking request submitted successfully. We will contact you soon.', true);
        form.reset();
        $('select').niceSelect('update');
    });
})();

// homepage quick booking form validation
(function setupQuickBookingForm() {
    var form = document.getElementById('quickBookingForm');
    if (!form) {
        return;
    }

    var nameInput = document.getElementById('quickName');
    var phoneInput = document.getElementById('quickPhone');
    var emailInput = document.getElementById('quickEmail');
    var guestsInput = document.getElementById('quickGuests');
    var dateInput = document.getElementById('quickDate');
    var messageEl = document.getElementById('quickBookingMessage');
    var today = new Date().toISOString().split('T')[0];

    dateInput.setAttribute('min', today);

    function setInvalid(el) {
        if (el) {
            el.classList.add('is-invalid');
        }
    }

    function clearInvalid(el) {
        if (el) {
            el.classList.remove('is-invalid');
        }
    }

    function showMessage(text, isSuccess) {
        messageEl.textContent = text;
        messageEl.style.color = isSuccess ? '#28a745' : '#dc3545';
    }

    [nameInput, phoneInput, emailInput, guestsInput, dateInput].forEach(function (el) {
        el.addEventListener('input', function () {
            clearInvalid(el);
            if (messageEl.textContent) {
                messageEl.textContent = '';
            }
        });
        el.addEventListener('change', function () {
            clearInvalid(el);
            if (messageEl.textContent) {
                messageEl.textContent = '';
            }
        });
    });

    form.addEventListener('submit', function (event) {
        event.preventDefault();

        var nameValue = nameInput.value.trim();
        var phoneValue = phoneInput.value.trim();
        var emailValue = emailInput.value.trim();
        var guestsValue = guestsInput.value;
        var dateValue = dateInput.value;

        var isValid = true;
        var phonePattern = /^[0-9+\-\s()]{7,20}$/;
        var emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

        [nameInput, phoneInput, emailInput, guestsInput, dateInput].forEach(clearInvalid);

        if (nameValue.length < 2) {
            setInvalid(nameInput);
            isValid = false;
        }

        if (!phonePattern.test(phoneValue)) {
            setInvalid(phoneInput);
            isValid = false;
        }

        if (!emailPattern.test(emailValue)) {
            setInvalid(emailInput);
            isValid = false;
        }

        if (!guestsValue) {
            setInvalid(guestsInput);
            isValid = false;
        }

        if (!dateValue || dateValue < today) {
            setInvalid(dateInput);
            isValid = false;
        }

        if (!isValid) {
            showMessage('Please provide valid booking details and try again.', false);
            return;
        }

        showMessage('Booking request submitted successfully. We will contact you soon.', true);
        form.reset();
        $('select').niceSelect('update');
    });
})();

/** google_map js **/
function myMap() {
    var mapProp = {
        center: new google.maps.LatLng(40.712775, -74.005973),
        zoom: 18,
    };
    var map = new google.maps.Map(document.getElementById("googleMap"), mapProp);
}

// client section owl carousel
$(".client_owl-carousel").owlCarousel({
    loop: true,
    margin: 0,
    dots: false,
    nav: true,
    navText: [],
    autoplay: true,
    autoplayHoverPause: true,
    navText: [
        '<i class="fa fa-angle-left" aria-hidden="true"></i>',
        '<i class="fa fa-angle-right" aria-hidden="true"></i>'
    ],
    responsive: {
        0: {
            items: 1
        },
        768: {
            items: 2
        },
        1000: {
            items: 2
        }
    }
});