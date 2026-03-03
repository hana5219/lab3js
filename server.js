const http = require("http");
const url = require("url");
const { products, categories, users } = require("./data");

const server = http.createServer((req, res) => {

  const parsedUrl = url.parse(req.url, true);
  const path = parsedUrl.pathname;
  const method = req.method;

  res.setHeader("Content-Type", "application/json");

  
  if (path === "/api/products" && method === "GET") {
    return res.end(JSON.stringify(products));
  }

  
  if (path.startsWith("/api/products/") && method === "GET") {
    const id = parseInt(path.split("/")[3]);
    const product = products.find(p => p.id === id);

    if (!product) {
      res.statusCode = 404;
      return res.end(JSON.stringify({ message: "Product not found" }));
    }

    return res.end(JSON.stringify(product));
  }

  if (path.startsWith("/api/products/") && method === "PUT") {
    const id = parseInt(path.split("/")[3]);
    let body = "";

    req.on("data", chunk => body += chunk);

    req.on("end", () => {
      const newProduct = JSON.parse(body);
      const index = products.findIndex(p => p.id === id);

      if (index === -1) {
        res.statusCode = 404;
        return res.end(JSON.stringify({ message: "Product not found" }));
      }

      products[index] = { id, ...newProduct };
      res.end(JSON.stringify(products[index]));
    });

    return;
  }

 
  if (path.startsWith("/api/products/") && method === "PATCH") {
    const id = parseInt(path.split("/")[3]);
    let body = "";

    req.on("data", chunk => body += chunk);

    req.on("end", () => {
      const updates = JSON.parse(body);
      const product = products.find(p => p.id === id);

      if (!product) {
        res.statusCode = 404;
        return res.end(JSON.stringify({ message: "Product not found" }));
      }

      Object.assign(product, updates);
      res.end(JSON.stringify(product));
    });

    return;
  }

 
  if (path.startsWith("/api/products/") && method === "DELETE") {
    const id = parseInt(path.split("/")[3]);
    const index = products.findIndex(p => p.id === id);

    if (index === -1) {
      res.statusCode = 404;
      return res.end(JSON.stringify({ message: "Product not found" }));
    }

    products.splice(index, 1);
    return res.end(JSON.stringify({ message: "Product deleted" }));
  }

  
  if (path === "/api/categories" && method === "GET") {
    return res.end(JSON.stringify(categories));
  }


  if (path === "/api/categories" && method === "POST") {
    let body = "";

    req.on("data", chunk => body += chunk);

    req.on("end", () => {
      const newCategory = JSON.parse(body);
      newCategory.id = categories.length + 1;
      categories.push(newCategory);
      res.statusCode = 201;
      res.end(JSON.stringify(newCategory));
    });

    return;
  }

 
  if (path === "/api/users" && method === "GET") {
    return res.end(JSON.stringify(users));
  }

  
  if (path.startsWith("/api/users/") && method === "GET") {
    const id = parseInt(path.split("/")[3]);
    const user = users.find(u => u.id === id);

    if (!user) {
      res.statusCode = 404;
      return res.end(JSON.stringify({ message: "User not found" }));
    }

    return res.end(JSON.stringify(user));
  }

  if (path === "/api/users" && method === "POST") {
    let body = "";

    req.on("data", chunk => body += chunk);

    req.on("end", () => {
      const newUser = JSON.parse(body);
      newUser.id = users.length + 1;
      users.push(newUser);
      res.statusCode = 201;
      res.end(JSON.stringify(newUser));
    });

    return;
  }

  
  if (path.startsWith("/api/users/") && method === "PATCH") {
    const id = parseInt(path.split("/")[3]);
    let body = "";

    req.on("data", chunk => body += chunk);

    req.on("end", () => {
      const { password } = JSON.parse(body);
      const user = users.find(u => u.id === id);

      if (!user) {
        res.statusCode = 404;
        return res.end(JSON.stringify({ message: "User not found" }));
      }

      user.password = password;
      res.end(JSON.stringify(user));
    });

    return;
  }


  if (path.startsWith("/api/users/") && method === "DELETE") {
    const id = parseInt(path.split("/")[3]);
    const index = users.findIndex(u => u.id === id);

    if (index === -1) {
      res.statusCode = 404;
      return res.end(JSON.stringify({ message: "User not found" }));
    }

    users.splice(index, 1);
    return res.end(JSON.stringify({ message: "User deleted" }));
  }

  

  res.statusCode = 404;
  res.end(JSON.stringify({ message: "Route not found" }));
});

server.listen(3000, () => {
  console.log("Server running on http://localhost:3000");
});