import './main.scss';
import 'bootstrap/dist/js/bootstrap.bundle.min.js';
import { validateForm } from './utils/validation.js';

// 表单构建器应用
class FormBuilder {
    constructor() {
        this.formFields = [];
        this.selectedField = null;
        this.draggedElement = null;
        this.init();
    }

    init() {
        this.setupDragAndDrop();
        this.setupEventListeners();
    }

    setupDragAndDrop() {
        const toolbox = document.getElementById('toolbox');
        const canvas = document.getElementById('canvas');

        // 拖拽开始
        toolbox.addEventListener('dragstart', (e) => {
            if (e.target.closest('.draggable')) {
                this.draggedElement = e.target.closest('.draggable');
                e.dataTransfer.effectAllowed = 'copy';
                e.dataTransfer.setData('text/plain', this.draggedElement.dataset.type);
                this.draggedElement.classList.add('dragging');
            }
        });

        // 拖拽结束
        toolbox.addEventListener('dragend', (e) => {
            if (e.target.closest('.draggable')) {
                this.draggedElement.classList.remove('dragging');
            }
        });

        // 放置区域事件
        canvas.addEventListener('dragover', (e) => {
            e.preventDefault();
            e.dataTransfer.dropEffect = 'copy';
            canvas.classList.add('border-primary');
        });

        canvas.addEventListener('dragleave', () => {
            canvas.classList.remove('border-primary');
        });

        canvas.addEventListener('drop', (e) => {
            e.preventDefault();
            canvas.classList.remove('border-primary');
            
            const type = e.dataTransfer.getData('text/plain');
            if (type) {
                this.addField(type);
            }
        });
    }

    setupEventListeners() {
        // 清空表单
        document.getElementById('clearForm').addEventListener('click', () => {
            if (confirm('确定要清空所有表单控件吗？')) {
                this.clearForm();
            }
        });

        // 导出JSON
        document.getElementById('exportJSON').addEventListener('click', () => {
            this.exportJSON();
        });

        // 导出HTML
        document.getElementById('exportHTML').addEventListener('click', () => {
            this.exportHTML();
        });

        // 预览表单
        document.getElementById('previewForm').addEventListener('click', () => {
            this.previewForm();
        });

        // 预览表单提交
        document.getElementById('submitPreviewForm').addEventListener('click', () => {
            this.submitPreviewForm();
        });

        // 画布点击事件
        document.getElementById('canvas').addEventListener('click', (e) => {
            if (e.target.closest('.form-control-item')) {
                const fieldElement = e.target.closest('.form-control-item');
                this.selectField(fieldElement);
            } else if (!e.target.closest('.remove-control')) {
                this.deselectAllFields();
                this.clearConfigPanel();
            }
        });

        // 删除控件事件
        document.getElementById('canvas').addEventListener('click', (e) => {
            if (e.target.closest('.remove-control')) {
                e.stopPropagation();
                const fieldElement = e.target.closest('.form-control-item');
                this.removeField(fieldElement);
            }
        });
    }

    addField(type) {
        // 移除空状态
        const emptyState = document.querySelector('.empty-state');
        if (emptyState) {
            emptyState.remove();
        }

        // 创建新字段
        const fieldId = `field-${Date.now()}`;
        const fieldConfig = this.getDefaultFieldConfig(type, fieldId);
        
        this.formFields.push(fieldConfig);
        
        // 渲染字段
        const fieldElement = this.renderField(fieldConfig);
        document.getElementById('canvas').appendChild(fieldElement);
        
        // 自动选中新添加的字段
        this.selectField(fieldElement);
    }

    getDefaultFieldConfig(type, id) {
        const labels = {
            text: '单行文本',
            textarea: '多行文本',
            select: '下拉选择',
            radio: '单选按钮',
            checkbox: '复选框',
            date: '日期选择器',
            number: '数字输入',
            email: '邮箱输入',
            phone: '电话输入',
            button: '按钮'
        };

        return {
            id: id,
            type: type,
            label: labels[type],
            name: `field_${Date.now()}`,
            placeholder: `请输入${labels[type]}`,
            required: false,
            options: type === 'select' || type === 'radio' || type === 'checkbox' ?
                [{ label: '选项1', value: 'option1' }, { label: '选项2', value: 'option2' }] : [],
            validation: [],
            value: ''
        };
    }

