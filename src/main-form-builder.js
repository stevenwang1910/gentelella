// Main Form Builder Entry Point
import './main.scss';
import './modules/forms';
import './modules/form-builder.scss';
import 'bootstrap';

// Import additional libraries for form builder
import Sortable from 'sortablejs';

// Form Builder Module
class FormBuilder {
  constructor() {
    this.formElements = [];
    this.currentElement = null;
    this.init();
  }

  init() {
    this.setupDragAndDrop();
    this.setupEventListeners();
    this.setupSidebarMenu();
    this.updatePreview();
  }

  setupDragAndDrop() {
    // Make form elements draggable
    const draggableElements = document.querySelectorAll('.draggable-element');
    draggableElements.forEach(element => {
      element.setAttribute('draggable', 'true');
      element.addEventListener('dragstart', this.handleDragStart.bind(this));
    });

    // Make form canvas droppable
    const formCanvas = document.getElementById('form-canvas');
    formCanvas.addEventListener('dragover', this.handleDragOver.bind(this));
    formCanvas.addEventListener('drop', this.handleDrop.bind(this));

    // Enable sorting of form elements
    Sortable.create(formCanvas, {
      animation: 150,
      handle: '.drag-handle',
      ghostClass: 'sortable-ghost',
      onEnd: this.updatePreview.bind(this)
    });
  }

  handleDragStart(e) {
    e.dataTransfer.setData('text/plain', e.target.dataset.type);
    e.target.classList.add('dragging');
  }

  handleDragOver(e) {
    e.preventDefault();
    e.target.classList.add('dragover');
  }

  handleDrop(e) {
    e.preventDefault();
    e.target.classList.remove('dragover');
    const elementType = e.dataTransfer.getData('text/plain');
    this.addElementToCanvas(elementType);
    document.querySelector('.dragging')?.classList.remove('dragging');
  }

  addElementToCanvas(type) {
    const elementId = `element-${Date.now()}`;
    const element = this.createElement(type, elementId);
    document.getElementById('form-canvas').appendChild(element);
    this.formElements.push({ id: elementId, type: type });
    this.updatePreview();
  }

