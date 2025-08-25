import { Router } from 'express';
import { PrismaClient } from '@prisma/client';
import { requireAuth } from '../middleware/auth';

const prisma = new PrismaClient();
const router = Router();

router.post('/', requireAuth, async (req: any, res) => {
  try {
    const { title, description, date, location, extraFields } = req.body;
    const createdBy = req.user.id;
    const event = await prisma.event.create({ data: { title, description, date: new Date(date), location, extraFields, createdBy } });
    res.json(event);
  } catch (err) { res.status(500).json({ error: 'Server error' }); }
});

router.put('/:id', requireAuth, async (req: any, res) => {
  try {
    const id = Number(req.params.id);
    const data = req.body;
    const event = await prisma.event.update({ where: { id }, data });
    res.json(event);
  } catch (err) { res.status(500).json({ error: 'Server error' }); }
});

router.delete('/:id', requireAuth, async (req: any, res) => {
  try {
    const id = Number(req.params.id);
    await prisma.event.delete({ where: { id } });
    res.json({ success: true });
  } catch (err) { res.status(500).json({ error: 'Server error' }); }
});

router.get('/me', requireAuth, async (req: any, res) => {
  try {
    const userId = req.user.id;
    const events = await prisma.event.findMany({ where: { createdBy: userId }, include: { attendees: true } });
    res.json(events);
  } catch (err) { res.status(500).json({ error: 'Server error' }); }
});

router.get('/:id', async (req, res) => {
  try {
    const id = Number(req.params.id);
    const event = await prisma.event.findUnique({ where: { id }, include: { attendees: true } });
    if (!event) return res.status(404).json({ error: 'Not found' });
    res.json(event);
  } catch (err) { res.status(500).json({ error: 'Server error' }); }
});

export default router;