    renderField(fieldConfig) {
        const container = document.createElement('div');
        container.className = 'form-control-item';
        container.dataset.id = fieldConfig.id;

        let fieldHTML = '';

        switch (fieldConfig.type) {
            case 'text':
            case 'number':
            case 'email':
            case 'phone':
                fieldHTML = `
                    <div class="mb-2">
                        <label class="form-label">${fieldConfig.label}</label>
                        <input type="${fieldConfig.type}" class="form-control" placeholder="${fieldConfig.placeholder}" ${fieldConfig.required ? 'required' : ''}>
                    </div>
                `;
                break;
            case 'textarea':
                fieldHTML = `
                    <div class="mb-2">
                        <label class="form-label">${fieldConfig.label}</label>
                        <textarea class="form-control" rows="3" placeholder="${fieldConfig.placeholder}" ${fieldConfig.required ? 'required' : ''}></textarea>
                    </div>
                `;
                break;
            case 'select':
                fieldHTML = `
                    <div class="mb-2">
                        <label class="form-label">${fieldConfig.label}</label>
                        <select class="form-control" ${fieldConfig.required ? 'required' : ''}>
                            ${fieldConfig.options.map(opt => `<option value="${opt.value}">${opt.label}</option>`).join('')}
                        </select>
                    </div>
                `;
                break;
            case 'radio':
                fieldHTML = `
                    <div class="mb-2">
                        <label class="form-label d-block">${fieldConfig.label}</label>
                        ${fieldConfig.options.map(opt => `
                            <div class="form-check form-check-inline">
                                <input class="form-check-input" type="radio" name="${fieldConfig.name}" value="${opt.value}">
                                <label class="form-check-label">${opt.label}</label>
                            </div>
                        `).join('')}
                    </div>
                `;
                break;
            case 'checkbox':
                fieldHTML = `
                    <div class="mb-2">
                        <label class="form-label d-block">${fieldConfig.label}</label>
                        ${fieldConfig.options.map(opt => `
                            <div class="form-check form-check-inline">
                                <input class="form-check-input" type="checkbox" name="${fieldConfig.name}" value="${opt.value}">
                                <label class="form-check-label">${opt.label}</label>
                            </div>
                        `).join('')}
                    </div>
                `;
                break;
            case 'date':
                fieldHTML = `
                    <div class="mb-2">
                        <label class="form-label">${fieldConfig.label}</label>
                        <input type="date" class="form-control" ${fieldConfig.required ? 'required' : ''}>
                    </div>
                `;
                break;
            case 'button':
                fieldHTML = `
                    <div class="mb-2">
                        <button type="button" class="btn btn-primary">${fieldConfig.label}</button>
                    </div>
                `;
                break;
        }

        container.innerHTML = `
            ${fieldHTML}
            <div class="remove-control">
                <i class="fas fa-times-circle fa-lg"></i>
            </div>
        `;

        return container;
    }

    selectField(fieldElement) {
        this.deselectAllFields();
        fieldElement.classList.add('selected');
        this.selectedField = this.formFields.find(f => f.id === fieldElement.dataset.id);
        this.renderConfigPanel();
    }

    deselectAllFields() {
        document.querySelectorAll('.form-control-item').forEach(el => {
            el.classList.remove('selected');
        });
    }

    removeField(fieldElement) {
        const fieldId = fieldElement.dataset.id;
        this.formFields = this.formFields.filter(f => f.id !== fieldId);
        fieldElement.remove();
        
        // 如果没有字段了，显示空状态
        if (this.formFields.length === 0) {
            this.showEmptyState();
        }
        
        this.clearConfigPanel();
    }

    showEmptyState() {
        const canvas = document.getElementById('canvas');
        canvas.innerHTML = `
            <div class="text-center text-muted empty-state">
                <i class="fas fa-arrow-down fa-3x mb-3"></i>
                <p>从左侧拖拽表单控件到此处</p>
            </div>
        `;
    }

    clearForm() {
        this.formFields = [];
        this.selectedField = null;
        this.showEmptyState();
        this.clearConfigPanel();
    }

    clearConfigPanel() {
        document.getElementById('configPanel').innerHTML = `
            <div class="text-center text-muted">
                <p>选择一个控件进行配置</p>
            </div>
        `;
    }

