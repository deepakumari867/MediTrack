/**
 * Date and greeting formatting helpers.
 */
export function getGreeting(date: Date = new Date()): string {
  const hour = date.getHours();
  if (hour < 12) return 'Good morning';
  if (hour < 17) return 'Good afternoon';
  return 'Good evening';
}

export function formatReadableDate(date: Date = new Date()): string {
  return date.toLocaleDateString('en-US', {
    weekday: 'long',
    month: 'short',
    day: 'numeric',
  });
}

export function formatShortTime(date: Date = new Date()): string {
  return date.toLocaleTimeString('en-US', {
    hour: 'numeric',
    minute: '2-digit',
  });
}

export function getTimeSlotLabel(slot: 'morning' | 'afternoon' | 'evening' | 'night'): string {
  switch (slot) {
    case 'morning':
      return 'Morning';
    case 'afternoon':
      return 'Afternoon';
    case 'evening':
      return 'Evening';
    case 'night':
      return 'Night';
  }
}

export function getMealInstructionLabel(
  instruction: 'before_meal' | 'with_meal' | 'after_meal' | 'anytime'
): string {
  switch (instruction) {
    case 'before_meal':
      return 'Before meal';
    case 'with_meal':
      return 'With meal';
    case 'after_meal':
      return 'After meal';
    case 'anytime':
      return 'Anytime';
  }
}
