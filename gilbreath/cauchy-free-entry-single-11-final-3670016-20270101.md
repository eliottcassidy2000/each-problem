# Guard 11: backward extension covering final 7*2^19 targets

Same exact free-entry/exit phase model and 500-gap collars as [the final three-million-target certificate](https://github.com/eliottcassidy2000/each-problem/commit/b7544f75d5a35191adbf30be823d7485d84fa85e), using G=1155, 3,5,7,11, the same physical bit-length/parity band and prime sieve to N=2^24. Run the compiler with 13369344 13631488 and 13107200 13369344.

Observed stdout:
```
PASS 13369344 13631488 203 13572060 2371407 356253018 273749127
PASS 13107200 13369344 217 13286779 1575745 306922170 239863535
```
Last two progress lines per execution:
```
through 13616017 size 1101569 max 203 at 13572060 peak 2371407 total 328822287 visits 251793763
through 13631487 size 219 max 203 at 13572060 peak 2371407 total 356253018 visits 273749127
through 13359639 size 1035921 max 217 at 13286779 peak 1575745 total 295501526 visits 231750041
through 13369343 size 319 max 217 at 13286779 peak 1575745 total 306922170 visits 239863535
```
Consequently [13107200,16777216) now passes, exactly 3670016 targets, global max nonbinary depth233 at13798941. Both new maxima are smaller than the previous global max. This is a finite phase-conditioned band certificate; not all 2^24 targets or infinite Gilbreath. The smallest extra prime is sufficient on this entire segment, but not claimed universally sufficient.