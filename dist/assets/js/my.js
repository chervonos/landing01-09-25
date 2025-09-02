

$(document).ready(function(){

    /*header*/
    $(document).on( "click", '.m__menu', function () {

        $(this).toggleClass('open');
        $('body').toggleClass('locked');
        $('.header__nav ').toggleClass('open');
        $('.header__nav__layout ').toggleClass('open');

    });
    $(document).on( "click", '.header__nav__layout', function () {

        $(this).toggleClass('open');
        $('body').toggleClass('locked');
        $('.header__nav ').toggleClass('open');
        $('.m__menu ').toggleClass('open');

    });

    // A function to adjust the margin of the hero section based on the header's height.
    function adjustHeroMargin() {
        // Get the height of the fixed header element, including padding and borders.
        const headerHeight = $('header').outerHeight();

        // Set the CSS 'margin-top' property of the .hero div to the header's height.
        // This prevents the hero content from being hidden behind the fixed header.
        $('.hero').css('margin-top', -headerHeight);
    }
    adjustHeroMargin();
    $(window).resize(function() {
        adjustHeroMargin();
    });

    /**/
    const swiper = new Swiper('.inspirationsSlider', {
        // Optional parameters
        loop: true,
        spaceBetween: 20,
        centeredSlides: true,
        //pagination
        pagination: {
            el: ".swiper-pagination-custom",
            type: "fraction",
        },
        // Navigation
        navigation: {
            nextEl: ".swiper-button-next-custom",
            prevEl: ".swiper-button-prev-custom",
        },
        breakpoints: {
            // when window width is >= 320px
            320: {
                slidesPerView: 2,
            },
            // when window width is >= 480px
            480: {
                slidesPerView: 3,
            },
            // when window width is >= 640px
            767: {
                slidesPerView: 5,
            },
            // when window width is >= 1200px
            1200: {
                slidesPerView: 6,
            },
            // when window width is >= 1400px
            1400: {
                slidesPerView: 7,
            },
            // when window width is >= 1400px
            1600: {
                slidesPerView: 8,
            }
        }
    });







});

