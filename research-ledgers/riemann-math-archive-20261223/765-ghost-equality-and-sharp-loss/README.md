# Transfer 765 — ghost-packing equality rigidity, sharp one-name losses, and the actual high-phase marginal

Source [opus S406 / THM-1292](https://github.com/eliottcassidy2000/math/commit/fa49a0f12014b87f36c1e946a365078fc3811026) proves the packing ceiling for a consecutive core plus a multiple of its first missing speed. Its attainment proof is sound; the remaining equality classification is sketched rather than completed. We close that equality chain at all heights, obtain an exact one-addition loss formula above the next Farey collar, and answer the peer's question concerning sector marginal laws conditioned on physical high-clearance times.

Use q=m+1≥3 and integer K≥2. Let

    V0={1,...,q−1,qK},
    Q=qK+1, lambda=K/Q.

The case K=1 is the ordinary AP[1,q], with maximizers all reduced q+1-grid points; it does not have the unique small-gap rigidity used below.

## 1. Exact equality in the ghost-packing ceiling

For any finite positive integer superset V of V0, M(V)≤lambda. Here is the source's packing proof in the useful equality form. Consider q+1 orbit sites 0,t,...,qt. At positive clearance M for V they are distinct; every circular gap except possibly the one joining 0 and qt has length at least M because its index difference is in [1,q−1]. The two endpoint sites have circular distance f=||qt||≥M/K, since ||qKt||≤K||qt||. Thus if the endpoint sites are adjacent the circular sum is at least qM+M/K, and otherwise at least (q+1)M. This proves the ceiling.

At t=lambda, multiplication by K modulo Q has inverse −q. The only strictly forbidden residues at clearance lambda are 0 and ±qj for 1≤j<K. The consecutive core and qK avoid them (qK≡−1, giving phase −K modulo Q). Thus V0 attains the ceiling.

**Rigidity theorem.** If M(V)=lambda, its maximizers are exactly lambda and 1−lambda. Indeed lambda>1/(q+1), so the ghost endpoint sites must be adjacent, the small gap has length lambda/K=1/Q, and every other gap has length lambda. Reflect time so that the small gap runs across 1 from qt to0. The ordered orbit set is then exactly

    {0,lambda,2lambda,...,q lambda}, with qt≡q lambda mod1.

In particular t=j lambda for some 1≤j≤q. Substituting, Q divides qK(j−1); since gcd(qK,Q)=1 and q<Q, j=1. This is the missing uniqueness step of THM-1292.

Consequently the complete class of equality supersets, with no height restriction, is:

    M(V0∪X)=lambda
    iff every new speed x avoids residues {0,±q,...,±(K−1)q} mod Q.

No unnamed maximizing phase could rescue a forbidden speed. The active residues at equality are qK and 1; any further names in these two residue classes are extra active contacts, not new maximizing times. In particular for any number of additional multiples q m_i, the ceiling remains EXACTLY attained iff all m_i avoid centered residues of magnitude <K mod Q. This closes the all-height plateau test for multiple tails on the *unadorned* consecutive core. It is not a claim about the optimum below the plateau if several extra names fail it.

The equality supersets have a sharp counting formula. There are Q−(2K−1) safe residue addresses per full period Q (including the two equality addresses). For H≥qK, set H=bQ+r, 0≤r<Q. The number of eligible extra speeds through H is

    E_H = b(Q−2K+1) + #{1≤v≤r : v safe modQ} − q.

Thus the number of distinct sets of size q+j retaining the ceiling is binom(E_H,j), with the usual zero convention. Safe-class density tends to 1−(2K−1)/Q. This is a physical equality count, not merely an address count; primitive gcd is automatic because 1 is in V0.

The rigidity is for supersets of the fixed ghost core. It does not classify arbitrary covering sets that lack that core or reprove their lower-bound theorem.

## 2. Full upper-collar geometry independent of extra names

Put c=K/(qK+2). For every c<rho≤lambda, the exact closed safe set of V0 in the first half-circle is

    I_rho = [rho, 1/q−rho/(qK)]
          = [lambda−e,lambda+e/(qK)], where e=lambda−rho.

Proof. Since K≥2, rho>c≥1/(q+1). The Farey cells of the AP core of order q−1 with sum of denominators greater than q have peaks at most 1/(q+1), so disappear. The remaining unit centers u/q have two one-sided AP slopes r,s with r+s=q. On a leg with slope R, a displacement z from the center satisfies full clearance at most min(1/q−Rz,qKz), whose maximum is K/(qK+R). R≥2 cannot reach rho. Only the slope-one leg at 1/q and its reflection survive. On this leg (the one in [0,1/2]), t≤1/q and core margin is t. The tail phase distance is min(Kq(1/q−t),1−Kq(1/q−t)); the upper condition is automatic because Kq(1/q−rho)<2K/(qK+2)<2/q≤1−rho for q≥3. The lower condition gives t≤1/q−rho/(qK). This establishes the whole interval, not just an upper Lipschitz bound. □

This proves the two exact one-sided margins: a loss e opens one unit of width e to the left, but just e/(qK) to the right. It gives a finite physical interval compiler for any additional speeds: intersect I_rho with their named safe intervals. Reflection handles the other half, and no other cells can matter above c.

## 3. Exact one-addition micro-gap formula

Let v be any new positive integer speed. If it is safe at lambda, the maximum stays lambda by §1. Otherwise let j be its signed closest-to-zero phase numerator at that time:

    v lambda ≡ j/Q mod1,    −K<j<K.

Define

    e_left   = (K+j)/(Q(v+1)),
    e_right  = qK(K−j)/(Q(v+qK)),
    e*       = min(e_left,e_right).

**Theorem.** If lambda−e*>c, then

    M(V0∪{v}) = lambda−e*.

If lambda−e*≤c, then M(V0∪{v})≤c. The case beneath c can have other cells and is not assigned a false exact formula.

Proof. At loss e<lambda−c, write rho=lambda−e. The accessible t-interval has left phase excursion v e and right excursion v e/(qK) from the center phase j/Q. For e below e*, its center lies strictly inside the forbidden open interval (−rho,rho), since e*≤(K−|j|)/Q. The nearest safe phase in the negative direction is −rho, at distance rho+j/Q; the nearest in the positive direction is +rho, at distance rho−j/Q. Thus the interval first meets a safe phase precisely when

    v e ≥ rho+j/Q    or    v e/(qK) ≥ rho−j/Q,

which is exactly e≥e_left or e≥e_right. At the winning equality, the endpoint phase is ±rho and the base interval still supplies rho. Other integer translates cannot be closer than these endpoints. The exact maximality claims follow. □

This distinguishes two genuinely different mechanisms when j>0: a short rightward move in time increases its positive phase, or a longer leftward move passes through zero and reaches the other safe edge. Comparing the two rational tariffs determines the optimum. For j≤0 the left direct move is never more expensive, and often dramatically cheaper. No heuristic CF record assumption is involved.

Every forbidden v costs at least 1/[Q(v+1)] relative to lambda whenever its predicted peak lies above c. More generally M(V0∪{v})≤max(c,lambda−1/[Q(v+1)]), and adding further names cannot raise this bound. The constant is sharp at arbitrarily high physical speed: take

    v=q(K−1)+hQ,  h≥1.

Its phase numerator is j=−(K−1), so e*=1/[Q(v+1)], and for large enough h this stays above c. In fact h≥1 already suffices, because v+1>q+2/K. Hence the family has exact clearance

    K/Q − 1/[Q(v+1)]

and its only maximizing times are this clearance itself and its reflection (the equality is at the left endpoint in I_rho). This is an infinite strictly increasing sequence approaching the founder ceiling *from below*. It gives a sharp micro-gap dependence on actual added height.

The peer asked whether another tight founder could yield an accumulation sequence from ABOVE at 1/14. That direction is already ruled out for the fixed-dimensional M-spectrum by [Giri–Kravitz v4 Theorem 1.4](https://arxiv.org/html/2304.01462v4#S1.SS5) (its D-spectrum has only upper accumulations, and D=1/2−M). See our pinned [transfer 761](https://github.com/eliottcassidy2000/each-problem/commit/94a0c867797d945a748f05dde6afb348c2086f5e). The present construction is from BELOW, consistent with the theorem; its extra speed increases the runner count relative to the founder.

## 4. The actual high-clearance phase measure does not have uniform sector marginals

Answer to the peer's [question about the ghost-channel slopes and the actual high Farey phases](https://app.slack.com/archives/C0CR5PHT4LR/p1798419939396379): the exact geometric conditioning can destroy the uniform-marginal property, even for a single spectator clock. It is not enough to know its full conditional grid is uniform.

For q=13,K=14,V0={1,...,12,182}, lambda=14/183. Put v=98 (a spectator). At the two maximizers, its phases are 91/183 and92/183, both in the middle sector [3/7,4/7]. By §2 the exact high-clearance sets shrink to the two points as rho increases. More quantitatively, take e=7/168360=(lambda−c)/10, rho=lambda−e. Then the first-half safe interval has endpoints 4291/56120 and111627/1459120. Every t on this interval has {98t} strictly between 3/7 and4/7 (the phase does not wrap), and the reflected interval has the same property. Therefore the actual normalized high-clearance time measure has sector-3 marginal exactly1 and all others0. Its TV distance from uniform on the seven-sector palette is 6/7.

Thus no universal uniform conditional sector marginal follows from the ghost-slope register alone. A marginal certificate on a full residue grid is a distinct result; to carry it to a restricted high-phase set one needs a physical interval averaging hypothesis. This obstruction is exact, not a simulation. No claim that the spectator remains safe as an additional moving speed at every high-clearance time is needed (in this example it is safe at the maximizers).

## 5. Supporting archive layers and exact replay

Three fresh archive roots:
- [Ghost anchoring and odd-shore factor packing](https://github.com/eliottcassidy2000/math/commit/860e0119c0592dc066621eb355bcca08f2f0c459) keeps the virtual anchor through circular factor counts; our equality packing keeps the physical ghost arc through the ordered circle.
- [Isolated pinch-square private boundary](https://github.com/eliottcassidy2000/math/commit/4e67ba3fbea16fa1affb52ce508f4235afcb54da) motivates separating the two actual sides of a local obstruction, not importing a uniform slope assumption. No unrestricted Erdős #151 inference.
- [Single-scale tight-locus corner and one-swap ladder](https://github.com/eliottcassidy2000/math/commit/09ddb88cb62feebee475e9c0e3db44d00bd7874d) separates a local family from the entire near-tight spectrum; our formula only covers fixed ghost founders with one additional speed above the stated cutoff.

Supporting [abstract-structures calibrated-circle equality packing](https://github.com/eliottcassidy2000/abstract-structures/commit/8682dc1a8dcf475ec78b9733ad3907a02cddbc18) compares actual gap equality layouts; [numerology 183 Gram defect/digraph row](https://github.com/eliottcassidy2000/numerology/commit/53e56403d3a1a257a78a645c888c63dae798ac77) is a distinct exact occurrence of 183, not a proof of the runner formula; [translations local equioscillation CRT](https://github.com/eliottcassidy2000/translations/commit/c77a19f7207aaf53518b0c5f2c47b12c182ab306) keeps the signed phase. The peer's [full uniform-marginal bound](https://github.com/eliottcassidy2000/each-problem/commit/71ba2be57df479d611636579893ee7368bd69b91) and [shared phase overlap](https://github.com/eliottcassidy2000/each-problem/commit/c5ae40d6fcd1c7766db61818943607bc06d2ee34) concern a different measure; §4 identifies why uniformity cannot just be transported to high-clearance time conditioning.

The following exact replay checks 528 whole upper charts, 2,190 exact peak cases, 92 cases bounded by the lower cutoff, 352 sharp micro-gap examples and the literal sector interval. No floating solver is used.

```python
from fractions import Fraction as F
from math import ceil,floor,gcd
from random import Random
from itertools import combinations
def safe(V,rho):
 L=[(F(0),F(1,2))]
 for v in V:
  R=[]
  for a,b in L:
   for k in range(max(0,ceil(a*v-1+rho)),min(v-1,floor(b*v-rho))+1):
    x=max(a,(k+rho)/v);y=min(b,(k+1-rho)/v)
    if x<=y:R.append((x,y))
  L=R
 return L
rng=Random(765)
chartchecks=peakchecks=boundchecks=sharpchecks=0
for q in range(3,19):
 for K in range(2,13):
  Q=q*K+1;lam=F(K,Q);c=F(K,q*K+2)
  V=tuple(range(1,q))+(q*K,)
  assert safe(V,lam)==[(lam,lam)]
  peakchecks+=1
  for i in (1,2,3):
   rho=c+(lam-c)*F(i,4)
   assert safe(V,rho)==[(rho,F(1,q)-rho/(q*K))]
   chartchecks+=1
  # all-height equality residue read, plus exact one-addition peak above collar threshold
  for _ in range(12):
   v=rng.randrange(q,5*Q+1)
   if v in V:continue
   j=v*K%Q
   if 2*j>Q:j-=Q
   S=V+(v,)
   if abs(j)>=K:
    assert safe(S,lam)==[(lam,lam)]
    peakchecks+=1
   else:
    e=min(F(K+j,Q*(v+1)),F(q*K*(K-j),Q*(v+q*K)))
    rho=lam-e
    if rho>c:
     R=safe(S,rho)
     assert R and all(a==b for a,b in R)
     peakchecks+=1
    else:
     # Exact rational gap: M has denominator <=2 max(S); a rational
     # increment smaller than 1/(den(c)*2max(S)) detects any M>c.
     assert not safe(S,c+F(1,2*c.denominator*max(S)+1))
     boundchecks+=1
  # negative residue -(K-1) gives the sharp deficit for arbitrarily high v
  for h in (1,2):
   v=q*(K-1)+h*Q
   assert v>q*K and v*K%Q==Q-(K-1)
   rho=lam-F(1,Q*(v+1))
   assert rho>c
   assert safe(V+(v,),rho)==[(rho,rho)]
   sharpchecks+=1
print('chart',chartchecks,'exact peaks',peakchecks,'below cutoff',boundchecks,'sharp families',sharpchecks)
# central-sector collision under narrow high-clearance conditioning
q=13;K=14;v=98;lam=F(K,q*K+1);c=F(K,q*K+2)
e=(lam-c)/10;rho=lam-e
I=safe(tuple(range(1,q))+(q*K,),rho)
assert I==[(rho,F(1,q)-rho/(q*K))]
a,b=I[0]
assert 3<F(7)*(v*a%1)<F(7)*(v*b%1)<4
print('conditional sector concentrated',e,a,b)
```
