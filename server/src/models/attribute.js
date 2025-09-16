import { Model } from "sequelize";

export default (sequelize, DataTypes) => {
  class Attribute extends Model {
    /**
     * Helper method for defining associations.
     * This method is not a part of Sequelize lifecycle.
     * The `models/index` file will call this method automatically.
     */
    static associate(models) {
      Attribute.hasOne(models.Post, {
        foreignKey: "attributesId",
        as: "attributes",
      });
    }
  }
  Attribute.init(
    {
      id: {
        type: DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement: true,
      },
      price: {
        type: DataTypes.STRING,
        allowNull: false,
      },
      acreage: {
        type: DataTypes.STRING,
        allowNull: false,
      },
    },
    {
      sequelize,
      modelName: "Attribute",
      timestamps: true,
    }
  );
  return Attribute;
};
