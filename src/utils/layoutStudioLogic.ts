import { DefaultLayoutAssignments, KeyboardLayout } from '../types/keyboard';

export type DefaultLayoutTypeId =
  | 'bengali'
  | 'english'
  | 'numpad'
  | 'numpad2'
  | 'symble'
  | 'symble2'
  | 'edit'
  | 'edit2'
  | 'calculator'
  | 'phone'
  | 'macro'
  | 'layout_switcher';

export interface DefaultLayoutTypeOption {
  id: DefaultLayoutTypeId;
  label: string;
  slotKey: keyof DefaultLayoutAssignments;
  syncSlotKey?: keyof DefaultLayoutAssignments;
  accentGradient: string;
  badgeText: string;
}

export const DEFAULT_LAYOUT_TYPE_OPTIONS: DefaultLayoutTypeOption[] = [
  {
    id: 'bengali',
    label: 'Bengali',
    slotKey: 'main',
    accentGradient: 'from-emerald-500 to-teal-600',
    badgeText: 'Main বাংলা',
  },
  {
    id: 'english',
    label: 'English',
    slotKey: 'english',
    accentGradient: 'from-sky-500 to-blue-600',
    badgeText: 'English',
  },
  {
    id: 'numpad',
    label: 'Numpad',
    slotKey: 'numpad',
    accentGradient: 'from-amber-500 to-orange-600',
    badgeText: '123',
  },
  {
    id: 'numpad2',
    label: 'Numpad2',
    slotKey: 'numpad2',
    syncSlotKey: 'numpadBengali',
    accentGradient: 'from-orange-500 to-rose-600',
    badgeText: '১২৩',
  },
  {
    id: 'symble',
    label: 'Symble',
    slotKey: 'symbol',
    accentGradient: 'from-violet-500 to-purple-600',
    badgeText: '?123',
  },
  {
    id: 'symble2',
    label: 'Symble2',
    slotKey: 'symbol2',
    accentGradient: 'from-purple-500 to-fuchsia-600',
    badgeText: '=\\<',
  },
  {
    id: 'edit',
    label: 'Edit',
    slotKey: 'edit',
    accentGradient: 'from-indigo-500 to-blue-600',
    badgeText: 'Edit Pad',
  },
  {
    id: 'edit2',
    label: 'Edit2',
    slotKey: 'edit2',
    accentGradient: 'from-cyan-500 to-sky-600',
    badgeText: 'Edit Pad 2',
  },
  {
    id: 'calculator',
    label: 'Calculator',
    slotKey: 'calculator',
    accentGradient: 'from-teal-500 to-emerald-600',
    badgeText: 'Calc',
  },
  {
    id: 'phone',
    label: 'Phone',
    slotKey: 'phone',
    accentGradient: 'from-rose-500 to-pink-600',
    badgeText: 'Phone',
  },
  {
    id: 'macro',
    label: 'Macro',
    slotKey: 'macro',
    accentGradient: 'from-fuchsia-500 to-pink-600',
    badgeText: 'Macro',
  },
  {
    id: 'layout_switcher',
    label: 'Layout Switcher',
    slotKey: 'layoutSwitcher',
    syncSlotKey: 'themeSwitcher',
    accentGradient: 'from-blue-600 to-indigo-700',
    badgeText: 'Switcher',
  },
];

export const UNIQUE_LAYOUT_NAME_WARNING = 'Please give a unique layout name';

export function validateUniqueLayoutName(
  rawName: string,
  existingLayouts: KeyboardLayout[]
): { ok: true; name: string } | { ok: false; error: string } {
  const trimmed = rawName.trim();
  if (!trimmed) {
    return { ok: false, error: UNIQUE_LAYOUT_NAME_WARNING };
  }
  const lower = trimmed.toLowerCase();
  const duplicate = existingLayouts.some((l) => l.name.trim().toLowerCase() === lower);
  if (duplicate) {
    return { ok: false, error: UNIQUE_LAYOUT_NAME_WARNING };
  }
  return { ok: true, name: trimmed };
}

