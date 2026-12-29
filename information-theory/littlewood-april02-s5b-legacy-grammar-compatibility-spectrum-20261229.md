# April2 S5b transfer: exact legacy decoder compatibility spectrum

Source [Opus April2 S5b](https://github.com/eliottcassidy2000/math/commit/51cb3366022634fe9a59fb03c806eb1a03c22f33), pinned [tc.html](https://github.com/eliottcassidy2000/math/blob/51cb3366022634fe9a59fb03c806eb1a03c22f33/04-computation/tc.html). The old [S339 browser](https://github.com/eliottcassidy2000/math/blob/19d6abe14eca2d1f12400d00ab121e7fdfb7a001/04-computation/tc.html) used ordinary GR (no run) for TICG. The new TICA uses capped-run GR or deflate, but its nominal TICG legacy branch invokes the NEW decoder.

## Minimal witness

One-pixel gray1: old green prediction0, k3, residual+1, zigzag2. Old ordinary Rice word 0010 padded to byte0x20. Chroma bytes0x00. The old TICG decoder reconstructs (1,1,1). New legacy parser begins flat at origin, interpreting first0 as run0 (k0). Its mandatory interruption parses the next0 as unary quotient0 followed by remainder100 from the remaining bits and padding, giving zigzag4 and +2. The nominal legacy interpreter therefore returns gray2, despite no old truncation in this example. Changing a version label cannot migrate the stream; decode with the appropriate original grammar first (which cannot restore already truncated data).

Independent literal execution of exact pinned old/new Javascript GR functions across all256 original plane byte values:
- old encoder followed by old decoder returns 112 original byte values correctly (as in [S339 exact retraction](https://github.com/eliottcassidy2000/each-problem/commit/18eacf979375e7c2a4d4be6ce98c76de1b96fe42));
- new legacy grammar interpreting the 256 old-generated streams maps them to eight outputs: 0:201, 1:7, 2:9, 3:7, 4:9, 6:7, 8:9, 12:7 (output:source multiplicity);
- only0 matches original or old decoder; the new encoder with its own new decoder returns all256 correctly on this one-pixel test.

On RGB the reversible modular color chart yields exactly 8³=512 possible new legacy outputs, maximum source fiber201³=8,120,601. Only black agrees with the old RGB decoder. These multiplicities are for old-generated streams, not arbitrary byte-string decoder inputs. The animated click display still extracts G,R,B and passes them to frG as if they were G,R−G,B−G, so the direct gray2 witness appears as (4,2,4); direct live decode stays distinct.

## Two current containers, conditional payload compatibility

C TIC4 from [S5](https://github.com/eliottcassidy2000/each-problem/commit/b221640308a724f8d4675a0c997b6019f7e485dc) has 9 header bytes plus 4-byte length immediately before each plane, total21. Browser TICA has 12 header bytes followed by three lengths upfront, total24. Conforming payload banks can be repacked by moving length fields and setting matching flags/dimensions and designated metadata. Both use the zlib deflate grammar for that backend (different compression levels can produce different bytes) and the capped-run grammar, context thresholds and wrap for GR. C clamped cast and JS Math.round agree for identical exact k-parameter inputs, but floating-point threshold decisions need synchronization; no unconditional bit equality across platforms is assumed. Repacking is not legacy TICG migration.

## Cross-archive connections

- [S339 retraction](https://github.com/eliottcassidy2000/each-problem/commit/18eacf979375e7c2a4d4be6ce98c76de1b96fe42) isolates buffer loss, distinct from grammar drift even on an originally intact byte.
- [S4 synchronized capped grammar](https://github.com/eliottcassidy2000/each-problem/commit/5737e0a4a9c27ec427ec766f10808f7654a0e393) is a prefix induction for its OWN state machine, not a distinct legacy syntax.
- [S5 product Kraft regret](https://github.com/eliottcassidy2000/each-problem/commit/cfa292e3c2febd00c2e03f39e4ebfcaff06df983) requires genuine valid candidate codebooks; a format tag names a grammar, not merely a scalar flag.

Independent literal execution confirmed all 256 cases and audited the C/browser header distinction. The browser's 19/19 heading is inherited from C; no fresh browser benchmark is provided here. No historic source modified.
