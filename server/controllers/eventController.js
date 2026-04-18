const Event = require('../models/Event');

// Create a new event
exports.getAllEvents = async (req, res) => {
    try {
        const filter= {};
        if(req.query.category){
            filter.category= req.query.category;
        }

        if(req.query.ticketPrice){
            filter.ticketPrice= req.query.ticketPrice;
        }

        const events = await Event.find();
        res.json(events);
    } catch (error) {
        res.status(500).json({ message: 'Server error' });
    }
};

exports.getEventById = async (req, res) => {
    try {
        const event = await Event.findById(req.params.id);
        if (!event) {
            return res.status(404).json({ message: 'Event not found' });
        }
        res.json(event);
    } catch (error) {
        res.status(500).json({ message: 'Server error' });
    }
};

exports.createEvent = async (req, res) => {
    try {
        const { title, description, date, location, category, totalSeats, ticketPrice, image } = req.body;
        const event = await Event.create({
            title,
            description,
            date,
            location,
            category,
            totalSeats,
            availableSeats: totalSeats,
            ticketPrice: ticketPrice || 0,
            image: image || '',
            createdBy: req.user.id
        });
        res.status(201).json(event);
    } catch (error) {
        res.status(500).json({ message: 'Server Error', error: error.message });
    }
};

exports.updateEvent = async (req, res) => {
    try {
        const event = await Event.findByIdAndUpdate(req.params.id, req.body, { new: true });
        if (!event) return res.status(404).json({ message: 'Event not found' });
        res.json(event);
    } catch (error) {
        res.status(500).json({ message: 'Server Error', error: error.message });
    }
};

exports.deleteEvent = async (req,res)=>{
    try{
        const event= await Event.findByIdAndDelete(req.params.id);
        if(!event){
            return res.status(404).json({message: 'Event not found'})
        }
        res.json({message: 'Event deleted successfully'})
    }
    catch(error){
        res.status(500).json({ message: 'Server error' });
    }
}