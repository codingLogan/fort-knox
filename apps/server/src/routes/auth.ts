import { Router } from "express";
import { pool } from "../db/index.js";
import argon2 from "argon2";
import { v4 as uuidv4 } from "uuid";

const router = Router();

router.post("/register", async (req, res) => {
  // Get the params
  const { email, password } = req.body;

  // Validate the params
  if (!email || !password) {
    return res.status(400).json({ error: "Missing email or password" });
  }

  try {
    const hash = await argon2.hash(password);

    const result = await pool.query(
      `INSERT INTO users (id, email, password_hash)
       VALUES ($1, $2, $3)
       RETURNING id, email`,
      [uuidv4(), email.toLowerCase(), hash],
    );

    res.json(result.rows[0]);
  } catch (err: any) {
    if (err.code === "23505") {
      return res.status(400).json({ error: "Email already exists" });
    }

    console.error(err);
    res.status(500).json({ error: "Server error" });
  }
});

router.post("/login", async (req, res) => {
  // Get the params
  const { email, password } = req.body;

  // Query the database
  const result = await pool.query("SELECT * FROM users WHERE email = $1", [
    email?.toLowerCase(),
  ]);

  // Check for a result
  if (result.rows.length === 0) {
    return res.status(401).json({ error: "Invalid credentials" });
  }

  // If a user was found, verify the password
  const user = result.rows[0];
  const valid = await argon2.verify(user.password_hash, password);

  // Send error if invalid
  if (!valid) {
    return res.status(401).json({ error: "Invalid credentials" });
  }

  // Create a session
  const sessionId = uuidv4();
  const expiresAt = new Date(Date.now() + 7 * 24 * 60 * 60 * 1000); // 7 days from now

  await pool.query(
    `INSERT INTO sessions (id, user_id, expires_at)
     VALUES ($1, $2, $3)`,
    [sessionId, user.id, expiresAt],
  );

  // Set session cookie
  res.cookie("session_id", sessionId, {
    httpOnly: true,
    sameSite: "lax",
    // secure: true (enable later with HTTPS)
  });

  // If sessions was created send a success response
  res.json({ ok: true });
});

export default router;
