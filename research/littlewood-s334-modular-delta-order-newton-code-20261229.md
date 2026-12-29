# S334 — exact modular stride-difference clock and optimal polynomial-sequence code

Source [S334](https://github.com/eliottcassidy2000/math/commit/a888254b88eea91958649a59d592f693e2b32116), tournament_demo.py. Its conspicuous counter and gradient examples benefit from invertible finite differences before a statistical compressor. Here is the exact arithmetic explanation, a new literal order law distinguishing binary Gray clocks from modular byte differences, and a scoped optimal code for the structured model.

## 1. The finite-difference operator has an exact prime-power order

Let p be prime, b≥1. Work on length-N vectors over Z/p^b. Define the backward zero-padded shift L by (Lx)_i=x_(i−1) for i≥1 and zero for i=0. A stride-s modular difference, for s≥1, is D_s=I−L^s, exactly the source's stride subtraction modulo 256 when p=2,b=8. The matrix is unit lower triangular, so reversible. Its inverse is the finite geometric series sum_{j≥0} L^(sj).

Put r=floor((N−1)/s), the largest surviving stride power. If r=0, D_s=I, order one. Otherwise the exact multiplicative order is
 ord(D_s) = p^(b+floor(log_p r)).
In particular the XOR difference on binary arrays (p=2,b=1) has order 2^(1+floor(log₂ r)), the smallest power of two strictly greater than r. Modular byte subtraction has a clock 128 times as long (p=2,b=8) on the same nontrivial stride length. The two are not interchangeable notions of Gray or binary carry.

Proof. In D_s^(p^a), binomial expansion yields terms (−1)^j binom(p^a,j)L^(sj). Distinct surviving positive shifts have disjoint diagonals, so the power is identity iff each of those coefficients is zero mod p^b. If p^a≤r, its last term j=p^a has coefficient±1 and cannot vanish. If p^a>r, for 1≤j≤r,
 v_p binom(p^a,j)=a−v_p(j).
This follows from binom(p^a,j)=(p^a/j)binom(p^a−1,j−1), whose last factor is prime to p: modulo p, (1+t)^(p^a−1)=(1+t^(p^a))/(1+t), whose coefficients below degree p^a are alternating units. The maximum valuation v_p(j) among the surviving j is floor(log_p r). Thus all coefficients vanish exactly when a≥b+floor(log_p r); that exponent also ensures p^a>r. Some p-power annihilates D_s, so its finite order is a p-power, and testing the powers gives the stated minimum.

This explicitly corrects the temptation to transfer the Gray operator order from [S332](https://github.com/eliottcassidy2000/each-problem/commit/42cc81a1a21e79b1324384a1da05d94d36d9fd4d) to a modular subtraction transform. The shift nilpotence length is the same, but the base ring controls the new valuation budget.

## 2. Exact structured model code behind the counter benchmark

Take byte sequences (or p^b-symbol sequences) obeying (D_s)^k x_i=0 at every index i≥sk, with sk≤N. Split into the s stride lanes i=a+st. On each lane the kth backward difference vanishes after the first k sites. Equivalently the sequence has a unique Newton polynomial representation
 x_(a+st)=sum_{j=0}^{k−1} c_(a,j) binom(t,j) mod p^b
for every available t≥0. For existence/uniqueness the first k values determine the coefficients by the lower-triangular Newton evaluation matrix with diagonal ones; the vanishing kth difference recurrence has leading coefficient one and determines all later values. The binomial polynomials satisfy the recurrence by Pascal's identity over the integers, hence also over the residue ring.

There are exactly p^(bsk) distinct sequences in this model, because choosing the sk initial lane values independently determines the whole word. Thus when N,s,k,p,b are supplied, the sharp worst-case fixed-length bit budget is ceil(bsk log₂ p); for byte sequences it is exactly 8sk. Store the initial lane values (or the equivalent Newton coefficients) and regenerate all later sites. For p not a power of two use a radix-p rank on the sk field/ring symbols to achieve the bit ceiling; it is not necessary to round up each symbol's length separately. If sk=N the model imposes no constraints, consistent with the count. If sk>N, some lanes are shorter than k and the formula must be adjusted; that case is explicitly outside the stated model.

For the source's length-4096 modular counter x_i=i mod256, s=1,k=2, only two byte parameters suffice (initial value0 and step1). More generally every affine modular counter has an exact 16-bit fixed code at known length N≥2. Its ordinary first delta is constant after the first byte, and its second delta vanishes after the first two bytes. Thus the reported large counter ratios are the familiar payoff of a polynomial-prediction model, not a new universal tournament entropy principle. Store model identifiers and stream length in a real format; if membership is absent one needs the residual or a fallback.

## 3. Exact propagation and cancellation of a residual error

If a perturbation δ in Z/p^b occurs at one position of the stride-delta stream, ordinary D_s inversion propagates exactly δ to every subsequent existing position on the same residue lane, and to no other lane. For the second-difference decoder, D_s^(−2)=(sum L^(sj))²=sum_(t≥0)(t+1)L^(st), so the error at the t-th later stride site is precisely (t+1)δ mod p^b. For nonzero δ, this vanishes exactly when p^(b−v_p(δ)) divides t+1. More generally the kth inverse coefficient is binom(t+k−1,k−1)δ, by the number of weak compositions of t into k nonnegative integers. These are exact modular checkpoints, not probabilistic reliability claims; a wrong transmitted header/type marker may produce a very different error pattern. The arithmetic is valid for p-adic precision layers even though no external attack or cryptanalytic operation is involved.

## 4. Scope of the actual demonstration

The source implements seven transformations (raw, ordinary delta, XOR, double delta, Gray+delta, stride2, stride4) through zlib9; raw bz2 and lzma are additional candidates. For nonempty inputs in the representable length range with successful candidate compression, all candidates get a common nine-byte header (four-byte magic, mode byte, uint32 length). Consequently a precise additive bound is best successful raw baseline size +9 bytes, not a theorem beating a baseline on every input. The empty case gets a special short magic+mode representation; its decoder accepts that but other too-short magic-prefixed inputs also return empty rather than being strictly validated. The demo's structured win-count favors the first dictionary entry 'ours' on tied sizes and therefore does not by itself distinguish strict wins from ties. It does not compress every source below entropy; reversible preprocessor and baseline selection are governed by the exact [S333 selector regret theorem](https://github.com/eliottcassidy2000/each-problem/commit/9e4ef8cc43768c4cdd81bd0f8c6b45d603c4c807).

The small structured compression examples are useful demonstrations of model fit. The [S328 actual prefix code](https://github.com/eliottcassidy2000/each-problem/commit/55c72a93270b4415d3bc112c308b744aec76452d) and [S332 bounded integer codec](https://github.com/eliottcassidy2000/each-problem/commit/26806ce8dea53cb0892bf1f2197302b2c40cecbf) handle different source models. Here the literal Newton parameter count and exact operator order are the new contributions, connecting finite differences, Pascal carries and prime-power clocks without pretending a generic compressor gains bits for every input.

Independent review: PASS for the exact operator order, polynomial model cardinality and binary information units, and propagation law. Benchmark statements are source-code audit rather than independent timing replay.