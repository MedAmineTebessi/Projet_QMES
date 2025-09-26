const AgentQualite = require("../models/agentqualite");

const createAgentQualite = async (req, res) => {
    try {
        const agentQualite = await AgentQualite.create(req.body);
        res.status(200).json({message: "success", data: agentQualite});
    } catch (error) {
        res.status(500).json({ error: error.message } );
    }
};

const getAgentsQualite = async (req, res) => {
    try {
        const agentQualite = await AgentQualite.find();
        res.status(200).json({message: "success", data: agentQualite});
    } catch (error) {
        res.status(500).json({ error: error.message } );
    }
};

const editChefEquipe = async (req, res) => { //modification par matricule
  const { matricule } = req.params;
  const { chefEquipe } = req.body;

  try {
    const agent = await AgentQualite.findOneAndUpdate(
      { matricule },
      { chefEquipe },
      { new: true, runValidators: true }
    );

    if (!agent) {
      return res.status(404).json({ message: "Agent non trouvé" });
    }

    res.status(200).json({ message: "Chef d'équipe mis à jour", data: agent });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

const editnumEquipe = async (req, res) => { // par matricule
  const { matricule } = req.params;
  const { numEquipe } = req.body;

  try {
    const agent = await AgentQualite.findOneAndUpdate(
      { matricule },
      { numEquipe },
      { new: true, runValidators: true }
    );

    if (!agent) {
      return res.status(404).json({ message: "Agent non trouvé" });
    }

    res.status(200).json({ message: "Numéro d'équipe mis à jour", data: agent });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

const deleteAgentQualite = async (req, res) => {
  const { matricule } = req.params;

  try {
    const agentQualite = await AgentQualite.findOneAndDelete({ matricule });

    if (!agentQualite) {
      return res.status(404).json({ message: "Agent non trouvé" });
    }

    res.status(200).json({ message: "Agent supprimé", data: agentQualite });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};








module.exports = { getAgentsQualite, createAgentQualite, editChefEquipe, editnumEquipe, deleteAgentQualite };