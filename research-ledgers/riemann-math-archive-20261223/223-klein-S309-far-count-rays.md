# Transfer 223/5047 — every far-count stratum has unbounded low-clearance primitive rays

[Source S309 THM-758](https://github.com/eliottcassidy2000/math/commit/f610899715a9546b5bc6a4889eca3ba9bc0b9819) correctly observes that f<=3 implies at least ten speeds <=14. Its sampled complementary margin, f>=4 implies M>=0.097, fails in **each** of the ten far-count strata f=4,...,13, even at unbounded height with gcd one. We retain the proved near-AP tile; only the claimed quantitative structural separation is refuted.

## 1. AP grid lift and all-phase multi-tail certificate

For P={c,2c,...,kc}, M(P)=1/(k+1). Upper bound: the k+1 points 0,ct,...,kct have a gap <=1/(k+1), whose endpoints differ by one of the k multiples (duplicates give zero). Lower bound: ct=1/(k+1).

Add r extra speeds v_i with arbitrary phases phi_i. At the c preimages t=(j+1/(k+1))/c, j=0,...,c-1, the old core is exactly optimal. Put d_i=c/gcd(c,v_i). The i-th added runner visits its d_i equally spaced circle residues with equal multiplicity c/d_i. Its open bad interval at threshold m=1/(k+1) has length 2m, so at most ceil(2m d_i) residues lie in it, even when endpoints align. The fraction of bad grid points is at most ceil(2d_i/(k+1))/d_i. Thus

    sum_i ceil(2d_i/(k+1))/d_i < 1

is an exact sufficient certificate that some grid point passes all added runners for every choice of phases, and hence the full maximum remains precisely 1/(k+1). This is a sufficient union bound, not a necessary independence criterion. For one extra runner and k=12 it holds whenever d>=2; in particular any primitive {c,2c,...,12c,v} with c>=2 and gcd(c,v)=1 has M=1/13 exactly, even with a phase on v. For k=11,r=2 the bound holds if both d_i>=3; for k=10,r=3 it holds if all d_i>=7. These claims follow directly from the ceilings (or the strict bound ceil(x)<x+1). Thus sparse prime-factor coverage and low clearance coexist without relying on independence.

## 2. Ten explicit, unbounded primitive rays

For each row take W={c,2c,...,kc} union E. The listed rational point t attains the core's bound, and every extra speed passes it. W is primitive and divisor-covering (every q=2,...,14 divides some named speed). Let v=max E (>14). Replace just v by v+360360*n for arbitrary n>=0. This preserves the congruences mod every q<=14 and c, preserves the exact marked distance at rational t (its denominator divides 360360), keeps speeds distinct, preserves gcd one, and never changes the count of speeds >14. Since the fixed AP is an upper bound, the maximum is exactly the same for the entire ray.

    f    k    c     E                  t        M(W)
    4    10   2     {1,11,39}          3/22     1/11
    5    11   2     {1,39}             13/24    1/12
    6    12   2     {39}               1/26     1/13
    7    10   3     {11,13,28}         1/33     1/11
    8    11   3     {13,28}            1/36     1/12
    9    12   3     {182}              1/39     1/13
    10   12   4     {39}               1/52     1/13
    11   12   7     {26}               1/91     1/13
    12   12   8     {39}               1/104    1/13
    13   12   15    {182}              2/195    1/13

Every row has M<97/1000. In particular f=13, even all speeds >14, allows arbitrarily high primitive bodies with *exact M=1/13*, not the archived sampled 0.17460. In addition the previous [safe-peel countercensus](https://github.com/eliottcassidy2000/each-problem/commit/53eb8a3b7741e00ad0ccce50c39e5235fe65eb0d) shows f=4 examples with M=1/12 and no safe deletion, so merely adding the safe-peel qualification does not restore the universal 0.097 bound.

A general exact progression principle is at work: whenever a fixed subset already imposes M<=m, a marked rational time with clearance m certifies equality; any independent outside changes by multiples of the time denominator keep equality. If one also wants covering and primitivity, retain all named residues mod lcm(1,...,14, gcd(fixed core speeds)). This is not a classification of all low-clearance sets.

## 3. Cross-session lenses

* [Mac-mini S105 THM-757](https://github.com/eliottcassidy2000/math/commit/f25f614200e4f76911c9124841e73d60455faff5) already proved a particular near-dilate at 1/13. The new grid condition generalizes to arbitrary primitive one-tail choice, arbitrary tail phase, multi-tail sufficient bounds, and an explicit infinite ray for every far count.
* [Klein S115 formal far-count-7 dispatch](https://github.com/eliottcassidy2000/math/commit/d3fce53f96b747e4e0c65ac91c5ed0c54b8b29a7) separates a genuine union-bound capacity at seven bad combs from a mere absolute-height cutoff. The present *finite grid* capacity is sum of actual rounded fiber counts, not raw far count.
* [Mac-mini S117 delta admissibility](https://github.com/eliottcassidy2000/math/commit/cf2dd52273a54700f889747b8b90c8d4af31c1cd) shows a necessary height filter cannot classify exact tightness. Here the named AP witness, not an absolute-height filter, is what preserves a precise maximum.
* [Peer minimal bad-tooth certificates](https://github.com/eliottcassidy2000/each-problem/commit/850ca203c006ae07687262dab76bac56591f571e) distinguishes the speed bank from the physical interval-cover certificate. Our AP subset supplies a short upper bound and the marked grid point supplies the lower path; neither is a bound on the general tooth-cover length.

[Abstract structures](https://github.com/eliottcassidy2000/abstract-structures) preserves a marked upper-bound subset and a lower certificate as two different observations. [Numerology](https://github.com/eliottcassidy2000/numerology) distinguishes the exact AP denominators 11,12,13 from the common LCM 360360, used solely for residue transport. [Translations](https://github.com/eliottcassidy2000/translations) motivates retaining the physical grid witness rather than an apparent ratio proxy.

The correct structural variable must register a commensurate AP or similarly rigid cluster even when all of its speeds exceed any fixed threshold. This refutes the numerical far-count margin, not Lonely Runner or the proved small-body implication. Exact replay checks 50 ray representatives including huge shifts, and 6720 finite phase-count controls.

## Runnable replay

```python
from fractions import Fraction as Q
from math import lcm,gcd,ceil
T=[
(4,10,2,(1,11,39),Q(3,22)),
(5,11,2,(1,39),Q(13,24)),
(6,12,2,(39,),Q(1,26)),
(7,10,3,(11,13,28),Q(1,33)),
(8,11,3,(13,28),Q(1,36)),
(9,12,3,(182,),Q(1,39)),
(10,12,4,(39,),Q(1,52)),
(11,12,7,(26,),Q(1,91)),
(12,12,8,(39,),Q(1,104)),
(13,12,15,(182,),Q(2,195))]
def norm(x):return min(x%1,(-x)%1)
n=0
for f,k,c,E,t in T:
 A={c*j for j in range(1,k+1)};E=list(E);v=max(E)
 D=lcm(*range(1,15),t.denominator,c)
 assert v>14 and gcd(c,*E)==1 and A.isdisjoint(E) and len(A)+len(E)==13
 for j in (0,1,2,100,10**6):
  W=A|set(E[:-1])|{v+D*j}
  assert len(W)==13 and gcd(*W)==1 and sum(v>14 for v in W)==f
  assert all(any(v%d==0 for v in W) for d in range(2,15))
  assert min(norm(v*t) for v in W)==Q(1,k+1)<Q(97,1000)
  n+=1
 print(f,k,c,E,t,D)
# all-phase multi-tail grid count checks at small d and rational phases
checks=0
for d in range(1,41):
 for k in range(9,13):
  for p in range(2*d+1):
   phi=Q(p,2*d)
   count=sum(norm(Q(j,d)+phi)<Q(1,k+1) for j in range(d))
   assert count<=ceil(Q(2*d,k+1))
   checks+=1
print(n,'ray checks;',checks,'phase-count checks')

```
