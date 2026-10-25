/**
 * ONE DROP BLOOD BANK - Community Drives & Stories
 * Blood drive slot booking and community story wall.
 * Used on: community.html
 * Depends on: store.js, ui.js, auth.js
 */

const OneDropCommunity = {
  init() {
    if (!document.getElementById('drives') && !document.querySelector('.donor-grid')) return;
    this._initDriveBookings();
    this._initStoryWall();
  },

  _initDriveBookings() {
    const driveRows = Array.from(document.querySelectorAll('.drive-list .drive-row'));
    const bookings = OneDropStore.get(OneDropStore.KEYS.DRIVE_BOOKINGS) || {};

    driveRows.forEach((row, idx) => {
      const driveKey = `drive_${idx}`;
      const title = row.querySelector('h3')?.textContent || `Camp ${idx + 1}`;
      const slotsEl = row.querySelector('.drive-slots');

      if (bookings[driveKey]) {
        if (slotsEl) {
          slotsEl.textContent = 'Booked ✓';
          slotsEl.style.color = '#10b981';
          slotsEl.style.fontWeight = '700';
        }
      }

      row.style.cursor = 'pointer';
      row.title = 'Click to RSVP / Book a slot';

      row.addEventListener('click', () => {
        const curBookings = OneDropStore.get(OneDropStore.KEYS.DRIVE_BOOKINGS) || {};
        if (curBookings[driveKey]) {
          OneDropUI.showToast(`You have already registered for: ${title}`, 'info');
          return;
        }

        const user = OneDropAuth.getCurrentUser();

        OneDropUI.showModal(`Register for ${title}`, `
          <div style="font-size:.95rem;color:#374151;line-height:1.7;">
            <p style="margin-bottom:14px;">Join fellow donors at <strong>${this._escapeHtml(title)}</strong>.</p>
            <div class="story-form-group">
              <label class="story-form-label">Your Name</label>
              <input type="text" id="drive-rsvp-name" value="${user ? this._escapeHtml(user.firstName + ' ' + user.lastName) : ''}"
                placeholder="Full Name" class="story-form-input">
            </div>
            <div class="story-form-group" style="margin-bottom:20px;">
              <label class="story-form-label">Phone Number</label>
              <input type="tel" id="drive-rsvp-phone" value="${user?.phone ? this._escapeHtml(user.phone) : ''}"
                placeholder="Phone Number" class="story-form-input">
            </div>
            <button type="button" class="btn-continue" id="drive-confirm-btn" style="width:100%;justify-content:center;">
              Confirm Slot RSVP
            </button>
          </div>
        `);

        document.getElementById('drive-confirm-btn')?.addEventListener('click', () => {
          const rName = document.getElementById('drive-rsvp-name')?.value.trim();
          if (!rName) {
            OneDropUI.showToast('Please enter your name.', 'error');
            return;
          }

          curBookings[driveKey] = { name: rName, time: new Date().toISOString() };
          OneDropStore.set(OneDropStore.KEYS.DRIVE_BOOKINGS, curBookings);

          if (slotsEl) {
            slotsEl.textContent = 'Booked ✓';
            slotsEl.style.color = '#10b981';
            slotsEl.style.fontWeight = '700';
          }

          document.getElementById('od-global-modal')?.remove();
          OneDropUI.showToast(`Slot booked for ${title}! We look forward to seeing you.`, 'success');
        });
      });
    });
  },

  _initStoryWall() {
    const wallSection = document.querySelector('.donor-grid');
    if (!wallSection) return;

    // Load and prepend existing user stories from storage
    const userStories = OneDropStore.get(OneDropStore.KEYS.COMMUNITY_STORIES) || [];
    userStories.forEach(s => wallSection.prepend(this._buildStoryCard(s)));

    // Bind triggers in DOM
    const openBtns = document.querySelectorAll('#hero-share-story-btn, #open-story-modal-btn');
    openBtns.forEach(btn => {
      btn.addEventListener('click', () => this._openStoryModal(wallSection));
    });

    // Fallback if no button exists in HTML
    if (openBtns.length === 0) {
      const wallHead = document.querySelector('.section-alt .section-head');
      if (wallHead) {
        const shareBtn = document.createElement('button');
        shareBtn.type = 'button';
        shareBtn.className = 'btn btn-primary';
        shareBtn.style.cssText = 'margin-top:16px;display:inline-flex;cursor:pointer;';
        shareBtn.innerHTML = `
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" style="width:16px;height:16px;margin-right:8px;"><path d="M12 20h9"/><path d="M16.5 3.5a2.121 2.121 0 0 1 3 3L7 19l-4 1 1-4L16.5 3.5z"/></svg>
          Share Your Donor Story
        `;
        shareBtn.addEventListener('click', () => this._openStoryModal(wallSection));
        wallHead.appendChild(shareBtn);
      }
    }
  },

  _openStoryModal(wallSection) {
    const user = OneDropAuth.getCurrentUser();
    const defaultName = user ? `${user.firstName || ''} ${user.lastName || ''}`.trim() : '';

    OneDropUI.showModal('Share Your Story', `
      <div style="font-size:.95rem;color:#374151;">
        <p style="margin-bottom:16px;color:#6b7280;font-size:0.88rem;line-height:1.5;">
          Inspire someone to take the leap and donate blood. Tell your community why you donate.
        </p>

        <div class="story-form-group">
          <label class="story-form-label">Your Name <span style="color:#dc2626;">*</span></label>
          <input type="text" id="story-name" value="${this._escapeHtml(defaultName)}"
            placeholder="e.g. Aryan Kapoor" class="story-form-input" required>
        </div>

        <div class="story-form-group">
          <label class="story-form-label">City / Location</label>
          <input type="text" id="story-city" placeholder="e.g. Chandigarh, Punjab"
            class="story-form-input">
        </div>

        <div class="story-form-group">
          <label class="story-form-label">Donor Badge / Milestone</label>
          <select id="story-badge" class="story-form-select">
            <option value="First-Time Hero">First-Time Hero</option>
            <option value="Regular Donor">Regular Donor</option>
            <option value="5-Time Donor">5-Time Donor</option>
            <option value="10-Time Donor">10-Time Donor</option>
            <option value="Drive Organizer">Drive Organizer</option>
            <option value="Life Saver">Life Saver</option>
          </select>
        </div>

        <div class="story-form-group" style="margin-bottom:20px;">
          <label class="story-form-label">Your Story / Quote <span style="color:#dc2626;">*</span></label>
          <textarea id="story-quote" rows="4" placeholder="What motivated you to donate? How did you feel knowing your blood saved someone's life?"
            class="story-form-textarea" required></textarea>
        </div>

        <div style="display:flex;gap:12px;justify-content:flex-end;">
          <button type="button" class="btn btn-ghost" id="story-cancel-btn" style="padding:10px 20px;font-size:0.9rem;">
            Cancel
          </button>
          <button type="button" class="btn-continue" id="submit-story-btn">
            Publish to Community Wall
          </button>
        </div>
      </div>
    `);

    // Cancel button
    document.getElementById('story-cancel-btn')?.addEventListener('click', () => {
      document.getElementById('od-global-modal')?.remove();
    });

    // Submit button
    document.getElementById('submit-story-btn')?.addEventListener('click', () => {
      const name = document.getElementById('story-name')?.value.trim();
      const city = document.getElementById('story-city')?.value.trim() || 'Community Member';
      const badge = document.getElementById('story-badge')?.value || 'Regular Donor';
      const quote = document.getElementById('story-quote')?.value.trim();

      if (!name) {
        OneDropUI.showToast('Please enter your name.', 'error');
        document.getElementById('story-name')?.focus();
        return;
      }

      if (!quote) {
        OneDropUI.showToast('Please write a short quote or story to share.', 'error');
        document.getElementById('story-quote')?.focus();
        return;
      }

      const initials = this._getInitials(name);
      const story = {
        id: 'story_' + Date.now(),
        name,
        city,
        badge,
        quote,
        initials,
        createdAt: new Date().toISOString()
      };

      const stories = OneDropStore.get(OneDropStore.KEYS.COMMUNITY_STORIES) || [];
      stories.unshift(story);
      OneDropStore.set(OneDropStore.KEYS.COMMUNITY_STORIES, stories);

      const newCard = this._buildStoryCard(story, true);
      wallSection.prepend(newCard);

      document.getElementById('od-global-modal')?.remove();
      OneDropUI.showToast('❤️ Thank you! Your story has been posted to the community wall.', 'success');

      // Smooth scroll to the newly added card
      newCard.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    });
  },

  _getInitials(name) {
    if (!name) return 'OD';
    const parts = name.trim().split(/\s+/);
    if (parts.length >= 2) {
      return (parts[0][0] + parts[parts.length - 1][0]).toUpperCase();
    }
    return name.slice(0, 2).toUpperCase();
  },

  _getBadgeSvg(badge) {
    switch (badge) {
      case '10-Time Donor':
      case '5-Time Donor':
      case 'Life Saver':
        return '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="8" r="6"/><path d="M15.5 13.5 17 22l-5-3-5 3 1.5-8.5"/></svg>';
      case 'First-Time Hero':
        return '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 2C9 6 5 10.5 5 14.5A7 7 0 0 0 19 14.5C19 10.5 15 6 12 2Z"/></svg>';
      case 'Drive Organizer':
        return '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M17 21v-2a4 4 0 0 0-4-4H7a4 4 0 0 0-4 4v2"/><circle cx="10" cy="7" r="4"/><path d="M19 8v6M22 11h-6"/></svg>';
      default:
        return '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 2C9 6 5 10.5 5 14.5A7 7 0 0 0 19 14.5C19 10.5 15 6 12 2Z"/></svg>';
    }
  },

  _buildStoryCard(s, isNew = false) {
    const card = document.createElement('div');
    card.className = `donor-card ${isNew ? 'newly-added' : ''}`;
    card.innerHTML = `
      <div class="donor-top">
        <div class="donor-avatar">${this._escapeHtml(s.initials || 'OD')}</div>
        <div>
          <div class="donor-name">${this._escapeHtml(s.name)}</div>
          <div class="donor-city">${this._escapeHtml(s.city || 'Community Member')}</div>
        </div>
      </div>
      <p class="donor-quote">"${this._escapeHtml(s.quote)}"</p>
      <span class="donor-badge">
        ${this._getBadgeSvg(s.badge)}
        ${this._escapeHtml(s.badge || 'Donor')}
      </span>
    `;
    return card;
  },

  _escapeHtml(str) {
    if (!str) return '';
    return String(str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#039;');
  }
};
