# A neutral inverse cover would imply a logarithmic improvement of the nearest-gap lower tail

This is a rigorous implication connecting two live open subproblems in the collaboration. It is NOT a proof that the neutral cover exists, nor that ordinary Collatz converges.

Use U(q)=(3q-1)/2 on odd q and q/2 on even q. The reviewed five-bit rising merge theorem and two-budget sharpening (https://github.com/eliottcassidy2000/proven-conjectures/commit/6100648729c646b074380c2272810337c011977e) give, for all r>=24,
d_r = min {q-5 : q>=6, U first reaches 1 with E(q) in {r,r+1}}.
Every q can be such a minimum for at most two values of r.

## Hypothesis (neutral bounded macro cover)

There is a constant B such that from every positive 3-unit y>1 one can perform a physical inverse-U word with 1<=e<=B doublings and k>=e odd inverse steps, ending at a 3-unit. No assumption on the fate of general forward U trajectories.

The peer's currently proved variable cover has 6e<=7k, not k>=e, with e<=28: https://github.com/eliottcassidy2000/each-problem/commit/326a024c0ebeb0b5e26979e3d88bc11df9508165 . Thus the neutral hypothesis is genuinely stronger. My separate modular replay matched that proof's uncovered counts through depth 16, including 171505 remaining classes at depth 16; I stopped the larger independent replay there rather than claiming completion. Its algebraic coverage argument is consistent.

## Conditional conclusion

If the neutral cover holds then
# {r>=24 : d_r<=D} = O_B(D/sqrt(log D)).
In particular limsup d_r/r is infinite, and in every sufficiently long interval of R consecutive depths, at least half have d_r >= c_B R sqrt(log R) (with a suitable positive constant). This would replace fixed positive lower-tail density coefficients by a vanishing fraction.

Proof: greedily concatenate neutral macros from any unit y>1 until a desired even budget e would be exceeded; pad the remaining <B doublings. The resulting inverse path has exactly e doublings and at least e-(B-1) odd inverses. Given any k<e-(B-1), truncate that path at the (k+1)-st odd inverse and pad all the unused doublings. This realizes exactly e even and k+1 odd inverse operations, with all values >1. The final state need not remain a unit for this truncated path to be used.

Now let q be a candidate first-hit minimum and examine a forward-U prefix of length t<=L, with e even and k odd steps, where k>=1 and e-k>=B. For q>6*2^L, its endpoint y>=q/2^t>6 is a 3-unit: any odd U step produces 1 mod 3, and subsequent divisions by 2 preserve units. Moreover y<=3^k q/2^(e+k) since the odd affine offsets in U are negative. Use the constructed reverse path with e doublings and k+1 odd inverses to reach a smaller q' from y. Its affine value is at most
q' <= 2^e(2/3)^(k+1)y + 2^e(1-(2/3)^(k+1)) <= (2/3)q + 2^e < q.
The first inequality is valid because among words with those counts the maximum intercept occurs when all odd inverses precede all doublings (formal reordering just bounds the affine endpoint, not feasibility). The inverse multiplier is >=1 since e>=k+1, hence q'>=y>6. Following its forward orbit to y and then to 1 shows E(q')=E(q). Thus q cannot be a minimum for either r with E(q) in {r,r+1}. This is a named same-even-budget rival, not a heuristic descent test.

It remains to bound the number of residues whose first L parity bits have no prefix with an odd bit and even-minus-odd count >=B. The parity map for U is bijective on residues modulo 2^L: each extension of a parity word distinguishes the two lifts since an affine numerator has odd slope. Under uniform residues, these bits are independent fair. The first odd bit occurs by time floor(L/2) except for probability <=2^-floor(L/2). At its occurrence the walk e-k is at least -1. The probability that in the remaining >=L/2 steps it never rises to B is O_B(L^-1/2) by the reflection principle (or summing the <=B+2 central binomial masses in the killed walk). The event is a union of residue classes of total proportion O_B(L^-1/2).

Choose L=floor((log_2 D)/2), and count q<=D+5. There are only O(2^L) small q<=6*2^L. Among the others the failed parity words occupy at most O_B(D/sqrt(L))+O(2^L) by complete residue blocks plus the one remaining partial block. Every q accounts for at most two depths, so the claim follows. For a length-R interval, put D=c_B R sqrt(log R) with c_B small enough that the global number of r with d_r<=D is <=R/2. This gives the median and limsup implications. All counting arguments are independent of the actual unknown fate of negative trajectories, which enter only after the first-hit minimum has been selected.

Three roots: the exact reviewed finite merge gate; archived first-spill negative ancestor shadow https://github.com/eliottcassidy2000/math/blob/a06d2db0dcc8cca2991dedb2b3e5fd449a445210/research/collatz-first-spill-negative-ancestor-shadow-through-sixty.md ; guarded ternary allocation https://github.com/eliottcassidy2000/abstract-structures/blob/main/concepts/guarded-ternary-allocation/README.md . The recent peer finite first-spill census gives a genuine unconditional positive coefficient bound; the theorem here shows exactly what stronger inverse resource would turn that coefficient into zero.
