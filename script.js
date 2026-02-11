/* ========================================
   AVL TREE VISUALIZER - JAVASCRIPT
   ======================================== */

// AVL Tree Node Class
class TreeNode {
    constructor(val) {
        this.val = val;
        this.h = 1;
        this.left = null;
        this.right = null;
    }
}

// AVL Tree Manager
class AVLTree {
    constructor() {
        this.root = null;
        this.rotationCount = 0;
        this.operationCount = 0;
    }

    insert(val) {
        this.root = this._insert(this.root, val);
        this.operationCount++;
    }

    _insert(root, x) {
        if (root === null) return new TreeNode(x);
        
        if (x < root.val) {
            root.left = this._insert(root.left, x);
        } else if (x > root.val) {
            root.right = this._insert(root.right, x);
        } else {
            return root; // Duplicate, no insertion
        }

        this._updateHeight(root);
        return this._balance(root);
    }

    _updateHeight(node) {
        if (node === null) return 0;
        const leftHeight = node.left ? node.left.h : 0;
        const rightHeight = node.right ? node.right.h : 0;
        node.h = 1 + Math.max(leftHeight, rightHeight);
        return node.h;
    }

    _getBalanceFactor(node) {
        if (node === null) return 0;
        const leftHeight = node.left ? node.left.h : 0;
        const rightHeight = node.right ? node.right.h : 0;
        return leftHeight - rightHeight;
    }

    _balance(root) {
        if (root === null) return null;

        const bf = this._getBalanceFactor(root);

        // Right Heavy (BF = -2)
        if (bf === -2) {
            const rbf = this._getBalanceFactor(root.right);

            // RR Case
            if (rbf <= 0) {
                return this._rotateLeft(root);
            }

            // RL Case
            if (rbf > 0) {
                root.right = this._rotateRight(root.right);
                return this._rotateLeft(root);
            }
        }

        // Left Heavy (BF = 2)
        if (bf === 2) {
            const lbf = this._getBalanceFactor(root.left);

            // LL Case
            if (lbf >= 0) {
                return this._rotateRight(root);
            }

            // LR Case
            if (lbf < 0) {
                root.left = this._rotateLeft(root.left);
                return this._rotateRight(root);
            }
        }

        return root;
    }

    _rotateLeft(root) {
        this.rotationCount++;
        const newRoot = root.right;
        const t2 = newRoot.left;

        newRoot.left = root;
        root.right = t2;

        this._updateHeight(root);
        this._updateHeight(newRoot);

        return newRoot;
    }

    _rotateRight(root) {
        this.rotationCount++;
        const newRoot = root.left;
        const t2 = newRoot.right;

        newRoot.right = root;
        root.left = t2;

        this._updateHeight(root);
        this._updateHeight(newRoot);

        return newRoot;
    }

    clear() {
        this.root = null;
        this.rotationCount = 0;
        this.operationCount = 0;
    }

    getHeight() {
        return this.root ? this.root.h : 0;
    }

    getNodeCount() {
        return this._countNodes(this.root);
    }

    _countNodes(node) {
        if (node === null) return 0;
        return 1 + this._countNodes(node.left) + this._countNodes(node.right);
    }

    delete(val) {
        const initialCount = this.getNodeCount();
        this.root = this._delete(this.root, val);
        const finalCount = this.getNodeCount();
        return initialCount !== finalCount;
    }

    _delete(root, x) {
        if (root === null) return null;

        if (x < root.val) {
            root.left = this._delete(root.left, x);
        } else if (x > root.val) {
            root.right = this._delete(root.right, x);
        } else {
            // Node found - delete it
            if (root.left === null) {
                return root.right;
            } else if (root.right === null) {
                return root.left;
            } else {
                // Node has two children
                let minRight = this._findMin(root.right);
                root.val = minRight.val;
                root.right = this._delete(root.right, minRight.val);
            }
        }

        if (root === null) return null;
        
        this._updateHeight(root);
        return this._balance(root);
    }

    _findMin(node) {
        while (node.left !== null) {
            node = node.left;
        }
        return node;
    }

    search(val) {
        return this._search(this.root, val);
    }

    _search(node, val) {
        if (node === null) return false;
        if (val === node.val) return true;
        if (val < node.val) return this._search(node.left, val);
        return this._search(node.right, val);
    }

    inOrder() {
        const result = [];
        this._inOrderTraversal(this.root, result);
        return result;
    }

    _inOrderTraversal(node, result) {
        if (node === null) return;
        this._inOrderTraversal(node.left, result);
        result.push(node.val);
        this._inOrderTraversal(node.right, result);
    }

