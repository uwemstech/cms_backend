module.exports = (sequelize, DataTypes) => {
  const Media = sequelize.define("Media", {
    fileName: {
      type: DataTypes.STRING,
      allowNull: false,
    },
    cloudinaryKey: {
      type: DataTypes.STRING,
      allowNull: false, // Needed to delete the file from cloudinary later
    },
    url: {
      type: DataTypes.STRING,
      allowNull: false, // Public CDN URL
    },
  });

  return Media;
};