  createElement(type, id) {
    const element = document.createElement('div');
    element.className = 'form-element';
    element.id = id;
    
    const dragHandle = document.createElement('div');
    dragHandle.className = 'drag-handle';
    dragHandle.innerHTML = '<i class="fas fa-grip-vertical"></i>';
    
    const elementContent = document.createElement('div');
    elementContent.className = 'element-content';
    
    const elementActions = document.createElement('div');
    elementActions.className = 'element-actions';
    elementActions.innerHTML = `
      <button class="btn btn-sm btn-primary edit-element" data-id="${id}"><i class="fas fa-pencil"></i></button>
      <button class="btn btn-sm btn-danger delete-element" data-id="${id}"><i class="fas fa-trash"></i></button>
    `;
    
    switch (type) {
      case 'text':
        elementContent.innerHTML = `
          <div class="mb-3">
            <label class="form-label">Text Input</label>
            <input type="text" class="form-control" placeholder="Enter text">
          </div>
        `;
        break;
      case 'email':
        elementContent.innerHTML = `
          <div class="mb-3">
            <label class="form-label">Email Input</label>
            <input type="email" class="form-control" placeholder="Enter email">
          </div>
        `;
        break;
      case 'password':
        elementContent.innerHTML = `
          <div class="mb-3">
            <label class="form-label">Password Input</label>
            <input type="password" class="form-control" placeholder="Enter password">
          </div>
        `;
        break;
      case 'number':
        elementContent.innerHTML = `
          <div class="mb-3">
            <label class="form-label">Number Input</label>
            <input type="number" class="form-control" placeholder="Enter number">
          </div>
        `;
        break;
      case 'textarea':
        elementContent.innerHTML = `
          <div class="mb-3">
            <label class="form-label">Textarea</label>
            <textarea class="form-control" rows="3" placeholder="Enter text"></textarea>
          </div>
        `;
        break;
      case 'select':
        elementContent.innerHTML = `
          <div class="mb-3">
            <label class="form-label">Dropdown</label>
            <select class="form-control">
              <option value="">Select an option</option>
              <option value="option1">Option 1</option>
              <option value="option2">Option 2</option>
              <option value="option3">Option 3</option>
            </select>
          </div>
        `;
        break;
      case 'radio':
        elementContent.innerHTML = `
          <div class="mb-3">
            <label class="form-label">Radio Buttons</label>
            <div class="form-check">
              <input class="form-check-input" type="radio" name="radio-options" id="radio-option1" value="option1">
              <label class="form-check-label" for="radio-option1">Option 1</label>
            </div>
            <div class="form-check">
              <input class="form-check-input" type="radio" name="radio-options" id="radio-option2" value="option2">
              <label class="form-check-label" for="radio-option2">Option 2</label>
            </div>
          </div>
        `;
        break;
      case 'checkbox':
        elementContent.innerHTML = `
          <div class="mb-3">
            <label class="form-label">Checkboxes</label>
            <div class="form-check">
              <input class="form-check-input" type="checkbox" name="checkbox-options" id="checkbox-option1" value="option1">
              <label class="form-check-label" for="checkbox-option1">Option 1</label>
            </div>
            <div class="form-check">
              <input class="form-check-input" type="checkbox" name="checkbox-options" id="checkbox-option2" value="option2">
              <label class="form-check-label" for="checkbox-option2">Option 2</label>
            </div>
          </div>
        `;
        break;
      case 'date':
        elementContent.innerHTML = `
          <div class="mb-3">
            <label class="form-label">Date Picker</label>
            <input type="date" class="form-control">
          </div>
        `;
        break;
      case 'time':
        elementContent.innerHTML = `
          <div class="mb-3">
            <label class="form-label">Time Picker</label>
            <input type="time" class="form-control">
          </div>
        `;
        break;
      case 'button':
        elementContent.innerHTML = `
          <div class="mb-3">
            <button type="button" class="btn btn-secondary">Button</button>
          </div>
        `;
        break;
      case 'submit':
        elementContent.innerHTML = `
          <div class="mb-3">
            <button type="submit" class="btn btn-primary">Submit</button>
          </div>
        `;
        break;
    }
    
    element.appendChild(dragHandle);
    element.appendChild(elementContent);
    element.appendChild(elementActions);
    
    return element;
  }

  setupEventListeners() {
    // Add element button
    document.getElementById('add-element-btn').addEventListener('click', () => {
      // Show modal to select element type
      this.showElementSelectorModal();
    });

    // Clear form button
    document.getElementById('clear-form-btn').addEventListener('click', () => {
      if (confirm('Are you sure you want to clear the form?')) {
        document.getElementById('form-canvas').innerHTML = '';
        this.formElements = [];
        this.updatePreview();
      }
    });

    // Export form button
    document.getElementById('export-form-btn').addEventListener('click', () => {
      this.exportForm();
    });

    // Form configuration changes
    document.getElementById('form-config').addEventListener('change', () => {
      this.updatePreview();
    });

    // Edit element button
    document.addEventListener('click', (e) => {
      if (e.target.closest('.edit-element')) {
        const elementId = e.target.closest('.edit-element').dataset.id;
        this.editElement(elementId);
      }
    });

    // Delete element button
    document.addEventListener('click', (e) => {
      if (e.target.closest('.delete-element')) {
        const elementId = e.target.closest('.delete-element').dataset.id;
        this.deleteElement(elementId);
      }
    });

    // Menu toggle button
    document.getElementById('menu_toggle').addEventListener('click', () => {
      document.body.classList.toggle('nav-md');
      document.body.classList.toggle('nav-sm');
    });
  }

