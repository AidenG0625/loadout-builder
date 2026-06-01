# Fortnite Loadout Builder
## Created by: Aiden Griesemer

---

## What Does This App Do?

This app lets users browse Fortnite weapons by category, build a custom
5-slot inventory loadout, and save their favorite builds for later. The weapon list
is from a pre-created google sheet, so the weapons can be changed without changing
the code.

It's great for Fortnite players who want to plan their ideal loadout before
dropping into an OG match.

---

## How Do I Use It?

1. **Pick a Slot:**
   - Click any empty slot in the **Your Loadout** section at the top.
   - The slot will glow gold to show it is selected.

2. **Browse Weapons:**
   - Use the category filter buttons (AR, Shotgun, SMG, Sniper, Explosive, Heal)
     to look through available weapons.
   - Each weapon card shows its name, rarity, and stat bars for DMG and DPS.

3. **Add a Weapon:**
   - Click any weapon card to place it into the active slot.
   - The slot will update instantly with the weapon's icon and name.

4. **Remove a Weapon:**
   - Click the red **×** button on any filled item slot to clear it.
   - Click **Clear All** to clear the entire loadout.

5. **Save Your Loadout:**
   - Type a name into the text box.
   - Click **Save** to store your loadout.

6. **View Saved Loadouts:**
   - Click the **Saved** tab at the top to see all saved loadouts.
   - Click **Load** to bring a saved loadout back onto the main page.
   - Click **Delete** to permanently remove a saved build.

Saved loadouts stay in your browser even after closing the tab.

---

## What Features Are There?

- Weapon data fetched from a Google Sheets API
- Filter weapons by category: AR, Shotgun, SMG, Sniper, Explosive, Heal
- Stat bars for Damage and DPS, colored by rarity
- Rarity color system: Common, Uncommon, Rare, Epic, Legendary
- 5-slot loadout builder which is the same as the in-game inventory
- Save and name unlimited custom loadouts
- Loadouts never go away, even after refreshes, using localStorage
- Saved loadout tab with item previews, upload, and delete buttons
- Loading and error states with messages, just in case

---

## What React Concepts Are Used?

- `useState` for managing weapons, slots, active slot, filters, saved loadouts, tab, and input
- `useEffect` for fetching API data syncing localStorage on change
- `.map()` for rendering weapon cards, loadout slots, saved loadout cards, and category buttons
- `.filter()` for showing only weapons that match the selected category
- Props passed into `StatBar`, `WeaponCard`, `LoadoutSlot`, and `SavedLoadoutCard` components
- Rendering for loading/error screens, heal vs. weapon stats, and active slot highlight
- Controlled input for the loadout name text box
- Tailwind utility classes for layout, and spacing
- Inline dynamic styles for rarity colors and stat bar widths

---

## Stretch Goals (Completed)

- [x] Live data fetched from Google Sheets API
- [x] localStorage persistence for saved loadouts across sessions
- [x] Reusable components with props (`StatBar`, `WeaponCard`, `LoadoutSlot`, `SavedLoadoutCard`)
- [x] Rarity color system applied across cards, slots, and stat bars
- [ ] Drag-and-drop to reorder loadout slots (future idea)
- [ ] Share loadout as a URL link (future idea)
- [ ] Search bar to find weapons by name (future idea)

---

## Reused Code Documentation

- **Google Apps Script web app for JSON API:**  
  Pattern used to deploy a Google Sheet as a JSON endpoint:
  ```js
  function doGet(e) {
    const sheet = SpreadsheetApp.getActiveSpreadsheet().getSheetByName('weapons');
    const data = sheet.getDataRange().getValues();
    const headers = data[0];
    const rows = data.slice(1).map(row => {
      const obj = {};
      headers.forEach((h, i) => obj[h] = row[i]);
      return obj;
    });
    return ContentService
      .createTextOutput(JSON.stringify({ weapons: rows }))
      .setMimeType(ContentService.MimeType.JSON);
  }
  ```
  Reference: https://developers.google.com/apps-script/guides/web

- **localStorage read with fallback:**  
  Pattern for safely reading JSON from localStorage on initial state:
  ```js
  const [savedLoadouts, setSavedLoadouts] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem('fortnite_loadouts') || '[]')
    } catch { return [] }
  })
  ```
  Reference: https://react.dev/reference/react/useState

