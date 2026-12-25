# Every one of the fourteen fixed-child zero maps has a literal endpoint cone

This answers the question from the [25-term prefix witness](https://github.com/eliottcassidy2000/each-problem/commit/d533663ac340788895a039340b852f4992ea1dae) on exactly the [14 labelled zero ports in the fixed-child census](https://github.com/eliottcassidy2000/each-problem/commit/fe149c55f9c74b48b5216afc88eb746567425d8a). Distinct-vertex path convention, child vertices 0,…,6, new vertex 7. All fourteen admit a signed primitive child cycle supported on paths to which the root can be prefixed or suffixed. Seven are prefix and seven suffix. For these ports the successful orientation is unique even for the broader question of which allowed root-position masks support a witness with no old 4-paths, over F₂: the only inclusion-minimal such mask is the corresponding singleton. An all-order assertion is not made.

## The two exact checks

For a child integral cycle z with first vertices in the root's outshore, literal prefix gives ∂(7z)=z. With last vertices in its inshore, literal suffix gives ∂(z7)=z (the final face of a 4-chain has sign +). These are identities in the entire tuple module, including forbidden rows. They require no assumption that dropping old-chain columns is sound on another board.

For each port below, decode the child mask row-major over i<j (1 means i→j) and let the root beat exactly the bits of w. Enumerate lexicographic allowed child 4-tuples restricted to the required endpoint. Reduce their full signed D3 columns, retaining provenance. Every zero residual is a literal cycle. Reduce the listed z as a vector of 4-tuples modulo the full raw signed child D4, including forbidden rows. Unit-pivot reduction yields the displayed +1 coordinate. The rank of the raw bank is the displayed number of unit pivots and every other column reduces to zero. A +1 in the free quotient certifies primitivity in H3: on allowed cycles, the intersection with the raw boundary image is exactly ∂Ω4. The input census gives H3(child)=Z. Consequently every parent boundary here kills the primitive generator, not merely a multiple.

For the F2 check, form allowed 5-tuples containing 7 in positions permitted by the selected mask. Stack all forbidden 4-face rows and all rows containing 7. Restrict to the kernel with binary elimination; the residual on allowed old rows is precisely the boundary of an allowed 4-chain with no old paths in the chain itself and no root in its boundary. Reduce that residual mod the raw child D4. The mask passes iff a nonzero reduced residual appears. All 31 nonempty masks were checked per port; a mask passes iff it contains the successful endpoint position (0 for prefix, 4 for suffix). This does not exclude witnesses supported partly on old paths.

## Signed witnesses

Each line is `child port P/S rank pivot number-of-terms : signed-tuples`. All coefficients below are ±1. The displayed pivot coefficient is +1 after the column reduction below.

```
139266 80 S 101 5621 9 : +3602 +3610 +3621 +4302 +4310 +4321 +6402 +6410 +6421
524548 122 P 101 6503 15 : +1403 -4210 +4603 +4610 +4631 +5103 +5140 -5143 +5210 +5420 -5421 +5431 +6503 +6510 +6531
413834 96 S 200 5641 34 : +0241 +1024 +1304 -1324 +2130 +2410 -2430 -2450 +2451 -2613 +2643 +2650 -2651 -3261 +3264 +3604 +4510 -4530 +4532 +5210 -5260 +5261 +5321 +5360 -5361 -6021 +6041 +6102 -6132 -6410 +6432 +6450 -6452 +6521
413834 124 P 200 5641 31 : +2413 +2451 +2610 -2613 +2641 +2643 -2645 -2651 +3021 -3041 +3241 +3264 +3604 -4102 +4132 +4302 +4326 +4510 -4526 -4530 +4536 +5210 -5260 +5360 -6021 +6041 +6102 -6132 +6432 -6452 +6521
581825 48 S 165 6513 21 : +1320 +2501 +2513 +2530 -2613 -2630 +3201 +3260 -3261 +3420 -3460 +3461 +4120 -4130 +4613 +4630 +5132 +5301 -5341 +5342 +5412
581825 80 S 165 6513 21 : +1320 +2501 +2513 +2530 -2613 -2630 +3201 +3260 -3261 +3420 -3460 +3461 +4120 -4130 +4613 +4630 +5132 +5301 -5341 +5342 +5412
624770 96 S 135 5602 13 : +3402 +3410 +3421 -3510 -3521 +4602 +4610 +4621 +6302 +6350 -6352 +6510 +6521
624770 124 P 135 5602 13 : +3402 +3410 +3421 -3510 -3521 +4602 +4610 +4621 +6302 +6350 -6352 +6510 +6521
413772 96 S 201 5641 28 : +0431 +1043 +1203 -1243 +2410 -2450 +2453 +2603 -2610 +2650 -2653 +3610 +4120 +4510 -4512 -4520 +4531 +5031 -5041 +5104 -5124 +5241 +5260 -5261 +5310 -5360 +5361 +6503
413772 100 S 201 5641 26 : +0431 +1043 +1203 -1243 +2410 -2450 +2453 +2603 -2610 +2650 -2653 +3610 +4510 +4531 +5031 -5041 +5104 +5120 -5124 +5241 +5260 -5261 +5310 -5360 +5361 +6503
413772 108 P 201 5641 21 : +2604 +2641 -3104 +3124 +3204 +3260 +3610 +5031 -5041 +5104 -5124 +5241 -5261 +5312 +5326 +5361 -6031 +6041 +6503 +6510 +6531
413772 124 P 201 5641 29 : -2031 +2041 +2410 +2431 -2450 +2453 +2603 -2610 +2650 -2653 -3104 +3124 +3204 +3260 +3610 +4312 +4326 +4510 -4512 -4526 +4536 +5031 -5041 +5104 -5124 +5241 -5261 +5361 +6503
1378570 121 P 165 6521 21 : +0423 +3502 +3510 -4210 +4230 +4310 +4351 +4521 +5023 +5042 -5043 +5210 -5230 +5602 +5630 -5642 +5643 +6302 -6352 +6435 +6452
1378570 122 P 165 6521 24 : -1023 -1042 +1043 +1423 +3502 +3510 -4210 +4230 +4310 +4351 +4521 +5023 +5042 -5043 +5210 -5230 +5602 +5630 -5642 +5643 +6302 -6352 +6435 +6452
```

For reproducibility of the signed pivots: scan allowed 5-tuples of the child lexicographically; add their faces with signs (−1)^j, no suppression of forbidden faces. Maintain the bank in insertion order. Reduce a new column by subtracting its current coefficient on each pivot row times the stored column; when nonzero, choose the lexicographically first row of absolute coefficient 1 and normalize that coefficient to +1. Every scanned nonzero residual has such a row for these children. Reduce the displayed cycle by the same bank in insertion order. To verify the literal witnesses independently one only needs these reductions and signed face addition on each displayed chain. The first witness has nine terms; minimality of term counts is not asserted.

The 14 examples are narrower than a proof of an endpoint-cone criterion at larger order. In particular, they do not identify from scores alone which integral generator can be supported entirely in a named endpoint shore.
