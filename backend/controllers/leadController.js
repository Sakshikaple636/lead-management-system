const pool = require("../db/db");

const axios = require("axios");
exports.createLead = async (req, res) => {
  try {

    const {
      name,
      email,
      phone,
      source,
      status,
      notes
    } = req.body;

    // Get all agents
    const agents = await pool.query(
      "SELECT * FROM users WHERE role = 'agent' ORDER BY id"
    );

    if (agents.rows.length === 0) {
      return res.status(400).json({
        message: "No agents available",
      });
    }

    // Get last assigned agent
    const tracker = await pool.query(
      "SELECT * FROM assignment_tracker LIMIT 1"
    );

    let assignedAgent;

    if (tracker.rows.length === 0) {

      assignedAgent = agents.rows[0];

      await pool.query(
        "INSERT INTO assignment_tracker(last_agent_assigned) VALUES($1)",
        [assignedAgent.id]
      );

    } else {

      const lastAssigned =
        tracker.rows[0].last_agent_assigned;

      const currentIndex =
        agents.rows.findIndex(
          (agent) => agent.id === lastAssigned
        );

      const nextIndex =
        (currentIndex + 1) % agents.rows.length;

      assignedAgent = agents.rows[nextIndex];

      await pool.query(
        "UPDATE assignment_tracker SET last_agent_assigned = $1",
        [assignedAgent.id]
      );
    }

    // Third-party API integration
let enrichedNote = notes || "";

try {

  const apiRes =
    await axios.get(
      "https://randomuser.me/api/"
    );

  const randomUser =
    apiRes.data.results[0];

  enrichedNote +=
    ` | Suggested Contact: ${randomUser.name.first} ${randomUser.name.last}`;

} catch (error) {
  console.log(
    "Third-party API failed"
  );
}

    // Create lead
    const newLead = await pool.query(
      `INSERT INTO leads
      (name,email,phone,source,status,assigned_to,notes)
      VALUES($1,$2,$3,$4,$5,$6,$7)
      RETURNING *`,
      [
        name,
        email,
        phone,
        source,
        status || "new",
        assignedAgent.id,
        enrichedNote
      ]
    );

    // Activity Log
    await pool.query(
      `INSERT INTO activity_logs
      (lead_id,action,performed_by)
      VALUES($1,$2,$3)`,
      [
        newLead.rows[0].id,
        "Lead Created",
        req.user.id
      ]
    );

    await pool.query(
  `INSERT INTO activity_logs
  (lead_id,action,performed_by)
  VALUES($1,$2,$3)`,
  [
    newLead.rows[0].id,
    `Lead Assigned to ${assignedAgent.name}`,
    req.user.id
  ]
);

    res.status(201).json({
      message: "Lead Created Successfully",
      assigned_to: assignedAgent.name,
      lead: newLead.rows[0],
    });

  } catch (error) {
    console.error(error);

    res.status(500).json({
      message: "Server Error",
    });
  }
};

exports.getLeads = async (req, res) => {
  try {

    const {
      page = 1,
      limit = 5,
      search = "",
      status,
      source,
      sort = "created_at"
    } = req.query;

    const offset = (page - 1) * limit;

    let query = `
      SELECT leads.*, users.name AS agent_name
      FROM leads
      LEFT JOIN users
      ON leads.assigned_to = users.id
      WHERE 1=1
    `;

    const values = [];
    let count = 1;

    if (search) {
      query += `
        AND (
          leads.name ILIKE $${count}
          OR leads.email ILIKE $${count}
        )
      `;
      values.push(`%${search}%`);
      count++;
    }

    if (status) {
      query += ` AND leads.status = $${count}`;
      values.push(status);
      count++;
    }

    if (source) {
      query += ` AND leads.source = $${count}`;
      values.push(source);
      count++;
    }

    query += `
      ORDER BY ${sort}
      LIMIT $${count}
      OFFSET $${count + 1}
    `;

    values.push(limit, offset);

    const leads = await pool.query(query, values);

    res.status(200).json(leads.rows);

  } catch (error) {
    console.error(error);

    res.status(500).json({
      message: "Server Error",
    });
  }
};

exports.getLeadById = async (req, res) => {
  try {

    const { id } = req.params;

    const lead = await pool.query(
      "SELECT * FROM leads WHERE id = $1",
      [id]
    );

    if (lead.rows.length === 0) {
      return res.status(404).json({
        message: "Lead Not Found",
      });
    }

    res.status(200).json(lead.rows[0]);

  } catch (error) {
    console.error(error);

    res.status(500).json({
      message: "Server Error",
    });
  }
};

exports.updateLead = async (req, res) => {
  try {

    const { id } = req.params;

    const {
      name,
      email,
      phone,
      source,
      status,
      notes
    } = req.body;

    const oldLead =
  await pool.query(
    "SELECT * FROM leads WHERE id = $1",
    [id]
  );

    const updatedLead = await pool.query(
      `UPDATE leads
      SET
      name=$1,
      email=$2,
      phone=$3,
      source=$4,
      status=$5,
      notes=$6
      WHERE id=$7
      RETURNING *`,
      [
        name,
        email,
        phone,
        source,
        status,
        notes,
        id
      ]
    );

    await pool.query(
      `INSERT INTO activity_logs
      (lead_id,action,performed_by)
      VALUES($1,$2,$3)`,
      [
        id,
        "Lead Updated",
        req.user.id
      ]
    );
    if (
  oldLead.rows[0].status !==
  status
) {

  await pool.query(
    `INSERT INTO activity_logs
    (lead_id,action,performed_by)
    VALUES($1,$2,$3)`,
    [
      id,
      `Status Changed to ${status}`,
      req.user.id
    ]
  );
}
    res.status(200).json({
      message: "Lead Updated",
      lead: updatedLead.rows[0],
    });

  } catch (error) {
    console.error(error);

    res.status(500).json({
      message: "Server Error",
    });
  }
};

exports.deleteLead = async (req, res) => {
  try {

    const { id } = req.params;

    // delete logs first
    await pool.query(
      "DELETE FROM activity_logs WHERE lead_id = $1",
      [id]
    );

    // delete lead
    await pool.query(
      "DELETE FROM leads WHERE id = $1",
      [id]
    );

    res.status(200).json({
      message: "Lead Deleted Successfully",
    });

  } catch (error) {
    console.error(error);

    res.status(500).json({
      message: "Server Error",
    });
  }
};