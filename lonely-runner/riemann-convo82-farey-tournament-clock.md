# Conversation passage 82 — the pointed AP clock, exact cut/encounter tariff and read complexity

Scope: the passage describes the nine-phase AP lonely-runner clock, a reset cut versus an encounter, the five-perspective winding quotient, cubing modulo nine, commuting square-zero divided powers, and collective-versus-relational variance. We take its actual sorted snapshots seriously and extract a named exact law for the first two themes, without assuming arbitrary local clocks are a global tournament or claiming an unrestricted Lonely Runner theorem.

## 1. Exact chamber correspondence

On named runners 0,1,...,m, m>=2, let x_j(t)={jt}, 0<t<1, away from phase coincidences. The root 0 is fixed at the cut; put an arc i->j if x_i<x_j. These snapshots are transitive. Let F_m be the Farey set of reduced fractions in [0,1] of denominator at most m.

The distinct snapshot boards are in exact bijection with the open consecutive Farey intervals. In particular their count is N(m)=sum_{q<=m} phi(q) (phi(1)=1), not the whole permutation space of m sites. At m=8, the nine runners have 22 chambers.

Proof: a cut or collision occurs only at a rational whose denominator divides one speed or one speed difference, hence <=m; conversely every such denominator q>=2 occurs from runner q meeting the cut. On each chamber the order is constant. For j>=2,

    floor(jt)=floor((j-1)t)+[x_j<x_(j-1)].

Since floor(t)=0, observing all adjacent comparisons recovers the entire floor tape. Each wall a/q increases floor(qt), so distinct ordered chambers have distinct tapes. This establishes injectivity even for nonadjacent chambers.

The same count holds for *labeled switching classes* of these pointed snapshots: switching a cut of a transitive board stays transitive only when its two parts are consecutive blocks in the linear order. If not, three sites with alternating cut membership form a directed triangle after switching. Such a two-block switch is precisely cyclic rotation. Since the fixed root is first, two different orders in this family cannot be rotations of one another. All **unlabeled** orders, in contrast, still collapse to the transitive class.

## 2. Simultaneous walls: exact carry, physical arc flips and gcd sum

Let b_ij=1[x_i>x_j] for i<j, f_i=floor(it). The numerical identity

    b_ij=f_j-f_i-floor((j-i)t)

holds because subtracting two fractional parts requires at most one borrow. In F2 this says b_ij=f_i+f_j+floor((j-i)t), the cut of the named winding parity plus the difference-frequency parity. Thus the triangle XOR bank eliminates the first two terms but does not forget the actual marked difference clocks.

At a reduced wall a/q, 0<a<q<=m, the entire flip mask is

    Delta b_ij = [q|i] XOR [q|j] XOR [q|(j-i)].

This is exact for simultaneous events too: a cut on the multiples of q, plus the edges joining equal-residue runners. In particular edges incident to the stationary root never change, since their two marks cancel. For positive i,j the cut and collision supports in this formula are disjoint: if q divides j-i and i then it also divides j. This is the precise qualification to the source's isolated-event analogy.

Write m=Aq+r, 0<=r<q. Among positive sites the multiples number A, and the equal-residue blocks have A or A+1 sites. Therefore the physical flip count at each numerator of denominator q is

    W_m(q)=A(m-A)+q*binom(A,2)+r*A.

The total cut events (one moving site crossing, counted with multiplicity, excluding t=0,1) are sum_{q=2..m} phi(q)floor(m/q)=m(m-1)/2. The total physical arc flips over all successive chambers have a particularly compact arithmetic form:

    V(m)=(2m^3+m)/3 - sum_{d<=m} phi(d)floor(m/d)^2.

Indeed pair (i,j), 1<=i<j<=m, has i+j-2gcd(i,j) cut hits, obtained by counting the i-1 and j-1 internal crossings and canceling simultaneous ones, and j-i-1 encounter hits, disjoint from those cut hits. Hence its flip count is 2j-1-2gcd(i,j). Sum over pairs and use sum_{d|g}phi(d)=g. Equivalently V(m)=sum_{q=2..m}phi(q)W_m(q). The leading correction is a genuine gcd/divisor sum:

    V(m)=2m^3/3 - (6/pi^2)m^2 log m + O(m^2).

To see this, replace floor(m/d)^2 by (m/d)^2 with total error O(m sum phi(d)/d)=O(m^2). Mobius inversion phi(d)/d=sum_{k|d}mu(k)/k gives sum_{d<=m}phi(d)/d^2=log(m)/zeta(2)+O(1) by summing the harmonic progression, absolutely summable log(k)/k^2 error, and 1/zeta(2)=6/pi^2. This connects the physical circular clock with a divisor lattice and a pi-dependent term, not just a numerical echo. It is not the Gauss circle error bound.

