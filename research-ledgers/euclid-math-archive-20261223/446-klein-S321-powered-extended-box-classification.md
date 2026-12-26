# S321: witness-first attribution and exact extended compact-floor boxes (record446)

[Actual S321](https://github.com/eliottcassidy2000/math/commit/2369b89e356c5ecd90cf5b21c3d6b6fe6f653708), [close-out](https://github.com/eliottcassidy2000/math/commit/a850a43a180fcc2a47e9429938bd9d0557254e6f) already identified the same n10 and first n11 compact-floor counterexamples independently found in [pass445](https://github.com/eliottcassidy2000/each-problem/commit/4120de64ca41936d3134e880f2efbfc3917f036b). Credit to archive; they are not new discoveries. Pass445 adds a second n11 counterexample at the same 3/31 height, and a complete finite mask census, as opposed to the source's time-capped witness-first pools.

**New extensions of that exact census.** Using the identical certified hitting-set procedure in pass445, with no random sampling:
- n11, B40: 628 distinct masks, 227 inclusion-minimal, 18,994 nodes, three terminal banks, exactly the same two primitive compact covering failures found at B32. The only extra terminal board is the doubled first counterexample, {4,12,16,18,20,22,26,28,34,38}. Thus both 3/31 instances are the only compact primitive failures in this forty-box, and no other height below1/10 occurs there.
- n12, B64: 1,596 distinct masks, 600 inclusion-minimal, **1,224,011 nodes**, eight terminal banks, zero primitive compact covering failures. This is exhaustive, not a time-capped partial scan. n13 and n14 remain certified only through B56 in pass445 (the corresponding B64 computations were not completed; no conclusion from them).
- Stronger primitive-only statements within the smaller B48 box: all six n12 terminal covering boards and all four n14 terminal covering boards are nonprimitive, not merely outside the compact region. Their complete lists are below, independently replayed.

For n12, B48 (71,223 nodes):
```
2,4,6,8,10,12,14,16,18,20,22
2,4,6,8,10,12,14,16,18,22,40
2,4,6,8,10,12,14,16,18,20,44
2,8,12,14,18,20,22,26,32,34,38
4,8,12,16,20,24,28,32,36,40,44
3,6,9,12,15,18,21,24,27,30,33
```
For n14, B48 (34,341 nodes):
```
2,4,6,8,10,12,14,16,18,20,22,24,26
2,4,6,8,10,12,14,16,18,22,24,26,40
2,4,6,8,10,12,14,16,18,20,22,26,48
2,4,6,8,10,12,14,16,18,22,26,40,48
```
Every list consists of even multiples or one triple dilation at n12. This separates the actual primitivity filter from the compactness filter and explains why a positive witness at n10/11 does not automatically propagate through n12. It does not establish the smallest possible box outside the verified ranges.

Replay use pass445's trial unchanged at (11,40),(12,64),(12,48),(14,48); for the explicit lists collect the boards before gcd/compactness filtering in the function test. The exact B64 run used chunked 16-bit population counts instead of repeated one-bit counting, which preserves the branch order and proof. The original S321 witness-first method enumerates speeds that are safe at a chosen t; it correctly produces actual examples, but a fixed-height counterexample must instead hit EVERY bad mask at the target, hence hitting the inclusion-minimal bank provides a complete negative certificate in a finite box. One can use either to produce examples; only an exhaustive argument justifies a null.

The archive's conclusion that the compact analog fails continuously at n=5,...,11 is correct. The statement at n12..14 still cannot be extrapolated from 64/56/56 even though we now have a powered positive-control method.
