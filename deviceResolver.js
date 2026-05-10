const dbPromise = require('./db');

function toJson(doc) {
  return doc ? doc.toJSON() : null;
}

module.exports = {

  device: async ({ id }) => {

    const { devices } =
      await dbPromise;

    const doc =
      await devices.findOne({

        selector: {
          id: id
        }

      }).exec();

    return toJson(doc);
  },

  devices: async () => {

    const { devices } =
      await dbPromise;

    const docs =
      await devices.find().exec();

    return docs.map((d) =>
      d.toJSON()
    );
  },

  addDevice: async ({
    userId,
    name,
    type,
    serialNumber,
    status
  }) => {

    const {
      users,
      devices,
      createId
    } = await dbPromise;

    const user =
      await users.findOne({

        selector: {
          id: userId
        }

      }).exec();

    if (!user) {

      throw new Error(
        'Utilisateur inexistant'
      );
    }

    const inserted =
      await devices.insert({

        id: createId(),

        userId,

        name,

        type,

        serialNumber,

        status
      });

    return inserted.toJSON();
  },

  updateDevice: async ({
    id,
    name,
    type,
    serialNumber,
    status
  }) => {

    const { devices } =
      await dbPromise;

    const doc =
      await devices.findOne({

        selector: {
          id: id
        }

      }).exec();

    if (!doc) {
      return null;
    }

    const updated =
      await doc.incrementalPatch({

        name,

        type,

        serialNumber,

        status
      });

    return updated.toJSON();
  },

  deleteDevice: async ({ id }) => {

    const { devices } =
      await dbPromise;

    const doc =
      await devices.findOne({

        selector: {
          id: id
        }

      }).exec();

    if (!doc) {
      return false;
    }

    await doc.remove();

    return true;
  }
};