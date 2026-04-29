// DOM Elements
const navItems = document.querySelectorAll('.nav-item');
const pages = document.querySelectorAll('.page');
const menuBtn = document.getElementById('menuBtn');
const sidebar = document.getElementById('sidebar');
const logoutBtn = document.getElementById('logoutBtn');
const uploadArea = document.getElementById('uploadArea');
const fileInput = document.getElementById('fileInput');
const filterBtns = document.querySelectorAll('.filter-btn');
const addSupplierBtn = document.getElementById('addSupplierBtn');

// Navigation
navItems.forEach(item => {
    item.addEventListener('click', (e) => {
        e.preventDefault();
        
        // Remove active class from all items
        navItems.forEach(nav => nav.classList.remove('active'));
        
        // Add active class to clicked item
        item.classList.add('active');
        
        // Get page name from data attribute
        const pageName = item.getAttribute('data-page');
        
        // Hide all pages
        pages.forEach(page => page.classList.remove('active'));
        
        // Show selected page
        const selectedPage = document.getElementById(`${pageName}-page`);
        if (selectedPage) {
            selectedPage.classList.add('active');
        }
        
        // Close sidebar on mobile
        if (window.innerWidth <= 768) {
            sidebar.classList.remove('active');
        }
    });
});

// Mobile Menu Toggle
menuBtn.addEventListener('click', () => {
    sidebar.classList.toggle('active');
});

// Close sidebar when clicking outside
document.addEventListener('click', (e) => {
    if (window.innerWidth <= 768) {
        if (!sidebar.contains(e.target) && !menuBtn.contains(e.target)) {
            sidebar.classList.remove('active');
        }
    }
});

// Logout
logoutBtn.addEventListener('click', () => {
    if (confirm('Tem certeza que deseja sair?')) {
        // Aqui você pode fazer logout
        console.log('Logout');
        // window.location.href = '/logout';
    }
});

// Upload Area
uploadArea.addEventListener('click', () => {
    fileInput.click();
});

uploadArea.addEventListener('dragover', (e) => {
    e.preventDefault();
    uploadArea.style.backgroundColor = 'rgba(79, 70, 229, 0.1)';
    uploadArea.style.borderColor = '#4f46e5';
});

uploadArea.addEventListener('dragleave', () => {
    uploadArea.style.backgroundColor = '';
    uploadArea.style.borderColor = '';
});

uploadArea.addEventListener('drop', (e) => {
    e.preventDefault();
    uploadArea.style.backgroundColor = '';
    uploadArea.style.borderColor = '';
    
    const files = e.dataTransfer.files;
    handleFiles(files);
});

fileInput.addEventListener('change', (e) => {
    handleFiles(e.target.files);
});

function handleFiles(files) {
    console.log('Arquivos selecionados:', files);
    
    // Aqui você pode processar os arquivos
    for (let file of files) {
        console.log(`- ${file.name} (${file.size} bytes)`);
        
        // Simular upload
        showNotification(`Arquivo "${file.name}" enviado com sucesso!`, 'success');
    }
}

// Alert Filters
filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
        // Remove active class from all buttons
        filterBtns.forEach(b => b.classList.remove('active'));
        
        // Add active class to clicked button
        btn.classList.add('active');
        
        const filter = btn.getAttribute('data-filter');
        
        // Filter alerts
        const alertCards = document.querySelectorAll('.alert-card');
        alertCards.forEach(card => {
            if (filter === 'all') {
                card.style.display = 'block';
            } else {
                if (card.classList.contains(filter)) {
                    card.style.display = 'block';
                } else {
                    card.style.display = 'none';
                }
            }
        });
    });
});

// Add Supplier Button
if (addSupplierBtn) {
    addSupplierBtn.addEventListener('click', () => {
        openModal('supplierModal');
    });
}

// Form Submission
const settingsForms = document.querySelectorAll('.settings-form');
settingsForms.forEach(form => {
    form.addEventListener('submit', (e) => {
        e.preventDefault();
        showNotification('Alterações salvas com sucesso!', 'success');
    });
});

// Notification System
function showNotification(message, type = 'info') {
    const notification = document.createElement('div');
    notification.className = `notification notification-${type}`;
    notification.textContent = message;
    
    // Add styles
    notification.style.cssText = `
        position: fixed;
        bottom: 20px;
        right: 20px;
        padding: 16px 24px;
        background-color: ${getNotificationColor(type)};
        color: white;
        border-radius: 8px;
        box-shadow: 0 10px 15px -3px rgba(0, 0, 0, 0.1);
        z-index: 9999;
        animation: slideIn 0.3s ease;
        max-width: 400px;
        word-wrap: break-word;
    `;
    
    document.body.appendChild(notification);
    
    // Remove after 3 seconds
    setTimeout(() => {
        notification.style.animation = 'slideOut 0.3s ease';
        setTimeout(() => {
            notification.remove();
        }, 300);
    }, 3000);
}

