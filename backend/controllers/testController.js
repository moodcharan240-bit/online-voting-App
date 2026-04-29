// Controller handles the business logic for the route

exports.getTestMessage = (req, res) => {
    try {
        // Send a success response back to the client
        res.status(200).json({
            success: true,
            message: 'MVC Structure is working! Backend API is running successfully.'
        });
    } catch (error) {
        console.error('Error in getTestMessage:', error);
        res.status(500).json({
            success: false,
            message: 'Server Error'
        });
    }
};
