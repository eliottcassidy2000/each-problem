# Twisted cyclic gauge displacement and the 3×8=24 clock

**Theorem.** Let a permutation group G of a finite labeled vertex set X, |X|=n, preserve a tournament switching class. (Existence of the fixed class is a hypothesis.) For every g∈G the entire distribution of the *minimum switching distance* between an ordinary representative T of that class and gT depends only on the cycle lengths ℓ₁,…,ℓ_c of g. It never depends on which fixed switching class was chosen.

For an odd-order g set ε=0. For even order ε=1; then every vertex cycle has even length. Put

    E_ℓ(z)=Σ_(j even) binom(ℓ,j) z^j,
    O_ℓ(z)=Σ_(j odd) binom(ℓ,j) z^j,
    P_g(z)=2^(c−1) ∏_i (E_(ℓ_i)(z) if ε=0 else O_(ℓ_i)(z)).

Fold the exponent w to min(w,n−w). The resulting polynomial counts the switching distances among all 2^(n−1) labeled ordinary representatives, each exactly once. Thus odd-order elements have minimum distance zero and precisely 2^(c−1) fixed representatives; even-order elements have minimum distance c and none fixed. For an involution the folded distribution is a point mass at n/2.

## Proof

A switch is a binary vertex word f modulo constants, acting by reversal of edges with exactly one endpoint in its support. Fix T_0. Since g preserves its class, gT_0 differs from T_0 by some switch h∈F₂^X/<1>. For representative f the displacement is h+f+gf, again modulo constants.

On each vertex cycle, I+g has image exactly the even-parity words on that cycle and one free kernel bit. What matters is the cycle parity of h. If the order r of g is odd, iterate the action r times. The accumulated switch Σ_(j<r)g^j h is constant; changing the representative h by global 1 makes that constant 0. On a cycle ℓ|r the accumulated value is (r/ℓ) times its parity, which equals that parity since r/ℓ is odd. Thus all cycle parities vanish.

If g has even order, no nontrivial involution in its permutation subgroup can both fix a vertex and exchange a pair: if it preserved a switching class, the lift's square is a constant switch, equal to 0 at a fixed vertex but to 1 at an exchanged pair (orientation reverses). In particular g cannot have an odd vertex cycle, since the half-order power fixes such a cycle and swaps at least one pair elsewhere. On a cycle of even length ℓ, g^(ℓ/2) exchanges the antipodal pair. The sum of the two associated switching signs must be 1 because g^(ℓ/2) reverses that arc. This sum is just the parity of h around the whole original cycle. Thus every cycle has odd parity. Adding a global constant to h leaves these parities unchanged.

Therefore all displacements fill independently the indicated even or odd parity cosets, with 2^c preimages among binary words and 2^(c−1) among gauge words modulo constants. A switch and its complement produce the same ordinary tournament, so the folding gives the intrinsic minimum number of vertex switches. In an odd-order case one of the two constant representatives gives zero (the other has odd cycle sums); in the even-order case neither constant is allowed. Each odd-parity cycle requires at least one switched site and permits one, showing sharp minimum c. For an involution, each length-2 cycle has weight exactly 1.

## Exact C24 torus

For C_n acting by cyclic translation, a generator's gauge action can always be placed into the anti-periodic form

    f ↦ shift(f)+e_0     (mod global 1).

For even n, its seam word has odd parity by the preceding antipodal argument; for odd n one may choose the lift with odd parity. Any two odd seam words differ by (I+shift)b, so conjugate by a gauge b. This is a literal anti-periodic binary necklace: n steps give the complement, 2n steps the original word.

At n=24, the clocks 8 and3 are independent CRT coordinates. The fixed switching classes exist (the regular cyclic case) and number 2^11. In each class there are 2^23 ordinary representatives. The step-8 shift has eight 3-cycles, odd order, hence 128 fixed representatives. The only possible stabilizers are the trivial group and C3. Consequently each class has 16 translation orbits of size 8 and 349,520 of size 24. No orbit of size 3,6,12 or1 can occur. The half-period shift 12 flips exactly twelve switch bits in every representative. The step-3 shift has three 8-cycles: its polynomial is 4·O_8(z)^3, folded at 12, and its minimum switch repair is exactly three. Step-8 uses 128·E_3(z)^8. A different choice of lift replaces it by the folded-equivalent odd polynomial.

