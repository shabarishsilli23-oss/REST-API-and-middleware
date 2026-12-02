const express = require('express');

     const app = express();
     const PORT = 3000;

     // Built-in middleware
     app.use(express.json());

     // Custom middleware
     app.use((req, res, next) => {
       console.log(`${new Date().toISOString()} - ${req.method} ${req.url}`);
       next();
     });

     // In-memory data
     let products = [
        { id: 1, name: 'Keyboard', price: 1200 },
        { id: 2, name: 'Mouse', price: 700 }
     ];

     // GET - all products
     app.get('/api/products', (req, res) => {
       res.json(products);
     });

     // GET - product by id
     app.get('/api/products/:id', (req, res) => {
       const id = Number(req.params.id);
       const product = products.find(p => p.id === id);

       if (!product) {
         return res.status(404).json({ message: 'Product not found' });
       }
       res.json(product);
     });

     // POST - create product
     app.post('/api/products', (req, res) => {
       const { name, price } = req.body;

       if (!name || price === undefined) {
         return res.status(400).json({ message: 'name and price are required' });
       }

       const product = {
          id: products.length ? Math.max(...products.map(p => p.id)) + 1 : 1,
          name,
          price
       };

       products.push(product);
       res.status(201).json(product);
     });

     // PUT - update product
     app.put('/api/products/:id', (req, res) => {
       const id = Number(req.params.id);
       const product = products.find(p => p.id === id);

         if (!product) {
           return res.status(404).json({ message: 'Product not found' });
         }

         const { name, price } = req.body;
         if (name !== undefined) product.name = name;
         if (price !== undefined) product.price = price;

       res.json(product);
     });

     // DELETE - delete product
     app.delete('/api/products/:id', (req, res) => {
       const id = Number(req.params.id);
       const index = products.findIndex(p => p.id === id);

         if (index === -1) {
           return res.status(404).json({ message: 'Product not found' });
         }

       const deleted = products.splice(index, 1)[0];
       res.json({ message: 'Product deleted', product: deleted });
     });

     // Error-handling middleware
     app.use((err, req, res, next) => {
       console.error(err.stack);
       res.status(500).json({ message: 'Internal server error' });
     });

     app.listen(PORT, () => {
       console.log(`Server running at http://localhost:${PORT}`);
     });
