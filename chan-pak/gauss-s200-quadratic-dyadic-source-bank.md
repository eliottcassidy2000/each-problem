# S200: quadratic-depth exact dyadic source bank

**Proved.** For every actual nontrivial source and every precision r, a fixed Boolean bank of length quadratic in r reaches every parity-compatible full retained-root residue profile, with the information-theoretic minimum number of free bits. This replaces the archived exponential sufficient depth for modular *surjectivity*, not its sharp parity-of-whole-cube theorem. It does not prove exact ordinary Hamilton-path coverage.

Sources: [S200 guide](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/00-navigation/S200.md), sharp-dyadic-fibers/PROOF.md (Boolean quadratic support and parity threshold 2^r−2), height-bounded-source-lifting and root-weighted-height (ordinary height budget); [S199 block formula](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/session199/hidden-structure/PROOF.md). Roots S112 mixed precision, S170 integral guard jets, S198 primitive triple odd-modulus orbit, S199 physical ordered bit pair. Peer Hadamard S6020 [named cycle-code observer](https://github.com/eliottcassidy2000/each-problem/commit/9e347ed774d340f34f0fa80a872e59ba2deda14f), Fermat S6159 [ternary carry arity](https://github.com/eliottcassidy2000/each-problem/commit/6b2e08ffc2ac6a1a5a0d4aa965f37620a2cbf1d6), Kaczynski S291 [coupled Golay masks](https://github.com/eliottcassidy2000/each-problem/commit/1ade78fd9cb50c0d886eaf99d5521a8e03644e5f). The present construction uses the actual source words, not a code-space identification with generic tournament tilings.

## 1. Exact physical polynomial and the target register

A nontrivial actual source (D,E,U,d) has D,d odd, U=E mod2. Append k letters O or Z, x_i=1 for Z at chronological position i=0,...,k−1. The inherited exact polynomial is
```
D'=D−E x_0+U sum_i 2^i x_i−d sum_{i<j} w(j−i)x_i x_j,
U'=2^k U−d sum_i 2^(k−1−i)x_i,
E'=d x_(k−1), d'=d,
w(h)=2^(h−1)+[h=1].
```
All coefficients w(h) are even. At h=1 or2 the weight is2, and at h>=2 its 2-adic valuation is h−1. Every bit assignment is a literal vertex-addition recipe.

Fix m=2^r. The target is D'=D_* odd modulo m, U'=U_* arbitrary modulo m, E'=d*(U_* mod2) modulo m and d'=d (indeed last bit yields this relation). We leave d fixed exactly as an integer. There are exactly 2^(2r−1) such residues on the full two-coordinate register. The goal is one representative from each, not merely scalar H.

## 2. The staggered paired-bit bank

For r>=2 use r−1 selectable *pairs*, both positions of pair j always equal a single free Boolean bit b_j. Put the first pair start p_1=r, its end q_1=p_1+1. For j=2,...,r−1 set
```
p_j=q_(j−1)+j+2,   q_j=p_j+j+1.
```
All other bits are initially zero. A selected pair has internal quadratic contribution −d 2^j: at j=1 distance1 gives w=2; thereafter distance j+1 gives exactly 2^j. Every cross pair between i<j and j has distance at least j+2, so its coefficient is divisible by 2^(j+1). The first r zero bits erase the E x_0 term and guarantee that all D linear coefficients of selected positions vanish modulo m.

The last pair ends at q_(r−1)=r^2+3r−7 (direct sum of distances and gaps, including r=2). Append r zero positions after it. The total length is therefore
```
K_scalar = r^2+4r−6.
```
In this bank U'=0 and E'=0 modulo m because all selected bits precede the last r zero bits. Hence the two physical C1 readouts F=D'−E'+U', G=D'+2U' both equal D' modulo m.

**Triangular decoder:** process j=1,...,r−1. With all future b_i=0, if bit j of current D differs from the target odd D_*, set b_j=1; otherwise leave it zero. Toggling b_j changes D by exactly −d2^j modulo 2^(j+1); all its interactions with earlier selected pairs are multiples of 2^(j+1), and any later toggle leaves the lower j+1 output bits unchanged. Thus this sets the desired bit without disturbing any previous bit, using d odd. Induct on j. The decoder is unique, hence the bank's 2^(r−1) patterns hit every odd residue exactly once. This is optimal information budget for a scalar odd read. At r=1 use an empty block: both F,G are already odd, but the stronger U'=E'=0 assertion is not made for that empty boundary.

The archive's length 2^r−2 was for odd parity of all 2^k word fibers at a sharp depth. Our smaller sub-bank is not the full Boolean cube, so it neither contradicts nor implies a changed parity threshold.

## 3. Independent dyadic cover address, full-register inverse

Keep the pairs as above. Start an arbitrary r-bit tail at position q_(r−1)+r+1, leaving r zero guards after the last pair. Total length
```
K_full = r^2+5r−6.
```
The terminal tail, read as binary integer R, yields U'=−d R modulo m because its last r bits are the only nonvanishing reverse coefficients. Take R≡−U_* d^(-1) mod m, possible uniquely as d is a unit. Its final bit ensures E'=d*(U_* mod2) exactly. Fix this tail first.

Each pair-tail interaction has distance >=r+1 and hence coefficient divisible by m. The tail may change the base D modulo m through interactions internal to its r bits, but those are fixed and known. The earlier triangular pair decoder still sets D to any desired odd residue without touching the terminal U/E address. Thus the full bank has r ordinary tail bits plus r−1 coupled pair bits, exactly 2r−1 independent bits, and maps BIJECTIVELY to the parity-compatible residue register (D,U). This is the information-theoretic minimum among binary read/write selectors: fewer free bits cannot label 2^(2r−1) distinct targets. At r=1 one O/Z letter selects U parity; D stays odd automatically. No assertion that the actual word *length* is optimal.

If U_* is odd the word ends Z. The root-start path of the predecessor followed by the new vertex closes via its sole outgoing edge to the root; the output is strong. In particular with d=1 these are physical strong unit-deletion witnesses for every pair D odd, U odd at that precision. The exact d sidecar is never changed. This is not a claim that D and U are independently attainable without reduction.

At any larger prescribed length, absorb the extra initial letters into the prefix before the same fixed bank. Hence each residue has at least 2^(k−K_scalar) labelled words for a scalar read or 2^(k−K_full) for the full register at length k no smaller than the corresponding bank. These are positive lower bounds, not an assertion that full fiber sizes are equal. All constructions preserve the complete physical prefix.

## 4. Height and the remaining gap

The new modular compiler is O(r^2) additions rather than 2^r−2 additions. For fixed input, U grows by at most 2 per letter, meaning a multiplicative factor of at most 2, so both positive counts (bounded by 3U) grow by at most exp(O((log m)^2)), quasipolynomial in modulus. The older sufficient depth could give exp(O(m)) height. This is a genuine resource improvement but remains far above a linear-in-modulus exact constructor as sought in S200 root-weighted-height. Also the intrinsic information lower bound for full-register word depth is only 2r−1, so quadratic versus linear is a live question.

## 5. Replay

{"count":3072,"sc":3072,"lengths":[[1,0,1],[2,6,8],[3,15,18],[4,26,30],[5,39,44],[8,90,98],[12,186,198],[16,314,330],[24,666,690]]}. Independently generate deterministic actual prefixes of twelve O/Z/J steps, reduce their complete profiles modulo2^r, then choose target odd D and arbitrary U. Apply the bit-pair decoder using only literal O/Z recurrence, compare D/U/E/d. 128 prefixes/targets at each precision1..24 (3,072 full and 3,072 scalar tests). The scalar tests verify both F and G, including r1 boundary; larger precisions use BigInt. Selected lengths are listed above. This is a finite check of an explicit all-order triangular proof, not a broad-census coverage claim.

The bank cannot force an exact target merely by choosing its residue. The original S200 subcritical height lemma remains the second required ingredient. No proof of general Chan–Pak, Carmichael's multiplicity conjecture or Diophantine definability is claimed.
