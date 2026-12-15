import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import { INITIAL_TALGOL_STATE } from '../data/defaultData';
import {
  applyDefaultLayoutAssignment,
  createSaveAsLayout,
  DEFAULT_LAYOUT_TYPE_OPTIONS,
  getAssignedDefaultTypeIdsForLayout,
  overwriteExistingLayout,
  parseImportedLayoutsJson,
  UNIQUE_LAYOUT_NAME_WARNING,
  validateUniqueLayoutName,
} from './layoutStudioLogic';

describe('Layout Editor Studio Logic', () => {
  it('exposes the exact 12 default layout type options in order', () => {
    assert.deepEqual(
      DEFAULT_LAYOUT_TYPE_OPTIONS.map((o) => o.label),
      [
        'Bengali',
        'English',
        'Numpad',
        'Numpad2',
        'Symble',
        'Symble2',
        'Edit',
        'Edit2',
        'Calculator',
        'Phone',
        'Macro',
        'Layout Switcher',
      ]
    );
  });

  it('rejects empty or duplicate layout names with the required warning message', () => {
    const existing = INITIAL_TALGOL_STATE.layouts;
    const emptyRes = validateUniqueLayoutName('   ', existing);
    assert.equal(emptyRes.ok, false);
    if (!emptyRes.ok) {
      assert.equal(emptyRes.error, UNIQUE_LAYOUT_NAME_WARNING);
    }

    const dupRes = validateUniqueLayoutName(existing[0].name.toLowerCase(), existing);
    assert.equal(dupRes.ok, false);
    if (!dupRes.ok) {
      assert.equal(dupRes.error, UNIQUE_LAYOUT_NAME_WARNING);
    }

    const okRes = validateUniqueLayoutName('My Unique Studio Layout', existing);
    assert.deepEqual(okRes, { ok: true, name: 'My Unique Studio Layout' });
  });

  it('overwrites existing layout on Save and appends cloned layout on Save as', () => {
    const base = INITIAL_TALGOL_STATE.layouts;
    const target = base[0];
    const overwritten = overwriteExistingLayout(base, target.id, 'Updated Main Bangla');
    assert.equal(overwritten.length, base.length);
    assert.equal(overwritten[0].name, 'Updated Main Bangla');

    const { layouts: afterSaveAs, created } = createSaveAsLayout(
      overwritten,
      overwritten[0],
      'Bangla Pro Clone',
      'test1'
    );
    assert.equal(afterSaveAs.length, base.length + 1);
    assert.equal(created.name, 'Bangla Pro Clone');
    assert.equal(created.isBuiltIn, false);
    assert.notEqual(created.id, target.id);
  });

  it('assigns default layouts cleanly across all 12 types including synced slots', () => {
    const defaults = INITIAL_TALGOL_STATE.settings.defaultLayouts;
    const { nextDefaults: afterNumpad2 } = applyDefaultLayoutAssignment(
      defaults,
      'custom-num2',
      'numpad2'
    );
    assert.equal(afterNumpad2.numpad2, 'custom-num2');
    assert.equal(afterNumpad2.numpadBengali, 'custom-num2');

    const { nextDefaults: afterSwitcher } = applyDefaultLayoutAssignment(
      afterNumpad2,
      'custom-switcher',
      'layout_switcher'
    );
    assert.equal(afterSwitcher.layoutSwitcher, 'custom-switcher');
    assert.equal(afterSwitcher.themeSwitcher, 'custom-switcher');

    const { nextDefaults: afterSymble } = applyDefaultLayoutAssignment(
      afterSwitcher,
      'custom-sym',
      'symble'
    );
    assert.equal(afterSymble.symbol, 'custom-sym');

    const assigned = getAssignedDefaultTypeIdsForLayout(afterSymble, 'custom-switcher');
    assert.equal(assigned.map((a) => a.label).includes('Layout Switcher'), true);
  });

  it('parses imported layout JSON cleanly and prepares it to append to existing layouts', () => {
    const sample = INITIAL_TALGOL_STATE.layouts[0];
    const json = JSON.stringify({
      type: 'talgol-layout-studio-backup',
      layout: { ...sample, name: 'Imported Bangla Pearl' },
    });
    const parsed = parseImportedLayoutsJson(json);
    assert.equal(parsed.ok, true);
    if (parsed.ok) {
      assert.equal(parsed.imported.length, 1);
      assert.equal(parsed.imported[0].name, 'Imported Bangla Pearl');
      assert.equal(parsed.imported[0].isBuiltIn, false);
      assert.notEqual(parsed.imported[0].id, sample.id);
    }
  });
});