  setupSidebarMenu() {
    // Make sidebar menu items clickable
    const menuItems = document.querySelectorAll('.side-menu li a');
    menuItems.forEach(item => {
      item.addEventListener('click', (e) => {
        // Prevent default action if it's a parent menu item
        const parentLi = item.closest('li');
        if (parentLi.querySelector('.child_menu')) {
          e.preventDefault();
          parentLi.classList.toggle('active');
          const childMenu = parentLi.querySelector('.child_menu');
          if (childMenu) {
            childMenu.classList.toggle('opened');
          }
        }
      });
    });
  }

  showElementSelectorModal() {
    // Create modal
    const modal = document.createElement('div');
    modal.className = 'modal fade show';
    modal.style.display = 'block';
    modal.innerHTML = `
      <div class="modal-dialog">
        <div class="modal-content">
          <div class="modal-header">
            <h5 class="modal-title">Select Form Element</h5>
            <button type="button" class="btn-close" data-bs-dismiss="modal"></button>
          </div>
          <div class="modal-body">
            <div class="list-group">
              <button type="button" class="list-group-item list-group-item-action" data-type="text">Text Input</button>
              <button type="button" class="list-group-item list-group-item-action" data-type="email">Email Input</button>
              <button type="button" class="list-group-item list-group-item-action" data-type="password">Password Input</button>
              <button type="button" class="list-group-item list-group-item-action" data-type="number">Number Input</button>
              <button type="button" class="list-group-item list-group-item-action" data-type="textarea">Textarea</button>
              <button type="button" class="list-group-item list-group-item-action" data-type="select">Dropdown</button>
              <button type="button" class="list-group-item list-group-item-action" data-type="radio">Radio Buttons</button>
              <button type="button" class="list-group-item list-group-item-action" data-type="checkbox">Checkboxes</button>
              <button type="button" class="list-group-item list-group-item-action" data-type="date">Date Picker</button>
              <button type="button" class="list-group-item list-group-item-action" data-type="time">Time Picker</button>
              <button type="button" class="list-group-item list-group-item-action" data-type="button">Button</button>
              <button type="button" class="list-group-item list-group-item-action" data-type="submit">Submit Button</button>
            </div>
          </div>
        </div>
      </div>
    `;
    
    document.body.appendChild(modal);
    
    // Add event listeners to modal buttons
    modal.querySelectorAll('.list-group-item').forEach(btn => {
      btn.addEventListener('click', () => {
        const type = btn.dataset.type;
        this.addElementToCanvas(type);
        document.body.removeChild(modal);
      });
    });
    
    // Close modal when clicking outside
    modal.addEventListener('click', (e) => {
      if (e.target === modal) {
        document.body.removeChild(modal);
      }
    });
  }

