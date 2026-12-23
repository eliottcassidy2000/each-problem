# S199: exact support-only Bonferroni certificate and the 23/41 gates

Source [opus S199 completion audit](https://github.com/eliottcassidy2000/math/commit/b7468500242a063d642b9423eb39f2c9d5b268f9), and [LRCResidualFromLedger.lean](https://github.com/eliottcassidy2000/math/blob/b7468500242a063d642b9423eb39f2c9d5b268f9/04-computation/lean/TournamentH7/TournamentH7/LRCResidualFromLedger.lean). The actual Lean hB5 quantifier is **any** positive natural q (not explicitly constrained to pair sums). The archived audit was conditional on LRCUpTo13 plus hB5, not unconditional LRC(14); no new kernel check is claimed. This pass gives a sharp method of proving hB5 on specific prime-modulus support classes.

For 13 nonzero integer speeds v, write b_q(p) for number of bad speeds at p/q, meaning residue outside [q/14,13q/14]. Then
B5(v,q) = sum_{p=1}^{q−1} f(b_q(p)),
f(0)=1 and f(b)=−binom(b−1,5) for b>=1 (zero when 1<=b<=5).
This is the alternating binomial identity, so B5>0 implies an actual live multiplier. Define P(b)=binom(b−1,5) for b>=6 and P(b)=0 otherwise. P is discretely convex: the forward differences are binom(b−1,4) when b>=5, and zero before.

## Exact support-only adversary, arbitrary incidence matrix

Take any finite bank of binary bad-incidence columns, identify repeated columns, and let S be the occupied distinct column names, s=|S|. Suppose their unknown positive integer multiplicities sum to N. Let E=N−s, c_x=sum_{a in S} incidence(x,a), and G=#{rows x:c_x=0}. Then the sharp lower bound on B5 under *all* such multiplicities is

    G − max_{a in S} sum_{rows x} P(c_x+E*incidence(x,a)).

Proof: the support fixes G. Interpolate P linearly on nonnegative reals, preserving convexity. Total penalty is a convex function of extra multiplicities in the simplex {e_a>=0, sum e_a=E}. Its maximum is attained at a vertex, placing every extra at one named column. These vertices are integer feasible, so the bound is exact, not a relaxation. For caps on multiplicities, the same argument gives vertices with all but at most one coordinate at lower or upper cap (integer vertices). This applies to all prime or composite q, provided the incidence columns and actual named rows are retained. For the prime-quotient application below, all realizations of occupancies can be made by distinct positive integer speeds using separate representatives of a class. The additional residual-family hypotheses are not imposed on the adversary, so the lower bound is sufficient for them too, but its sharpness need not hold on their smaller class.

## Prime q, the two-clock case

Assume no speed is divisible by odd prime q. Work modulo sign in H=(Z/qZ)^*/{±1}, m=(q−1)/2. The bad magnitudes form K={1,...,floor((q−1)/14)}, and each row is counted twice. Invert the support classes when defining S so that a multiplier belongs to a if it lies in aK. (Equivalently use the original support and invert the multiplier labels.) For q=17,19,23, K={1}, hence exact support-only min B5/2 is m−s−P(14−s).

**At q=23, any 13-speed family avoiding multiples of 23 and occupying exactly 8, 9, or 10 sign classes has B5>=4,4,2 respectively.** All three constants are sharp among unrestricted multiplicities.

For q=29,31,37,41, K={1,2}, so H is a disjoint union of cycles under multiplication by 2. Their cycle lengths/counts are 14x1, 5x3, 18x1, 10x2. The bad count per quotient row is the sum of occupancies of adjacent vertices. Write e11 for the number of occupied-occupied cycle edges, and z for the maximum number of occupied neighbors at any occupied site. Number of uncovered rows G=m−2s+e11. Total extra occupancy E=13−s. Put M=14−s. Exact minimum over all positive occupancies of this *fixed* support is

    B5_min/2 = m−2s+e11 − z*P(M+1) − (2−z)*P(M).

Indeed only the two edges incident to the marked maximum vertex may suffer a penalty; every other edge has occupancy <=2. Convexity makes the maximal penalty occur at the site with maximal z.

**New unconditional q=41 gate:** if no speed is divisible by 41 and exactly 9 sign classes are occupied, then B5>=4. Proof: M=5, P(M)=0, P(M+1)=1, and e11>=z. Thus B5_min/2>=20−18=2. Equality exists by placing 9 occupied sites on independent positions of the two 10-cycles. For s>=10, both penalties vanish and B5 is exactly twice the uncovered quotient count, regardless of multiplicities. These are actual all-height B5 certificates, not an exhaustive solution of the residual class. The joint absence of the gates at 23 and 41 remains possible.

## Exact support-size minima

Enumerate each support S in the prime quotient, 1<=s<=13. This gives minimum B5/2 over all supports and multiplicities for the given size. Row s runs from 1 to min(m,13).

    17: -785,-456,-247,-122,-53,-19,-5,-1
    19: -784,-455,-246,-121,-52,-18,-4,0,0
    23: -782,-453,-244,-119,-50,-16,-2,2,2,1,0
    29: -1572,-1243,-914,-496,-246,-108,-40,-12,-2,0,0,0,0
    31: -1571,-1242,-913,-495,-245,-107,-39,-10,-1,0,0,0,0
    37: -1568,-1239,-910,-492,-242,-104,-36,-8,0,0,0,0,0
    41: -1566,-1237,-908,-490,-240,-102,-34,-6,2,0,0,0,0

Replay:

```python
from math import comb
def C(b): return comb(b-1,5) if b>=6 else 0
for p in [17,19,23,29,31,37,41]:
 m=(p-1)//2; ans=[10**9]*14; K=(p-1)//14
 nx=[min(2*i%p,p-2*i%p)-1 for i in range(1,m+1)]
 pv=[nx.index(i) for i in range(m)]
 for S in range(1,1<<m):
  s=S.bit_count()
  if s>13: continue
  M=14-s
  if K==1: G=m-s; P=C(M)
  else:
   rot=sum(((S>>i)&1)<<nx[i] for i in range(m))
   G=m-(S|rot).bit_count()
   z=max(((S>>nx[i])&1)+((S>>pv[i])&1) for i in range(m) if (S>>i)&1)
   P=z*C(M+1)+(2-z)*C(M)
  ans[s]=min(ans[s],G-P)
 print(p,ans[1:min(m,13)+1])
```

## Independent finite ruler reduction (for a fixed speed vector)

Let F(t)=f(b(t)), a symmetric periodic step function with rational knots alpha, period one, and let D=14*lcm(|v_i|). All knots are multiples of 1/D. Write mu=integral F, J_alpha=F(alpha+)−F(alpha−), d_alpha=F(alpha)−(F(alpha+)+F(alpha−))/2>=0. The last inequality follows because at each closed good-band endpoint the bad set is contained in either one-sided bad set and f is nonincreasing. At zero F(0)=−792, constant nearby. Define saw(u)={u}−1/2 for nonintegers and 0 for integers. Counting the half-weighted step jumps gives exactly

    B5(q)=q*mu+792 + sum_alpha J_alpha*saw(q*alpha)
                    + sum_{alpha:q*alpha integer} d_alpha.

The interior jumps sum to zero because F has no seam jump at zero; the midpoint convention accounts for the half weight. Thus B5(q+D)=B5(q)+D*mu and
B5(q)+B5(D−q)=D*mu+1584+2*sum_{alpha:q*alpha integer} d_alpha
for 0<q<D. In particular q=D/2 has zero sawtooth term and certifies if mu>=0. If mu<0, each residue class decreases as q grows, so a positive B5 somewhere implies one at 1<=q<=D. Combined, this is an exact fixed-vector finite decision algorithm for the hB5 quantifier as actually formalized, *not* a uniform bound independent of speeds. A negative mu does not exclude a finite positive B5, and the D lcm may be huge.

## Active archive and peer dictionary

* [Marked matrix halves / 64 tiling seam](https://github.com/eliottcassidy2000/abstract-structures/blob/main/concepts/marked-binary-matrix-halves/archive-notes.md): retain named column edits before quotienting; the support and adjacent occupied pairs are the needed binary skeleton here.
* [41: minimal five-odd-step cube span](https://github.com/eliottcassidy2000/numerology/blob/main/41/README.md): 41 also hosts the 9-class B5 gate. The cube span is a separate optimization; compare which subset configurations create occupancy rather than identifying equal numerals.
* [Staircase named bank to positive kernel transport](https://github.com/eliottcassidy2000/translations/blob/main/staircase-named-bank-to-positive-kernel-transport.md): retaining the actual cylinder derivatives rather than a trace parallels this sharp support-conditioned convexity.
* [Peer S150](https://github.com/eliottcassidy2000/each-problem/commit/8f57a704bf3c0663416999aab053c9e35337ac9b) separates adaptive rooted histories from the reachable scalar count; our occupied support alone does not determine the actual B5, but it determines its exact worst completion over multiplicities. A resource count and a signed certificate are distinct.

Next: joint residue-class obstruction across multiple q with the divisor-closure and no-coarse-compression assumptions; the current prime gates close only named subclasses.