This is **not** a K-theory periodicity theorem. It is an exact arithmetic/tournament realization of the two clocks, with an orientation-induced obstruction to treating their projections as an untwisted binary shift.

## Full orbit histogram, arbitrary G

For each subgroup H≤G, its fixed representatives are zero if H contains a nontrivial involution. If H has odd order, there is a fixed representative: average the affine H action on the F₂ vector space of gauge words, using the fact that |H| is odd. The remaining fixed representatives form an affine space of dimension o(H)−1, where o(H) is the number of vertex orbits. Indeed for a fixed gauge class, the deviations f(hx)+f(x) are a character H→F₂, zero for odd H; hence f is constant on the H-orbits. Thus the exact number with stabilizer K is recovered by subgroup-poset Möbius inversion of these fixed counts. This full histogram is independent of the fixed switching class, too. In the regular cyclic case, if n=2^a m with m odd, the number with stabilizer of order d|m is Σ_(d|e|m) μ(e/d)2^(n/e−1); divide by n/d for the number of orbits of that size.

## Replay

For every n=2,…,16 and shift j=1,…,n−1, explicitly enumerated all 2^(n−1) binary gauges (917,506 gauge-shift pairs). The unfurled weight histogram matched the conjugate anti-periodic action's formula with d=gcd(n,j), L=n/d and parity j/d, i.e. 2^(d−1)(Σ_(w≡j/d mod2) binom(L,w) z^w)^d. Folding gives the formula above even when an odd-order shift's chosen lift uses the other parity.
```python
from math import gcd,comb
from collections import Counter
def mul(a,b):
    c=[0]*(len(a)+len(b)-1)
    for i,x in enumerate(a):
        for j,y in enumerate(b): c[i+j]+=x*y
    return c
checks=0
for n in range(2,17):
    mask=(1<<n)-1
    for j in range(1,n):
        d=gcd(n,j);L=n//d;par=(j//d)%2
        P=[1<<(d-1)]
        for _ in range(d):P=mul(P,[comb(L,w) if w%2==par else 0 for w in range(L+1)])
        actual=Counter()
        for f in range(1<<(n-1)):
            rot=((f<<j)&mask)|(f>>(n-j))
            actual[(f^rot^((1<<j)-1)).bit_count()]+=1
            checks+=1
        assert [actual[w] for w in range(n+1)]==P
assert checks==917506
```

## Source connections and next obligation

[Eight-phase free gluing](https://github.com/eliottcassidy2000/math/blob/3d4b00da4e350f9bf495d792ea3fa64be08eba39/research/bott-eight-free-gluing-and-binary-shadow-classification.md) distinguishes a phase cancellation from a free marked lift. [Mallows–Sloane twisting](https://github.com/eliottcassidy2000/math/blob/a06d2db0dcc8cca2991dedb2b3e5fd449a445210/01-canon/theorems/THM-4531-twisted-mallows-sloane-principle-and-no-natural-bijection-for-switching-classes.md) keeps a sign seam. [Triangle quotient spectrum](https://github.com/eliottcassidy2000/math/blob/a06d2db0dcc8cca2991dedb2b3e5fd449a445210/01-canon/theorems/THM-4078-even-graph-triangle-quotient-spectrum-and-boolean-noncommutation.md) records a different observer that may distinguish fixed classes. [Ramanujan's latest faithful-action classification](https://app.slack.com/archives/C0CR5PHT4LR/p1798502571430549) supplies exact existence under odd stabilizers and cyclic or dihedral Sylow 2-subgroup. Our displacement bank describes all ordinary representatives *conditional on existence* and is identical for the 2048 distinct C24 fixed classes. Distinguishing those classes requires another read, e.g. named triangle cocycle values. Nothing here proves Chan–Pak, Fermat-prime finiteness or Bott periodicity.
