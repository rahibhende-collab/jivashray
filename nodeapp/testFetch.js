const axios = require('axios');

async function testFetch() {
    try {
        const animalsRes = await axios.get('http://localhost:8080/api/db/animals');
        console.log("Animals Type:", typeof animalsRes.data, Array.isArray(animalsRes.data));
        
        const ordersRes = await axios.get('http://localhost:8080/api/db/orders');
        console.log("Orders Type:", typeof ordersRes.data, Array.isArray(ordersRes.data));
        
        const reviewsRes = await axios.get('http://localhost:8080/api/db/reviews');
        console.log("Reviews Type:", typeof reviewsRes.data, Array.isArray(reviewsRes.data));
        
        const animalsCount = animalsRes.data.length;
        const pendingCount = ordersRes.data.filter(o => o.orderStatus === 'Pending').length;
        const completedCount = ordersRes.data.filter(o => o.orderStatus === 'Delivered').length;
        // const reviewsCount = reviewsRes.data.length;
        const reviewsCount = Array.isArray(reviewsRes.data) ? reviewsRes.data.length : (reviewsRes.data.data ? reviewsRes.data.data.length : 0);
        
        console.log("Counts:", animalsCount, pendingCount, completedCount, reviewsCount);
    } catch (e) {
        console.error("Error fetching stats:", e.message);
    }
}

testFetch();
