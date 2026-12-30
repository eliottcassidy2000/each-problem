# Literal height-two obstruction replay

[Proof](https://github.com/eliottcassidy2000/each-problem/commit/c3c307d5a63d272fb7ef4d92d1a6d62e315ce2db). Directly compared all three pair projections of each of the four triple witnesses for every common width 10..100, 364 triple checks. Each run has height 2 until its prescribed old run count, then height 1. At width 10 the literal words are below (digit means high action of that actor, letter a,b,c,d means low action of actor 0,1,2,3):
- 123131cbcbcdcdcdbdbcd
- 020230cacdcdcdadadacd
- 0131301ababdbdadadabd
- 0120201ababcbcbcacabc

Exhaustive reduced-word search found the initial high-only witnesses; the low tails are obtained by the Euler triangle tour then final order and top-two padding. No global witness exists by the filtering proof.