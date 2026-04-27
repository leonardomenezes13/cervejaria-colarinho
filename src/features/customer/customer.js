import { elements } from '../../dom/elements.js';
import { formatCep, formatCpf, formatWhatsapp } from '../../utils/formatters.js';

const STORAGE_KEY = 'colarinho-customer';

export function initCustomer() {
    bindCustomerMasks();
    loadCustomerData();
}

export function getCustomerData() {
    return {
        name: elements.customerNameInput.value.trim(),
        email: elements.emailInput.value.trim(),
        whatsapp: elements.customerWhatsappInput.value.trim(),
        cpf: elements.cpfInput.value.trim(),
        cep: elements.cepInput.value.trim(),
        street: elements.streetInput.value.trim(),
        number: elements.addressNumberInput.value.trim(),
        district: elements.districtInput.value.trim(),
        city: elements.cityInput.value.trim(),
        state: elements.stateInput.value.trim(),
        complement: elements.complementInput.value.trim()
    };
}

export function hasCustomerData() {
    const customer = getCustomerData();

    return [
        customer.name,
        customer.email,
        customer.whatsapp,
        customer.cpf,
        customer.cep,
        customer.street,
        customer.number,
        customer.district,
        customer.city,
        customer.state
    ].every(Boolean);
}

export function saveCustomerData() {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(getCustomerData()));
}

function bindCustomerMasks() {
    elements.customerWhatsappInput.addEventListener('input', () => {
        elements.customerWhatsappInput.value = formatWhatsapp(elements.customerWhatsappInput.value);
    });

    elements.cpfInput.addEventListener('input', () => {
        elements.cpfInput.value = formatCpf(elements.cpfInput.value);
    });

    elements.cepInput.addEventListener('input', () => {
        elements.cepInput.value = formatCep(elements.cepInput.value);
    });

    elements.stateInput.addEventListener('input', () => {
        elements.stateInput.value = elements.stateInput.value.replace(/[^a-z]/gi, '').slice(0, 2).toUpperCase();
    });
}

function loadCustomerData() {
    const savedCustomerData = localStorage.getItem(STORAGE_KEY);

    if (!savedCustomerData) {
        return;
    }

    const customer = JSON.parse(savedCustomerData);
    elements.customerNameInput.value = customer.name || '';
    elements.emailInput.value = customer.email || '';
    elements.customerWhatsappInput.value = customer.whatsapp || '';
    elements.cpfInput.value = customer.cpf || '';
    elements.cepInput.value = customer.cep || '';
    elements.streetInput.value = customer.street || '';
    elements.addressNumberInput.value = customer.number || '';
    elements.districtInput.value = customer.district || '';
    elements.cityInput.value = customer.city || '';
    elements.stateInput.value = customer.state || '';
    elements.complementInput.value = customer.complement || '';
}
