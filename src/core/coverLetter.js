// Rule-based cover letters: one wording per style. No AI.
export const styles = [
  { id: 'professional', label: 'Professional' },
  { id: 'friendly', label: 'Friendly' },
  { id: 'confident', label: 'Confident' },
  { id: 'fresher', label: 'Fresher' },
  { id: 'short', label: 'Short email' },
];

export function writeLetter(style, form) {
  const v = (key, fallback) => form[key]?.trim() || fallback;
  const name = v('name', '[Your name]');
  const job = v('job', '[Job title]');
  const company = v('company', '[Company]');
  const manager = v('manager', 'Hiring Manager');
  const skills = v('skills', '[your skills]');
  const achievement = v('achievement', '[one real result or project]').replace(/\s*[.!?]+$/, '');
  const proof = `One example of my work: ${achievement}.`;

  const bodies = {
    professional: [
      `I am writing to apply for the ${job} position at ${company}.`,
      `My relevant skills include ${skills}. ${proof}`,
      `I would welcome the chance to bring this experience to ${company} and to discuss how I can support your team.`,
      'Thank you for your time and consideration.',
    ],
    friendly: [
      `I was glad to see the ${job} opening at ${company}, and I would like to be considered for it.`,
      `I enjoy working with ${skills}, and I like helping the people around me get things done. ${proof}`,
      'I would be happy to talk about the role and hear more about your team.',
      'Thank you for reading my application.',
    ],
    confident: [
      `I am ready to take on the ${job} role at ${company}.`,
      `I offer practical ability in ${skills}. ${proof}`,
      `I take ownership of my work and follow problems through until they are solved. I am confident I can do the same for ${company}.`,
      'I look forward to discussing this in an interview.',
    ],
    fresher: [
      `I am applying for the ${job} position at ${company} as I begin my career.`,
      `Through my studies and practice I have built skills in ${skills}. ${proof}`,
      `I learn quickly, ask when I am unsure and take feedback well. I would be grateful for the chance to grow with ${company}.`,
      'Thank you for considering my application.',
    ],
    short: [
      `I would like to apply for the ${job} position at ${company}. My key skills are ${skills}. ${proof}`,
      'My CV is attached. I would be glad to discuss the role at a time that suits you.',
    ],
  };

  const subject = style === 'short' ? `Subject: Application for ${job} - ${name}\n\n` : '';
  return `${subject}Dear ${manager},\n\n${(bodies[style] || bodies.professional).join('\n\n')}\n\nSincerely,\n${name}`;
}
