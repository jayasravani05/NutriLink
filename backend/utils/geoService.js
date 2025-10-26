/**
 * Calculate distance between two coordinates using Haversine formula
 * @param {number} lat1 - Latitude of point 1
 * @param {number} lon1 - Longitude of point 1
 * @param {number} lat2 - Latitude of point 2
 * @param {number} lon2 - Longitude of point 2
 * @returns {number} Distance in kilometers
 */
const calculateDistance = (lat1, lon1, lat2, lon2) => {
  const R = 6371; // Earth's radius in kilometers
  const dLat = toRad(lat2 - lat1);
  const dLon = toRad(lon2 - lon1);
  
  const a =
    Math.sin(dLat / 2) * Math.sin(dLat / 2) +
    Math.cos(toRad(lat1)) * Math.cos(toRad(lat2)) *
    Math.sin(dLon / 2) * Math.sin(dLon / 2);
  
  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
  const distance = R * c;
  
  return Math.round(distance * 10) / 10; // Round to 1 decimal place
};

/**
 * Convert degrees to radians
 */
const toRad = (degrees) => {
  return degrees * (Math.PI / 180);
};

/**
 * Sort donations by distance and expiry date
 * @param {Array} donations - Array of donation objects
 * @param {number} userLat - User's latitude
 * @param {number} userLng - User's longitude
 * @returns {Array} Sorted donations with distance field
 */
const sortDonationsByProximity = (donations, userLat, userLng) => {
  // Add distance to each donation
  const donationsWithDistance = donations.map(donation => {
    const distance = calculateDistance(
      userLat,
      userLng,
      donation.location.coordinates[1], // latitude
      donation.location.coordinates[0]  // longitude
    );
    
    return {
      ...donation.toObject(),
      distance
    };
  });

  // Sort by distance (ascending) and then by expiry date (earliest first)
  return donationsWithDistance.sort((a, b) => {
    // First priority: distance
    if (a.distance !== b.distance) {
      return a.distance - b.distance;
    }
    // Second priority: expiry date (earlier expires first)
    return new Date(a.expiryDate) - new Date(b.expiryDate);
  });
};

module.exports = { calculateDistance, sortDonationsByProximity };
