# 表单构建器使用指南

## 概述

表单构建器是一个强大的可视化工具，允许用户通过拖放操作快速创建和定制表单。它提供了丰富的表单元素和配置选项，支持实时预览和表单导出功能。

## 功能特性

### 1. 可视化拖放
- 支持将表单元素从左侧面板拖放到中间的表单画布
- 可以自由调整表单元素的顺序
- 提供直观的拖放反馈

### 2. 丰富的表单元素
- **基本输入**：文本框、电子邮件、密码、数字、文本域
- **选择元素**：下拉框、单选按钮、复选框
- **日期时间**：日期选择器、时间选择器
- **按钮**：普通按钮、提交按钮

### 3. 表单配置
- 设置表单名称
- 配置表单提交URL
- 选择HTTP方法（GET/POST）

### 4. 元素编辑
- 修改元素标签
- 设置占位符文本
- 配置必填项
- 添加验证规则

### 5. 实时预览
- 实时查看表单的最终效果
- 预览区域与表单画布同步更新

### 6. 表单导出
- 将表单导出为HTML文件
- 包含完整的Bootstrap样式
- 可以直接在浏览器中打开

## 使用说明

### 创建表单

1. **打开表单构建器**：从左侧菜单中选择“Forms” > “Form Builder”
2. **添加元素**：从左侧面板拖放元素到中间的表单画布，或点击“Add Element”按钮
3. **编辑元素**：点击元素右上角的铅笔图标编辑元素属性
4. **删除元素**：点击元素右上角的垃圾桶图标删除元素
5. **配置表单**：在中间面板的“Form Configuration”部分设置表单名称、提交URL和HTTP方法
6. **预览表单**：右侧面板会实时显示表单的预览效果
7. **导出表单**：点击右侧面板的“Export Form”按钮将表单导出为HTML文件

### 元素编辑选项

每个元素都可以进行以下配置：

- **标签**：元素的显示名称
- **占位符**：输入框中的提示文本
- **必填项**：是否需要用户填写
- **验证规则**：选择验证类型（邮箱、数字、URL等）

### 表单导出

导出的HTML文件包含：

- 完整的Bootstrap样式
- 响应式布局
- 表单验证
- 提交按钮

可以直接在浏览器中打开导出的HTML文件，或嵌入到其他网页中。

## 技术实现

### 前端技术栈
- HTML5
- CSS3
- JavaScript (ES6+)
- Bootstrap 5
- Sortable.js（拖放功能）

### 项目结构
```
src/
├── main-form-builder.js  # 表单构建器主文件
├── modules/
│   └── form-builder.scss # 表单构建器样式
└── main.scss             # 全局样式
```

### 关键功能实现

#### 拖放功能
使用Sortable.js实现表单元素的拖放和排序：

```javascript
Sortable.create(formCanvas, {
  animation: 150,
  handle: '.drag-handle',
  ghostClass: 'sortable-ghost',
  onEnd: this.updatePreview.bind(this)
});
```

#### 实时预览
通过将表单画布的HTML内容复制到预览区域实现实时预览：

```javascript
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
```

#### 表单导出
将表单内容转换为HTML文件并下载：

```javascript
exportForm() {
  // 生成HTML内容
  const blob = new Blob([formHtml], { type: 'text/html' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = `${formName.replace(/\s+/g, '_')}.html`;
  a.click();
  URL.revokeObjectURL(url);
}
```

## 自定义扩展

### 添加新的表单元素

1. 在`main-form-builder.js`中的`elementTypes`数组中添加新元素类型
2. 在`createElement`方法中添加新元素的HTML模板
3. 在左侧面板中添加对应的元素按钮

### 修改表单样式

1. 修改`modules/form-builder.scss`文件
2. 自定义表单元素的外观
3. 调整响应式布局

## 故障排除

### 常见问题

1. **拖放功能不工作**：确保Sortable.js已正确安装和导入
2. **预览不更新**：检查JavaScript控制台是否有错误
3. **表单导出失败**：确保浏览器支持Blob API

### 浏览器兼容性

- Chrome 90+
- Firefox 88+
- Safari 14+
- Edge 90+

## 联系方式

如果您有任何问题或建议，请通过以下方式联系我们：

- 项目地址：https://github.com/puikinsh/gentelella
- 问题反馈：https://github.com/puikinsh/gentelella/issues
