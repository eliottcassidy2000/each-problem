# Nonuniform circular chord dominance: exact exceptional clusters and Dirichlet law

Conversation passage 6, lines 1577–1643 (SHA256 aa526b1a026bbb96bef0b6962d2992d421b53d86303fb2933a696942990daab9). Mathematical extract only. The passage defines polarity-filtered chord interactions at variable angular increments and gives a sufficient half-circle condition for the third-position interaction to dominate the first. We remove that sufficient restriction and classify the exact failures. These are statements about a mathematical circle model, not evidence for psychological or developmental hypotheses.

## 1. Exact comparison

Let n>=7 strictly positive circular gaps x_i have sum T=2π, with cyclic indices. For odd r define J_(i,r)=2 sin[(x_i+...+x_(i+r−1))/2] for 1<=r<n; the even interactions in the source model vanish by its assumed polarity filter. The sine is nonnegative here. For r=3 let y=x_(i+1)+x_(i+2)>0. The difference is

    J_(i,3)−J_(i,1)=4 sin(y/4) cos((2x_i+y)/4).

Because 0<2x_i+y<2T and y>0, this difference is positive precisely when

    x_i < sum of all gaps outside {i,i+1,i+2}.

Equality has the analogous criterion, and we count equality as a failure of strict dominance. The original half-circle condition is sufficient but not necessary. The same derivation for any odd r≥3, r<n, replaces the triple by the r consecutive gaps. In particular there is a sharp location-sensitive comparison, not a uniform spacing assumption.

## 2. All failures fit into a three-site interval

If i and j both fail, but neither lies in the other's forward triple, then failure at i gives x_i≥x_j plus a positive sum, and failure at j gives x_j≥x_i plus a positive sum. Impossible. Hence distinct failure indices must be separated in cyclic distance by at most two. For n≥7 any such pairwise clique lies in three consecutive sites: after rotating one marked site to zero, others are in {-2,-1,1,2}; if both negative and positive occur their direct distances sum to at most two (the complementary distances are at least three), forcing exactly −1,+1. Otherwise all marks lie within two steps on one side.

Thus at least n−3 positions have strict third-position dominance for *every* positive spacing vector. This bound is sharp. For example take x_3,...,x_(n−1)=ε>0, x_0=(n−3)ε, x_1=(2n−7)ε, x_2=(4n−15)ε. Then the three consecutive weak failure inequalities hold with equality: these are the exact outside sums for starts 0,1,2. Increase x_2 and then, if desired, make x_0,x_1 successively slightly above their thresholds, maintaining the strict inequalities. More directly choose x_0=(n−2)ε, x_1=(2n−5)ε, x_2=(4n−11)ε, which all strictly exceed their exterior sums. Normalize all gaps to sum T; common rescaling preserves the inequalities. No fourth failure is possible by the clique argument.

## 3. Complete discrete law; then continuous spacings

Work first with positive integer gap units, sum M≥n, choosing uniformly among the binom(M−1,n−1) labeled compositions. Angular scale T/M cancels from the comparison. For any start i the count A of failure vectors is the coefficient of z^M in

    z^[2(n−3)+2] / [(1−z)^3 (1−z²)^(n−3)].

Indeed rotate i to 0, replace x_0 by the sum of the n−3 exterior gaps plus slack s_0≥0; total M is twice the exterior sum plus x_1+x_2+s_0. All original independent gaps remain positive, all slacks nonnegative.

Only cyclic distances one and two can give a pair of failures. For sites 0,1 denote by R the sum of x_4,...,x_(n−1). Then x_0=x_3+R+s_0, x_1=x_0+R+s_1, with free x_2. Total M=3x_3+4R+2s_0+s_1+x_2. Their count B is

    [z^M] z^[4(n−4)+4] / [(1−z³)(1−z⁴)^(n−4)(1−z²)(1−z)^2].

For sites 0,2 let R=sum_{i>=5}x_i. Then x_0=x_3+x_4+R+s_0, x_2=x_0+x_1+R+s_2. Their count C is

    [z^M] z^[4(n−5)+8] / [(1−z³)^2(1−z⁴)^(n−5)(1−z²)^2(1−z)].

For failures 0,1,2 use x_0=x_3+x_4+R+s_0, x_1=x_0+x_4+R+s_1, x_2=x_0+x_1+R+s_2. The total is 5x_3+7x_4+8R+4s_0+2s_1+s_2, giving triple count D:

    [z^M] z^[8(n−5)+12] / [(1−z^5)(1−z^7)(1−z^8)^(n−5)(1−z⁴)(1−z²)(1−z)].

Each substitution is bijective; zero slack includes ties. Strict failures replace the corresponding slack's factor by z^weight/(1−z^weight).

Let g_j count compositions with exactly j weak failures. There are n singleton positions, n pairs of cyclic distance one, n pairs of distance two and n possible triples. By the already proved cluster result, all g_j for j>3 vanish. The binomial moment identities give the entire histogram:

    g_3 = nD,
    g_2 = n(B+C)−3g_3,
    g_1 = nA−2g_2−3g_3,
    g_0 = binom(M−1,n−1)−g_1−g_2−g_3.

