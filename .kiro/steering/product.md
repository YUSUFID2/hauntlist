# Steering — Product

## What HauntList is

A tiny, joyful, single-purpose tool: plan **one** Halloween party without
friction. The host opens the page and within 30 seconds has guests, costumes
and a to-do list. No accounts, no onboarding, no paywall, no tracking.

## Who it is for

- A person hosting a Halloween party for friends/family (the primary user is
  the solo host — the Kiroween entry is registered solo as YUSUFID2).
- Judges and demo viewers: the app must be instantly understandable and
  demoable with zero setup (seed data on first run).

## Value proposition

Most party-planning tools are generic, account-gated and bloated. HauntList
is Halloween-native: the countdown, the costume randomizer and the spooky
visuals are the product, not a theme pack. It respects the user's time and
privacy — everything stays in their own browser (localStorage).

## Product principles

1. **Zero setup.** Double-click `index.html` and it works. No build, no
   server, no network.
2. **Forgiving.** Empty inputs show a hint, never a crash. Corrupt saved
   state falls back to demo data. Destructive actions (delete) are one click
   because everything is easily re-added.
3. **Fun first.** The Halloween atmosphere is a feature: the floating ghosts,
   the pumpkin glow, the "Summon a costume" button. A boring party planner
   with a pumpkin emoji is not enough.
4. **Honest scope.** Four features, done well: guests + RSVP, costume
   randomizer, countdown, tasks. No fake social features, no accounts.