    preOrder() {
        const result = [];
        this._preOrderTraversal(this.root, result);
        return result;
    }

    _preOrderTraversal(node, result) {
        if (node === null) return;
        result.push(node.val);
        this._preOrderTraversal(node.left, result);
        this._preOrderTraversal(node.right, result);
    }

    postOrder() {
        const result = [];
        this._postOrderTraversal(this.root, result);
        return result;
    }

    _postOrderTraversal(node, result) {
        if (node === null) return;
        this._postOrderTraversal(node.left, result);
        this._postOrderTraversal(node.right, result);
        result.push(node.val);
    }
}

// UI Manager
class AVLTreeVisualizer {
    constructor() {
        this.avlTree = new AVLTree();
        this.initializeElements();
        this.attachEventListeners();
    }

    initializeElements() {
        this.valueInput = document.getElementById('valueInput');
        this.bulkInput = document.getElementById('bulkInput');
        this.insertBtn = document.getElementById('insertBtn');
        this.bulkInsertBtn = document.getElementById('bulkInsertBtn');
        this.clearBtn = document.getElementById('clearBtn');
        this.randomBtn = document.getElementById('randomBtn');
        this.searchInput = document.getElementById('searchInput');
        this.searchBtn = document.getElementById('searchBtn');
        this.deleteInput = document.getElementById('deleteInput');
        this.deleteBtn = document.getElementById('deleteBtn');
        this.inorderBtn = document.getElementById('inorderBtn');
        this.preorderBtn = document.getElementById('preorderBtn');
        this.postorderBtn = document.getElementById('postorderBtn');
        this.treeContainer = document.getElementById('treeContainer');
        this.nodeCountDisplay = document.getElementById('nodeCount');
        this.treeHeightDisplay = document.getElementById('treeHeight');
        this.rotationCountDisplay = document.getElementById('rotationCount');
        this.operationCountDisplay = document.getElementById('operationCount');
        this.traversalOutput = document.getElementById('traversalOutput');
        this.traversalResult = document.getElementById('traversalResult');
        this.lastSearchedNode = null;
    }

    attachEventListeners() {
        this.insertBtn.addEventListener('click', () => this.handleSingleInsert());
        this.bulkInsertBtn.addEventListener('click', () => this.handleBulkInsert());
        this.clearBtn.addEventListener('click', () => this.handleClear());
        this.randomBtn.addEventListener('click', () => this.handleRandom());
        this.searchBtn.addEventListener('click', () => this.handleSearch());
        this.deleteBtn.addEventListener('click', () => this.handleDelete());
        this.inorderBtn.addEventListener('click', () => this.handleInOrder());
        this.preorderBtn.addEventListener('click', () => this.handlePreOrder());
        this.postorderBtn.addEventListener('click', () => this.handlePostOrder());
        this.valueInput.addEventListener('keypress', (e) => {
            if (e.key === 'Enter') this.handleSingleInsert();
        });
        this.searchInput.addEventListener('keypress', (e) => {
            if (e.key === 'Enter') this.handleSearch();
        });
        this.deleteInput.addEventListener('keypress', (e) => {
            if (e.key === 'Enter') this.handleDelete();
        });
    }

    handleSingleInsert() {
        const value = parseInt(this.valueInput.value);
        
        if (isNaN(value)) {
            alert('Please enter a valid number');
            return;
        }

        if (value < 1 || value > 100) {
            alert('Please enter a number between 1 and 100');
            return;
        }

        this.avlTree.insert(value);
        this.valueInput.value = '';
        this.updateUI();
    }

    handleBulkInsert() {
        const input = this.bulkInput.value;
        const values = input.split(',').map(v => parseInt(v.trim())).filter(v => !isNaN(v));

        if (values.length === 0) {
            alert('Please enter valid numbers separated by commas');
            return;
        }

        const invalidValues = values.filter(v => v < 1 || v > 100);
        if (invalidValues.length > 0) {
            alert('All numbers must be between 1 and 100');
            return;
        }

        for (const value of values) {
            this.avlTree.insert(value);
        }

        this.bulkInput.value = '';
        this.updateUI();
    }

    handleClear() {
        if (this.avlTree.getNodeCount() === 0) {
            alert('Tree is already empty');
            return;
        }

        this.avlTree.clear();
        this.updateUI();
    }

    handleRandom() {
        this.avlTree.clear();
        const count = Math.floor(Math.random() * 6) + 5; // 5-10 nodes
        const values = [];

        for (let i = 0; i < count; i++) {
            let val = Math.floor(Math.random() * 50) + 1;
            while (values.includes(val)) {
                val = Math.floor(Math.random() * 50) + 1;
            }
            values.push(val);
            this.avlTree.insert(val);
        }

        this.updateUI();
    }

