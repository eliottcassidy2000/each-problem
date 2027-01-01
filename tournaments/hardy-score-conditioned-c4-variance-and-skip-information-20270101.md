# Exact score-conditioned four-cycle variance bound and the next skip-information coefficient

2027-01-01. Continues the [cubic-star information loss proof](https://github.com/eliottcassidy2000/each-problem/commit/889542232314c7f84bba86b7b3cfda2f22e84d3d). Credit Nemenyi for the [two-mark four-cycle reduction and 176/81 upper coefficient](https://app.slack.com/archives/C0CR5PHT4LR/p1798771918273509); Hardy and Hadamard independently obtained the same [triangle reversal projection](https://app.slack.com/archives/C0CR5PHT4LR/p1798771979106479) and [Hadamard's simultaneous proof](https://app.slack.com/archives/C0CR5PHT4LR/p1798771976223839); Ramanujan independently used triangle-block projections and Lagrange subsequently gave a stronger conditional Gaussian result. This note provides an exact finite variance constant by a symbolic five-site replay, and derives the matching information coefficient. No conditional Gaussian claim is required.

## 1. The named score-preserving generator

On the uniform labeled tournament let A_ij=−A_ji∈{−1,1}. For each unoriented four-cycle C take the product of its four directed signs along a cyclic reading, independent of the chosen cyclic start or reversal. Let Z be the sum over all three four-cycles on each four-set. These are distinct mean-zero Walsh monomials, so

    Var(Z)=3 binom(m,4).

Let S_named be the full ordered vector of scores, and S the sorted score deck. For every triple Δ let R_Δ reverse its three edges, and define

    ℒ f = Σ_Δ 1_{Δ cyclic}(f∘R_Δ−f).

On a cyclic triangle this is an involution preserving every named score. Under uniform labeled boards the two directions are equiprobable, so E[ℒ f | S_named]=0, without any ergodicity or mixing assumption.

A triangle changes the sign of a particular four-cycle monomial iff it contains exactly one of its cycle edges; any triangle whose vertices all lie in the four-set has exactly two cycle edges. Thus exactly 4(m−4) triples are eligible for each cycle. For cyclic triangle signs a,b,c its directed-cycle indicator equals (1+ab+bc+ca)/4. The constant term of the generator yields

    ℒ Z = −2(m−4) Z + E.

The other terms have precisely five-site support: the two terms involving the common edge replace that edge by one external edge, giving a four-edge path through five vertices; the remaining term adds two edges, giving a six-edge motif on the same five vertices. Coefficients depend only on these five labels, never on any other vertices of the ambient tournament.

## 2. Exact residual energy

For an arbitrary specified five-set, calculate the coefficients of 2E with five labels as follows:

* Enumerate the 15 unoriented four-cycles, each with its cyclic reading sign.
* Enumerate the ten unordered triples, with a fixed cyclic reading.
* Whenever the mask intersection has odd cardinality, add minus the cycle coefficient on its original mask and on the three masks obtained by symmetric difference with the three two-edge subsets of that triangle (multiplying by their reading signs).
* Add 4(m−4) times the cycle monomials, to cancel the degree-four constant term. At m=5 this is 4Z.

The resulting mask ledger has 60 four-edge monomials of coefficient absolute value 2 and 60 six-edge monomials of absolute value 1. Hence energy of 2E on the five-set is 60+4·60=300. All coefficients on any larger board are just the same local ledger indexed by the five-site support, so Walsh orthogonality proves the exact identity

    ||E||₂² = 75 binom(m,5).

The following integer replay is also checked at m=6,7,8, with energies of 2E respectively 1800,6300,16800; at m=4 the residual is zero.

```python
from itertools import combinations
from collections import Counter
def check(n):
    edges={ij:1<<k for k,ij in enumerate(combinations(range(n),2))}
    def mono(arcs):
        v=0;s=1
        for i,j in arcs:
            if i>j:i,j=j,i;s=-s
            v^=edges[i,j]
        return v,s
    cycles=[]
    for i,j,k,l in combinations(range(n),4):
        for a,b,c in [(j,k,l),(j,l,k),(k,j,l)]:
            cycles.append(mono([(i,a),(a,b),(b,c),(c,i)]))
    triples=[]
    for i,j,k in combinations(range(n),3):
        arcs=[(i,j),(j,k),(k,i)]
        triples.append((mono(arcs)[0],[mono(sub) for sub in combinations(arcs,2)]))
    R=Counter()
    for C,s in cycles:
        for D,sub in triples:
            if (C&D).bit_count()%2:
                R[C]-=s
                for E,t in sub:R[C^E]-=s*t
        R[C]+=4*(n-4)*s
    hist=Counter((u.bit_count(),abs(c)) for u,c in R.items() if c)
    return hist,sum(c*c for c in R.values())
assert check(5)==(Counter({(4,2):60,(6,1):60}),300)
from math import comb
for n in range(5,9):
    assert check(n)[1]==300*comb(n,5)
```

Taking conditional expectation in the generator equation and using conditional contraction, for every m≥5,

    ||E[Z | S_named]||₂² ≤ 75 binom(m,5)/(4(m−4)²),
    ||E[Z | S_named]||₂² / Var(Z) ≤ 5/[4(m−4)].

The same bound applies to any further coarsening including S. In particular the cycle's variance is asymptotically entirely unexplained even by all named scores.

## 3. Exact two-mark information loss after the score deck

Retain the same decorated Proth mark model as the previous note. Every singleton likelihood is exactly score-deck-measurable because it is a sum of binomial functions of the outdegrees. For two fixed marks x<y, the forced slot graph has two star centers; the common earlier leaves give binom(x,2) four-cycles with product +1 (two arcs towards and two away from the centers along a cyclic reading).

The only invariant Walsh support on at most four sites not already score-deck measurable is the signed four-cycle. For one to three edges the stars are observed by the deck; a disconnected isolated edge, odd path or triangle cancels by a sign-reversing relabeling. With four edges on four sites the paw cancels by swapping its two nonattachment triangle vertices; the other possibility is the cycle. Five and six edges on four sites cancel by swapping adjacent twins in the diamond or complete graph. Thus the likelihood for this fixed two-mark pattern has decomposition into a score-measurable constant and stars, plus

    [binom(x,2)/(3 binom(m,4))] Z

and a residual whose squared norm is O_{x,y}(m^-5), by the two-embedding overlap bound for five shared vertices. (The coefficient follows from E[Z|M]=binom(x,2).) The finite variance bound just proved gives, after projection onto the score deck, residual squared norm asymptotic to 8 binom(x,2)^2/m^4 whenever binom(x,2)>0; if it is zero the residual has smaller order. Cross terms with the five-site remainder are O(m^-4.5) by Cauchy.

For fixed x,y the full likelihood minus one has L³ norm O_{x,y}(m^-3/2) by bounded-degree hypercontractivity, as does its conditional projection. Taylor about one on the full and projected likelihoods shows that the conditional divergence in nats is half the residual squared norm plus O_{x,y}(m^-4.5). Thus it is

    4 binom(x,2)^2/m^4 + o_{x,y}(m^-4).

No uniform lower bound on the two-mark likelihood is needed for this fixed-pattern Taylor argument.

## 4. Uniform averaging and mixture subtraction

The previous note's bounded-k overlap and conditional-KL clipping apply here with the complete score deck. Every singleton has zero loss. For k≤6 marks on t≤m^0.1 sites, the residual supported by ≥4 vertices has squared norm O_k(t^8/m^4); low conditional density is controlled by the same wedge fourth moment and residual variance. The resulting conditional divergence is O_k(poly(t)/m^4). Patterns with k≥7 or larger slots cost o(m^-6) in expected forced edges, by their independent geometric mark weights. Patterns with 3≤k≤6 contribute O(m^-7). The two-mark bound has summable polynomial-geometric domination, so dominated convergence gives

    mean conditional divergence in nats
       ~ (4/m^6) Σ_{x<y} 2^(-x-y) binom(x,2)^2
       = (4/m^6) Σ_x 4^(-x) binom(x,2)^2
       = 176/(81m^6).

Here binom(x,2)^2=6 binom(x,4)+6 binom(x,3)+binom(x,2), and each geometric sum is z^j/(1−z)^(j+1) at z=1/4, giving 44/81. The mixture's residual norm is O(m^-4) by Minkowski: singleton components now vanish exactly, the first nontrivial weight is O(m^-2) and individual norms O(poly(t)/m²). Its conditional KL is O(m^-8) because the no-mark likelihood component bounds the projected mixture below, with omitted rare patterns controlled by joint convexity and forced-edge entropy. Subtract the mixture conditional divergence (as in the earlier note) and convert nats to bits. The result is

    I(M; T | sorted scores) ~ 176/(81 ln(2) m^6).

The same leading coefficient holds conditioning on named scores in a relabel-invariant labeled model. The bound shows this is a real hidden four-cycle observable, rather than an unknown conditional projection. Adding Z to the score deck makes every invariant support on ≤4 sites measurable; the same overlap argument drops the remaining information to O(m^-7), as independently noted by Parmenides.

Scope: all statements concern the induced unlabeled law of the decorated tournament model. They give no general reconstruction of a tournament from statistics, and no Chan–Pak, P5, or square-product solution.
