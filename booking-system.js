// Sistema de reservas para Brasa Urbana

class BookingSystem {
    constructor() {
        this.currentStep = 1;
        this.bookingData = {
            guests: 2,
            celebration: null,
            table: null,
            date: new Date(),
            time: '20:00'
        };
        
        this.init();
    }
    
    init() {
        this.bindEvents();
        this.updateStepIndicator();
        
        // Inicializar fecha y hora
        this.setDefaultDateTime();
    }
    
    bindEvents() {
        // Controles de comensales
        document.querySelector('.guest-btn.minus').addEventListener('click', () => this.updateGuests(-1));
        document.querySelector('.guest-btn.plus').addEventListener('click', () => this.updateGuests(1));
        
        // Botones de navegación
        document.querySelectorAll('.next-step').forEach(btn => {
            btn.addEventListener('click', () => this.nextStep());
        });
        
        document.querySelectorAll('.prev-step').forEach(btn => {
            btn.addEventListener('click', () => this.prevStep());
        });
        
        // Opciones de celebración
        document.querySelectorAll('input[name="celebration"]').forEach(radio => {
            radio.addEventListener('change', (e) => {
                this.bookingData.celebration = e.target.value;
            });
        });
        
        // Opciones de mesa
        document.querySelectorAll('input[name="table"]').forEach(radio => {
            radio.addEventListener('change', (e) => {
                this.bookingData.table = e.target.value;
            });
        });
        
        // Formulario de reserva
        document.getElementById('bookingForm').addEventListener('submit', (e) => {
            e.preventDefault();
            this.submitBooking();
        });
        
        // Nueva reserva
        document.querySelector('.new-booking')?.addEventListener('click', () => {
            this.resetForm();
        });
    }
    
    updateGuests(change) {
        let newCount = this.bookingData.guests + change;
        newCount = Math.max(1, Math.min(12, newCount));
        
        this.bookingData.guests = newCount;
        document.getElementById('guestCount').value = newCount;
        
        // Animación
        const guestCount = document.getElementById('guestCount');
        guestCount.style.transform = 'scale(1.1)';
        setTimeout(() => {
            guestCount.style.transform = 'scale(1)';
        }, 200);
    }
    
    nextStep() {
        // Validar paso actual antes de avanzar
        if (!this.validateCurrentStep()) return;
        
        if (this.currentStep < 4) {
            this.currentStep++;
            this.updateStepDisplay();
            this.updateStepIndicator();
        }
    }
    
    prevStep() {
        if (this.currentStep > 1) {
            this.currentStep--;
            this.updateStepDisplay();
            this.updateStepIndicator();
        }
    }
    
    validateCurrentStep() {
        switch(this.currentStep) {
            case 1:
                // Paso 1 siempre válido (valor por defecto 2)
                return true;
                
            case 2:
                // Validar que se seleccionó una celebración
                if (!this.bookingData.celebration) {
                    this.showValidationError('Por favor, selecciona una opción de celebración');
                    return false;
                }
                return true;
                
            case 3:
                // Validar que se seleccionó una mesa
                if (!this.bookingData.table) {
                    this.showValidationError('Por favor, selecciona un tipo de mesa');
                    return false;
                }
                return true;
                
            default:
                return true;
        }
    }
    
    showValidationError(message) {
        // Crear elemento de error
        const errorDiv = document.createElement('div');
        errorDiv.className = 'validation-error';
        errorDiv.innerHTML = `
            <div class="error-icon">⚠️</div>
            <div class="error-message">${message}</div>
        `;
        
        // Estilos para el error
        errorDiv.style.cssText = `
            position: fixed;
            top: 20px;
            right: 20px;
            background: linear-gradient(135deg, var(--color-primary), #FF3300);
            color: white;
            padding: 1rem 1.5rem;
            border-radius: var(--border-radius);
            display: flex;
            align-items: center;
            gap: 10px;
            z-index: 10000;
            animation: slideIn 0.3s ease;
            box-shadow: 0 5px 15px rgba(255, 69, 0, 0.3);
        `;
        
        // Animación de entrada
        const style = document.createElement('style');
        style.textContent = `
            @keyframes slideIn {
                from { transform: translateX(100%); opacity: 0; }
                to { transform: translateX(0); opacity: 1; }
            }
            @keyframes slideOut {
                from { transform: translateX(0); opacity: 1; }
                to { transform: translateX(100%); opacity: 0; }
            }
        `;
        document.head.appendChild(style);
        
        document.body.appendChild(errorDiv);
        
        // Auto-eliminar después de 3 segundos
        setTimeout(() => {
            errorDiv.style.animation = 'slideOut 0.3s ease';
            setTimeout(() => errorDiv.remove(), 300);
        }, 3000);
    }
    
    updateStepDisplay() {
        // Ocultar todos los pasos
        document.querySelectorAll('.form-step').forEach(step => {
            step.classList.remove('active');
        });
        
        // Mostrar paso actual
        const currentStepElement = document.querySelector(`.form-step[data-step="${this.currentStep}"]`);
        if (currentStepElement) {
            currentStepElement.classList.add('active');
        }
    }
    
    updateStepIndicator() {
        // Actualizar indicador visual de pasos
        document.querySelectorAll('.step').forEach(step => {
            const stepNumber = parseInt(step.dataset.step);
            step.classList.toggle('active', stepNumber === this.currentStep);
        });
    }
    
