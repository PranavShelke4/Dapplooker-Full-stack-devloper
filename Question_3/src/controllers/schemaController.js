const { fetchData } = require("../services/dataService");
const { SCHEMA_URL } = require("../utils/constants");

const getTables = async (req, res) => {
  try {
    const schemaData = await fetchData(SCHEMA_URL);

    // Check if the data structure is valid
    if (
      !schemaData ||
      !schemaData.data ||
      !schemaData.data.__schema ||
      !schemaData.data.__schema.types
    ) {
      console.error("Invalid schema data structure:", schemaData);
      return res.status(500).json({ error: "Invalid schema data structure" });
    }

    const types = schemaData.data.__schema.types;

    const validTables = types.filter((type) => {
      return (
        type.fields &&
        Array.isArray(type.fields) &&
        type.fields.length > 0 &&
        !type.name.startsWith("_")
      );
    });

    res.json(validTables);
  } catch (error) {
    console.error("Error in getTables:", error);
    res
      .status(500)
      .json({ error: "Failed to fetch tables", details: error.message });
  }
};

module.exports = {
  getTables,
};
