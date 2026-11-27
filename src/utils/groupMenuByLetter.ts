import { MenuItem } from '../types/models';

export interface MenuSection {
  title: string;
  data: MenuItem[];
}

// Function to sort dishes alphabetically and group by first letter
export function groupMenuAlphabetically(items: MenuItem[]): MenuSection[] {
  if (!items || items.length === 0) {
    return [];
  }

  // sort dishes from A to Z
  const sorted = [...items].sort((a, b) => a.name.localeCompare(b.name));

  // group items by starting letter
  const groups: { [key: string]: MenuItem[] } = {};

  sorted.forEach((dish) => {
    const firstChar = dish.name.trim().charAt(0).toUpperCase();
    const key = /^[A-Z]$/.test(firstChar) ? firstChar : '#';

    if (!groups[key]) {
      groups[key] = [];
    }
    groups[key].push(dish);
  });

  // return formatted sections array for SectionList
  const sectionKeys = Object.keys(groups).sort((a, b) => {
    if (a === '#') return 1;
    if (b === '#') return -1;
    return a.localeCompare(b);
  });

  return sectionKeys.map((letter) => ({
    title: letter,
    data: groups[letter],
  }));
}
