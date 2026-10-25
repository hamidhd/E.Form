import { Person, PERSONNEL_LIST } from './personnelData';

export const STORAGE_KEY_CUSTOM_PERSONNEL = 'danial_steel_custom_personnel_v1';

/**
 * دریافت لیست پرسنل جدید ثبت‌شده توسط کاربر از حافظه مرورگر
 */
export function getCustomPersonnel(): Person[] {
  if (typeof window === 'undefined') return [];
  try {
    const raw = localStorage.getItem(STORAGE_KEY_CUSTOM_PERSONNEL);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    if (Array.isArray(parsed)) {
      return parsed.map(p => ({ ...p, isCustom: true }));
    }
    return [];
  } catch (e) {
    console.error('Error loading custom personnel from localStorage:', e);
    return [];
  }
}

/**
 * ذخیره یا بروزرسانی پرسنل در لیست سفارشی
 */
export function saveCustomPerson(person: Person): Person[] {
  if (typeof window === 'undefined') return [];
  try {
    const currentList = getCustomPersonnel();
    const existingIndex = currentList.findIndex(p => p.code === person.code);
    let updatedList: Person[];
    const markedPerson = { ...person, isCustom: true };

    if (existingIndex >= 0) {
      updatedList = [...currentList];
      updatedList[existingIndex] = markedPerson;
    } else {
      updatedList = [markedPerson, ...currentList];
    }

    localStorage.setItem(STORAGE_KEY_CUSTOM_PERSONNEL, JSON.stringify(updatedList));
    return updatedList;
  } catch (e) {
    console.error('Error saving custom person to localStorage:', e);
    return [];
  }
}

/**
 * حذف یک پرسنل سفارشی از لیست
 */
export function deleteCustomPerson(code: string): Person[] {
  if (typeof window === 'undefined') return [];
  try {
    const currentList = getCustomPersonnel();
    const updatedList = currentList.filter(p => p.code !== code);
    localStorage.setItem(STORAGE_KEY_CUSTOM_PERSONNEL, JSON.stringify(updatedList));
    return updatedList;
  } catch (e) {
    console.error('Error deleting custom person from localStorage:', e);
    return [];
  }
}

/**
 * تجمیع پرسنل پیش‌فرض و پرسنل جدید ثبت‌شده
 */
export function getAllPersonnel(customList?: Person[]): Person[] {
  const custom = customList !== undefined ? customList : getCustomPersonnel();
  // پرسنل جدید در ابتدای فهرست قرار می‌گیرند تا کاربر به سادگی به آن‌ها دسترسی داشته باشد
  const customCodes = new Set(custom.map(p => p.code));
  const baseList = PERSONNEL_LIST.filter(p => !customCodes.has(p.code));
  return [...custom, ...baseList];
}

/**
 * تفکیک نام و نام خانوادگی از نام کامل
 */
export function splitFullName(fullName: string): { fname: string; lname: string } {
  const trimmed = (fullName || '').trim();
  if (!trimmed) return { fname: '', lname: '' };
  const parts = trimmed.split(/\s+/);
  if (parts.length === 1) {
    return { fname: parts[0], lname: '' };
  }
  const fname = parts[0];
  const lname = parts.slice(1).join(' ');
  return { fname, lname };
}

/**
 * تولید کد پرسنلی پیشنهادی برای پرسنل جدید
 */
export function generateNextPersonnelCode(allPersonnel: Person[]): string {
  let maxCode = 22350;
  allPersonnel.forEach(p => {
    const num = parseInt(p.code, 10);
    if (!isNaN(num) && num > maxCode && num < 99999) {
      maxCode = num;
    }
  });
  return (maxCode + 1).toString();
}
