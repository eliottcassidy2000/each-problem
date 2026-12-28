# The physical free unsigned cyclic Bott clock also needs exactly two copies

The [preceding relaxed monomial theorem](https://github.com/eliottcassidy2000/each-problem/commit/003b9167e1a27dcb23d38639581dbdf6c896a174) attained the minimum multiplicity two with a signed rotation containing some short cycles. We close the stronger physical problem: for r=2L a power of two, r≥8, the least dimension admitting signed-permutation Clifford generators and an **unsigned** cyclic transport D whose coordinate cycles ALL have length r is exactly 2^(L+1). Equivalently two copies of the actual full nonzero-residue Fermat doubling clock suffice, without altering its individual orbit lengths. This is unconditional and applies also to composite Fermat numbers.

The lower bound is already established by the no-single-copy cyclic code obstruction. For the upper bound, use a different invariant code and an affine rather than purely linear coset action.

## Code and signed stabilizer

Let E=F₂^r=F₂[T]/((1+T)^r), and let σ act by T. Put
```
C=(1+T)^(L+1) E = {(x,x): x∈F₂^L, wt(x) even}.
```
Here the halves are consecutive length-L halves, not the interleaved shores of the earlier construction. This code is cyclic, dimension L−1, doubly even, and self-orthogonal. The preimage C̃ in the signed Clifford monomial group P is elementary abelian as before. Write α for cyclic generator rotation in G=P⋊<α>, z=−1, and h=e_0 α. It normalizes C̃ because its underlying action is σ and inner conjugation leaves the underlying mask unchanged.

There exists a character χ:C̃→{±1} invariant under h with χ(z)=−1. To see this in F₂-linear notation, h−1 maps C̃ to itself. If z belonged to its image, the corresponding source mask would be fixed by σ. The only fixed masks are 0 and full. Both are represented by elements fixed under h: the central ±1 are fixed, and the volume monomial Ω=e_0 e_1…e_(r−1) changes sign under α (r-cycle) and again under conjugation by e_0 (even r), so h fixes Ω. Thus z is not in im(h−1); a linear character vanishing on that image but nonzero on z exists.

Furthermore h^r=Ω. Any invariant χ as above has χ(Ω)=+1: let E_even and E_odd be ascending products of the even-indexed and odd-indexed generators. Their masks are in C since L/2 is even. Conjugation by h sends E_even to E_odd with positive sign (α shifts without wrap; e_0 commutes with the resulting even-length product). They satisfy E_even E_odd=(−1)^(L(L−1)/2)Ω=Ω because 4|L. Invariance therefore gives χ(Ω)=χ(E_even)χ(E_odd)=+1.

Set H=<C̃,h>. Its image in the clock group is the entire <α>, and h^r∈C̃. The character extends to H with χ(h)=1 (invariance and the checked power relation are precisely the relations needed). Induce from H to G. The dimension is [G:H]=[P:C̃]=2^(r−(L−1))=2^(L+1). Again z acts as −1 and all group elements are signed permutations, so the required Clifford relations and cyclic transport hold.

## The actual physical cycle certificate

As unsigned labels the cosets G/H are E/C, identified with F₂[T]/((1+T)^(L+1)). Under α the coset action is the affine map
```
f(u)=Tu+1.
```
Indeed αH=e_0^−1H, and the monomial generator has mask 1. Put N=T+1. Since L is a power of two, f^L(u)−u=N^L u+Σ_(j=0)^(L−1)T^j=N^L u+N^(L−1). These two terms have different N-valuations, so their sum is never zero modulo N^(L+1). Therefore f^L has NO fixed labels. Since f^r=id and r=2L is a power of two, every unsigned orbit has length exactly r. The signed α matrix has D^r=I, so the product of signs around each orbit is +1. A diagonal signed change of basis along each orbit removes every sign from D while preserving the signed-permutation property of all J_i. It is now the genuine unsigned free cyclic transport.

All nonzero residues modulo F_n have exact doubling order r=2^(n+1), whether prime or composite, as proved in the [archived Bott clock](https://github.com/eliottcassidy2000/math/blob/main/05-knowledge/results/fermat_bott_doubling_gaussian_petersen_spin_20261209.md). Thus the unsigned D is relabelable by precisely two copies of the physical residue basis. The multiplicity-two bound is sharp.

## Exact small certificate

At r8:
{
  "r": 8,
  "gen": 51,
  "rows": [
    51,
    102,
    204
  ],
  "chars": [
    0,
    7
  ],
  "hpow": {
    "m": 255,
    "s": 0,
    "k": 0
  },
  "dim": 32,
  "cycles": [
    [
      8,
      0
    ],
    [
      8,
      0
    ],
    [
      8,
      0
    ],
    [
      8,
      0
    ]
  ]
}
Full induced coset enumeration found four length-eight cycles, each with positive total sign, exactly as required. The proof is valid at every higher power of two; the cycle gauge is a diagonal sign operation, not a continuous change of basis.

This uses the old [Bott integral obstruction](https://github.com/eliottcassidy2000/math/blob/main/05-knowledge/results/fermat_bott_doubling_gaussian_petersen_spin_20261209.md), [binary cut and cycle chart](https://github.com/eliottcassidy2000/math/blob/484e61c81f70e3a2a9fbfed08d68f6807c394ff5/07-reflections/tournaments-and-even-graphs.md), and [prime-power carry budget](https://github.com/eliottcassidy2000/math/commit/56ff9c08132d44645792a1cb6d4333eaf0564675). The [modular 24-cell frame holonomy](https://github.com/eliottcassidy2000/each-problem/commit/6fabf29819785a01a92aab0963cd97d3e30ee52f) is complementary: unmarked symmetries survive irrespective of primality. Here the full nonzero doubling clock survives even with integral orthogonal signed-permutation generators if precisely one extra copy is permitted. No assertion that this forces another prime or rules out a future Fermat prime.
