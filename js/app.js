/**
 * Wedding Invitation Application
 * AngularJS Controller for managing wedding invitation functionality
 */

angular.module('weddingApp', ['ngAnimate'])
    .controller('WeddingController', function($scope, $interval) {
        const vm = this;
        
        // ============================================
        // Wedding Data Configuration
        // ============================================
        vm.groomName = 'Mohammed';
        vm.brideName = 'Merna';
        vm.weddingDate = 'Saturday, March 28, 2026';
        vm.weddingTime = '4:00 PM';
        vm.weddingLocation = 'Abd Elmonam Rayad hall, Smohua, Alexandria, Egypt';
        vm.rsvpDeadline = 'March 28, 2026';
        vm.currentYear = new Date().getFullYear();
        
        // ============================================
        // Countdown Timer
        // ============================================
        vm.countdown = {
            days: 0,
            hours: 0,
            minutes: 0,
            seconds: 0
        };
        
        /**
         * Update countdown timer to wedding date
         */
        function updateCountdown() {
            const weddingDate = new Date('March 28, 2026 16:00:00').getTime();
            const now = new Date().getTime();
            const timeLeft = weddingDate - now;
            
            if (timeLeft > 0) {
                vm.countdown.days = Math.floor(timeLeft / (1000 * 60 * 60 * 24));
                vm.countdown.hours = Math.floor((timeLeft % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
                vm.countdown.minutes = Math.floor((timeLeft % (1000 * 60 * 60)) / (1000 * 60));
                vm.countdown.seconds = Math.floor((timeLeft % (1000 * 60)) / 1000);
                
                // Apply to scope
                if (!$scope.$$phase) {
                    $scope.$apply();
                }
            } else {
                // Wedding has passed
                vm.countdown.days = 0;
                vm.countdown.hours = 0;
                vm.countdown.minutes = 0;
                vm.countdown.seconds = 0;
            }
        }
        
        // Initialize countdown
        updateCountdown();
        const countdownInterval = $interval(updateCountdown, 1000);
        
        // ============================================
        // RSVP Form Management
        // ============================================
        vm.guest = {
            name: '',
            email: '',
            attendance: '',
            guestCount: '1'
        };
        
        vm.rsvpSubmitted = false;
        vm.rsvpResponseMessage = '';
        
        /**
         * Handle RSVP form submission
         */
        vm.submitRSVP = function() {
            if (!vm.guest.name || !vm.guest.email || !vm.guest.attendance) {
                return;
            }
            
            // Scroll to message
            setTimeout(function() {
                const messageEl = document.querySelector('.rsvp-message');
                if (messageEl) {
                    messageEl.scrollIntoView({ behavior: 'smooth', block: 'center' });
                }
            }, 100);
            
            // Set response message based on attendance
            if (vm.guest.attendance === 'yes') {
                vm.rsvpResponseMessage = `Thank you ${vm.guest.name}! We're excited to celebrate with you and your ${vm.guest.guestCount} guest(s). See you there! 💕`;
            } else {
                vm.rsvpResponseMessage = `Thank you for letting us know ${vm.guest.name}. We'll miss you on our special day, but we appreciate your response. 💙`;
            }
            
            vm.rsvpSubmitted = true;
            
            // Reset form after 8 seconds
            setTimeout(function() {
                vm.guest = {
                    name: '',
                    email: '',
                    attendance: '',
                    guestCount: '1'
                };
                vm.rsvpSubmitted = false;
                vm.rsvpResponseMessage = '';
                
                if (!$scope.$$phase) {
                    $scope.$apply();
                }
            }, 8000);
        };
        
        // ============================================
        // Cleanup
        // ============================================
        // Cleanup interval when controller is destroyed
        $scope.$on('$destroy', function() {
            if (countdownInterval) {
                $interval.cancel(countdownInterval);
            }
        });
    });

/**
 * Envelope Opening Function
 * Handles the envelope opening animation
 */
function openEnvelope() {
    const envelopeOverlay = document.getElementById('envelopeOverlay');
    const mainContent = document.getElementById('mainContent');
    
    if (envelopeOverlay && !envelopeOverlay.classList.contains('opening')) {
        // Add opening class to trigger animations
        envelopeOverlay.classList.add('opening');
        
        // Show main content after envelope starts opening
        setTimeout(function() {
            if (mainContent) {
                mainContent.classList.add('visible');
            }
        }, 300);
        
        // Remove envelope overlay after animation completes
        setTimeout(function() {
            if (envelopeOverlay) {
                envelopeOverlay.style.display = 'none';
            }
        }, 1500);
    }
}

// Optional: Auto-open envelope after a delay (remove if you want manual click only)
// setTimeout(openEnvelope, 2000);

/**
 * Open Directions in Google Maps
 */
function openDirections() {
   // const address = encodeURIComponent('The Rose Garden Estate, 123 Harmony Lane, Carmel, CA');
    window.open(`https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3412.644084358553!2d29.97489772537895!3d31.202880462761044!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x14f5c575529977a1%3A0x17635e666ae6eb61!2z2YXYs9is2K8g2KfZhNi02YfZitivINin2YTZgdix2YrZgiDYudio2K8g2KfZhNmF2YbYudmFINix2YrYp9i2ICjYs9mF2YjYrdmHKQ!5e0!3m2!1sar!2seg!4v1768845684244!5m2!1sar!2seg`, '_blank');
}

/**
 * Set envelope flap size dynamically for perfect responsiveness
 */
function setEnvelopeFlapSize() {
    const envelope = document.querySelector('.envelope');
    if (!envelope) return;
    
    const envelopeWidth = envelope.offsetWidth;
    const flapHeight = Math.min(envelopeWidth * 0.31, 130);
    const halfWidth = envelopeWidth / 2;
    
    const flap = document.querySelector('.envelope-flap');
    const flapInner = document.querySelector('.flap-inner');
    
    if (flap) {
        flap.style.borderLeftWidth = halfWidth + 'px';
        flap.style.borderRightWidth = halfWidth + 'px';
        flap.style.borderTopWidth = flapHeight + 'px';
    }
    
    if (flapInner) {
        flapInner.style.top = '-' + flapHeight + 'px';
        flapInner.style.left = '-' + halfWidth + 'px';
        flapInner.style.borderLeftWidth = halfWidth + 'px';
        flapInner.style.borderRightWidth = halfWidth + 'px';
        flapInner.style.borderTopWidth = flapHeight + 'px';
    }
}

// Set envelope size on load and resize for perfect responsiveness
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', function() {
        setTimeout(setEnvelopeFlapSize, 100);
    });
} else {
    setTimeout(setEnvelopeFlapSize, 100);
}

window.addEventListener('resize', function() {
    setEnvelopeFlapSize();
});
