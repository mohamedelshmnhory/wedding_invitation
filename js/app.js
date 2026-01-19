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
        vm.weddingLocation = 'The Rose Garden Estate, 123 Harmony Lane, Carmel, CA';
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
    const address = encodeURIComponent('The Rose Garden Estate, 123 Harmony Lane, Carmel, CA');
    window.open(`https://www.google.com/maps/search/?api=1&query=${address}`, '_blank');
}