export function overwriteExistingLayout(
  layouts: KeyboardLayout[],
  layoutId: string,
  updatedName: string
): KeyboardLayout[] {
  const cleanName = updatedName.trim();
  return layouts.map((l) =>
    l.id === layoutId
      ? {
          ...l,
          name: cleanName || l.name,
        }
      : l
  );
}

export function createSaveAsLayout(
  layouts: KeyboardLayout[],
  sourceLayout: KeyboardLayout,
  newName: string,
  uniqueIdSuffix?: string
): { layouts: KeyboardLayout[]; created: KeyboardLayout } {
  const suffix =
    uniqueIdSuffix || `${Date.now()}-${Math.random().toString(36).slice(2, 6)}`;
  const clone: KeyboardLayout = {
    ...(JSON.parse(JSON.stringify(sourceLayout)) as KeyboardLayout),
    id: `layout-saveas-${suffix}`,
    name: newName.trim(),
    isBuiltIn: false,
  };
  return {
    layouts: [...layouts, clone],
    created: clone,
  };
}

export function applyDefaultLayoutAssignment(
  defaultLayouts: DefaultLayoutAssignments,
  layoutId: string,
  typeId: DefaultLayoutTypeId
): { nextDefaults: DefaultLayoutAssignments; option: DefaultLayoutTypeOption } {
  const option =
    DEFAULT_LAYOUT_TYPE_OPTIONS.find((opt) => opt.id === typeId) ??
    DEFAULT_LAYOUT_TYPE_OPTIONS[0];
  const nextDefaults: DefaultLayoutAssignments = {
    ...defaultLayouts,
    [option.slotKey]: layoutId,
  };
  if (option.syncSlotKey) {
    nextDefaults[option.syncSlotKey] = layoutId;
  }
  return { nextDefaults, option };
}

export function getAssignedDefaultTypeIdsForLayout(
  defaultLayouts: DefaultLayoutAssignments,
  layoutId: string
): DefaultLayoutTypeOption[] {
  return DEFAULT_LAYOUT_TYPE_OPTIONS.filter(
    (opt) =>
      defaultLayouts[opt.slotKey] === layoutId ||
      (opt.syncSlotKey ? defaultLayouts[opt.syncSlotKey] === layoutId : false)
  );
}

export function parseImportedLayoutsJson(
  rawText: string
): { ok: true; imported: KeyboardLayout[] } | { ok: false; error: string } {
  try {
    const parsed = JSON.parse(rawText) as Record<string, unknown>;
    if (Array.isArray(parsed.layouts) && parsed.layouts.length > 0) {
      const list = (parsed.layouts as KeyboardLayout[])
        .filter((l) => l && Array.isArray(l.rows) && l.rows.length > 0)
        .map((l, idx) => ({
          ...l,
          id: `layout-imp-${Date.now()}-${idx}-${Math.random().toString(36).slice(2, 5)}`,
          name: l.name || `Imported Layout ${idx + 1}`,
          isBuiltIn: false,
        }));
      if (list.length === 0) {
        return { ok: false, error: 'ফাইলটি সঠিক TalGol লেআউট ব্যাকআপ নয়' };
      }
      return { ok: true, imported: list };
    }

    const incomingLayout = (parsed.layout ?? parsed) as Partial<KeyboardLayout>;
    if (!incomingLayout || !Array.isArray(incomingLayout.rows) || incomingLayout.rows.length === 0) {
      return { ok: false, error: 'ফাইলটি সঠিক TalGol লেআউট ব্যাকআপ নয়' };
    }
    const single: KeyboardLayout = {
      ...(incomingLayout as KeyboardLayout),
      id: `layout-imp-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
      name: `${incomingLayout.name || 'Imported Layout'}`,
      isBuiltIn: false,
    };
    return { ok: true, imported: [single] };
  } catch {
    return { ok: false, error: 'JSON ফাইল পড়া যায়নি' };
  }
}