    renderConfigPanel() {
        if (!this.selectedField) return;

        const configPanel = document.getElementById('configPanel');
        
        let optionsHTML = '';
        if (this.selectedField.options && this.selectedField.options.length > 0) {
            optionsHTML = `
                <div class="mb-3">
                    <label class="form-label">选项配置</label>
                    <div id="optionsContainer">
                        ${this.selectedField.options.map((opt, index) => `
                            <div class="input-group mb-2">
                                <input type="text" class="form-control option-label" placeholder="选项标签" value="${opt.label}" data-index="${index}">
                                <input type="text" class="form-control option-value" placeholder="选项值" value="${opt.value}" data-index="${index}">
                                <button type="button" class="btn btn-danger remove-option" data-index="${index}">
                                    <i class="fas fa-times"></i>
                                </button>
                            </div>
                        `).join('')}
                    </div>
                    <button type="button" class="btn btn-outline-secondary btn-sm mt-2" id="addOption">
                        <i class="fas fa-plus me-1"></i>添加选项
                    </button>
                </div>
            `;
        }

        let validationHTML = '';
        validationHTML = `
            <div class="mb-3">
                <label class="form-label">验证规则</label>
                <div class="form-check">
                    <input class="form-check-input" type="checkbox" id="requiredCheck" ${this.selectedField.required ? 'checked' : ''}>
                    <label class="form-check-label" for="requiredCheck">
                        必填项
                    </label>
                </div>
            </div>
        `;

        configPanel.innerHTML = `
            <form id="fieldConfigForm">
                <div class="mb-3">
                    <label class="form-label">控件标签</label>
                    <input type="text" class="form-control" id="fieldLabel" value="${this.selectedField.label}">
                </div>
                <div class="mb-3">
                    <label class="form-label">字段名称</label>
                    <input type="text" class="form-control" id="fieldName" value="${this.selectedField.name}">
                </div>
                <div class="mb-3">
                    <label class="form-label">占位提示</label>
                    <input type="text" class="form-control" id="fieldPlaceholder" value="${this.selectedField.placeholder}">
                </div>
                ${validationHTML}
                ${optionsHTML}
                <button type="button" class="btn btn-primary w-100" id="saveConfig">
                    <i class="fas fa-save me-1"></i>保存配置
                </button>
            </form>
        `;

        this.setupConfigEventListeners();
    }

    setupConfigEventListeners() {
        // 保存配置
        document.getElementById('saveConfig').addEventListener('click', () => {
            this.saveFieldConfig();
        });

        // 添加选项
        const addOptionBtn = document.getElementById('addOption');
        if (addOptionBtn) {
            addOptionBtn.addEventListener('click', () => {
                this.addOption();
            });
        }

        // 删除选项
        document.querySelectorAll('.remove-option').forEach(btn => {
            btn.addEventListener('click', (e) => {
                const index = parseInt(e.target.closest('.remove-option').dataset.index);
                this.removeOption(index);
            });
        });
    }

    saveFieldConfig() {
        if (!this.selectedField) return;

        this.selectedField.label = document.getElementById('fieldLabel').value;
        this.selectedField.name = document.getElementById('fieldName').value;
        this.selectedField.placeholder = document.getElementById('fieldPlaceholder').value;
        this.selectedField.required = document.getElementById('requiredCheck').checked;

        // 保存选项
        if (this.selectedField.options) {
            this.selectedField.options = [];
            document.querySelectorAll('.option-label').forEach((labelInput, index) => {
                const valueInput = document.querySelectorAll('.option-value')[index];
                if (labelInput.value && valueInput.value) {
                    this.selectedField.options.push({
                        label: labelInput.value,
                        value: valueInput.value
                    });
                }
            });
        }

        // 更新画布中的控件
        this.updateFieldInCanvas();

        // 显示成功提示
        this.showToast('配置已保存', 'success');
    }

    updateFieldInCanvas() {
        const fieldElement = document.querySelector(`[data-id="${this.selectedField.id}"]`);
        if (fieldElement) {
            const newElement = this.renderField(this.selectedField);
            fieldElement.replaceWith(newElement);
        }
    }

    addOption() {
        if (!this.selectedField) return;

        this.selectedField.options.push({
            label: `选项${this.selectedField.options.length + 1}`,
            value: `option${this.selectedField.options.length + 1}`
        });

        this.renderConfigPanel();
    }

    removeOption(index) {
        if (!this.selectedField || this.selectedField.options.length <= 1) return;

        this.selectedField.options.splice(index, 1);
        this.renderConfigPanel();
    }

    exportJSON() {
        const dataStr = JSON.stringify(this.formFields, null, 2);
        const dataBlob = new Blob([dataStr], { type: 'application/json' });
        this.downloadFile(dataBlob, 'form-builder-config.json');
    }

