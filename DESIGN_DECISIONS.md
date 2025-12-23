# Versus Darts — Design Decisions

This document captures all UX decisions for the 501 game (and platform). Reference this during development.

**How to answer:** Replace `[ ]` with your choice, or write a short answer. Use "Surprise me" if you don't have a strong opinion.

---

## Score Input

### 1. How should players enter their score?
- [ ] **A)** Full keypad (0-9, type "140", press enter)
- [ ] **B)** Common score quick buttons (26, 41, 45, 60, 85, 100, 140, 180) + keypad for others
- [ ] **C)** Dart-by-dart entry (T20 → T20 → T20 = shows 180)
- [ ] **D)** Other idea?

**I think we should have 2 options. 1. Keypad entry with quick buttons surrounging it.  Have Default/Pro/Smart(Learns user)/Custom I can detail the first two later.  2. A mode where you tap the segment then S/D/T or something similar to this**

---

### 2. If using a keypad, should it be calculator-style (7-8-9 top) or phone-style (1-2-3 top)?

**123 on top**

---

### 3. After entering a score, how is it submitted?
- [x] **A)** Tap a confirm/enter button
- [ ] **B)** Auto-submit after 3 digits
- [ ] **C)** Auto-submit after short delay (e.g., 1.5 seconds)
- [ ] **D)** Other?

**Your answer:**

---

### 4. Should there be a "clear" button to reset the current input before submitting?

**Y, buttons can be dynamic/smart.  Clear isnt needed if theres nothing entered, that can show a button that wouldnt make sense once a score is entered if that mnakes sense.  If nothing makes sense we dont need to do it this way but its something to keep in mind.  FOr instance dartconnect handles this well with the 180 button turning into a 0, as a 0 would never be followed by 180 and once you hit 180 that enters the max score anyway.**

---

### 5. Do you want quick-tap buttons for common scores (like 26, 41, 60, 100, 140, 180), or is a keypad sufficient?

**Yes, somewhat excplained above, ask more questions if needed but I think for the first pass just having basic ones that make sense to you is good and we can modify**

---

## Bust Handling

### 6. When a player busts, how should it be entered?
- [ ] **A)** Dedicated "BUST" button they tap
- [ ] **B)** They type the score they hit, app detects it's a bust
- [x] **C)** Both options available

**Your answer:**

---

### 7. After a bust, should there be any confirmation or does it just immediately pass to the next player?

**auto pass, treat it as a score quick button like pressing "100"**

---

## Turn Flow

### 8. After a valid score is submitted, does it:
- [x] **A)** Immediately switch to the next player
- [ ] **B)** Show a brief confirmation (0.5-1s) then switch
- [ ] **C)** Require tapping "Next Player" to continue

**Your answer:**

---

### 9. Should there be an "Undo" button to correct the last score entered? If yes, how many turns back (1, 2, unlimited)?

**Yes, you should be able to hit undo and go to the last score you entered.  YOu should also easily be able to tap on any past score to change if needed though.  Cheating isnt really a worry as you have to enter you score anyway.  Just make it obvious if someone changes a score from earlier.  I do not want that to show up and stay though, it should be obvious and alert a player but not remain visible at all times.  And as I write this I realize that could cause issue as well.  Lets do with a large pop up that goes away in about 3 seconds and then a **

---

### 10. In a solo practice game (1 player), should the flow feel identical, or can it be simplified?

**Your answer:**

---

## Layout & Display

### 11. For 2-player games, how should players be arranged on screen?
- [ ] **A)** Left/right split (side by side)
- [ ] **B)** Top/bottom split (stacked)
- [ ] **C)** Active player large, inactive player small/minimized
- [ ] **D)** Other?

**Your answer:**

---

### 12. What player info should always be visible?
Check all that apply:
- [ ] Player name
- [ ] Current score remaining
- [ ] Darts thrown this leg
- [ ] Average per dart or per turn
- [ ] Legs/sets won
- [ ] Checkout suggestion

**Your answer:**

---

### 13. Should checkout suggestions show (when score is ≤170)?
- [ ] **A)** Always visible when applicable
- [ ] **B)** Tap to reveal
- [ ] **C)** Never (purists don't want help)
- [ ] **D)** User setting to toggle

