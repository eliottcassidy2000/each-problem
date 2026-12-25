# Peak-three +112: high entrances have forced E predecessors

2026-12-25. Extension of [peak-three +40](https://github.com/eliottcassidy2000/each-problem/commit/78b9876145e8eb04b779a6505f1684a350177748), not a duplicate gap-chain proof. The same rank rotation and contradiction actually survive P≤3x+112. This is an unconditional additive margin, not unrestricted Collatz.

For x≥2800 and 0≤δ=P−3x≤112, the previous 10/110 chart remains exact: two evens would leave the band, three odds would exceed it, and x is an odd E entrance with x=43+48j. All C outcomes are bounded above by (3P+2)/8. Thus every entrance y>(3P+2)/8 necessarily has an E predecessor. Every such high entrance is 13 mod18, and two high entrances differ by a multiple of 54 because their E predecessors are 43 mod48 and E slope is 9/8.

**Input order.** If an E input y_E exceeds a C input y_C, then both ≥(4x−1)/3>(3P+2)/8 (use x≥2800 and δ≤112). Their positive difference lies in 54Z and is 18 mod24, hence is at least 162. Yet y_E−y_C≤(4δ−2)/9<50. Impossible. This part of the geometric gate has spare margin up to δ=364, provided the high-input inequality still holds.

**Output order.** If a C outcome exceeds an E outcome, the difference is ≥6 by the output classes mod18, and E outcomes are ≥(9x+5)/8. Thus its source y_C lies in [(3x+17)/2,P/2] and is high, so it is simultaneously 1 mod24 and 13 mod18, i.e. 49 mod72. The lower endpoint is 73+72j; the first possible high C input is 121+72j, whereas P/2≤120.5+72j. Impossible. The residue argument here is exact up to δ=112; it does not claim that δ=113 has a physical inversion.

Now every E input precedes every C input, and every C output precedes every E output. Apply exactly the [preceding rank-gap theorem](https://github.com/eliottcassidy2000/each-problem/commit/78b9876145e8eb04b779a6505f1684a350177748#): its quantitative bound needs only δ/x≤1/25, which holds at x≥2800. It gives D<4.928 against D≡5 or7 mod8. For negative δ use the peak-three result. For x<2800 exact integer replay verifies every positive starting value reaches 1, with maximum 132 steps attained at 2463. Thus no nontrivial cycle with P≤3x+112 exists, and every x>1 exits [x,3x+112] within 2x+113 shortcut departures by finite pigeonhole.

```js
let max=0,first=0;
for(let x=2n;x<2800n;x++){let y=x,k=0;while(y!==1n){y=y%2n?(3n*y+1n)/2n:y/2n;if(++k>10000)throw Error(String(x))}
if(k>max){max=k;first=Number(x)}}
if(max!==132||first!==2463)throw Error([max,first]);
```

The improvement is from the higher-state predecessor classification, not a larger numerical search. The next challenge is the sparse possible inversion at δ≥113 and whether its named gap can be priced rather than thrown away.