This is an exact finite Ferrers/composition recurrence, not a random sampling guess. In the integer model strict versus weak depends on the ties, so keep the slack.

As M grows at fixed n, the uniform composition divided by M converges to the uniform simplex (Dirichlet(1,...,1)). Each denominator is a product of n factors 1−z^w with at least one weight 1. The leading coefficient asymptotic is M^(n−1)/((n−1)! product w); other poles have lower order. Divide by the total composition count. The individual singleton, adjacent-pair, distance-two-pair and consecutive-triple probabilities are therefore

    p_A=2^(−(n−3)),
    p_B=1/[6·4^(n−4)],
    p_C=1/[36·4^(n−5)],
    p_D=1/[280·8^(n−5)].

Taking limits in the exact moments gives the complete continuous probability law P_j by replacing A,B,C,D with p_A,p_B,p_C,p_D and total by 1. For n=8 this yields

| Number of failures | Probability |
|---|---:|
| 0 | 122351/161280 |
| 1 | 37547/161280 |
| 2 | 1373/161280 |
| 3 | 1/17920 |

In particular the probability of strict dominance at every site is about 75.86% under this *specified* uniform-simplex ensemble, despite no half-circle assumption. The mean number of failures is n·2^(−(n−3)); at n=8 it is 1/4. As n→∞, the rare-failure probability is asymptotic to n·2^(−(n−3)), since pair corrections are exponentially smaller. These probabilities must not be applied to an empirical distribution of spacings without checking its law.

## 4. Cross-archive connections

- [Multi-hub chronology with Dirichlet spacings](https://github.com/eliottcassidy2000/abstract-structures/commit/005c63462214193beba864123a0318b9eeb32b4d) distinguishes uniformly chosen fibers from uniformly chosen orders; our exact probabilities use one stated spacings ensemble and show what its actual consequence is.
- [Eight-site Pascal boundary and Bott backbone](https://github.com/eliottcassidy2000/numerology/commit/a4b8039fb68c2cc751e4a4ea335ac3062f1a7224) marks a different eight-state cycle. Here the odd/even filter is assumed and the three-site failure cluster is proved geometrically; no identification with the Pascal constraint tape.
- [Odd-interval phase-root count](https://github.com/eliottcassidy2000/translations/commit/62d9715a8b9129116e95726c3d24f4dc61faa5b2) isolates an actual critical angle instead of a whole unmarked magnitude; here the cosine factor picks the exact linear boundary.
- Peer [same-type endpoint coincidence proof](https://app.slack.com/archives/C0CR5PHT4LR/p1798484492813349) uses circular interval endpoints before collapsing them into a cost. Our gap equality is a separate phase boundary read, not a claim about rotational repair cost. This circle theorem does not yield a proof of Collatz, Chan–Pak or a psychological proposition.

## 5. Exact replay

The recurrence was checked on every positive composition at n=7,8,9 and n≤M≤21 (613,700 compositions), retaining all ties. The code independently compares all cyclic failures and the coefficient law.

```python
from itertools import combinations
from math import comb
from fractions import Fraction as F
from collections import Counter
def coef(weights,M):
 if M<0:return 0
 a=[0]*(M+1);a[0]=1
 for w in weights:
  for j in range(w,M+1):a[j]+=a[j-w]
 return a[M]
def law(n,M):
 a=coef([1]*3+[2]*(n-3),M-(2*(n-3)+2))
 b=coef([3,2,1,1]+[4]*(n-4),M-(4*(n-4)+4))
 c=coef([3,3,2,2,1]+[4]*(n-5),M-(4*(n-5)+8))
 d=coef([5,7,4,2,1]+[8]*(n-5),M-(8*(n-5)+12))
 g3=n*d;g2=n*(b+c)-3*g3;g1=n*a-2*g2-3*g3;g0=comb(M-1,n-1)-g1-g2-g3
 return [g0,g1,g2,g3]
cnt=0
for n in range(7,10):
 for M in range(n,22):
  hist=Counter()
  for cuts in combinations(range(1,M),n-1):
   v=[b-a for a,b in zip((0,)+cuts,cuts+(M,))]
   k=sum(2*v[i]+v[(i+1)%n]+v[(i+2)%n]>=M for i in range(n))
   hist[k]+=1
   cnt+=1
  assert [hist[i] for i in range(4)]==law(n,M),(n,M,hist,law(n,M))
print(cnt,'exact compositions')
n=8;a=F(1,2**(n-3));b=F(1,6*4**(n-4));c=F(1,36*4**(n-5));d=F(1,280*8**(n-5));p3=n*d;p2=n*(b+c)-3*p3;p1=n*a-2*p2-3*p3;p0=1-p1-p2-p3
print([str(x)for x in [p0,p1,p2,p3]],[float(x) for x in [p0,p1,p2,p3]])

```
