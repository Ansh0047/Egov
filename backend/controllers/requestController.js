import Request from '../models/Request.js';

export const createRequest = async (req, res) => {
  try {
    const { serviceType, title, description } = req.body;
    const userId = req.user.id;

    const newRequest = new Request({
      userId,
      serviceType,
      title,
      description,
      status: 'pending'
    });

    await newRequest.save();
    res.status(201).json({ message: 'Request created successfully', request: newRequest });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const getMyRequests = async (req, res) => {
  try {
    const userId = req.user.id;
    const requests = await Request.find({ userId }).populate('userId', 'name email');
    res.status(200).json({ requests });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const getRequestById = async (req, res) => {
  try {
    const { id } = req.params;
    const request = await Request.findById(id).populate('userId', 'name email').populate('comments.userId', 'name email');
    
    if (!request) {
      return res.status(404).json({ message: 'Request not found' });
    }

    res.status(200).json({ request });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const updateRequestStatus = async (req, res) => {
  try {
    const { id } = req.params;
    const { status } = req.body;

    const request = await Request.findByIdAndUpdate(id, { status }, { new: true });
    
    if (!request) {
      return res.status(404).json({ message: 'Request not found' });
    }

    res.status(200).json({ message: 'Request updated', request });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const addComment = async (req, res) => {
  try {
    const { id } = req.params;
    const { comment } = req.body;
    const userId = req.user.id;

    const request = await Request.findByIdAndUpdate(
      id,
      { $push: { comments: { userId, comment } } },
      { new: true }
    ).populate('comments.userId', 'name email');

    res.status(200).json({ message: 'Comment added', request });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const deleteRequest = async (req, res) => {
  try {
    const { id } = req.params;
    const request = await Request.findByIdAndDelete(id);

    if (!request) {
      return res.status(404).json({ message: 'Request not found' });
    }

    res.status(200).json({ message: 'Request deleted' });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