//# sourceMappingURL=data:application/json;charset=utf-8;base64,eyJ2ZXJzaW9uIjozLCJuYW1lcyI6W10sIm1hcHBpbmdzIjoiIiwic291cmNlcyI6WyJteS5qcyJdLCJzb3VyY2VzQ29udGVudCI6WyJcclxuXHJcbiQoZG9jdW1lbnQpLnJlYWR5KGZ1bmN0aW9uKCl7XHJcblxyXG4gICAgLypoZWFkZXIqL1xyXG4gICAgJChkb2N1bWVudCkub24oIFwiY2xpY2tcIiwgJy5tX19tZW51JywgZnVuY3Rpb24gKCkge1xyXG5cclxuICAgICAgICAkKHRoaXMpLnRvZ2dsZUNsYXNzKCdvcGVuJyk7XHJcbiAgICAgICAgJCgnYm9keScpLnRvZ2dsZUNsYXNzKCdsb2NrZWQnKTtcclxuICAgICAgICAkKCcuaGVhZGVyX19uYXYgJykudG9nZ2xlQ2xhc3MoJ29wZW4nKTtcclxuICAgICAgICAkKCcuaGVhZGVyX19uYXZfX2xheW91dCAnKS50b2dnbGVDbGFzcygnb3BlbicpO1xyXG5cclxuICAgIH0pO1xyXG4gICAgJChkb2N1bWVudCkub24oIFwiY2xpY2tcIiwgJy5oZWFkZXJfX25hdl9fbGF5b3V0JywgZnVuY3Rpb24gKCkge1xyXG5cclxuICAgICAgICAkKHRoaXMpLnRvZ2dsZUNsYXNzKCdvcGVuJyk7XHJcbiAgICAgICAgJCgnYm9keScpLnRvZ2dsZUNsYXNzKCdsb2NrZWQnKTtcclxuICAgICAgICAkKCcuaGVhZGVyX19uYXYgJykudG9nZ2xlQ2xhc3MoJ29wZW4nKTtcclxuICAgICAgICAkKCcubV9fbWVudSAnKS50b2dnbGVDbGFzcygnb3BlbicpO1xyXG5cclxuICAgIH0pO1xyXG5cclxuICAgIC8vIEEgZnVuY3Rpb24gdG8gYWRqdXN0IHRoZSBtYXJnaW4gb2YgdGhlIGhlcm8gc2VjdGlvbiBiYXNlZCBvbiB0aGUgaGVhZGVyJ3MgaGVpZ2h0LlxyXG4gICAgZnVuY3Rpb24gYWRqdXN0SGVyb01hcmdpbigpIHtcclxuICAgICAgICAvLyBHZXQgdGhlIGhlaWdodCBvZiB0aGUgZml4ZWQgaGVhZGVyIGVsZW1lbnQsIGluY2x1ZGluZyBwYWRkaW5nIGFuZCBib3JkZXJzLlxyXG4gICAgICAgIGNvbnN0IGhlYWRlckhlaWdodCA9ICQoJ2hlYWRlcicpLm91dGVySGVpZ2h0KCk7XHJcblxyXG4gICAgICAgIC8vIFNldCB0aGUgQ1NTICdtYXJnaW4tdG9wJyBwcm9wZXJ0eSBvZiB0aGUgLmhlcm8gZGl2IHRvIHRoZSBoZWFkZXIncyBoZWlnaHQuXHJcbiAgICAgICAgLy8gVGhpcyBwcmV2ZW50cyB0aGUgaGVybyBjb250ZW50IGZyb20gYmVpbmcgaGlkZGVuIGJlaGluZCB0aGUgZml4ZWQgaGVhZGVyLlxyXG4gICAgICAgICQoJy5oZXJvJykuY3NzKCdtYXJnaW4tdG9wJywgLWhlYWRlckhlaWdodCk7XHJcbiAgICB9XHJcbiAgICBhZGp1c3RIZXJvTWFyZ2luKCk7XHJcbiAgICAkKHdpbmRvdykucmVzaXplKGZ1bmN0aW9uKCkge1xyXG4gICAgICAgIGFkanVzdEhlcm9NYXJnaW4oKTtcclxuICAgIH0pO1xyXG5cclxuICAgIC8qKi9cclxuICAgIGNvbnN0IHN3aXBlciA9IG5ldyBTd2lwZXIoJy5pbnNwaXJhdGlvbnNTbGlkZXInLCB7XHJcbiAgICAgICAgLy8gT3B0aW9uYWwgcGFyYW1ldGVyc1xyXG4gICAgICAgIGxvb3A6IHRydWUsXHJcbiAgICAgICAgc3BhY2VCZXR3ZWVuOiAyMCxcclxuICAgICAgICBjZW50ZXJlZFNsaWRlczogdHJ1ZSxcclxuICAgICAgICAvL3BhZ2luYXRpb25cclxuICAgICAgICBwYWdpbmF0aW9uOiB7XHJcbiAgICAgICAgICAgIGVsOiBcIi5zd2lwZXItcGFnaW5hdGlvbi1jdXN0b21cIixcclxuICAgICAgICAgICAgdHlwZTogXCJmcmFjdGlvblwiLFxyXG4gICAgICAgIH0sXHJcbiAgICAgICAgLy8gTmF2aWdhdGlvblxyXG4gICAgICAgIG5hdmlnYXRpb246IHtcclxuICAgICAgICAgICAgbmV4dEVsOiBcIi5zd2lwZXItYnV0dG9uLW5leHQtY3VzdG9tXCIsXHJcbiAgICAgICAgICAgIHByZXZFbDogXCIuc3dpcGVyLWJ1dHRvbi1wcmV2LWN1c3RvbVwiLFxyXG4gICAgICAgIH0sXHJcbiAgICAgICAgYnJlYWtwb2ludHM6IHtcclxuICAgICAgICAgICAgLy8gd2hlbiB3aW5kb3cgd2lkdGggaXMgPj0gMzIwcHhcclxuICAgICAgICAgICAgMzIwOiB7XHJcbiAgICAgICAgICAgICAgICBzbGlkZXNQZXJWaWV3OiAyLFxyXG4gICAgICAgICAgICB9LFxyXG4gICAgICAgICAgICAvLyB3aGVuIHdpbmRvdyB3aWR0aCBpcyA+PSA0ODBweFxyXG4gICAgICAgICAgICA0ODA6IHtcclxuICAgICAgICAgICAgICAgIHNsaWRlc1BlclZpZXc6IDMsXHJcbiAgICAgICAgICAgIH0sXHJcbiAgICAgICAgICAgIC8vIHdoZW4gd2luZG93IHdpZHRoIGlzID49IDY0MHB4XHJcbiAgICAgICAgICAgIDc2Nzoge1xyXG4gICAgICAgICAgICAgICAgc2xpZGVzUGVyVmlldzogNSxcclxuICAgICAgICAgICAgfSxcclxuICAgICAgICAgICAgLy8gd2hlbiB3aW5kb3cgd2lkdGggaXMgPj0gMTIwMHB4XHJcbiAgICAgICAgICAgIDEyMDA6IHtcclxuICAgICAgICAgICAgICAgIHNsaWRlc1BlclZpZXc6IDYsXHJcbiAgICAgICAgICAgIH0sXHJcbiAgICAgICAgICAgIC8vIHdoZW4gd2luZG93IHdpZHRoIGlzID49IDE0MDBweFxyXG4gICAgICAgICAgICAxNDAwOiB7XHJcbiAgICAgICAgICAgICAgICBzbGlkZXNQZXJWaWV3OiA3LFxyXG4gICAgICAgICAgICB9LFxyXG4gICAgICAgICAgICAvLyB3aGVuIHdpbmRvdyB3aWR0aCBpcyA+PSAxNDAwcHhcclxuICAgICAgICAgICAgMTYwMDoge1xyXG4gICAgICAgICAgICAgICAgc2xpZGVzUGVyVmlldzogOCxcclxuICAgICAgICAgICAgfVxyXG4gICAgICAgIH1cclxuICAgIH0pO1xyXG5cclxuXHJcblxyXG5cclxuXHJcblxyXG5cclxufSk7XHJcblxyXG4iXSwiZmlsZSI6Im15LmpzIn0=
