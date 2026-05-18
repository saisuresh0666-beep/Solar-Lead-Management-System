const express = require("express");
const router = express.Router();

const db = require("../database/db");

/*
ADD LEAD
*/
router.post("/", (req, res) => {
  const {
    full_name,
    phone,
    email,
    city,
    property_type,
    system_size,
    source,
  } = req.body;


  // VALIDATION
  if (!full_name || !phone || !email || !city || !property_type) {
    return res.status(400).json({
      message: "Please fill all required fields",
    });
  }

  const sql = `
    INSERT INTO leads
    (full_name, phone, email, city, property_type, system_size, source)
    VALUES (?, ?, ?, ?, ?, ?, ?)
  `;

  db.run(
    sql,
    [
      full_name,
      phone,
      email,
      city,
      property_type,
      system_size,
      source,
    ],
    function (err) {
      if (err) {
        return res.status(500).json({
          error: err.message,
        });
      }

      res.status(201).json({
        message: "Lead Added Successfully",
        leadId: this.lastID,
      });
    }
  );
});

/*
GET ALL LEADS
*/
router.get("/", (req, res) => {
  const sql = `SELECT * FROM leads ORDER BY created_at DESC`;

  db.all(sql, [], (err, rows) => {
    if (err) {
      return res.status(500).json({
        error: err.message,
      });
    }

    res.json(rows);
  });
});

/*
UPDATE LEAD STATUS
*/
router.put("/:id", (req, res) => {
  const { status } = req.body;

  const sql = `
    UPDATE leads
    SET status = ?
    WHERE id = ?
  `;

  db.run(sql, [status, req.params.id], function (err) {
    if (err) {
      return res.status(500).json({
        error: err.message,
      });
    }

    res.json({
      message: "Status Updated",
    });
  });
});

/*
DELETE LEAD
*/
router.delete("/:id", (req, res) => {
  const sql = `DELETE FROM leads WHERE id = ?`;

  db.run(sql, [req.params.id], function (err) {
    if (err) {
      return res.status(500).json({
        error: err.message,
      });
    }

    res.json({
      message: "Lead Deleted",
    });
  });
});

module.exports = router;