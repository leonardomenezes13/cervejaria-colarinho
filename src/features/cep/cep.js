import { elements } from '../../dom/elements.js';
import { showNotification } from '../../ui/notifications.js';

export function initCepSearch() {
    elements.searchCepBtn.addEventListener('click', searchCep);
}

export async function searchCep() {
    const cep = elements.cepInput.value.replace(/\D/g, '');

    if (cep.length !== 8) {
        showNotification('Informe um CEP valido com 8 numeros.');
        return;
    }

    elements.searchCepBtn.disabled = true;
    elements.searchCepBtn.textContent = 'Buscando...';

    try {
        const response = await fetch(`https://viacep.com.br/ws/${cep}/json/`);
        const data = await response.json();

        if (data.erro) {
            showNotification('CEP nao encontrado.');
            return;
        }

        elements.streetInput.value = data.logradouro || '';
        elements.districtInput.value = data.bairro || '';
        elements.cityInput.value = data.localidade || '';
        elements.stateInput.value = data.uf || '';
        showNotification('Endereco encontrado com sucesso.');
    } catch (error) {
        showNotification('Nao foi possivel buscar o CEP agora.');
    } finally {
        elements.searchCepBtn.disabled = false;
        elements.searchCepBtn.textContent = 'Buscar CEP';
    }
}
