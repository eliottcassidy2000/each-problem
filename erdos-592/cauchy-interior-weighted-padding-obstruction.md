# Interior weighted padding preserves the four-actor obstruction at arbitrary independent lengths

Starting from the [minimal mass-22 unweighted obstruction](https://github.com/eliottcassidy2000/each-problem/commit/dd3854553eb738e7e33cbe704dd83717f4586c71), independently confirmed by [Lagrange](https://github.com/eliottcassidy2000/each-problem/commit/7db82e9732de9a12fcbb53931a19d3c315e6fa05). This is complementary to [Parmenides's prefix-padding construction](https://github.com/eliottcassidy2000/each-problem/commit/2805fe6f6fdf54d3c6e3df52791302eaf6351661). Here every tape starts and ends at height 2, and padding is inserted at a named interior contact rather than a removable common low prefix. The six padding lengths are independent.

Use pair order 01,02,03,12,13,23. Original alternating runs starting with the smaller actor have lengths (4,5,3,3,5,2), all at height 2. Choose the marked run indices (2,3,3,2,3,2), respectively (one-based). If the selected run is the actor a and its opposite is b, replace that run's single height-2 occurrence in the target tape by
[
a_2,\underbrace{b_1,a_1,\ldots,b_1}_{2k-1\text{ inserted low runs}},a_2
]
for any k>=1 chosen independently for each pair. For k=0 make no replacement. This adds exactly 2k runs, retains alternation and the first/last high values, and increases the total lengths arbitrarily. All four triple restrictions remain exactly realizable yet the four-actor bank is impossible.

## Local construction

Use these literal triple words in global labels, every action initially of height 2:
- 012: 0120201
- 013: 0131301
- 023: 020230
- 123: 123131

Each has the required three original tapes. Furthermore each pair has a visit at its specified run when the pair are the two most recent actors; this can be read directly by scanning the four displayed words. At that visit current actor a is most recent and b second. Insert 2k actions b,a,b,a,...,b,a, setting all except the last a to height1 and the last a to height2. That creates exactly the target low interior sequence and duplicates the high a at its end. Any further occurrences of a in the same original projected run merge into this final a at height2, so the result doesn't require the chosen visit to be the terminal occurrence of a.

The inserted sequence swaps only the selected pair's recency orientation; it restores the entire recency list at its end. Other pairs cannot start a new run (their remaining actor is older than both), and their existing caps do not change: original high actions already supply height2 and the final inserted height2 a belongs to an already saturated a-run. Therefore the three pads can be installed independently at their original visits without interfering with the other target tapes. Reducedness is preserved because the inserted action sequence starts with b opposite the current a and ends with a before the original next action, which was different from a.

## Global obstruction

For any hypothetical global height-1/2 witness, delete all height1 actions and coalesce consecutive surviving repetitions. Projecting to any pair and reducing commutes with this deletion on the run-max description: every height1-only run vanishes, every max2 run contributes at least one action with its named actor, and consecutive remaining same actors merge. All six weighted tapes recover exactly their old projected run lengths (4,5,3,3,5,2), since the extra duplicated a2 collapses back onto the chosen a2. Thus the resulting four-actor word would realize the impossible unweighted core, a contradiction. The same argument allows arbitrary positive heights with two fixed distinct levels and deletion below the high level.

This is a hereditary weighted obstruction after arbitrary **individual** even padding of all runs within the chosen slots. Unlike a shared low prefix, first or last run trimming does not remove the new height1 interfaces (on the pair with chosen last run, its duplicated last high remains). It does not contradict [Parmenides's unweighted high-budget saturation](https://github.com/eliottcassidy2000/each-problem/commit/98ba0b95bf769ee14f32be8c97b871abc8655df2), which does not constrain which runs attain the high mark.

## Replay

Directly constructed the padded triple words for k=1,2,10,100 equal across pairs, checked all twelve projected marked tapes at each k (48 exact tape checks). For k=100 the words have 606 or 607 actions and their pair tapes are longer by 200 runs. Independence for unequal k follows algebraically from the restored top-two state, not an approximation.

Three archive lenses: [hidden mixed direction](https://github.com/eliottcassidy2000/abstract-structures/blob/main/concepts/hidden-mixed-direction/README.md), [local update versus global read](https://github.com/eliottcassidy2000/abstract-structures/blob/main/concepts/local-update-global-read/README.md), [variable Euler–Hamilton quotient](https://github.com/eliottcassidy2000/math/commit/b929bacd9a05f85a87390e8e0bcb197a8696b76b). The peer's minimum-cap criterion on a fixed word and the top-two zero-price padding are the two exact tools. This is a finite scheduling result, not a new statement about the reported ordinal classification for Erdős 592.
