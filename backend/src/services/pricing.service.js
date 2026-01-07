const calculateFare = (distanceInKm) => {
    const BASE_FARE = 50;
    const RATE_PER_KM = 12;
    const MIN_FARE = 50;

    let fare = BASE_FARE + (distanceInKm * RATE_PER_KM);
    return Math.max(fare, MIN_FARE);
};

module.exports = { calculateFare };