    exportHTML() {
        let html = `
<!DOCTYPE html>
<html lang="zh-CN">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>导出的表单</title>
    <link href="https://cdn.jsdelivr.net/npm/bootstrap@5.3.0/dist/css/bootstrap.min.css" rel="stylesheet">
</head>
<body>
    <div class="container mt-5">
        <form id="exportedForm" class="needs-validation" novalidate>
`;

        this.formFields.forEach(field => {
            switch (field.type) {
                case 'text':
                case 'number':
                case 'email':
                case 'phone':
                    html += `
            <div class="mb-3">
                <label class="form-label">${field.label}</label>
                <input type="${field.type}" class="form-control" name="${field.name}" placeholder="${field.placeholder}" ${field.required ? 'required' : ''}>
                ${field.required ? '<div class="invalid-feedback">此字段为必填项</div>' : ''}
            </div>
                    `;
                    break;
                case 'textarea':
                    html += `
            <div class="mb-3">
                <label class="form-label">${field.label}</label>
                <textarea class="form-control" name="${field.name}" rows="3" placeholder="${field.placeholder}" ${field.required ? 'required' : ''}></textarea>
                ${field.required ? '<div class="invalid-feedback">此字段为必填项</div>' : ''}
            </div>
                    `;
                    break;
                case 'select':
                    html += `
            <div class="mb-3">
                <label class="form-label">${field.label}</label>
                <select class="form-control" name="${field.name}" ${field.required ? 'required' : ''}>
                    ${field.options.map(opt => `<option value="${opt.value}">${opt.label}</option>`).join('')}
                </select>
                ${field.required ? '<div class="invalid-feedback">请选择一个选项</div>' : ''}
            </div>
                    `;
                    break;
                case 'radio':
                    html += `
            <div class="mb-3">
                <label class="form-label d-block">${field.label}</label>
                ${field.options.map(opt => `
                <div class="form-check form-check-inline">
                    <input class="form-check-input" type="radio" name="${field.name}" value="${opt.value}" ${field.required ? 'required' : ''}>
                    <label class="form-check-label">${opt.label}</label>
                </div>
                `).join('')}
                ${field.required ? '<div class="invalid-feedback">请选择一个选项</div>' : ''}
            </div>
                    `;
                    break;
                case 'checkbox':
                    html += `
            <div class="mb-3">
                <label class="form-label d-block">${field.label}</label>
                ${field.options.map(opt => `
                <div class="form-check form-check-inline">
                    <input class="form-check-input" type="checkbox" name="${field.name}[]" value="${opt.value}">
                    <label class="form-check-label">${opt.label}</label>
                </div>
                `).join('')}
            </div>
                    `;
                    break;
                case 'date':
                    html += `
            <div class="mb-3">
                <label class="form-label">${field.label}</label>
                <input type="date" class="form-control" name="${field.name}" ${field.required ? 'required' : ''}>
                ${field.required ? '<div class="invalid-feedback">此字段为必填项</div>' : ''}
            </div>
                    `;
                    break;
                case 'button':
                    html += `
            <button type="submit" class="btn btn-primary">${field.label}</button>
                    `;
                    break;
            }
        });

        html += `
        </form>
    </div>
    <script src="https://cdn.jsdelivr.net/npm/bootstrap@5.3.0/dist/js/bootstrap.bundle.min.js"></script>
    <script>
        (() => {
            'use strict'
            const forms = document.querySelectorAll('.needs-validation')
            Array.from(forms).forEach(form => {
                form.addEventListener('submit', event => {
                    if (!form.checkValidity()) {
                        event.preventDefault()
                        event.stopPropagation()
                    }
                    form.classList.add('was-validated')
                }, false)
            })
        })()
    </script>
</body>
</html>
        `;

        const dataBlob = new Blob([html], { type: 'text/html' });
        this.downloadFile(dataBlob, 'exported-form.html');
    }

