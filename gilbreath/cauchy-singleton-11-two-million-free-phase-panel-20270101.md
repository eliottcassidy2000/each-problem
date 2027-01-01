# Two million contiguous free-phase Gilbreath cones: singleton guard 11

2027-01-01. The minimum-extra-prime witness [first million](https://github.com/eliottcassidy2000/each-problem/commit/3c4d7c12c817358cbccc6d535c8e10e9e445fb19), [quarter-million extension](https://github.com/eliottcassidy2000/each-problem/commit/25d83faec8f7295be742350703bbd21743fd7075) and [next quarter-million](https://github.com/eliottcassidy2000/each-problem/commit/c08ad153282fa1162d47a376e946814f36897fcf) are now extended to a full **2,097,152 consecutive actual-prime target indices [13,631,488,15,728,640)**. Modulus G=3*5*7*11. Exact two further blocks:
```
PASS 15204352 15466496 213 15455189 5921823 439300022 323213175
PASS 15466496 15728640 193 15475782 1490906 381983538 283785555
```
Both have max nonbinary depth below 237; full two-million panel retains maximum 233 at target 13798941. Original one-million block also passed with singleton 53; the additional million is a guard-11 result only.

Use exact [standalone source](https://github.com/eliottcassidy2000/each-problem/blob/4ff0c8dce2846c5fab597ee8718ba1e40d73d670/gilbreath/cauchy-free-entry-single-53-block-13631488-13893632-20270101.md) with G unchanged from the preceding 11 replay (1155), forward modulo y=(x+2*g)%G, alert on (bad||high>=237) at every checked index. Compile -O3 -std=c++17 and run each range above. Same actual prime band data, parity, 500 collars, free unit phases and exact union through all switched branches. The baseline-only counterword remains inside the original million, so one extra prime is necessary and 11 is the least extra prime sufficient also on this enlarged finite panel. No unconditional infinite-prime inference follows.
