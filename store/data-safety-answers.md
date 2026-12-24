# Play Console answers for Ashwood 3.0

These match the game as it is now: Firebase Analytics included, ads off, no accounts, no real-money purchases.
Google sometimes rewords its forms, so match by meaning.

## Set these in Google Analytics first

The privacy policy and the answers below are only true with these settings:

| Setting (Google Analytics → Admin) | Value |
|---|---|
| Data retention, user data | 2 months |
| Data retention, event data | 2 months |
| Google signals | Off |
| Account data sharing: "Google products & services" | Off |
| Google Ads link | None |

## Data safety form

### Data collection and security

| Question | Answer |
|---|---|
| Does your app collect or share any of the required user data types? | **Yes** |
| Is all of the user data collected by your app encrypted in transit? | **Yes** |
| Which methods of account creation does your app support? | **My app does not allow users to create an account** |
| Do you provide a way for users to request that their data is deleted? | **No** |

Why "No" for deletion: the game shows players no ID, so you cannot reliably find one player's data. Do not pick
"deleted automatically within 90 days": Google removes expired data once a month, so it can pass 90 days.

### Data types

Tick only these three:

- Location → **Approximate location** (Google estimates it from the IP address)
- App activity → **App interactions** (levels, falls, bosses, sessions)
- Device or other IDs → **Device or other IDs** (the Firebase app identifier)

Leave everything else unticked, including precise location, personal info, financial info, purchase history,
crash logs and diagnostics. Wardrobe items cost in-game glimmers, not money, so they are not purchases.

### The same answers for all three types

| Question | Answer |
|---|---|
| Collected, shared, or both? | **Collected** only |
| Is this data processed ephemerally? | **No** |
| Is it required, or can users choose? | **Users can choose whether this data is collected** |
| Why is it collected? | **Analytics** only |

- Not "shared": Google handles the data for you as a service provider, which Play does not count as sharing.
- "Users can choose": every player has the "share play data" switch on the statistics screen.

## Related App content pages

| Page | Answer |
|---|---|
| Privacy policy | The public link to `privacy-policy.html` |
| Ads | **No**, my app does not contain ads |
| Advertising ID | **No** |
| App access | All functionality is available without special access |
| Target audience | **13 and over** only |

Ticking an age group under 13 brings in Google's Families rules, and the policy would need to change.

## When this must be updated

- **Ads switched on:** redo the privacy policy, Data safety, Ads and Advertising ID answers before the release.
- **Accounts, real purchases, crash reports or cloud saves added:** redo the policy and Data safety form.
