# M divisible by 3: a named high-to-cold contact determines the next raw gap

This complements [M=1 mod3 cap collapse](https://github.com/eliottcassidy2000/each-problem/commit/704d69ec8a51232497e505d678eabd030d5655fc) and [M=2 mod3 cyclic walk](https://github.com/eliottcassidy2000/each-problem/commit/518cd51a66ef0eb1bc7fbf1ede3511d205fdb329), using the [all-prime maximal wheel](https://github.com/eliottcassidy2000/each-problem/commit/481096ee1d14052b53e20a11cf919bd34bfa4038). Let g be actual consecutive-prime half-gaps in [1,M], all primes >3, 3|M, M>=6. Write H=M-1. We seek apex H-1 at depth t>=2.

## 1. If the first row has no H
Then it is bounded by H-1. Equality at the final apex forces the first row to consist of 0 or H-1 with at least one high cell. Propagation pins the raw alphabet to {1,M-1} or {2,M}. In the former the nonzero mod-3 gap residues are opposite and must alternate, whence D²=0. In the latter one 2 can occur at most once, because it is the only nonzero mod-3 step. Therefore the unique possible shape is M^a 2 M^b, a+b=t, a&b=0 by Lucas; conversely that word gives H-1. The finite wheel test of the prior theorem applies with the short step 2/M mod ell, rather than 1/M, for primes ell not dividing M; ell|M causes no obstruction since the two shores are constant and differ by 4 in ordinary units. In particular if 5 does not divide M and all primes exceed 10, t>=4 is impossible in this no-H-first-row case.

## 2. First cap-drop and exact boundary contact
Suppose the first row contains H, and the final apex is H-1. Let j>=2 be the first row whose maximum is strictly below H (exists by the final apex). It is exactly H-1, and its entries are binary {0,H-1} by propagation from the final apex. Row j-1 contains H, so backward propagation from a nonzero difference H-1 pins the entire previous row to {1,H}. Thus there is a neighboring H,1 contact at depth r=j-1. Every H-window of r+1 raw gaps is M^a 1 M^b with a+b=r, a&b=0, by the maximal classification.

**Boundary theorem:** if that high window is followed by a neighboring depth-r cell of value 1, the one extra raw gap x is forced exactly, not just confined to a range:
- on the right, x=2 if binom(r,a-1) is odd, otherwise x=M-1 (take binom out of range to be 0);
- on the left, x=2 if binom(r,a+1) is odd, otherwise x=M-1.

Proof for a right extension: the old high window, shifted one position, has r known entries all in {1,M}. Its first difference has one moving edge |x-u| for endpoint u∈{1,M}; every other cell in its difference cone until the apex is a fixed 0 or H. Thus its apex is the composition of |x-u| with maps z→z and z→H-z on [0,H]. Since u is an endpoint, the whole neighboring apex is exactly one of x-1 and M-x on [1,M]. Appending M produces H precisely if the old single 1 is still present at index a-1 and the corresponding Pascal coefficient is odd. Hence in this case the unique root of the affine apex is x=1, and value 1 forces x=2. Otherwise its unique zero is at x=M, and value 1 forces x=M-1. Reflection proves the left rule (new short position a+1). Notice this proof retains the **named** old short position, not just the count of raw gaps.

These new gaps have the same half-gap residue 2 mod3; their physical steps are opposite to that of the old short 1, so modulo three alone does not exclude them. Both branches occur on actual consecutive primes, for example:
- M=6, r=2 high suffix (1,6,6), left gap M-1=5: 17827,17837,17839,17851,17863.
- M=9, r=2 high prefix (9,9,1), right gap M-1=8: 34613,34631,34649,34651,34667.
- M=9, r=3 high suffix (1,9,9,9), left gap 2: 76537,76541,76543,76561,76579,76597.
All found by exact sieve and direct difference replay below 2,000,000. These are depth r+1 apices M-2, not hypothetical wheel words.

## 3. Fixed-radius compiler for all large depths

Let ell be least prime>=5 not dividing M; assume p_0>2ell. Prior maximal-wheel theorem bounds every H-cell at depth r by r<=T-1, with T=2^ceil(log2(ell-1)). At M≡1 mod5 we may use T=3, and in the other cases 5 does not divide M we may use T=4. In particular the first cap-drop j is <=T. For an arbitrary t>=T, the final apex H-1 is now equivalent to:
1. every valid length-(T+1) sliding window of the raw tape has depth-T apex either 0 or H-1;
2. the XOR of the high bits of those cells at Lucas-selected positions for depth t-T is odd.

Necessity follows from the exact cap H-1 on the entire T-th row and backward maximal propagation; sufficiency is ordinary two-color XOR evolution. This gives a finite-radius local language over the raw gap alphabet with a single external Pascal bank, independent of ultimate t. At fixed T and modulus W, the wheel language can be counted by a finite automaton retaining the last T raw gaps and current prime residue modulo W; transition appends one gap, rejects zero prime residues at each p|W, and rejects any completed local window outside the two-value cap alphabet. The transition carries the high-bit of its local apex. Product the corresponding signed transition matrices on Lucas-active times and ordinary ones elsewhere to count the full word. There is no assumption of independent window bits and no claim the full prime wheel is bounded independently of t. The physical first cap-drop contact above is the exact local branch the finite compiler must allow.

Three archive lenses: [coprime-core discrepancy audit](https://github.com/eliottcassidy2000/math/commit/99155b43fcba39d2f86dbfcd95676b069f4973cd) warns that merely bounding a count ignores named contacts; [pointwise Delsarte dual](https://github.com/eliottcassidy2000/math/commit/103698eb3a6bac23c06ecfeba8e6e2a1c0c8c946) separates fixed-radius constraints from a full global phase argument; [resonance debt](https://github.com/eliottcassidy2000/math/commit/a9f5389eb8299d39a674b34ef9dbd46bf199a463) motivates a per-boundary budget instead of conflating all overlapping windows. Peer [actual interior prime nonunit apex](https://github.com/eliottcassidy2000/each-problem/commit/c06909249cc2fb79a0ee7ed7034cdac887dbd22f) already showed why ordinary prime adjacency alone does not force the leading-one behavior.

Scope: exact top-two-height decomposition in the final missing residue class and explicit arithmetic contact realizations. The local window compiler does not by itself bound nonextremal events, the prime-2 wall, or Gilbreath's original conjecture.