    setDefaultDateTime() {
        // Establecer fecha mínima como hoy
        const today = new Date();
        const tomorrow = new Date(today);
        tomorrow.setDate(tomorrow.getDate() + 1);
        
        this.bookingData.date = tomorrow;
        
        // Formatear fecha para mostrar
        const options = { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' };
        this.bookingData.formattedDate = tomorrow.toLocaleDateString('es-ES', options);
    }
    
    submitBooking() {
        // Validar datos completos
        if (!this.bookingData.celebration || !this.bookingData.table) {
            this.showValidationError('Por favor, completa todos los campos');
            return;
        }
        
        // Simular envío a servidor
        this.simulateServerRequest()
            .then(response => {
                // Mostrar confirmación
                this.currentStep = 4;
                this.updateStepDisplay();
                this.updateStepIndicator();
                this.showConfirmation();
                
                // Actualizar contador de mesas
                this.updateTablesCount();
            })
            .catch(error => {
                this.showValidationError('Error al procesar la reserva. Inténtalo de nuevo.');
            });
    }
    
    simulateServerRequest() {
        return new Promise((resolve, reject) => {
            setTimeout(() => {
                // Simular éxito en el 95% de los casos
                if (Math.random() > 0.05) {
                    resolve({
                        success: true,
                        bookingId: 'BR-' + Date.now().toString().slice(-6),
                        timestamp: new Date().toISOString()
                    });
                } else {
                    reject(new Error('Server error'));
                }
            }, 1500);
        });
    }
    
    showConfirmation() {
        const detailsElement = document.getElementById('bookingDetails');
        
        // Mapear valores amigables
        const celebrationMap = {
            'cena': 'Cena Romántica',
            'negocios': 'Negocios',
            'aniversario': 'Aniversario',
            'familia': 'En Familia'
        };
        
        const tableMap = {
            'standard': 'Mesa Estándar',
            'chef': 'Mesa del Chef',
            'vip': 'Mesa VIP'
        };
        
        const details = `
            <strong>Reserva confirmada para:</strong><br>
            • ${this.bookingData.guests} persona${this.bookingData.guests > 1 ? 's' : ''}<br>
            • ${celebrationMap[this.bookingData.celebration]}<br>
            • ${tableMap[this.bookingData.table]}<br>
            • ${this.bookingData.formattedDate} a las ${this.bookingData.time}<br><br>
            <em>Recibirás un correo de confirmación en breve.</em>
        `;
        
        detailsElement.innerHTML = details;
        
        // Crear efecto de fuego
        this.createFireEffect();
    }
    
    createFireEffect() {
        const confirmation = document.querySelector('.confirmation');
        
        // Crear partículas de fuego
        for (let i = 0; i < 20; i++) {
            const spark = document.createElement('div');
            spark.className = 'confirmation-spark';
            
            // Estilos para las chispas
            spark.style.cssText = `
                position: absolute;
                width: 4px;
                height: 4px;
                background: var(--color-primary);
                border-radius: 50%;
                filter: blur(1px);
                animation: floatUp 1.5s ease-out forwards;
            `;
            
            // Posición aleatoria
            const x = Math.random() * 100;
            spark.style.left = `${x}%`;
            spark.style.bottom = '0';
            
            // Animación personalizada
            spark.style.setProperty('--spark-x', `${(Math.random() - 0.5) * 100}px`);
            spark.style.setProperty('--spark-y', `-${100 + Math.random() * 100}px`);
            
            // Estilo de animación
            const style = document.createElement('style');
            style.textContent = `
                @keyframes floatUp {
                    0% {
                        transform: translate(0, 0) scale(1);
                        opacity: 1;
                    }
                    100% {
                        transform: translate(var(--spark-x), var(--spark-y)) scale(0);
                        opacity: 0;
                    }
                }
            `;
            document.head.appendChild(style);
            
            confirmation.appendChild(spark);
            
            // Remover después de la animación
            setTimeout(() => spark.remove(), 1500);
        }
    }
    
    updateTablesCount() {
        // Actualizar contador de mesas disponibles
        const tablesCount = document.getElementById('tables-count');
        let currentCount = parseInt(tablesCount.textContent);
        
        if (currentCount > 0) {
            currentCount--;
            tablesCount.textContent = currentCount;
            
            // Efecto visual
            tablesCount.style.transform = 'scale(1.2)';
            setTimeout(() => {
                tablesCount.style.transform = 'scale(1)';
            }, 300);
        }
    }
    
    resetForm() {
        // Resetear datos
        this.currentStep = 1;
        this.bookingData = {
            guests: 2,
            celebration: null,
            table: null,
            date: new Date(),
            time: '20:00'
        };
        
        // Resetear UI
        document.getElementById('guestCount').value = 2;
        document.querySelectorAll('input[type="radio"]').forEach(radio => {
            radio.checked = false;
        });
        
        // Actualizar display
        this.updateStepDisplay();
        this.updateStepIndicator();
        this.setDefaultDateTime();
    }
}

// Inicializar sistema de reservas cuando el DOM esté listo
document.addEventListener('DOMContentLoaded', () => {
    new BookingSystem();
});