// ========================================
// AI Recruitment UI - JavaScript
// ========================================

// Current screen tracking
let currentScreen = 1;

// Initialize on page load
document.addEventListener('DOMContentLoaded', function() {
    initStarRatings();
    updateProgressBar();
});

// Toggle consent checkbox
function toggleCheckbox() {
    const checkbox = document.getElementById('consentCheckbox');
    checkbox.checked = !checkbox.checked;
    updateContinueButton();
}

// Update continue button state
function updateContinueButton() {
    const checkbox = document.getElementById('consentCheckbox');
    const continueBtn = document.getElementById('continueBtn1');
    continueBtn.disabled = !checkbox.checked;
}

// Navigate to a specific screen
function goToScreen(screenNumber) {
    // Hide current screen
    document.getElementById(`screen${currentScreen}`).classList.remove('active');
    
    // Show new screen
    document.getElementById(`screen${screenNumber}`).classList.add('active');
    
    // Update current screen
    currentScreen = screenNumber;
    
    // Update progress bar
    updateProgressBar();
    
    // Scroll to top
    window.scrollTo({ top: 0, behavior: 'smooth' });
    
    // Special handling for screen 3 (processing animation)
    if (screenNumber === 3) {
        animateProcessingSteps();
    }
}

// Update progress bar dots
function updateProgressBar() {
    const dots = document.querySelectorAll('.progress-dot');
    dots.forEach((dot, index) => {
        const screenNum = index + 1;
        dot.classList.remove('active', 'completed');
        
        if (screenNum === currentScreen) {
            dot.classList.add('active');
        } else if (screenNum < currentScreen) {
            dot.classList.add('completed');
        }
    });
}

// Animate processing steps on Screen 3
function animateProcessingSteps() {
    const steps = ['step1', 'step2', 'step3', 'step4'];
    
    // Reset all steps
    steps.forEach(stepId => {
        const step = document.getElementById(stepId);
        step.classList.remove('completed', 'active');
    });
    
    // Animate each step sequentially
    steps.forEach((stepId, index) => {
        setTimeout(() => {
            const step = document.getElementById(stepId);
            
            // Mark previous steps as completed
            for (let i = 0; i < index; i++) {
                document.getElementById(steps[i]).classList.remove('active');
                document.getElementById(steps[i]).classList.add('completed');
                document.getElementById(steps[i]).querySelector('.step-indicator').textContent = '✓';
            }
            
            // Mark current step as active
            step.classList.add('active');
            step.querySelector('.step-indicator').textContent = '→';
            
            // If last step, mark as completed after delay
            if (index === steps.length - 1) {
                setTimeout(() => {
                    step.classList.remove('active');
                    step.classList.add('completed');
                    step.querySelector('.step-indicator').textContent = '✓';
                }, 800);
            }
        }, index * 600);
    });
}

// Simulate HR response (demo mode)
function simulateHRResponse() {
    // Add a brief loading state
    const btn = event.target;
    btn.textContent = 'Đang xử lý...';
    btn.disabled = true;
    
    setTimeout(() => {
        goToScreen(4);
    }, 1000);
}

// Initialize star ratings
function initStarRatings() {
    const starRatings = document.querySelectorAll('.star-rating');
    
    starRatings.forEach(rating => {
        const stars = rating.querySelectorAll('.star');
        
        stars.forEach((star, index) => {
            star.addEventListener('click', () => {
                // Update star display
                stars.forEach((s, i) => {
                    if (i <= index) {
                        s.classList.add('active');
                        s.textContent = '★';
                    } else {
                        s.classList.remove('active');
                        s.textContent = '☆';
                    }
                });
            });
            
            star.addEventListener('mouseenter', () => {
                stars.forEach((s, i) => {
                    if (i <= index) {
                        s.style.color = 'var(--sage-green)';
                        s.textContent = '★';
                    }
                });
            });
            
            star.addEventListener('mouseleave', () => {
                stars.forEach((s, i) => {
                    if (!s.classList.contains('active')) {
                        s.style.color = '';
                        s.textContent = '☆';
                    } else {
                        s.textContent = '★';
                    }
                });
            });
        });
    });
}

// Toggle comment box visibility
function toggleComment(element) {
    const commentBox = element.nextElementSibling;
    commentBox.classList.toggle('visible');
    
    if (commentBox.classList.contains('visible')) {
        element.innerHTML = '<span>💬</span> Ẩn nhận xét';
        commentBox.querySelector('input').focus();
    } else {
        element.innerHTML = '<span>💬</span> Thêm nhận xét';
    }
}

// Complete survey and show success modal
function completeSurvey() {
    const modal = document.getElementById('successModal');
    modal.classList.add('active');
}

// Reset demo to beginning
function resetDemo() {
    // Hide modal
    document.getElementById('successModal').classList.remove('active');
    
    // Reset checkbox
    document.getElementById('consentCheckbox').checked = false;
    document.getElementById('continueBtn1').disabled = true;
    
    // Reset star ratings
    document.querySelectorAll('.star').forEach(star => {
        star.classList.remove('active');
        star.textContent = '☆';
        star.style.color = '';
    });
    
    // Reset comment boxes
    document.querySelectorAll('.comment-box').forEach(box => {
        box.classList.remove('visible');
        box.querySelector('input').value = '';
    });
    
    document.querySelectorAll('.comment-toggle').forEach(toggle => {
        toggle.innerHTML = '<span>💬</span> Thêm nhận xét';
    });
    
    // Reset additional comments
    document.querySelector('.additional-comments textarea').value = '';
    
    // Go to screen 1
    goToScreen(1);
}

// Add checkbox event listener
document.getElementById('consentCheckbox').addEventListener('change', updateContinueButton);

// Keyboard navigation
document.addEventListener('keydown', function(e) {
    if (e.key === 'Escape') {
        const modal = document.getElementById('successModal');
        if (modal.classList.contains('active')) {
            modal.classList.remove('active');
        }
    }
});
