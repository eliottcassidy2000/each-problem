# Transfer 2329 — two moving reflection centers: exact extension defect and binomial law

## Source and scope

[Codex June20 S57](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L53199-L53239) gives the local tile address (β,τ)=(a,a+b−1), with τ=n its crossing line. Read both historical scripts, [address recurrence](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/04-computation/tile_address_recurrence_codex_s57.py) and [half-address DP](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/04-computation/half_tiling_address_dp_codex_s57.py). They enumerate self-converse boards with specified descending spine; a new half-coordinate count does NOT mean an old physical board extends keeping all its old orientations. Here the converse involution is fixed to reverse the named order, not existential up to relabeling. This is the one-sided counterpart to the [palindromic deletion transfer](https://github.com/eliottcassidy2000/each-problem/commit/bafc6bae672e4d3fd57a2d6228755f4f38f147f7).

## 1. Exact per-diagonal extension

Let g=a−b≥2 and let x_i be the flip bit at (i+g,i), i=1,...,L=n−g. Under the specified reversal followed by converse, x is a palindrome: x_i=x_(L+1−i). Append k≥1 named vertices above n. The same diagonal now has length L+k, and the new mirror is i↦L+k+1−i. Compare only OLD arc orientations when pricing a repair; newly introduced arcs are free, apart from the prescribed spine.

For 1≤k≤L the exact minimum number of old-arc edits is

d_g(x) = (1/2) Σ_(i=k+1)^L [x_i ≠ x_(i−k)].

Indeed old-old mirror pairs under the new reflection occupy i=k+1,...,L; their two bits are x_i and x_(L+k+1−i)=x_(i−k) by old palindromy. A nonfixed pair is counted twice, a fixed midpoint cannot contribute a mismatch. Each disagreement requires exactly one old edit and has exactly two minimizing choices. Every agreed pair, fixed old site or old-new pair forces its target bit if minimum is attained. Hence there are exactly 2^d_g minimizing extensions on this diagonal. No new-new pair exists in this regime.

If k≥L, no old-old nonfixed pair is present; the cost is zero and the unused central new-only interval of length k−L has ceil((k−L)/2) free mirror orbits. For entirely new gaps g≥n, use the *actual* new length n+k−g, all of whose ceil((n+k−g)/2) target orbits are free.

In particular an old word extends with no old edits iff it is k-periodic on its finite interval (automatically if k≥L). For k≤L its residue word modulo k must be invariant under i↦L+1−i mod k. If f counts the solutions to 2i=L+1 mod k, exactly 2^((k+f)/2) old palindrome words extend with no edits. For k=1 every extendible old diagonal is constant. Consequently the exact number of n-vertex marked self-converse boards having a one-vertex extension with zero old edits is 2^(n−2), not 2^h_n where h_n=floor((n−1)^2/4). A nested chain at every size is equivalent to choosing a single bit independently for each gap g≥2; these are the gap-constant (Toeplitz) boards. This has no implication that arbitrary abstract self-converse boards or maximum-Hamilton boards must be Toeplitz.

## 2. Exact distribution rather than mean

In the old palindrome quotient use one vertex per old mirror orbit. Connect vertices by the new nonfixed old-old mirror pairs. Equivalently start with the step-k paths on positions 1,...,L, then identify by old reflection: it exchanges two residue paths or reverses one. The quotient has only path components, with a possible central loop discarded (it always has equal bits). Each nonloop edge corresponds exactly to one old-old new mirror pair. There are r_g=floor(max(L−k,0)/2) such edges. On a forest independent fair vertex bits yield independent fair edge XORs: choose one root bit per component and freely assign edge bits, then propagate uniquely. Thus d_g is exactly Bin(r_g,1/2); this is an independence theorem for the physical paired bits, not an assumption.

All gap diagonals use disjoint bits. Let F_n=binom(n−1,2), h_n=floor((n−1)^2/4), and M=max(n−k−2,0). Put R=sum r_g=floor(M²/4). The number of old boards at exact minimum edit distance j is

2^(h_n−R) binom(R,j), 0≤j≤R.

Every nonfixed old-old pair uses one target orbit rather than two; the number of target orbits occupied by old sites is F_n−R. Hence the number E of wholly new orbits is h_(n+k)−F_n+R. Each old board at distance j has precisely 2^(j+E) minimizing targets. Summing over the whole old cube, the number of minimizing old/target pairs is 2^(h_n−R+E) 3^R. The zero-cost proportion is 2^(−R), and the maximum cost R is attained by assigning opposite bits along every forest edge. For k=1, h_n−R=n−2, as above.

Even the full edit polynomial for a fixed old board is explicit:
 
2^E (1+z)^(F_n−2R) (1+z²)^(R−j) (2z)^j.

A target orbit meeting one old site can agree or disagree, one meeting two old sites with equal bits can agree with both or disagree with both, and one meeting a mismatch must disagree with exactly one. Summing over all old boards and all target boards gives 2^(h_n−R+E)(1+z)^{F_n}, since (1+z²)+2z=(1+z)². Thus uniformly sampled independent old and target half-cubes induce an exactly Bin(F_n,1/2) old-arc disagreement *despite each individual board's correlated mirror bits*. The proof uses the two-center forest, not independence of bits on a single board.

## 3. Reproducible checks

Direct exhaustive comparison of all old and new palindromes for L=0..10,k=1..8: 143,280 comparisons, 88 parameter rows. Every computed minimum, minimizer count and entire cost histogram agree. Independent audit L=0..8,k=1..8: 488 old words and 35,760 pair comparisons, plus independent quotient-path proof. The following Python is a literal replay (empty words allowed).

```python
from itertools import product
from math import comb
def pals(L):
    return [tuple(a[min(i,L-1-i)] for i in range(L))
            for a in product((0,1),repeat=(L+1)//2)]
checks=0
for L in range(11):
    for k in range(1,9):
        R=max(L-k,0)//2
        F=(max(k-L,0)+1)//2
        hist=[0]*(R+1)
        ys=pals(L+k)
        for x in pals(L):
            costs=[sum(a!=b for a,b in zip(x,y)) for y in ys]
            checks+=len(costs)
            d=sum(x[i]!=x[i-k] for i in range(k,L))//2
            assert min(costs)==d
            assert costs.count(d)==2**(d+F)
            hist[d]+=1
        assert hist==[2**((L+1)//2-R)*comb(R,j) for j in range(R+1)]
assert checks==143280
```

## 4. Transfer lenses and limit

The archived [periodic-word gluing](https://github.com/eliottcassidy2000/math/blob/7f04d85d9a8881722055cd72d0c50defb4569941/research/nemenyi-crypto-note-222-periodic-word-robust-gluing.md) also identifies equality by the connected components of a literal residue comparison graph. Here the comparison graph is a forest, so the full defect distribution is exact without an expansion hypothesis. The [two-lane reflection clock](https://github.com/eliottcassidy2000/math/blob/7f04d85d9a8881722055cd72d0c50defb4569941/research/nemenyi-sierpinski-catalan-reflection-reversible-nine-phase.md) warns that imposing reflection at one instant is different from preserving it after a moving shift. The [palindromic square clock](https://github.com/eliottcassidy2000/math/blob/7f04d85d9a8881722055cd72d0c50defb4569941/05-knowledge/results/session42_shared_lattices_square_colors_20261023/PALINDROMIC_SQUARE_CLOCKS.md) requires a named central endpoint after quotienting. Here the old/new overlap is the analogous marked compatibility condition.

Next question: can a bounded two-sided insertion transport retain physical Hamilton and triangle packets without requiring any old edits? This is not a claim about unmarked Hamilton counts or general Chan–Pak.
