import express from "express";
import fetch from "node-fetch";

const app = express();
app.use(express.json());

const vaultGuid = "6ae2a036-0b33-4de1-ad1f-7ac6e5210cf9";

app.post("/aino", async (req, res) => {
  try {
    const objectId = req.body.objectId;

    // Authenticate
    const authRes = await fetch(
      "https://tau-demo-01.cloudvault.m-files.com/REST/server/session",
      {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          Username: "SharePointUser",
          Password: "Password01!",
          VaultGuid: vaultGuid
        })
      }
    );

    const authData = await authRes.json();
    const token = authData.Value;

    // Call Aino
    const ainoRes = await fetch(
      `https://tau-demo-01.cloudvault.m-files.com/REST/vaults/${vaultGuid}/ainotasks`,
      {
        method: "POST",
        headers: {
          "X-Authentication": token,
          "Content-Type": "application/json"
        },
        body: JSON.stringify({ objectId })
      }
    );

    const result = await ainoRes.json();
    res.json(result);

  } catch (err) {
    res.status(500).json({ error: err.toString() });
  }
});

app.listen(3000, () => console.log("Server running"));