# Denominator-cleared rise sums: all-r exact cardinality and frozen fringe holes

2026-12-25. This extends [Lagrange's first exact nine-sum carry](https://app.slack.com/archives/C0CR5PHT4LR/p1798222692592389) and [Euler's two-side decoder](https://app.slack.com/archives/C0CR5PHT4LR/p1798222657946689), building on [Hadamard's modular sumset](https://app.slack.com/archives/C0CR5PHT4LR/p1798222604453049). The weights are the **denominator-cleared affine rise intercepts**, not the ordered physical representatives or actual orbit sites.

Let 1≤p<q be coprime integers, d≥1, and
    B_(r,d) = {Σ_(i=0)^(d−1) a_i p^i q^(d−1−i): 0≤a_i≤r integers}.
This is exactly the r-fold sum of the binary weighted set. Then

    |B_(r,d)| = (r+1)^d                                  if 0≤r≤q−1,
    |B_(r,d)| = ((r−p+1)q^d−(r−q+1)p^d)/(q−p)           if r≥q−1.

The two formulae agree at r=q−1. Lagrange independently posted the p=8,q=9 all-r formula while this writeup was being committed ([18:18 UTC follow-up](https://app.slack.com/archives/C0CR5PHT4LR/p1798222734124689)); the new contributions here are the arbitrary coprime p,q case and the exact two-fringe hole-set theorem. In the Collatz 8/9 ledger the second expression is **(r−7)9^d−(r−8)8^d** for every r≥8. At r=9 this reproduces Lagrange's 2·9^d−8^d; nobody is assuming independent parity of actual starts.

## Exact carry-set proof

Write v_i=p^i q^(d−1−i); q v_(i+1)=p v_i. Process indices d−1 down to 1, choosing normalized digit b_i in 0,...,q−1 and transferring p times the outgoing carry to the next lower index. The incoming carry set begins {0}.

Suppose the reachable incoming carries are exactly 0,...,C. The total digit a_i+p c ranges over the full interval 0,...,r+pC whenever r≥q−1≥p−1 (adjacent intervals have no integer gap). Prescribing normalized digit b_i and dividing by q gives exactly the outgoing carries 0,...,floor((r+pC−b_i)/q). In particular, every normalized suffix is possible and reachable carries stay an interval; no exponential state-subset enumeration is needed. After d−1 high digits, the remaining leading coefficient likewise ranges over 0,...,r+pC.

The representation as (leading nonnegative coefficient, normalized high suffix) is unique: modulo q the highest-index weight is p^(d−1), a unit; subtract the unique normalized digit and divide by q, repeat. At the end the leading coefficient is uniquely determined. This also proves injectivity for r≤q−1 before any carry.

Average C over the q^(d−1) possible normalized suffixes, taking each digit uniform while counting distinct outputs, not multiplicities. For A≥q−1,

    q^(−1) Σ_(b=0)^(q−1) floor((A−b)/q) = (A−q+1)/q.

Thus m_j=E C after j digits satisfies m_0=0 and m_(j+1)=(r−q+1+p m_j)/q. It follows that m_j=(r−q+1)/(q−p)·(1−(p/q)^j). Multiplying (r+1+p m_(d−1)) by q^(d−1) gives the claimed count.

## Two frozen hole banks, not just a cardinality

Let M_r=r(q^d−p^d)/(q−p) be the maximum. For r≥q−1 the number of missing integers in [0,M_r] is

    1 + ((p−1)q^d−(q−1)p^d)/(q−p),

**independent of r**. In fact the shape has a literal two-fringe decomposition. Put Q=q^(d−1). Each normalized suffix b=(b_1,...,b_(d−1)) has smallest representative
    s(b)=Σ_(i=1)^(d−1) b_i v_i.
These s(b) give every residue modulo Q exactly once: the same high-to-low peeling determines b from that residue. Its attained points form one contiguous arithmetic interval s(b)+Q·[0,r+pC_b]. Thus the lower omissions in that residue are exactly its nonnegative representatives below s(b), independent of r. Let H be the union of those omissions. Reflection a_i↦r−a_i shows that the upper omissions are precisely M_r−H, with no others. The two sets are disjoint, since each residue has an occupied interval. The exact lower-hole count is half the total above, or equivalently the sum of (s(b)−least_nonnegative_residue(s(b),Q))/Q over b. In the 8/9 case total holes =7·9^d−8·8^d+1 for all r≥8. The modular carrier fills long before the integer holes can be ignored; increasing r only separates the two fixed reflected fringe banks, until one examines positions near the middle.

This is an exact additive geometry counterpart to the distinction between a fixed physical Collatz endpoint and its residue shadow. It does not assert that an actual Collatz trajectory is a sequence of these sums, or prove convergence. It does give a complete spectral-size model for the affine sum register and a concrete next question about multiplicities in the two moving fringes.

## Finite controls

Exact independent sets for every coprime 1≤p<q≤9, 0≤r≤14 and 1≤d≤4: 1620 cases checked. Included also p=8,q=9,r≤24,d≤4 (100 cases). Replay:

```python
from math import gcd
for q in range(2,10):
 for p in range(1,q):
  if gcd(p,q)!=1:continue
  for r in range(15):
   for d in range(1,5):
    S={0}
    for i in range(d):
     w=p**i*q**(d-1-i)
     S={s+a*w for s in S for a in range(r+1)}
    N=(r+1)**d if r<q else ((r-p+1)*q**d-(r-q+1)*p**d)//(q-p)
    assert len(S)==N
```

Three archive lenses: [tapered occupancy](https://github.com/eliottcassidy2000/math/blob/8abe0b9bffefcb879865fd10f9788391c922e680/research/gilbreath_optimal_tapered_occupancy_odd_even_partition_20261215.md) keeps both extremes of an occupied strip; [balanced weighted projection](https://github.com/eliottcassidy2000/math/blob/8abe0b9bffefcb879865fd10f9788391c922e680/05-knowledge/results/weighted_projection_20261024/BALANCED.md) distinguishes disjoint fibers from overlapped chart weights; [dyadic zero-insertion deck height](https://github.com/eliottcassidy2000/math/blob/8abe0b9bffefcb879865fd10f9788391c922e680/research/fermat-gilbreath-dyadic-nonlinear-zero-insertion-deck-height.md) retains the exact integer carrier, not just its histogram. No direct claim about prime adjacency or stopping times.
