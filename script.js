document.querySelectorAll('.divbox').forEach(box => {
    box.addEventListener('click', () => {
        // Hide all detail sections first
        document.querySelectorAll('.details').forEach(detail => {
            detail.style.display = 'none';
        });

        // Show the clicked one
        const targetId = box.getAttribute('data-target');
        document.getElementById(targetId).style.display = 'block';
    });
});

