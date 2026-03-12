const { v4: uuidv4 } = require("uuid");

module.exports = {
  role_ids: {
    adminId: uuidv4(),
    userId: uuidv4(),
  },
};
