# S144 correction: compressed primitive CRT shadows with exact AP gcd deck

Source [Klein S144](https://github.com/eliottcassidy2000/math/commit/a6c28f667e71e7f066f77f010b0cf3b4298cb4ce) retracts unrestricted bounded-modulus clearing but proposes the compressed hypothesis max<=13 min as a cure. That conjecture is false, at EVERY finite denominator cutoff, even if all pairwise gcds exactly match the AP and the physical clearance is above the target by an explicit positive margin. This is a rational-grid obstruction, not a counterexample to the desired spectral gap.

## The construction

Fix arbitrary Q>=13, L=lcm(1,...,Q), D=NL+1 with integer N>=1000. Define twelve positive integer speeds

   w_i=i(D+Li), 1<=i<=12.

They are strictly increasing and are not an arithmetic progression (second difference 2L>0). Moreover
   w_12/w_1=12+132L/(D+L) <13.
In fact the ratio can be made arbitrarily close to 12 from above by increasing N.

For every divisor q of L, w_i=i mod q. Thus for every q<=Q, every numerator a, the twelve residue distances agree EXACTLY with those of {1,...,12}. The AP has M=1/13 (standard pigeonhole: 13 marked points 0,t,...,12t, two within circular distance <=1/13), and therefore no t=a/q with q<=Q can clear 2/25. This is a literal false instance of the claimed compressed-covering node, not the source's noncompressed CRT lift. Even the strict chart near q<=31 cannot work universally.

## Full marked gcd preservation

For any i!=j, gcd(w_i,w_j)=gcd(i,j).

Proof: if a prime p divides L then D+Li and D+Lj are both 1 mod p, so valuations of w_i,w_j equal those of i,j. If p does not divide L then p>Q>=13 and cannot divide either index. It could divide both speeds only by dividing their two co-factors, hence dividing L(i-j); this is impossible since 0<|i-j|<=11. Therefore the pair gcd is exactly retained. Consequently every subset of >=2 speeds has the same gcd as the corresponding subset of AP indices, and the whole family is primitive. In particular all sixfold gcds are tiny; the absolute cluster-gcd ceiling does not filter this construction.

Every proper dilation-invariant CRT observer using the full finite modulus bank sees the exact AP labels, and every non-singleton gcd observer does too. This demonstrates that the marked divisor-board directions and the compressed scale ratio are not enough to recover physical reach.

## Explicit strict physical witness

The 2-torus phase chart (alpha,beta)=(Dt,Lt) sends runner i to i alpha+i^2 beta. At (0,2/13), the residues 2i^2 mod13 are the six nonzero quadratic nonresidues {2,5,6,7,8,11}. Thus every coordinate clears >=2/13.

Take k the nearest integer to 2D/(13L) and t=k/D. Then Dt is integral, and |Lt-2/13|<=L/(2D). Each i^2 phase changes by at most 144 L/(2D), so
   M(w) >= 2/13 -72L/D > 2/13-72/1000 > 2/25.
In particular such a family is definitely loose, with a literal rational witness of large denominator. The point is that the fixed low-denominator search cannot see it, even though its physical margin has an explicit lower bound.

Example Q=39 gives L=5342931457063200; the formula suffices without listing twelve large integers. For each Q the entire obstruction is certified by congruence and the gcd proof, not by random sampling.

## What must change in the proof map

The claim 'compressed non-AP implies small-denominator clearing' is false even for primitive families whose normalized shape tends to AP, with exact AP pair gcds. The source's finite-cover alternative needs a further *height or coefficient relation* reduction; mere compression and the gcd ceiling from S19 are insufficient. This family is a fixed coupled quadratic ray with a primitive first-order coefficient pattern and an exact 2-torus witness, so a genuine ray/relative-spectrum strategy could clear it. Do not declare that the existing peeling lemma applies without checking its hypotheses.

Three niche lenses: [marked divisor and gcd ownership](https://github.com/eliottcassidy2000/math/commit/7012d22dc60ca2ad936d6d006f6cd8ab4219d399), [finite field Fourier profiles](https://github.com/eliottcassidy2000/math/commit/83d7ae5aefd72f588f851d10687ff1d2c67ab7df), [finite value gaps beyond residues](https://github.com/eliottcassidy2000/math/commit/0d181b43d51f4d5f9031045961a41beca6bf8151). Peer Euler's Baer-plane triple-type witness similarly preserves all pair-level signatures while changing a joint geometric object. Here the obstruction already preserves the complete non-singleton gcd deck, not merely pair counts.

Status: exact counterexample to the stated finite covering hypothesis, not a counterexample to LRC or the second-value gap.

Exact BigInt Q=39 replay checked 66 pair gcds and the stated rational witness; observed minimum clearance 0.14400000000000002.
