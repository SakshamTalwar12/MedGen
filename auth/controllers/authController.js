import db from "../db/index.js";

export async function register(req, res) {
  console.log('Register request:', req.body);
  const { email, password } = req.body;
  
  if (!email || !password) {
    return res.status(400).json({ error: "Email and password required" });
  }

  try {
    // Your database logic here
    const checkResult = await db.query("SELECT * FROM users WHERE email = $1", [email]);
    
    if (checkResult.rows.length > 0) {
      return res.status(400).json({ error: "Email already exists" });
    }

    const result = await db.query(
      "INSERT INTO users (email, password) VALUES ($1, $2) RETURNING id",
      [email, password]
    );

    res.status(201).json({ 
      success: true,
      message: "User created successfully", 
      userId: result.rows[0].id 
    });
  } catch (err) {
    console.error('Register error:', err);
    res.status(500).json({ error: "Server error" });
  }
}

export async function login(req, res) {
  console.log('Login request:', req.body);
  const { email, password } = req.body;
  
  if (!email || !password) {
    return res.status(400).json({ error: "Email and password required" });
  }

  try {
    const result = await db.query("SELECT * FROM users WHERE email = $1", [email]);
    
    if (result.rows.length === 0) {
      return res.status(404).json({ error: "User not found" });
    }

    const user = result.rows[0];

    if (password === user.password) {
      res.json({ 
        success: true,
        message: "Login successful", 
        user: { id: user.id, email: user.email } 
      });
    } else {
      res.status(401).json({ error: "Incorrect password" });
    }
  } catch (err) {
    console.error('Login error:', err);
    res.status(500).json({ error: "Server error" });
  }
}