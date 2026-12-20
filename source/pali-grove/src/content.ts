export const treatments = [
  {
    id: 'check-ups',
    name: 'Check-ups & cleaning',
    short: 'Routine visits and professional cleaning.',
    details: 'A check-up is a chance to talk about what you’ve noticed and have your teeth and gums examined. We’ll discuss any findings and whether a professional clean or follow-up is appropriate.',
    icon: 'tooth',
  },
  {
    id: 'aligners',
    name: 'Clear aligners',
    short: 'A consultation about straighter teeth.',
    details: 'Bring your questions about how aligners fit into your day. Your dentist can explain what an assessment involves, whether aligners are suitable, and what the alternatives are.',
    icon: 'aligner',
  },
  {
    id: 'fillings',
    name: 'Fillings & crowns',
    short: 'Repair for worn, chipped or damaged teeth.',
    details: 'A tooth assessment helps your dentist explain the available options, which may include a filling or crown. You can discuss materials, timing, costs and what each option involves.',
    icon: 'crown',
  },
  {
    id: 'root-canal',
    name: 'Root canal care',
    short: 'An assessment for pain or sensitivity.',
    details: 'Your dentist can examine the tooth, explain what might be causing the symptoms, and discuss whether root canal treatment or another option is appropriate.',
    icon: 'root',
  },
  {
    id: 'childrens',
    name: 'Children’s dentistry',
    short: 'First visits and routine care for children.',
    details: 'A child’s first appointment can start with an introduction to the room and the chair. Parents can ask about check-ups, home routines and how to prepare for a follow-up visit.',
    icon: 'child',
  },
  {
    id: 'whitening',
    name: 'Teeth whitening',
    short: 'Professional whitening options, explained.',
    details: 'Start with a consultation about what you’d like to change. Your dentist can check whether professional whitening is suitable and discuss sensitivity, expectations and alternatives.',
    icon: 'sparkle',
  },
] as const;

export const mapUrl = 'https://www.google.com/maps/search/?api=1&query=Pali+Hill+Bandra+West+Mumbai';

export const questions = [
  {
    question: 'What happens at my first appointment?',
    answer: 'We start with a conversation and an examination. If we recommend any next steps, you’ll have time to ask about options, costs and what a follow-up would involve.',
  },
  {
    question: 'What should I bring with me?',
    answer: 'Bring any recent dental X-rays or records you have, and a list of current medicines. A first visit can go ahead without previous dental records.',
  },
  {
    question: 'Can I have a consultation in Hindi or Marathi?',
    answer: 'This clinic concept includes consultations in English, Hindi and Marathi. You can choose a preferred language in the appointment demo.',
  },
] as const;
