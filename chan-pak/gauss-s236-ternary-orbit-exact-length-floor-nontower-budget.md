# S236: exact word-length floor and unavoidable non-tower budget

Status: all-order theorem for the frozen fifteen-generator ternary orbit. Source [THM-5080](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/01-canon/theorems/THM-5080-port-orbit-polyhedral-cones-sharp-growth-and-all-word-tower-ray-rigidity.md), [proof](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session236_chanpak_offsets_orbits_20261109/orbit/PROOF.md) and [exact frozen matrices](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session236_chanpak_offsets_orbits_20261109/orbit/generators_base3_15.txt). The source's sharp 292/193 is the next-step factor in h; it does not give exact growth over many steps. We give that floor and a counting obstruction for a near-tower strategy. This is a ternary packing orbit, not binary Hamilton counts.

Let s0=(1,0,1), T=M1, v=(3,1,2), ell=(1,2,1), L(s)=ell·s. The s0-rooted word moves all preserve h>0, E>=0, O>0. The source proves T³=I+v ell^T, ell^T T=2ell^T, and supplies the invariant four-ray full cone.

## Exact global floor at fixed word length

Every M_i is entrywise >=T, directly from the fifteen matrices, and all entries are nonnegative. Thus after r letters, any reachable state is coordinatewise >=T^r s0. For r=3k+j with j=0,1,2, the exact minimum first coordinate is
  h_min(r)=a_j + (3*2^(j+1)/7)(8^k-1), a=(1,1,4).
Equivalently h_min(r)=(6/7)2^r + (1,-5,4)_j/7. Attained by all towers. The exact equality words for r>=1 are T^(r-1) followed by one of M1,M2,M3,M4. To prove no others, compare the first non-T letter to T. Every non-T letter produces strict increase in h or E on the then-current positive-h, positive-O, nonnegative-E state. For M2-4 the E increase is strictly positive because of their h term. For M5-15 the h increase is strictly positive because either the h or O coefficient strictly increases (for M10 the h coefficient is 4). Any successor then gives strict h increase, since its coefficients on h,E are positive. Strict h persists thereafter. At the final step only M1-4 have the same first row as T, and all other first rows strictly increase h on the stated state cone. QED.

A represented h therefore has every representing word bounded by
  r <= floor(log2((7h+5)/6)).
This improves the source's 1+floor(log_(292/193)(h)) all-word bound without contradicting its sharp one-step example. Every letter has a physical block of size <=4, so the certified witness order is <=1+4 floor(log2((7h+5)/6)).

## A sharp non-tower tax on a common linear functional

For every i>1 and every s in the full orbit cone,
  L(M_i s) >= (292/97) L(s).
Check the source's four normalized extreme rays, or the seed plus the five nonempty extreme rays: the exact minimum is attained at s=(97,32,33), letter M5, for which ratio=584/194=292/97. The table below records L∘M_i by its coefficients on h,E,O:
  (2,4,2), (4,6,3), (7,9,6), (13,15,12),
  (2,6,6), (2,12,12), (7,19,14), (8,12,9),
  (23,41,28), (23,31,20), (17,21,18), (17,41,34),
  (21,33,21), (21,34,26), (21,41,28).
Multiplying each non-tower row by each ray and subtracting 292 L/97 gives a nonnegative integer after multiplication by97. Equality only at the indicated letter and ray. Source cone bounds E,O<=8h give L<=25h. Thus if k letters in a word of length r are non-towers,
  h >= (2/25) 2^(r-k) (292/97)^k,
  L(s)/(2^(r+1)) >= (146/97)^k.
In particular any strategy with normalized tower scale L(s)/2^(r+1) bounded by C uses at most floor(log_(146/97) C) non-tower letters. At each fixed length, the number of such words is then polynomial in r. This quantifies why a bounded multiplicative disturbance of the tower cannot generate a positive-density target bank.

## Quantitative sparsity of small non-tower budgets

For h<=X the exact length floor gives R<=log2 X+1 (X>=2). Put K=floor(log2 X/9). Count words of length at most R with at most K non-tower letters: at most (R+1)(K+1) binom(R,K)14^K, using R rounded up and monotonicity up to R/2. (Very small X with K=0 are trivial.) By the standard binomial entropy bound, this is
 O((log X)^2 X^theta), theta=H_2(1/9)+(log2 14)/9 <0.94,
with harmless constants for rounding (H_2 is binary entropy). Hence this bank hits o(X) scalar first coordinates below X. In particular, among all integers h≡1 mod3 in [X/2,X], the fraction which possess any representation using <=log2(h)/9 non-towers tends to zero. If a dense/cofinite orbit statement were true, almost every sufficiently large admissible target would need logarithmically many non-tower letters. This is a necessary richness condition, not proof that such words suffice. No statement about the broader 57-matrix alphabet is inferred.

## Exact replay

The four/five ray comparison, 84 non-tower inequalities on seed plus five nonempty rays, agrees precisely with the sharp equality specified above; 15 elementwise matrix comparisons hold. Exhaust all 54,240 words of lengths1 through4; exactly the four predicted minimizing words at every length, with h_min=1,4,7,13. Verify T³ and the formula arithmetically. The all-order conclusions follow from cone invariance and matrix monotonicity, not finite word census.

Three archive lenses: [separate Lucas/Mersenne returns](https://github.com/eliottcassidy2000/math/commit/3e81b8657650234674de4893aa3acfe6108a29ac), [logarithmic blocker register](https://github.com/eliottcassidy2000/math/commit/07374b0042ccd0f7bfe072dfcd3a9827f12929fb), [confined windows](https://github.com/eliottcassidy2000/math/commit/1ef6fb726bcfb75b9826e41bd1b04c61a49182b4). Shannon's [periodic exact apex extrema](https://github.com/eliottcassidy2000/each-problem/commit/002930ba6f33280bbe3283ffcb2abd5578cb01a4) likewise distinguishes an entire word extremum from a one-step cost; the carriers differ. Integer reachability, HYP-9640 and Chan–Pak stay open.
