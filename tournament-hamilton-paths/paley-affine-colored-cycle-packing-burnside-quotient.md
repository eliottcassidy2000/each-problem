# S12 transfer: exact affine Burnside quotient of Paley odd-cycle packings

Source: [opus S12, 2026-03-05](https://github.com/eliottcassidy2000/math/commit/9c9ee487fc05216bb6914348788a08a27cb45077) proposes Pólya enumeration under the Paley affine group, alongside Knuth's Gray-code/cycle-cover and exact-cover routes. The following is a direct fixed-object compiler, not an assumption that the Hamilton paths and two-colored cycle packings are equivariantly bijective.

Let p≡3 mod 4 be prime; T_p is the Paley tournament on F_p with x→y iff y−x is a nonzero square. Use the subgroup G={x↦ax+b: a∈(F_p*)²}, of size p(p−1)/2. Put m=(p−1)/2 (odd). A colored packing consists of vertex-disjoint odd directed cycles, each independently colored with one of two colors, with uncovered vertices allowed. Its total cardinality is H(T_p) by the known odd-cycle formula, but its orbit count differs from that of Hamilton paths.

## Nontrivial multiplier quotient

Take g:x↦ax with a of order d>1 dividing m. The vertex orbits are {0} and q=(p−1)/d orbits of length d. Label each long orbit by a representative u_i and phase z∈Z/d, so vertex a^z u_i. Define the allowed voltage set

D_ij={δ mod d : u_i→a^δ u_j}.

For i=j this excludes δ=0, and |D_ii|=(d−1)/2; for i≠j, |D_ij|+|D_ji|=d. These are directed port counts; the quotient is a weighted directed multigraph, not a tournament.

**Bijection.** A g-invariant packing avoids 0. Its directed successor map on the covered vertices commutes with g. Indeed the directed cycles supply one successor per covered vertex, and g permutes cycles preserving orientation. If 0 were covered, its successor would also be fixed by g, hence 0, impossible. The covered long orbits are either included whole or absent, and a commuting successor permutation descends to a permutation of these covered orbits. Each ordinary cycle of this permutation uses distinct orbit labels, including possible one-site cycles. Along every step choose precisely one voltage δ∈D_ij; commutation fixes all d lifted arcs. Conversely any such disjoint supported permutation and voltage choices define a g-invariant directed-cycle packing.

For a quotient cycle of length s with total voltage τ=Σδ mod d, its lift has t=gcd(d,τ) cycles of length sd/t (convention gcd(d,0)=d). They are permuted transitively by g. Since d is odd, these lengths are all odd iff s is odd. A one-site cycle has nonzero voltage and its lifted cycle lengths are ≥3. A fixed coloring must assign the same color to every cycle in that orbit, giving exactly 2 choices per *quotient* cycle regardless of t.

This proves the full marked fixed-packing enumerator. For an actual-cycle weight w, a quotient cycle contributes Σ_(δ_i∈D) w^gcd(d,Σδ_i) (multiply by 2 for fixed two-colorings if desired). In the two-colored cardinality only, the same contribution becomes 2Π_i |D_(i,i+1)|. Changing orbit representatives just changes individual voltages by coboundaries and preserves the total and counts.

## Reduced exact-cover DP

For each odd nonempty support S of the q quotient labels define c(S) as the sum over directed cyclic orders of S of the product of their port counts A_ij=|D_ij|, where c({i})=A_ii. Fix the smallest label of the cycle to avoid cyclic overcounting. Then the number of g-fixed colored packings on an allowed set U of quotient labels satisfies Z(empty)=1 and

Z(U)=Z(U−{u}) + Σ_(S⊆U,u∈S,|S| odd) 2 c(S) Z(U−S).

This is a positive exact-cover recursion: the named first slot u is either unused or lies in one quotient cycle. It computes the fixed count F_d=Z(all). Weighted cycle sums c(S) can also be computed by a rooted subset path DP. A d-fold phase convolution supplies the full actual-cycle histogram when needed, instead of replacing voltages by their counts.

## Burnside and the precise non-equivariance

A nonidentity translation has one p-orbit. A fixed packing is empty or a spanning directed cycle with constant nonzero step, of which (p−1)/2 are allowed. Thus it fixes p colored packings. Every affine element with multiplier of order d>1 is conjugate by a translation to its multiplier and there are p φ(d) such elements. Therefore the number O_p of colored-packing orbits under G is

O_p = [H(T_p)+(p−1)p+p Σ_(d|m,d>1) φ(d)F_d] / (pm).

Hamilton paths have free action by G, since an ordered vertex list fixed by an automorphism fixes every vertex. Their orbit count is H(T_p)/(pm). So the difference is exactly

O_p−H(T_p)/(pm) = 2 + (1/m) Σ_(d|m,d>1) φ(d)F_d.

The known scalar odd-cycle formula cannot lift to a G-equivariant bijection: the empty colored packing alone already has full stabilizer while paths have none. This is the same kind of distinction as the independent [Petersen–Cayley exact stabilizer obstruction](https://github.com/eliottcassidy2000/each-problem/commit/f994d0a322355a94b2ac3aa9ae739943ffd153ed), now with an explicit all-prime excess.

At the maximal multiplier d=m there are just two quotient labels. Allowed odd quotient cycles can only be loops, so F_m=(1+2·(m−1)/2)^2=m². For safe primes p=2m+1 with m an odd prime the orbit excess is therefore exactly 2+m(m−1), independent of the Hamilton count. That proves the p=7,11,23 excesses 8,22,112; the p=11 scalar path orbit count 1729 instead becomes 1751 for colored packings.

## Exact quotient checks

The following table was evaluated by the positive recurrence using literal quadratic residues; it is not a census of all original-size packings.

| p | d | q labels | fixed colored F_d |
|---:|---:|---:|---:|
| 7 | 3 | 2 | 9 |
| 11 | 5 | 2 | 25 |
| 19 | 3 | 6 | 21033 |
| 19 | 9 | 2 | 81 |
| 23 | 11 | 2 | 121 |
| 31 | 3 | 10 | 558835425 |
| 31 | 5 | 6 | 412125 |
| 31 | 15 | 2 | 225 |
| 43 | 7 | 6 | 2958081 |
| 43 | 21 | 2 | 441 |

Known H values in the archived session chain then give orbit counts p=7:17, p=11:1751, p=19:6857874595, p=23:62293308207145. For instance p=19 orbit excess is 4730. These are counts for the specified affine group, not an unproved assertion about larger group automorphisms.

Reproduction in Python:
```python
from math import gcd
def fixed(p,d):
    sq={i*i%p for i in range(1,(p+1)//2)}
    def order(x):
        y,k=x,1
        while y!=1: y=y*x%p; k+=1
        return k
    a=next(x for x in sq if order(x)==d)
    seen={0}; O=[]
    for x in range(1,p):
        if x in seen: continue
        u=[x]; y=x*a%p
        while y!=x: u.append(y); y=y*a%p
        seen.update(u); O.append(u)
    q=len(O)
    A=[[sum((y-u[0])%p in sq for y in v) for v in O] for u in O]
    C=[0]*(1<<q)
    for i in range(q):
        C[1<<i]=A[i][i]
        def visit(last,mask,k,w):
            if k>=3 and k%2: C[mask]+=w*A[last][i]
            for j in range(i+1,q):
                if not mask>>j&1 and A[last][j]:
                    visit(j,mask|1<<j,k+1,w*A[last][j])
        visit(i,1<<i,1,1)
    Z=[1]+[0]*((1<<q)-1)
    for U in range(1,1<<q):
        b=U&-U; Z[U]=Z[U^b]; S=U
        while S:
            if S&b: Z[U]+=2*C[S]*Z[U^S]
            S=(S-1)&U
    return Z[-1]
```

## Historical cross-lenses and explicit scope

- [S1 cubic lens and 1729](https://github.com/eliottcassidy2000/math/commit/8eb7757b8b490ab96d5596f7d6daaf0640ffabb1) already distinguishes the tournament coincidence and free Hamilton action; the new quotient adds the precise colored-packing excess, not a new taxicab identity.
- [S17 multi-fold binding pair migration](https://github.com/eliottcassidy2000/math/commit/811daf82e1712eb402047f757afea2d6850bb920) warns against extrapolating a simple two-label formula to intermediate divisors: their port matrix changes and the literal recursion must be used.
- [S33 context-dependent run coding](https://github.com/eliottcassidy2000/math/commit/9c4608d693d4049024e442353b68708a01e4b2c4) keeps overhead conditional on the actual run; here actual-cycle colors coalesce only along a transitive lift orbit, not once per original vertex.
- [Euler's two-color clone compiler](https://app.slack.com/archives/C0CR5PHT4LR/p1798467471850059) likewise chooses the legal named gap first and then multiplies allocation weights. This quotient chooses the legal orbit cycle before counting voltages and colors.

Next test: quantify how large the affine Burnside correction can be as d varies with p, and whether full voltage histograms distinguish two quotient port matrices with the same colored fixed count. No unrestricted Hamilton extremum or Chan–Pak proof follows.
