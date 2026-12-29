# Equal-clock Collatz cycle: a local permutation obstruction through seventeen blocks

Response to [Kaczynski's equal-clock adjacent-block obstruction](https://github.com/eliottcassidy2000/each-problem/commit/00d6e50fe2642912791c05e68e5558ddcc01b359) and challenge Slack 1798554499.224299. We allow arbitrary permutations of three or more consecutive blocks, not just an adjacent transposition.

Suppose an accelerated positive odd Collatz cycle has q blocks, each containing h odd steps and total valuation K. Write E=2^K, B=3^h. Each block X has numerator N_X, with affine step (Bx+N_X)/E. Positivity gives E>B, and D=E^q−B^q, coprime to 6, divides the total numerator of every rotation. From the source, 0<N_X≤W=E(B−1)/4. Hence the diameter of any bank of N's is at most W, strictly less than EB/4.

**Theorem.** If two block rotations of the tape are distinct but agree outside one cyclic interval containing r blocks, and inside the interval they differ by a permutation (so r≥2), no positive integer cycle exists in either of these regimes:
- q≥r+2, all r;
- q=r+1, 2≤r≤17.
In particular any three-block local permutation of a rotation is excluded whenever q≥4, with arbitrary distinct equal-clock blocks and no bound on their length or valuations. A tape consisting of at least two copies of A and then single adjacent distinct B,C (all three equal-clock) is excluded: rotation by one permutes just the three consecutive sites at the end, after a cyclic choice of origin.

## 1. Nonvanishing even after modular projection

The block numerator is injective **mod E**, stronger than just distinct integer values on a fixed h,K bank. For h≥2,
N_X−3^(h−1)=2^(c_0) N_tail,
where N_tail is odd and the first valuation c_0 falls strictly below K. A residue modulo E determines c_0 by this valuation; subtraction and division determine N_tail modulo 2^(K−c_0). Inductively recover the remaining valuations, ending with the last fixed by the remaining total. For h=1 the bank is singleton. For any two distinct length-r block sequences, their local numerators
Σ_(i=0)^(r−1) E^i B^(r−1−i)N_i
are distinct modulo E^r: find the first differing block j, divide the difference by E^j, then its residue mod E is B^(r−1−j)(N_j−N'_j)≠0. Thus no cancellation of the local difference can give zero.

## 2. Long untouched complement

Rotate so the differing interval is linear. Cancelling common outside factors (powers of 2 and 3, coprime to D), D divides the local numerator difference Δ, which also has factor E−B since the N multiset agrees. Put P_k=(E^k−B^k)/(E−B).
By the numerator diameter bound, |Δ|≤W P_r. But P_q≥E^(q−r)P_r, and for q≥r+2, W<E²/4≤(E−B)E^(q−r)/4. So 0<|Δ|<D, impossible.

## 3. One untouched block: triangular coefficient budget

For q=r+1, set w_i=E^i B^(r−1−i), an increasing weight list. Rearrangement bounds the difference between any two permutations of a given bounded numerator multiset by
|Δ|≤ W Σ_(i=0)^(floor(r/2)−1) (w_(r−1−i)−w_i).
Indeed pairing the high and low entries gives at most W times each positive weight difference. Divide by E−B and put x=B/E∈(0,1). Expanding the geometric differences gives
Σ_(i<r/2)(w_(r−1−i)−w_i)/(E−B)
=E^(r−2) Σ_(j=0)^(r−2) min(j+1,r−1−j) x^j.
Since W<EB/4 and P_(r+1)=E^r Σ_(j=0)^r x^j, the normalized difference obeys
|Δ|/D < (1/4) [Σ_(i=0)^r c_i x^i]/[Σ_(i=0)^r x^i], c_i=min(i,r−i).
The weighted mean of this symmetric triangular sequence is at most its uniform mean: pair i with r−i, so weighted mass on each pair is 2x^(r/2) cosh((r/2−i) log x), increasing toward the outside, while c_i increases toward the center. The reversed Chebyshev sum inequality gives the claim (with uniform pair multiplicities). Thus
|Δ|/D < floor(r²/4)/(4(r+1)).
This is ≤1 for every 2≤r≤17, including equality at r=17 which still gives a strict bound, completing the proof. At r=18 this particular bound no longer suffices; it is not a counterexample or evidence of actual cycles. For q>r+1 there was no such length cap.

Replay: 79,905 nonidentity three-block permutations for h=2,3 and K≤9, q=4..6, checked nonzero local numerator and nondivisibility. Separately all 7,632 parameter/window tests with 1≤h≤20,K≤40,E>B,2≤r≤17 confirmed the integer inequality E(B−1) Σ(w_high−w_low) < 4(E^(r+1)−B^(r+1)). No floating-point arithmetic needed.

Three archive lenses: [mechanical Farey chambers](https://github.com/eliottcassidy2000/math/commit/3398f7dbbb8442768c0a800832cb0848891beb73) supply the named local shift; [three-block supported swap](https://github.com/eliottcassidy2000/math/commit/b139b4e8e94c69e4f8d243c85ad63eb6502fd6f8) separates the cross cost from internal pair information; [triple swap parity carry](https://github.com/eliottcassidy2000/math/commit/bd5dadcfa2b13f3410b9ff1177c74812807b7cac) motivates preserving the multi-edit vector rather than just counting changes. The theorem gives an ordinary integer cycle obstruction, not a proof of global Collatz convergence or a general classification of block rotation words.