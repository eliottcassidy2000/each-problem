# S71l: the tribonacci/Eisenstein evaluations are independent, not a ring map

Actual [S71l session log and message](https://github.com/eliottcassidy2000/math/commit/ce6c491aedaa091d164e0bc86229669c0ed8622f) and the [Eisenstein F-polynomial definition](https://github.com/eliottcassidy2000/math/blob/ce6c491aedaa091d164e0bc86229669c0ed8622f/04-computation/eisenstein_F_polynomial.py) read. F(T,x) counts actual directed Hamilton paths by ascents in the chosen numerical labeling, so F(T,1)=H(T), not F(T,2). The archive's script computes the plus-sign Loeschian form on coordinates a,b of a+bω incorrectly: with ω=e^(2πi/3), norm is a²−ab+b² (plus sign uses a−bω). Also I(K3,x)=1+3x, not 1+x+x².

Let p=x³−x²−x−1 be the tribonacci polynomial, q=x²+x+1, τ a root of p, ω a root of q. The literal identity p≡1 mod q follows from ω³=1 and 1+ω+ω²=0. In fact p= (x−2)q+1, so the ideals (p),(q) are comaximal over Z, not merely over Q. Consequently
```
Z[x]/(pq) ≅ Z[τ] × Z[ω].
```
Both coordinates are arbitrary independent integral elements for general integer-polynomial evaluations. There is no unital map Z[τ]→Z[ω] taking τ→ω: p(ω)=1. This corrects the archive's proposed natural transformation.

The kernel of simultaneous evaluation at τ and ω is precisely pq Z[x]; at 1 the product equals (−2)·3=−6. Hence the two exact algebraic coordinates determine F(1) modulo6, and nothing more universally for unconstrained integer polynomials. At 2 the product is (1)·7=7, so they also determine F(2) mod7. This residue fact is not an assertion that F(2) is the Hamilton count. The two evaluations collectively retain more than the single norm.

For the actual marked ascent polynomial set r_j=Σ_{k≡j mod3} F_k. Then F(ω)=(r0−r2)+(r1−r2)ω. The norm is r0²+r1²+r2²−r0r1−r0r2−r1r2, congruent to H² mod3. Thus divisibility of H by3 is detected, but its signed nonzero residue is not. A concrete counterexample under lex-arc bit convention at order4: mask15 has H=1, F residue counts (0,0,1); mask18 has H=5, counts (1,2,2). Both norms equal1, H residues 1 and2. Exact Hamilton path enumeration verifies them. This also distinguishes the marked polynomial from isomorphism invariant counts.

For the converse orientation T^op, reversing every Hamilton path gives F_(T^op)(x)=x^(n−1)F_T(x^-1), so norm at ω is truly invariant even though raw coordinates need not be a simple swap. The archive's further claim that tribonacci evaluation of arbitrary independence polynomials is a pure power is false; no general forbidden-number or Chan–Pak inference follows.