    previewForm() {
        const previewContent = document.getElementById('previewContent');
        let html = `<form id="previewForm" class="needs-validation" novalidate>`;

        this.formFields.forEach(field => {
            switch (field.type) {
                case 'text':
                case 'number':
                case 'email':
                case 'phone':
                    html += `
            <div class="mb-3">
                <label class="form-label">${field.label}</label>
                <input type="${field.type}" class="form-control" name="${field.name}" placeholder="${field.placeholder}" ${field.required ? 'required' : ''}>
            </div>
                    `;
                    break;
                case 'textarea':
                    html += `
            <div class="mb-3">
                <label class="form-label">${field.label}</label>
                <textarea class="form-control" name="${field.name}" rows="3" placeholder="${field.placeholder}" ${field.required ? 'required' : ''}></textarea>
            </div>
                    `;
                    break;
                case 'select':
                    html += `
            <div class="mb-3">
                <label class="form-label">${field.label}</label>
                <select class="form-control" name="${field.name}" ${field.required ? 'required' : ''}>
                    ${field.options.map(opt => `<option value="${opt.value}">${opt.label}</option>`).join('')}
                </select>
            </div>
                    `;
                    break;
                case 'radio':
                    html += `
            <div class="mb-3">
                <label class="form-label d-block">${field.label}</label>
                ${field.options.map(opt => `
                <div class="form-check form-check-inline">
                    <input class="form-check-input" type="radio" name="${field.name}" value="${opt.value}" ${field.required ? 'required' : ''}>
                    <label class="form-check-label">${opt.label}</label>
                </div>
                `).join('')}
            </div>
                    `;
                    break;
                case 'checkbox':
                    html += `
            <div class="mb-3">
                <label class="form-label d-block">${field.label}</label>
                ${field.options.map(opt => `
                <div class="form-check form-check-inline">
                    <input class="form-check-input" type="checkbox" name="${field.name}[]" value="${opt.value}">
                    <label class="form-check-label">${opt.label}</label>
                </div>
                `).join('')}
            </div>
                    `;
                    break;
                case 'date':
                    html += `
            <div class="mb-3">
                <label class="form-label">${field.label}</label>
                <input type="date" class="form-control" name="${field.name}" ${field.required ? 'required' : ''}>
            </div>
                    `;
                    break;
            }
        });

        html += `</form>`;
        previewContent.innerHTML = html;
    }

    submitPreviewForm() {
        const form = document.getElementById('previewForm');
        const formData = new FormData(form);
        const data = Object.fromEntries(formData.entries());

        // 验证表单
        const rules = {};
        this.formFields.forEach(field => {
            const fieldRules = [];
            if (field.required) {
                fieldRules.push({ type: 'required', message: `${field.label} 为必填项` });
            }
            if (field.type === 'email') {
                fieldRules.push({ type: 'email', message: '请输入有效的邮箱地址' });
            }
            rules[field.name] = fieldRules;
        });

        const validationResult = validateForm(form, rules);

        if (validationResult.isValid) {
            this.showToast('表单验证通过！', 'success');
            console.log('表单数据:', data);
        } else {
            this.showToast('表单验证失败，请检查必填项', 'error');
            // 显示错误提示
            this.displayValidationErrors(form, validationResult.errors);
        }
    }

    displayValidationErrors(form, errors) {
        // 清除之前的错误
        form.querySelectorAll('.is-invalid').forEach(el => el.classList.remove('is-invalid'));
        form.querySelectorAll('.invalid-feedback').forEach(el => el.remove());

        // 显示新错误
        Object.keys(errors).forEach(fieldName => {
            const field = form.querySelector(`[name="${fieldName}"]`);
            if (field) {
                field.classList.add('is-invalid');
                const errorDiv = document.createElement('div');
                errorDiv.className = 'invalid-feedback';
                errorDiv.textContent = errors[fieldName][0];
                field.parentElement.appendChild(errorDiv);
            }
        });
    }

    downloadFile(blob, filename) {
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = filename;
        document.body.appendChild(a);
        a.click();
        document.body.removeChild(a);
        URL.revokeObjectURL(url);
    }

    showToast(message, type = 'info') {
        // 创建toast容器
        let toastContainer = document.getElementById('toastContainer');
        if (!toastContainer) {
            toastContainer = document.createElement('div');
            toastContainer.id = 'toastContainer';
            toastContainer.className = 'position-fixed top-0 end-0 p-3';
            toastContainer.style.zIndex = '11';
            document.body.appendChild(toastContainer);
        }

        const toastId = `toast-${Date.now()}`;
        const toastHTML = `
            <div id="${toastId}" class="toast align-items-center text-bg-${type === 'success' ? 'success' : type === 'error' ? 'danger' : 'info'} border-0" role="alert">
                <div class="d-flex">
                    <div class="toast-body">
                        ${message}
                    </div>
                    <button type="button" class="btn-close btn-close-white me-2 m-auto" data-bs-dismiss="toast"></button>
                </div>
            </div>
        `;

        toastContainer.insertAdjacentHTML('beforeend', toastHTML);

        const toast = new bootstrap.Toast(document.getElementById(toastId));
        toast.show();

        // 自动移除toast元素
        setTimeout(() => {
            const el = document.getElementById(toastId);
            if (el) el.remove();
        }, 5000);
    }
}

// 初始化应用
document.addEventListener('DOMContentLoaded', () => {
    new FormBuilder();
});

// 导出给全局使用
window.FormBuilder = FormBuilder;