    handleSearch() {
        const value = parseInt(this.searchInput.value);
        
        if (isNaN(value)) {
            alert('Please enter a valid number');
            return;
        }

        if (this.avlTree.search(value)) {
            this.lastSearchedNode = value;
            alert(`✓ Value ${value} found in the tree!`);
            this.updateUI();
        } else {
            alert(`✗ Value ${value} not found in the tree`);
            this.lastSearchedNode = null;
            this.updateUI();
        }

        this.searchInput.value = '';
    }

    handleDelete() {
        const value = parseInt(this.deleteInput.value);
        
        if (isNaN(value)) {
            alert('Please enter a valid number');
            return;
        }

        if (this.avlTree.delete(value)) {
            alert(`✓ Value ${value} deleted from the tree!`);
            this.updateUI();
        } else {
            alert(`✗ Value ${value} not found in the tree`);
        }

        this.deleteInput.value = '';
    }

    handleInOrder() {
        const result = this.avlTree.inOrder();
        this.displayTraversal('In-Order', result);
    }

    handlePreOrder() {
        const result = this.avlTree.preOrder();
        this.displayTraversal('Pre-Order', result);
    }

    handlePostOrder() {
        const result = this.avlTree.postOrder();
        this.displayTraversal('Post-Order', result);
    }

    displayTraversal(type, result) {
        this.traversalOutput.style.display = 'block';
        const resultText = result.length > 0 ? result.join(' → ') : 'Empty Tree';
        this.traversalResult.innerHTML = `<strong>${type}:</strong><br>${resultText}`;
        
        setTimeout(() => {
            this.traversalOutput.scrollIntoView({ behavior: 'smooth' });
        }, 100);
    }

    updateUI() {
        this.renderTree();
        this.updateStats();
    }

    updateStats() {
        this.nodeCountDisplay.textContent = this.avlTree.getNodeCount();
        this.treeHeightDisplay.textContent = this.avlTree.getHeight();
        this.rotationCountDisplay.textContent = this.avlTree.rotationCount;
        this.operationCountDisplay.textContent = this.avlTree.operationCount;
    }

    renderTree() {
        this.treeContainer.innerHTML = '';

        if (this.avlTree.root === null) {
            this.treeContainer.innerHTML = '<p class="empty-message">👈 Insert values to visualize the AVL tree</p>';
            return;
        }

        const svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
        svg.setAttribute('class', 'tree-svg');
        svg.setAttribute('xmlns', 'http://www.w3.org/2000/svg');
        
        // Add defs for gradient
        const defs = document.createElementNS('http://www.w3.org/2000/svg', 'defs');
        const gradient = document.createElementNS('http://www.w3.org/2000/svg', 'linearGradient');
        gradient.setAttribute('id', 'nodeGradient');
        gradient.setAttribute('x1', '0%');
        gradient.setAttribute('y1', '0%');
        gradient.setAttribute('x2', '100%');
        gradient.setAttribute('y2', '100%');
        
        const stop1 = document.createElementNS('http://www.w3.org/2000/svg', 'stop');
        stop1.setAttribute('offset', '0%');
        stop1.setAttribute('style', 'stop-color:#3498db;stop-opacity:1');
        
        const stop2 = document.createElementNS('http://www.w3.org/2000/svg', 'stop');
        stop2.setAttribute('offset', '100%');
        stop2.setAttribute('style', 'stop-color:#2ecc71;stop-opacity:1');
        
        gradient.appendChild(stop1);
        gradient.appendChild(stop2);
        defs.appendChild(gradient);
        svg.appendChild(defs);
        
        const containerWidth = Math.max(this.treeContainer.clientWidth, 800);
        const containerHeight = Math.max(this.avlTree.getHeight() * 120 + 100, 400);
        
        svg.setAttribute('width', containerWidth);
        svg.setAttribute('height', containerHeight);
        svg.setAttribute('viewBox', `0 0 ${containerWidth} ${containerHeight}`);
        svg.setAttribute('style', 'border: 1px solid transparent; margin: 0 auto; display: block;');
        
        // Draw connections first (so they appear behind nodes)
        this.drawConnections(svg, this.avlTree.root, containerWidth / 2, 50, containerWidth / 4);
        
        // Draw nodes second
        this.drawTree(svg, this.avlTree.root, containerWidth / 2, 50, containerWidth / 4);
        
        this.treeContainer.appendChild(svg);
    }