**Your answer:**

---

### 14. Score history (list of previous throws) — how prominent?
- [ ] **A)** Always visible in a scrollable panel
- [ ] **B)** Collapsed by default, tap to expand
- [ ] **C)** Accessible via separate tab/screen
- [ ] **D)** Not needed

**Your answer:**

---

## Game Setup

### 15. When starting a 501 game, what options should be configurable?
Check all that apply:
- [ ] Starting score (501, 301, 701)
- [ ] Double-in required
- [ ] Double-out required (standard is yes)
- [ ] Number of legs to win
- [ ] Number of sets
- [ ] Best of X or first to X

**Your answer:**

---

### 16. Who throws first?
- [ ] **A)** Player 1 always
- [ ] **B)** Coin flip animation/random
- [ ] **C)** Let them choose
- [ ] **D)** Alternate each leg automatically

**Your answer:**

---

### 17. For player selection, should this initial version support:
- [ ] **A)** Just 2 local players (pass-and-play)
- [ ] **B)** 1 player solo practice
- [ ] **C)** Both A and B
- [ ] **D)** More than 2 players?

**Your answer:**

---

## Game End

### 18. When a player wins a leg, what happens?
- [ ] **A)** Brief celebration moment, then auto-start next leg
- [ ] **B)** Show summary, require tap to continue
- [ ] **C)** Other?

**Your answer:**

---

### 19. When someone wins the match, what should the victory screen show?
Check all that apply:
- [ ] Final score/legs
- [ ] Match stats (averages, high scores, checkout %)
- [ ] Options to rematch or exit

**Your answer:**

---

### 20. Should there be a "save game" or is each session ephemeral until we add persistence later?

**Your answer:**

---

## Edge Cases & Corrections

### 21. If someone enters a mathematically impossible score (e.g., 179), should the app:
- [ ] **A)** Block it / show error
- [ ] **B)** Allow it (ref might have seen something different)
- [ ] **C)** Warning but allow override

**Your answer:**

---

### 22. Should there be a way to manually adjust a player's score mid-game (for corrections)?

**Your answer:**

---

## Device & Orientation

### 23. Primary orientation:
- [ ] **A)** Portrait only
- [ ] **B)** Landscape only
- [ ] **C)** Both (responsive)
- [ ] **D)** Portrait default, landscape optional

**Your answer:**

---

### 24. Should the screen stay awake during a game (prevent device sleep)?

**Your answer:**

---

## Audio & Feedback

### 25. Sound effects — yes or no? (Tap sounds, 180 fanfare, bust sound, etc.)
If yes, should they be on by default or opt-in?

**Your answer:**

---

### 26. Haptic feedback on button taps (vibration on mobile)?

**Your answer:**

---

## Navigation & Interruption

### 27. If a player accidentally navigates away mid-game (taps back, etc.), should:
- [ ] **A)** Game auto-saves, they can resume
- [ ] **B)** Warning prompt ("Leave game? Progress will be lost")
- [ ] **C)** Just let them leave, no warning

**Your answer:**

---

### 28. Should there be a pause/menu button during the game? What options would it have?
- [ ] Resume
- [ ] Restart game
- [ ] End game (declare winner or abandon)
- [ ] Settings

**Your answer:**

---

## Visual Details

### 29. The active player — should their side of the screen have any visual distinction beyond the blue accent? (Slightly brighter background, border, etc.)

**Your answer:**

---

### 30. When a player is on a checkout (≤170 with valid finish), should anything visually change? (Subtle indicator that finish is possible?)

**Your answer:**

---

### 31. For the score history, should each throw show:
- [ ] **A)** Just the score (e.g., "140")
- [ ] **B)** Score + running total (e.g., "140 → 361")
- [ ] **C)** Who threw it (in 2-player)

**Your answer:**

---

## Future-Proofing

### 32. Any interest in tracking individual darts per throw (e.g., T20, T20, T20) rather than just the total? This enables richer stats but more complex input.

**Your answer:**

---

### 33. Spectator mode — important for initial build or later?

**Your answer:**

---

## Additional Notes

*Add any other thoughts, preferences, or ideas here:*