  editElement(elementId) {
    // Find the element
    const element = document.getElementById(elementId);
    if (!element) return;
    
    // Show edit modal
    const modal = document.createElement('div');
    modal.className = 'modal fade show';
    modal.style.display = 'block';
    modal.innerHTML = `
      <div class="modal-dialog">
        <div class="modal-content">
          <div class="modal-header">
            <h5 class="modal-title">Edit Element</h5>
            <button type="button" class="btn-close" data-bs-dismiss="modal"></button>
          </div>
          <div class="modal-body">
            <form id="edit-element-form">
              <div class="mb-3">
                <label class="form-label">Label</label>
                <input type="text" class="form-control" id="element-label" value="${element.querySelector('.form-label')?.textContent || 'Element'}">
              </div>
              <div class="mb-3">
                <label class="form-label">Placeholder</label>
                <input type="text" class="form-control" id="element-placeholder" value="${element.querySelector('input, textarea')?.placeholder || ''}">
              </div>
              <div class="mb-3">
                <label class="form-label">Required</label>
                <input type="checkbox" class="form-check-input" id="element-required">
              </div>
              <div class="mb-3">
                <label class="form-label">Validation</label>
                <select class="form-control" id="element-validation">
                  <option value="">No Validation</option>
                  <option value="email">Email</option>
                  <option value="number">Number</option>
                  <option value="url">URL</option>
                </select>
              </div>
            </form>
          </div>
          <div class="modal-footer">
            <button type="button" class="btn btn-secondary" data-bs-dismiss="modal">Cancel</button>
            <button type="button" class="btn btn-primary" id="save-element-btn">Save Changes</button>
          </div>
        </div>
      </div>
    `;
    
    document.body.appendChild(modal);
    
    // Save changes button
    document.getElementById('save-element-btn').addEventListener('click', () => {
      const label = document.getElementById('element-label').value;
      const placeholder = document.getElementById('element-placeholder').value;
      const required = document.getElementById('element-required').checked;
      const validation = document.getElementById('element-validation').value;
      
      // Update element
      if (element.querySelector('.form-label')) {
        element.querySelector('.form-label').textContent = label;
      }
      
      if (element.querySelector('input, textarea')) {
        const input = element.querySelector('input, textarea');
        input.placeholder = placeholder;
        input.required = required;
        
        if (validation) {
          input.setAttribute('pattern', validation);
        } else {
          input.removeAttribute('pattern');
        }
      }
      
      document.body.removeChild(modal);
      this.updatePreview();
    });
    
    // Close modal when clicking outside
    modal.addEventListener('click', (e) => {
      if (e.target === modal) {
        document.body.removeChild(modal);
      }
    });
  }

  deleteElement(elementId) {
    if (confirm('Are you sure you want to delete this element?')) {
      const element = document.getElementById(elementId);
      if (element) {
        element.remove();
        this.formElements = this.formElements.filter(el => el.id !== elementId);
        this.updatePreview();
      }
    }
  }

  updatePreview() {
    const formName = document.getElementById('form-name').value;
    const formAction = document.getElementById('form-action').value;
    const formMethod = document.getElementById('form-method').value;
    const formCanvas = document.getElementById('form-canvas');
    const formPreview = document.getElementById('form-preview');
    
    let previewHtml = `
      <h4>${formName}</h4>
      <form action="${formAction}" method="${formMethod}">
    `;
    
    // Add form elements
    const elements = formCanvas.querySelectorAll('.element-content');
    elements.forEach(element => {
      previewHtml += element.innerHTML;
    });
    
    previewHtml += `</form>`;
    formPreview.innerHTML = previewHtml;
  }

  exportForm() {
    const formName = document.getElementById('form-name').value;
    const formAction = document.getElementById('form-action').value;
    const formMethod = document.getElementById('form-method').value;
    const formCanvas = document.getElementById('form-canvas');
    
    let formHtml = `
      <!DOCTYPE html>
      <html lang="en">
        <head>
          <meta charset="UTF-8">
          <meta name="viewport" content="width=device-width, initial-scale=1.0">
          <title>${formName}</title>
          <link href="https://cdn.jsdelivr.net/npm/bootstrap@5.3.0/dist/css/bootstrap.min.css" rel="stylesheet">
        </head>
        <body>
          <div class="container mt-5">
            <h2>${formName}</h2>
            <form action="${formAction}" method="${formMethod}">
    `;
    
    // Add form elements
    const elements = formCanvas.querySelectorAll('.element-content');
    elements.forEach(element => {
      formHtml += element.innerHTML;
    });
    
    formHtml += `
            </form>
          </div>
          <script src="https://cdn.jsdelivr.net/npm/bootstrap@5.3.0/dist/js/bootstrap.bundle.min.js"></script>
        </body>
      </html>
    `;
    
    // Download form as HTML file
    const blob = new Blob([formHtml], { type: 'text/html' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${formName.replace(/\s+/g, '_')}.html`;
    a.click();
    URL.revokeObjectURL(url);
  }
}

// Initialize form builder when DOM is ready
if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', () => {
    new FormBuilder();
  });
} else {
  new FormBuilder();
}