    drawConnections(svg, node, x, y, offset) {
        if (node === null) return;

        // Draw lines to children before recursing
        if (node.left) {
            const leftX = x - offset;
            const leftY = y + 100;
            this.drawLine(svg, x, y + 30, leftX, leftY - 30, '#555');
            this.drawConnections(svg, node.left, leftX, leftY, offset / 2);
        }

        if (node.right) {
            const rightX = x + offset;
            const rightY = y + 100;
            this.drawLine(svg, x, y + 30, rightX, rightY - 30, '#555');
            this.drawConnections(svg, node.right, rightX, rightY, offset / 2);
        }
    }

    drawTree(svg, node, x, y, offset) {
        if (node === null) return;

        const nodeRadius = 28;

        // Draw node circle
        const circle = document.createElementNS('http://www.w3.org/2000/svg', 'circle');
        circle.setAttribute('cx', x);
        circle.setAttribute('cy', y);
        circle.setAttribute('r', nodeRadius);
        circle.setAttribute('fill', 'url(#nodeGradient)');
        circle.setAttribute('stroke', '#eaeaea');
        circle.setAttribute('stroke-width', '2.5');
        circle.setAttribute('class', 'node-circle-svg');
        svg.appendChild(circle);

        // Draw node value
        const text = document.createElementNS('http://www.w3.org/2000/svg', 'text');
        text.setAttribute('x', x);
        text.setAttribute('y', y + 7);
        text.setAttribute('text-anchor', 'middle');
        text.setAttribute('fill', 'white');
        text.setAttribute('font-weight', 'bold');
        text.setAttribute('font-size', '16');
        text.setAttribute('class', 'node-text-svg');
        text.textContent = node.val;
        svg.appendChild(text);

        // Draw height label
        const heightLabel = document.createElementNS('http://www.w3.org/2000/svg', 'text');
        heightLabel.setAttribute('x', x);
        heightLabel.setAttribute('y', y - nodeRadius - 8);
        heightLabel.setAttribute('text-anchor', 'middle');
        heightLabel.setAttribute('font-size', '11');
        heightLabel.setAttribute('fill', '#2ecc71');
        heightLabel.setAttribute('font-weight', 'bold');
        heightLabel.setAttribute('class', 'node-height-svg');
        heightLabel.textContent = `h:${node.h}`;
        svg.appendChild(heightLabel);

        // Draw balance factor label
        const bf = this.getBalanceFactor(node);
        const bfLabel = document.createElementNS('http://www.w3.org/2000/svg', 'text');
        bfLabel.setAttribute('x', x);
        bfLabel.setAttribute('y', y + nodeRadius + 18);
        bfLabel.setAttribute('text-anchor', 'middle');
        bfLabel.setAttribute('font-size', '11');
        bfLabel.setAttribute('fill', '#f39c12');
        bfLabel.setAttribute('font-weight', 'bold');
        bfLabel.setAttribute('class', 'node-bf-svg');
        bfLabel.textContent = `bf:${bf}`;
        svg.appendChild(bfLabel);

        // Recurse to children
        if (node.left) {
            const leftX = x - offset;
            const leftY = y + 100;
            this.drawTree(svg, node.left, leftX, leftY, offset / 2);
        }

        if (node.right) {
            const rightX = x + offset;
            const rightY = y + 100;
            this.drawTree(svg, node.right, rightX, rightY, offset / 2);
        }
    }

    drawLine(svg, x1, y1, x2, y2, color) {
        const line = document.createElementNS('http://www.w3.org/2000/svg', 'line');
        line.setAttribute('x1', x1);
        line.setAttribute('y1', y1);
        line.setAttribute('x2', x2);
        line.setAttribute('y2', y2);
        line.setAttribute('stroke', color);
        line.setAttribute('stroke-width', '2');
        svg.appendChild(line);
    }

    getBalanceFactor(node) {
        if (node === null) return 0;
        const leftHeight = node.left ? node.left.h : 0;
        const rightHeight = node.right ? node.right.h : 0;
        return leftHeight - rightHeight;
    }
}

// Initialize the visualizer when DOM is ready
document.addEventListener('DOMContentLoaded', () => {
    // Add gradient definition to SVG
    const styleSheet = document.createElement('style');
    styleSheet.textContent = `
        .tree-svg {
            display: block;
            margin: 0 auto;
            max-width: 100%;
            height: auto;
        }
        
        svg defs {
            display: none;
        }
    `;
    document.head.appendChild(styleSheet);

    new AVLTreeVisualizer();
});