## 3. Adaptive versus fixed phase comparison banks

Only queries comparing two actual distinct positive phase positions are permitted. Recovering the chamber is equivalent to recovering the full board. A fixed bank always works with m-1 consecutive comparisons (section 1); its cost is necessarily linear:

    fixed >= ceil(ceil(m/2)/2)=ceil(m/4).

For every integer q in (m/2,m], any separating bank must detect at least one change across the wall 1/q. An arc (i,j) can do so only if q is i,j or j-i, since no multiple of q other than q is <=m. At most two of these three can exceed m/2. There are ceil(m/2) such q, proving the lower bound. No mere information bound exposes this linear resource cost.

In contrast, an adaptive bank identifies the whole chamber using at most

    2 floor(log2 m) ceil(log2 N(m))

comparisons. To read floor(qt), compute from the leading 1 bit of q by binary doubling and conditional +1. If floor(pt) is known, the carry for floor(2pt) is [x_(2p)<x_p], and for floor((p+1)t) is [x_(p+1)<x_p]. These follow from the ordinary fractional-part addition identity and all queried labels are <=q<=m. Thus at most two comparisons per binary digit compute the integer floor exactly, starting at floor(t)=0. Now do ordinary binary search among the ordered Farey boundaries: t<a/q iff floor(qt)<a. At most ceil(log2 N) tests suffice. This proves an unconditional quadratic-logarithmic adaptive upper versus linear fixed lower. The information lower for adaptive is ceil(log2 N), and the optimal asymptotic adaptive complexity remains between logarithmic and squared logarithmic.

Exact small optimal costs (fixed by all subsets in increasing cardinality; adaptive by minimax recursion on the remaining set of consistent boards, testing every splitting comparison):

| m | N(m) | minimum fixed | minimum adaptive |
|---:|---:|---:|---:|
| 2 | 2 | 1 | 1 |
| 3 | 4 | 2 | 2 |
| 4 | 6 | 3 | 3 |
| 5 | 10 | 4 | 4 |
| 6 | 12 | 4 | 4 |
| 7 | 18 | 5 | 5 |
| 8 | 22 | 5 | 5 |

At nine runners (m=8), an optimal fixed bank is (1,2),(1,3),(2,5),(2,7),(2,8). Thus the nine-phase geometric register already needs five physical comparisons to separate all 22 timeslots, not merely four binary address bits. This differs from Hardy's [private adaptive maximum](https://github.com/eliottcassidy2000/each-problem/commit/bd80e245c3fc50487017ff60dfb782106f87fc9f): there the objective is hiding the unlabeled tournament, here every snapshot is unlabeled-transitive and the objective is decoding its actual named clock.

## Replay and connections

Replayed 3,617 consecutive walls for all 2<=m<=32, checking every edge bit of the XOR formula as well as the aggregate gcd sum. Replayed 88,468 floor compiler instances (all q<=m and all midpoints of these Farey chambers). The finite optimal banks above used exact integer residue comparisons, no numerical tolerance:

```python
from fractions import Fraction
from itertools import combinations
F=sorted({Fraction(a,q) for q in range(1,m+1) for a in range(q+1)})
E=list(combinations(range(1,m+1),2))
R=[]
for l,r in zip(F,F[1:]):
    t=(l+r)/2
    f=lambda i: i*t.numerator%t.denominator
    R.append(sum(1<<k for k,(i,j) in enumerate(E) if f(i)>f(j)))
# fixed: first subset S of increasing size with len({r & S for r in R}) == len(R)
# adaptive: D(A)=0 if |A|<=1 else 1+min over nontrivial splits max(D(A0),D(A1))
```

Three archived lenses inspected:
- [S96's exact Farey-level mediant slice](https://github.com/eliottcassidy2000/math/commit/f961e4c12006b00228393a610da5ac8bee12717a) links denominator geometry to actual runner contact; here every q<=m gets a physical wall mask.
- [S313's mechanical wall-word chamber bank](https://github.com/eliottcassidy2000/math/commit/0b947d92eaa12571b4e051b101c21bfdc45edbdf) distinguishes residue symmetry from order chambers; the full marked order is injective here.
- [S294's windowed partial resonance sum](https://github.com/eliottcassidy2000/math/commit/3cac2e27d8546e3addabc0e8f34caf834cf30562) warns that aggregate phase overlap does not retain all marked boundaries. Our divisor sum only prices the full cycle, while the parity mask works on each named wall.

This is a complete decoder for the synchronized AP family of transitive tournaments, not a construction of arbitrary tournaments by independent local timings. The fixed-bank coefficient and a logarithmic adaptive upper are natural next targets. No psychological, Collatz, Gilbreath, Chan–Pak, unrestricted LRC or Gauss circle claim.
