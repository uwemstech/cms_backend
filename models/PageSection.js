module.exports = (sequelize, DataTypes) => {
  const PageSection = sequelize.define("PageSection", {
    sectionKey: {
      type: DataTypes.STRING,
      allowNull: false,
      unique: true, // e.g., "home_hero", "about_us", "contact_info"
    },
    heading: {
      type: DataTypes.STRING,
      allowNull: true,
    },
    subHeading: {
      type: DataTypes.STRING,
      allowNull: true,
    },
    bodyText: {
      type: DataTypes.TEXT,
      allowNull: true,
    },
    imageUrl: {
      type: DataTypes.STRING,
      allowNull: true,
    },
  });

  return PageSection;
};