const EventBooth = require('../models/EventBooth');

exports.saveEnterpriseBooths = async (req, res) => {
  try {
    const { eventId, boothsData } = req.body;
    if (!eventId) return res.status(400).json({ success: false, message: 'Event ID is required.' });

    let parsedBooths = [];
    try {
      parsedBooths = typeof boothsData === 'string' ? JSON.parse(boothsData) : boothsData;
    } catch (err) {
      return res.status(400).json({ success: false, message: 'Invalid JSON format.' });
    }

    const files = req.files || {};
    const processedBooths = parsedBooths.map((card, index) => {
      let modelMetadata = { fileName: null, originalName: null, path: null, url: null, size: 0 };
      const fileKey = `boothModel_${index}`;

      if (files[fileKey] && files[fileKey][0]) {
        const file = files[fileKey][0];
        const baseUrl = `${req.protocol}://${req.get('host')}`;
        modelMetadata = {
          fileName: file.filename,
          originalName: file.originalname,
          path: `/uploads/booth-models/${file.filename}`,
          url: `${baseUrl}/uploads/booth-models/${file.filename}`,
          size: file.size
        };
      }

      return {
        eventId,
        boothNumber: card.boothNumber,
        boothName: card.boothName,
        boothType: card.boothType || 'standard',
        size: card.size || '3x3',
        floor: card.floor || 'Floor 1',
        hall: card.hall || 'Hall A',
        zone: card.zone || 'Main Exhibition Floor',
        status: card.status || 'available',
        price: Number(card.price),
        currency: card.currency || 'USD',
        discount: Number(card.discount) || 0,
        model: modelMetadata
      };
    });

    const savedBooths = await EventBooth.insertMany(processedBooths);
    return res.status(201).json({ success: true, data: savedBooths });
  } catch (error) {
    console.error(error);
    return res.status(500).json({ success: false, message: error.message });
  }
};

exports.getEventBooths = async (req, res) => {
  try {
    const { eventId } = req.params;
    const booths = await EventBooth.find({ eventId }).sort({ createdAt: -1 });

    const formattedBooths = booths.map(b => ({
      _id: b._id,
      id: b._id,
      boothNumber: b.boothNumber,
      boothName: b.boothName,
      boothType: b.boothType,
      size: b.size,
      floor: b.floor,
      hall: b.hall,
      zone: b.zone,
      status: b.status,
      price: b.price,
      currency: b.currency,
      discount: b.discount,
      modelUrl: b.model?.url || null,
      threeDModelReference: b.model?.originalName || 'Standard Asset'
    }));

    return res.status(200).json({ success: true, configurations: formattedBooths });
  } catch (error) {
    return res.status(500).json({ success: false, message: 'Internal server error.' });
  }
};