// Please see documentation at https://learn.microsoft.com/aspnet/core/client-side/bundling-and-minification
// for details on configuring this project to bundle and minify static web assets.

document.addEventListener('DOMContentLoaded', function () {
        var iframe = document.getElementById('video');
        if (!iframe) return;

        // prefer the .ratio container if present, otherwise use parentNode
        var container = iframe.closest('.ratio') || iframe.parentNode;

        // initial state
        container.style.opacity = '0';
        container.style.transform = 'translateY(16px) scale(0.99)';
        container.style.transition = 'transform 480ms cubic-bezier(.2,.9,.2,1), opacity 480ms ease';

        // trigger entrance animation shortly after load
        requestAnimationFrame(function () {
            // small timeout to ensure transition runs
            setTimeout(function () {
                container.style.opacity = '1';
                container.style.transform = 'translateY(0) scale(1)';
            }, 50);
        });

        // hover/touch effects: subtle lift
        container.addEventListener('mouseenter', function () {
            container.style.transform = 'translateY(-4px) scale(1.01)';
            container.style.boxShadow = '0 12px 30px rgba(0,0,0,0.12)';
        });
        container.addEventListener('mouseleave', function () {
            container.style.transform = 'translateY(0) scale(1)';
            container.style.boxShadow = '';
        });

        // For touch devices: tap toggles a quick pulse
        container.addEventListener('touchstart', function () {
            container.style.transform = 'translateY(-2px) scale(1.01)';
            setTimeout(function () { container.style.transform = 'translateY(0) scale(1)'; }, 220);
        }, { passive: true });
   
});
