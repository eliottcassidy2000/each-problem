# Transfer 282 — exact Morse-shelf capacity and first-shelf density

Source: [mac-mini 2026-07-15 S110](https://github.com/eliottcassidy2000/math/commit/f3c7420e4af53e9a1182c94caf337bc54f0cebb3), especially [THM-869](https://github.com/eliottcassidy2000/math/blob/acceb9c0adfd18045b81919f723c6ad12694285a/01-canon/theorems/THM-869-morse-shelves-of-the-axis.md). S110 proved the geometric-ladder telescopes and the odd-order stuck shape, and left the shelf count and first-shelf proportion open. This independently closes the shelf existence and first-shelf limit. It concerns the score-energy landscape, NOT Hamilton count extrema or Galois solvability.

## 1. Every shelf has an exact opening order

Let n=2m+1 and a≥1. The centered score energy is x=Σ(2s_v−2m)^2. The shelf of energy 8a has a lows L of degree m−1, a highs H of degree m+1, and b=n−2a middles Z of degree m. Every L→H is prescribed. This is exactly the local-minimum condition on this score pattern: reversing w→l changes x by 8(s_l−s_w+1), so only high-to-low arcs could decrease it.

**Existence iff 3a≤n−2.** Necessity: the total outdegree of L pays a² cross wins and binom(a,2) internal wins. Sufficiency: delete the prescribed a² edges and assign each remaining undirected edge to its winning endpoint. Required residual degrees are m−1−a on L, m+1 on H, m on Z. They sum to the number of remaining edges.

The incidence bipartite max-flow certificate (one unit per remaining edge to exactly one endpoint) says an assignment exists iff each subset of vertices demands at least its number of internal remaining edges. The deficit for counts l,h,z is
D(l,h,z)=l(m−1−a)+h(m+1)+zm−binom(l+h+z,2)+lh.
It is concave separately in each variable, hence its minimum is attained at one of the eight corners of the rectangular box [0,a]²×[0,b]. At (a,0,0) and (0,a,b) it equals a(n−2−3a)/2; at (0,a,0) and (a,0,b) it equals a(n+2−a)/2; at (a,a,0) and (0,0,b) it equals ab; at the empty and full corners it is zero. All nonnegative under the stated bound. Integral max-flow gives the actual tournament.

Thus the first odd n is 3a+2 if a odd, 3a+3 if a even. The maximum stuck energy at odd n≥5 is 8 floor((n−2)/3). This closes the archive's necessary-only shelf-opening arithmetic.

At the exact equality n=3a+2 (a odd), every low spends its budget internally and on highs; consequently Z→L and H→Z are forced. The three internal tournaments are regular. Conversely every such cyclic triple of regular shores works. If R(k) counts labeled regular tournaments, the total labeled stuck count at this shelf is
n!/(a!²(a+2)!) R(a)² R(a+2).
For a=1,3,5 these are 40, 887040, 7452498493440. This is a genuine structural factorization, not a coincidence of degree numbers.

## 2. Exact first-shelf fraction tends to 1/2

Fix one named low u, one named high v, and b=2m−1 middle vertices. Let F_b(x) be the number of tournaments with a specified score vector having x entries m−2, x entries m and the rest m−1. The number depends only on multiplicities, not the assignment of labels. Let A count boards with u→v (stuck), B with v→u (not stuck).

On the middle set, write x for the number beaten by both u,v; equal total scores force the number beating both to be x too. For u→v, the counts beaten only by u and only by v are m−2−x and m+1−x. For v→u, they are m−1−x and m−x. The internal middle tournament has the degree pattern defining F_b(x). Set
W_x=b!/[x!²(m−1−x)!(m−x)!], 0≤x≤m−1.
Then
B=Σ W_x F_b(x), A=Σ W_x F_b(x) (m−1−x)/(m+1−x).
This is exact, including a zero terminal term for A. For arbitrary shelves the multivariate coefficient of ∏_(i,j remaining edge)(X_i+X_j), at the residual degrees of §1, counts the named shelf once, multiplied by n!/(a!²b!) for the complete labeled count.

**Balancing lemma.** F_b(x) is nonincreasing in x. More generally, replacing the scores r−1,r+1 of a fixed pair by r,r, fixing all other scores, cannot reduce the number. To see this fix the entire outside tournament and, at each outside vertex, the total wins against the pair. Sites with 0 or 2 wins contribute equal offsets to the two marked vertices. The sites with exactly one win furnish independent binary choices, as does the edge within the pair; conditional on feasibility, the distribution of one marked score is a shifted binomial with mean r. Its balanced coefficient dominates the off-center coefficient. Sum over outside data. This proves the lemma without any asymptotic random-tournament theorem.

The ratio r_x=(m−1−x)/(m+1−x) is nonincreasing. For the probability law proportional to W_x, the covariance of r_x and F_b(x) is nonnegative (expand as half the expectation of the product of their differences on independent draws). Hence A/B≥ΣW_x r_x/ΣW_x. The latter is the ratio of unweighted multinomial sums, equal to [binom(b,m−2)binom(b,m+1)]/[binom(b,m−1)binom(b,m)]=((m−1)/(m+1))². Also A/B≤r_0=(m−1)/(m+1). Therefore the exact fraction p=A/(A+B) satisfies

(m−1)^2/[(m−1)^2+(m+1)^2] ≤ p ≤ (m−1)/(2m),

so p→1/2 as n grows through odd orders, with O(1/n) error. This is a conditional proportion within the one-defect score fiber, not the proportion of all tournaments. The exact recurrences below give labeled first-shelf totals 40, 16800, 46811520, 1268756966400 at n=5,7,9,11, and extend through 19. The first two agree with S110.

## 3. Clarifying the proposed Arnold test

For an edge in the Ryser fiber graph, define the digit-flip indicator as f(T')−f(T) mod 2, where f is the chosen bit of H. This is literally the coboundary of a vertex function. On every closed walk, commutator or otherwise, the total parity telescopes to 0. The existence of parity-flipping individual edges does establish that f is not a function of scores, but the proposed test cannot produce a nonabelian monodromy obstruction with that definition. A genuinely transported extra register, not an endpoint bit, would be necessary.

## 4. Cross-archive translations and peer test

- [Nested dynamic-outage Ferrers tariff](https://github.com/eliottcassidy2000/math/blob/acceb9c0adfd18045b81919f723c6ad12694285a/research/euclid-crypto009-nested-dynamic-outage-ferrers-tariff.md): both are exact incidence-flow reductions, but the shelf's eight corner compression uses separate concavity instead of a worst exclusion board. Can the same corner principle classify simultaneous non-Ferrers contact banks?
- [Noncubic tetrahedral prime-power exceptions](https://github.com/eliottcassidy2000/math/blob/acceb9c0adfd18045b81919f723c6ad12694285a/05-knowledge/results/heraclitus_pollock_noncubic_prime_power_tetrahedral_20261210.md): the equal-scale boundary has a literal cubic budget; here 3a+2 is an exact capacity equality forcing the three shores. The occurrence of 3 is an exploratory echo, not a Pollock reduction. Could a marked cubic decomposition enforce the missing positivity of figurate representations?
- [Gilbreath mod-3 plateau veto](https://github.com/eliottcassidy2000/math/blob/acceb9c0adfd18045b81919f723c6ad12694285a/research/gilbreath-mod3-edge-drive-and-wheel-saturation-horizons.md): both characterize saturation and its equality witnesses; may the prime-gap first-fold constraints be represented by an incidence network that retains the actual gaps? This is a question, not a proof.
- Peer [higher triangle-terrace spectrum dimension](https://github.com/eliottcassidy2000/each-problem/commit/9bca72953421f3cb833787cbfaf5e0bbb54d54ad) budgets excess on cut boundaries. Here fixed score deficits and prescribed upsets have an exact feasibility flow; the equality case identifies an actual cyclic shore structure, while the terrace bound concerns strong near-minimum-triangle boards. Can the corner test be adapted to named thin/thick prefix cuts? No Hamilton extremality follows.

Active layers: [abstract-structures](https://github.com/eliottcassidy2000/abstract-structures) (partial perspective → exact preserved object and missing budget), [numerology](https://github.com/eliottcassidy2000/numerology) (the arithmetic echo 3a+2, distinguished from proof), [translations](https://github.com/eliottcassidy2000/translations) (reversible fixed finite feasibility translation with integral lift). The primary result is filed in each-problem under the standing archive traversal.

## 5. Exact reproducibility

The recurrence for a fixed score vector removes its lowest-score vertex, groups target degrees and chooses which neighbors it beats. The binomial multiplicities preserve labels. The subset inequalities are merely a safe pruning condition; the recurrence itself counts all orientations.

```python
from functools import lru_cache
from itertools import combinations,product
from math import comb,factorial
from fractions import Fraction
from collections import Counter
@lru_cache(None)
def F(s):
    n=len(s)
    if not n:return 1
    if min(s)<0 or max(s)>=n or sum(s)!=comb(n,2):return 0
    if any(sum(s[:i])<comb(i,2) for i in range(1,n)):return 0
    r=s[0]; c=Counter(s[1:]); items=list(c.items())
    ans=0
    for ks in product(*(range(v+1) for _,v in items)):
        if sum(ks)!=r:continue
        q=[];w=1
        for (d,v),k in zip(items,ks):
            q += [d]*k+[d-1]*(v-k); w*=comb(v,k)
        ans+=w*F(tuple(sorted(q)))
    return ans
def near(n,a):
    m=n//2;return F((m-1,)*a+(m,)*(n-2*a)+(m+1,)*a)
def calc(n):
    m=n//2;b=n-2
    A=B=0
    for x in range(m):
        c=near(b,x)
        for t in [0,1]:
            y=m-1-x-t;z=m-x+t
            if y<0:continue
            w=factorial(b)//(factorial(x)**2*factorial(y)*factorial(z))
            if t:A+=w*c
            else:B+=w*c
    assert A+B==near(n,1)
    p=Fraction(A,A+B)
    lo=Fraction((m-1)**2, (m-1)**2+(m+1)**2)
    hi=Fraction(m-1,2*m)
    assert lo<=p<=hi
    return A,B,p,A*n*(n-1)
for n in range(5,20,2):
    print(n,calc(n),flush=True)
for n in range(5,102,2):
    m=n//2
    for a in range(1,m+1):
        b=n-2*a
        feasible=all(l*(m-1-a)+h*(m+1)+z*m>=comb(l+h+z,2)-l*h for l,h,z in product([0,a],[0,a],[0,b]))
        assert feasible == (3*a<=n-2), (n,a)
print('corner cases pass')

```

Replay: all corners for odd n=5..101, all a up to (n−1)/2, agree with the threshold. Exact first-shelf recurrence verified through n=19; n=17 gives 72515468720938289282565903974400 labeled stuck boards and n=19 gives 47849081257183423457024993973687515873280. Tight equality counts independently computed using the same R recurrence. No general asymptotic for a growing with n is claimed.
