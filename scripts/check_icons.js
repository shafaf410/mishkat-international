import * as Lucide from 'lucide-react';

const icons = ['Award', 'MapPin', 'Bus', 'Cpu', 'ShieldCheck', 'Receipt', 'Languages', 'UserCheck', 'ArrowRight', 'Sparkles'];
icons.forEach(name => {
  console.log(name, typeof Lucide[name]);
});

