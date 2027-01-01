# Single guard 11: last 2^22 targets, exactly one quarter of the 2^24 panel

Continue [the prior 3,670,016-target certificate](https://github.com/eliottcassidy2000/each-problem/commit/2007710e6d9a50dd3606087e6c28d3eee0e870ef) using identical exact phase-conditioned free entry/exit model, bit-length and parity half-gap band, 500-gap collars and G=1155=3*5*7*11. The prime sieve endpoint N=2^24 corresponds to the previous physical panel. The last two backward extensions have exact stdout:
```
PASS 12845056 13107200 205 12910129 661333 262861582 207799673
PASS 12582912 12845056 211 12714089 8695254 421240226 292221158
```
Final row traces:
```
through 13074432 size 25033 max 205 at 12910129 peak 661333 total 235575226 visits 185948579
through 13090816 size 77 max 205 at 12910129 peak 661333 total 253289023 visits 199822572
through 13107199 size 220 max 205 at 12910129 peak 661333 total 262861582 visits 207799673
through 12839846 size 1465904 max 211 at 12714089 peak 8695254 total 410831791 visits 284913392
through 12839847 size 1261181 max 211 at 12714089 peak 8695254 total 412092972 visits 285685692
through 12845055 size 132 max 211 at 12714089 peak 8695254 total 421240226 visits 292221158
```
Consequently the contiguous interval [12582912,16777216) has 4,194,304 certified targets, exactly the last quarter of the finite panel, and its global maximum nonbinary depth remains 233 at 13798941. The extra-prime count one and smallest extra prime 11 suffice on this interval under the stated free-phase constraints; a baseline-only failing witness within this region already establishes necessity of at least one additional guard. Earlier targets are not claimed covered by guard 11, and this finite certificate does not settle infinite Gilbreath. The compiler source and three exact substitutions are specified in the linked prior proofs.
