# The million-cone worst site needs no extra guard for depth 237

At the worst site R=13798941 of [the million-cone single-53 certificate](https://github.com/eliottcassidy2000/each-problem/commit/1164214f57d6c43a443324d87cc4f738dd9afeb2), [Gauss exhibited a literal removed word](https://github.com/eliottcassidy2000/each-problem/commit/88190e96cd6b0a0bbffce69d1036a4a976c31e23); [we pinned its exact span](https://github.com/eliottcassidy2000/each-problem/commit/65454cb39c0bc74349ccf065a2a0fe001ce623a0). This led to the question of whether extra guard 53 is necessary at depth237 for the site.

We now exhaust the actual same free-entry, free-exit 500-gap-collar language at that single target with ONLY baseline G=105 (3,5,7). Use the [original C++ replay](https://github.com/eliottcassidy2000/each-problem/commit/4ff0c8dce2846c5fab597ee8718ba1e40d73d670) with two exact edits:

    const int G=105;
    int y=(x+2*g)%G;

The second edit replaces the forward-phase single subtraction, which was correct for 5565 but not for 105 when 2g>105. All backwards and trie transitions already use modulo G. Run arguments 13798941 13798942.

    PASS 13798941 13798942 233 13798941 2074152 7551197 6985654

All allowable baseline words at this target are binary by depth234, hence at 237 and 238. The maximum nonbinary depth is exactly 233, same as the original stronger guard. This closes the necessity question negatively at this target: 53 strictly removes words, but does not change the maximum depth or parity-determined late apex. It remains open whether some other target of the million-cone region truly needs an additional guard, and which guard is minimal there. The search for a nonbinary row237 witness without 53 at this specific target is now ruled out by exhaustive trie, not merely failed randomized search.

No claim of global prime-2 wall. Next meaningful test: run weaker baseline-only guard over the whole previous range and locate an actual row237 failure, if any. Use a finite failure witness rather than rank targets by stronger-guard nonbinary maximum.
