import { Router } from 'express';
import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();
const router = Router();

router.post('/:eventId', async (req, res) => {
  try {
    const eventId = Number(req.params.eventId);
    const { name, email } = req.body;
    if (!name || !email) return res.status(400).json({ error: 'Missing fields' });
    const attendee = await prisma.attendee.create({ data: { name, email, eventId } });
    res.json(attendee);
  } catch (err) { res.status(500).json({ error: 'Server error' }); }
});

router.get('/export/:eventId', async (req, res) => {
  try {
    const eventId = Number(req.params.eventId);
    const attendees = await prisma.attendee.findMany({ where: { eventId } });
    const csv = ['Name,Email,RegisteredAt', ...attendees.map( a => `${a.name},${a.email},${a.createdAt.toISOString()}`)].join('\n');
    res.setHeader('Content-disposition', 'attachment; filename=attendees.csv');
    res.setHeader('Content-Type', 'text/csv');
    res.send(csv);
  } catch (err) { res.status(500).json({ error: 'Server error' }); }
});

export default router;