function getNotificationColor(type) {
    switch(type) {
        case 'success':
            return '#10b981';
        case 'error':
            return '#ef4444';
        case 'warning':
            return '#f59e0b';
        case 'info':
        default:
            return '#3b82f6';
    }
}

// Add animation styles
const style = document.createElement('style');
style.textContent = `
    @keyframes slideIn {
        from {
            transform: translateX(400px);
            opacity: 0;
        }
        to {
            transform: translateX(0);
            opacity: 1;
        }
    }
    
    @keyframes slideOut {
        from {
            transform: translateX(0);
            opacity: 1;
        }
        to {
            transform: translateX(400px);
            opacity: 0;
        }
    }
`;
document.head.appendChild(style);

// Button Click Handlers
document.addEventListener('click', (e) => {
    // Handle "Ver Detalhes" buttons
    if (e.target.textContent === 'Ver Detalhes') {
        showNotification('Detalhes do item em desenvolvimento', 'info');
    }
    
    // Handle "Analisar" buttons
    if (e.target.textContent === 'Analisar') {
        showNotification('Análise iniciada. Aguarde...', 'info');
    }
    
    // Handle "Resolver" buttons
    if (e.target.textContent === 'Resolver') {
        showNotification('Alerta marcado como resolvido', 'success');
    }
    
    // Handle "Editar" buttons
    if (e.target.textContent === 'Editar') {
        showNotification('Formulário de edição em desenvolvimento', 'info');
    }
    
    // Handle "Remover" buttons
    if (e.target.textContent === 'Remover') {
        if (confirm('Tem certeza que deseja remover?')) {
            showNotification('Item removido com sucesso', 'success');
        }
    }
    
    // Handle "Baixar" buttons
    if (e.target.textContent === 'Baixar') {
        showNotification('Download iniciado', 'success');
    }
    
    // Handle "Adicionar Usuário" button
    if (e.target.textContent === 'Adicionar Usuário') {
        showNotification('Formulário de novo usuário em desenvolvimento', 'info');
    }
    
    // Handle "Registrar Compra" button
    if (e.target.textContent.includes('Registrar Compra')) {
        showNotification('Formulário de nova compra em desenvolvimento', 'info');
    }
    
    // Handle "Gerar Relatório" button
    if (e.target.textContent.includes('Gerar Relatório')) {
        showNotification('Gerador de relatórios em desenvolvimento', 'info');
    }
});

// Responsive Sidebar
window.addEventListener('resize', () => {
    if (window.innerWidth > 768) {
        sidebar.classList.remove('active');
    }
});

// Initialize
console.log('ECONDOMIZA - Sistema de Auditoria Inteligente');
console.log('Versão 1.0.0');
console.log('© 2026 - Todos os direitos reservados');

// Set active page on load
const firstNavItem = document.querySelector('.nav-item.active');
if (firstNavItem) {
    const pageName = firstNavItem.getAttribute('data-page');
    const selectedPage = document.getElementById(`${pageName}-page`);
    if (selectedPage) {
        selectedPage.classList.add('active');
    }
}

// Add smooth scroll behavior
document.documentElement.style.scrollBehavior = 'smooth';

// Prevent form submission on Enter in input fields (for demo)
document.addEventListener('keypress', (e) => {
    if (e.key === 'Enter' && e.target.tagName === 'INPUT') {
        e.preventDefault();
    }
});

const purchaseBtn = document.querySelector('.btn-primary');

function openModal(id) {
    document.getElementById(id).classList.add('active');
}

function closeModal(id) {
    document.getElementById(id).classList.remove('active');
}

document.addEventListener('click', (e) => {
    if (e.target.textContent.includes('Registrar Compra')) {
        openModal('purchaseModal');
    }
});

document.getElementById('saveSupplierBtn').addEventListener('click', () => {
    showNotification('Fornecedor registrado com sucesso!', 'success');
    closeModal('supplierModal');
});

document.getElementById('savePurchaseBtn').addEventListener('click', () => {
    showNotification('Compra registrada com sucesso!', 'success');
    closeModal('purchaseModal');
});
