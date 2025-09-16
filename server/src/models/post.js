import { Model } from "sequelize";

export default (sequelize, DataTypes) => {
  class Post extends Model {
    static associate(models) {
      Post.belongsTo(models.Image, {
        foreignKey: "imagesId",
        targetKey: "id",
        as: "images",
      });
      Post.belongsTo(models.Attribute, {
        foreignKey: "attributesId",
        targetKey: "id",
        as: "attributes",
      });
      Post.belongsTo(models.Overview, {
        foreignKey: "overviewId",
        targetKey: "id",
        as: "overviews",
      });
      Post.belongsTo(models.User, {
        foreignKey: "userId",
        targetKey: "id",
        as: "user",
      });
    }
  }
  Post.init(
    {
      id: {
        type: DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement: true,
      },
      title: {
        type: DataTypes.STRING,
        allowNull: false,
      },
      labelCode: DataTypes.STRING,
      address: {
        type: DataTypes.STRING,
        allowNull: false,
      },
      attributesId: {
        type: DataTypes.INTEGER,
        allowNull: false,
      },
      categoryCode: {
        type: DataTypes.STRING,
        allowNull: false,
      },
      priceCode: {
        type: DataTypes.STRING,
        allowNull: false,
      },
      areaCode: {
        type: DataTypes.STRING,
        allowNull: false,
      },
      provinceCode: {
        type: DataTypes.STRING,
        allowNull: false,
      },
      description: {
        type: DataTypes.TEXT,
        allowNull: false,
      },
      userId: {
        type: DataTypes.INTEGER,
        allowNull: false,
      },
      overviewId: {
        type: DataTypes.INTEGER,
        allowNull: false,
      },
      imagesId: {
        type: DataTypes.INTEGER,
        allowNull: false,
      },
      priceNumber: {
        type: DataTypes.DECIMAL(10, 2),
        allowNull: false,
      },
      areaNumber: {
        type: DataTypes.DECIMAL(10, 2),
        allowNull: false,
      },
      status: {
        type: DataTypes.ENUM("pending", "active"),
        defaultValue: "pending",
      },
    },
    {
      sequelize,
      modelName: "Post",
      timestamps: true,
    }
  );
  return Post;
};
