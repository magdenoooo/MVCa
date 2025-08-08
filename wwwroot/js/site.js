// Please see documentation at https://docs.microsoft.com/aspnet/core/client-side/bundling-and-minification
// for details on configuring this project to bundle and minify static web assets.

// Write your JavaScript code.

$(document).ready(function() {
    // Smooth scrolling for anchor links
    $('a[href^="#"]').on('click', function(event) {
        var target = $(this.getAttribute('href'));
        if( target.length ) {
            event.preventDefault();
            $('html, body').stop().animate({
                scrollTop: target.offset().top - 80
            }, 1000);
        }
    });

    // Auto-hide alerts after 5 seconds
    setTimeout(function() {
        $('.alert').fadeOut('slow');
    }, 5000);

    // Bootstrap tooltip initialization
    var tooltipTriggerList = [].slice.call(document.querySelectorAll('[data-bs-toggle="tooltip"]'));
    var tooltipList = tooltipTriggerList.map(function (tooltipTriggerEl) {
        return new bootstrap.Tooltip(tooltipTriggerEl);
    });

    // Confirm delete operations
    $('a[href*="Delete"]').on('click', function(e) {
        if (!confirm('Are you sure you want to delete this item?')) {
            e.preventDefault();
        }
    });

    // Form validation enhancement
    $('form').on('submit', function() {
        var $submitBtn = $(this).find('button[type="submit"]');
        $submitBtn.prop('disabled', true);
        $submitBtn.html('<i class="fas fa-spinner fa-spin"></i> Processing...');
        
        // Re-enable button after 3 seconds to prevent permanent lock
        setTimeout(function() {
            $submitBtn.prop('disabled', false);
            $submitBtn.html($submitBtn.data('original-text') || 'Submit');
        }, 3000);
    });

    // Save original button text
    $('button[type="submit"]').each(function() {
        $(this).data('original-text', $(this).html());
    });

    // Image preview for file uploads
    $('input[type="file"][accept*="image"]').on('change', function(e) {
        var file = e.target.files[0];
        if (file) {
            var reader = new FileReader();
            reader.onload = function(e) {
                var preview = $('<img>').attr('src', e.target.result)
                    .addClass('img-thumbnail mt-2')
                    .css({'max-width': '200px', 'max-height': '200px'});
                
                $(e.target).parent().find('.preview-image').remove();
                $(e.target).after($('<div>').addClass('preview-image').append(preview));
            };
            reader.readAsDataURL(file);
        }
    });

    // Search input enhancement
    let searchTimeout;
    $('.search-input').on('input', function() {
        clearTimeout(searchTimeout);
        const $input = $(this);
        const searchTerm = $input.val();
        
        searchTimeout = setTimeout(function() {
            if (searchTerm.length >= 2 || searchTerm.length === 0) {
                // Trigger search
                $input.closest('form').trigger('submit');
            }
        }, 500); // Debounce for 500ms
    });

    // Enhanced table row hover effects
    $('.table tbody tr').hover(
        function() {
            $(this).addClass('table-active');
        },
        function() {
            $(this).removeClass('table-active');
        }
    );

    // Dynamic badge colors based on values
    $('.gpa-badge').each(function() {
        const gpa = parseFloat($(this).text());
        if (gpa >= 3.5) {
            $(this).removeClass().addClass('badge bg-success gpa-badge');
        } else if (gpa >= 2.5) {
            $(this).removeClass().addClass('badge bg-warning gpa-badge');
        } else {
            $(this).removeClass().addClass('badge bg-danger gpa-badge');
        }
    });

    // Add loading spinner to AJAX calls
    $(document).ajaxStart(function() {
        $('body').append('<div class="loading-overlay"><div class="spinner-border" role="status"><span class="visually-hidden">Loading...</span></div></div>');
    }).ajaxStop(function() {
        $('.loading-overlay').remove();
    });
});

// CSS for loading overlay
const style = document.createElement('style');
style.textContent = `
    .loading-overlay {
        position: fixed;
        top: 0;
        left: 0;
        width: 100%;
        height: 100%;
        background: rgba(255, 255, 255, 0.8);
        display: flex;
        justify-content: center;
        align-items: center;
        z-index: 9999;
    }
`;
document.head.appendChild(style);