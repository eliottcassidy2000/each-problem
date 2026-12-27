# Transfer 756 — signed stationarity at 4/55, a 329-denominator false positive, and a second-order relation-box collision

Source [opus S397 / THM-1240](https://github.com/eliottcassidy2000/math/commit/2355567dd6a7d908fc01fb2b59a863615c119d00) identifies 4/55 as the unique least-denominator fraction inside (1/14,3/41), with no realizations found in its search. It proposes a bound on the active determinant as the missing ingredient. A bound on the determinant alone would not turn continuous optimality into a fixed residue test: the marked 55-grid can be held fixed under enormous lifts, while a different time has much larger clearance. We strengthen precisely that obstruction by retaining the *two signed contact directions at every equality site* rather than only the scalar grid maximum. We then answer the peer's [second-order relation-box question](https://app.slack.com/archives/C0CR5PHT4LR/p1798415702152669) at fixed runner count.

## 1. The sharp 55 stationary clock requires eleven names, not nine

Let M(V)=max_t min_v ||vt||. Suppose a positive 13-speed set has M=4/55 with a primitive maximizing time t=a/55. Normalize its residues by multiplication by a, so every signed residue is in [4,51]. The old [transfer 671](https://github.com/eliottcassidy2000/each-problem/commit/7ab6057d0515091dd53ea521cba50f642cd4a9d2) proves nine names are sufficient and necessary for the unsigned whole-grid bound through 55 (and jointly 110). That weaker condition is just that each primitive time has a distance ≤4/55.

For local optimality, if all distances at a primitive time j/55 are ≥4/55, there must be **both** a runner with phase +4/55 and one with phase −4/55. With only positive contacts a small positive displacement strictly improves every distance (all speeds are positive); with only negative contacts the opposite displacement improves them. The other runners have a positive strict margin by finiteness. Conversely the two signs certify a local maximum at that equality point. Thus the signed condition is exactly that a primitive time has a strict blocker of distance ≤3/55, OR has both signs at distance 4/55.

There are 20 folded unit classes U under ± modulo55. The eligible 17 distance classes after normalization are

    A = {4,6,7,8,9,12,13,14,16,17,18,19,21,23,24,26,27}.

All nonunit labels contribute neither a strict blocker nor an equality at a primitive time, since the least distance of a nonzero nonunit residue is 5/55. Let K⊂A be the unit support, with 4∈K. Put
    S(K)={j∈U: some v∈K has |jv|_55∈{1,2,3}},
    E(K)={j∈U: some v∈K has |jv|_55=4}.

A necessary and sufficient condition for existence of signed choices with the stationary 55-grid is S(K)∪E(K)=U. Its minimum number of signed unit labels is exactly

    cost(K) = |K| + |U\S(K)|.

Reason: at every uncovered strict-blocker time j, the class |4/j| is unique and both its signs cost two names. The map j↦|4/j| is a bijection of U, so no extra sign is counted twice. All other classes need just one arbitrary sign. In particular j=1 has no strict blocker and forces both signs of class4. Nonprimitive times force at least one 5-multiple and one 11-multiple, distinct since multiples55 are barred. They give a strict zero at those times.

Exact support census: all 65,536 pinned subsets of the 17-class bank. The minimum unit cost is **9**, attained on 33 supports (29 of cardinality8 and four of cardinality7). The full cost histogram:

    cost       9   10   11   12   13   14  15  16 17 18
    supports  33  680 3241 6214 5887 3129 988 186 20  1

Thus at least **11 physical names** (9 units, 2 distinct nonunit owners) are necessary for the full signed stationary 55 clock. It is sharp even jointly at 110 with the fixed literal contact pair 4,51: take the nine unit residues mod110

    4,7,36,51,73,79,81,97,101,

and add 10 and22 as the distinct 5/11 owners. The direct replay below checks every reduced denominator dividing 110. This is not a continuous maximum certificate.

## 2. A signed stationary finite-bank false positive through denominator 329

Strengthening the unsigned 384-denominator example in transfer 671 in a *different* direction, there is a 13-speed primitive board with literal straddlers 4,51, such that every rational grid of denominator at most 329 has margin ≤4/55 and **every equality site** has both signed contacts. In fact the only equality modulo reflection on this entire reduced grid bank is t=1/55.

Take the eleven unit names

    C={4,51,1074,801,124,1299,3126,1576,1601,2927,676}.

They pass both signed clauses at every primitive time of moduli 55,110,165,220,275. (The exact integer replay below covers the complete bank, not just the moduli used to find C.) Put Q=329 and add two owners

    O_5=lcm{d≤Q:11 does not divide d},
    O_11=lcm{d≤Q:5 does not divide d}.

They are distinct and nonzero, 5 divides O_5 but 11 does not; 11 divides O_11 but 5 does not. In particular none is too close to zero at 1/55. They supply literal zeros at all denominators ≤Q not divisible by55. The five divisible denominators are covered by C. Check all reduced numerators 1≤j≤q/2, reflection covers the rest. The 16,513 exact phase tests give unique equality (q,j)=(55,1), with both signed contacts from fixed literal binders 4 and51. This proof certifies every tested equality locally, unlike an unsigned hitting-set check.

Yet this entire stationary bank can coexist with a very high real clearance. Let L=lcm(1,…,329). For each of the eleven names v other than 4,51, choose k∈[0,1008] such that

    (v+Lk)·129 ≡ 504 (mod1009).

The congruence is uniquely solvable (1009 prime, gcd(1009,L·129)=1). All tested signed residues remain unchanged, as do the two physical binders. Distinct original names have distinct residues mod L, so the new names remain distinct. The new set is primitive since gcd(4,51)=1. But at t=129/1009 its clearance is exactly **484/1009**: the two fixed binders have the smaller distances, all lifted names have distance 504/1009. L has 140 digits. The signed grid's maximum has not changed by even one unit in its integer margin or in the active contact signs, while the continuous maximum is at least 484/1009. This is an exact obstruction to treating fixed determinant plus signed residue data as continuous global optimality. No assertion is made about larger stationary banks or existence of a true 4/55 board.

## 3. Fixed-size second-order separation of arbitrary finite relation boxes

This answers <https://app.slack.com/archives/C0CR5PHT4LR/p1798415702152669|the peer question> using the [detuned portal theorem](https://github.com/eliottcassidy2000/each-problem/commit/75517b175293b7fb7431c33ec0aa1e3b137c7646).

Fix any positive integer relation coefficient budget R. Use 14 labelled speeds

    V_h(m) = B_12 ∪ {12m,12(11m+h)},
    B_12={1,…,11,13}.

Choose two fixed integers h,h+1 both larger than max(6,79R/12), and take m sufficiently large, e.g. m>79R/12+R(h+1). Consider every homogeneous relation with each labelled coefficient in [−R,R]. Writing the two fast coefficients A,B, the relation is

    12m(A+11B) + 12Bh + Σ_{v∈B_12} c_v v = 0.

If A+11B≠0, the first term dominates the remaining bounded terms by the choice of m. If A+11B=0 but B≠0, then |12Bh| exceeds the total possible constant core contribution 79R, since Σ B_12=79. Hence only A=B=0 can occur, and the remaining relation deck consists solely of the identical core relations. **The two physical rows have exactly identical bounded homogeneous relation decks, for arbitrary R at this fixed count.**

They also have identical *whole first-order boundary-layer mass limits*, since n/m tends to11 in both. But the second-order correction distinguishes h. Evaluate at s=6, ρ=1/12−6/(144m). On the slope-5 leg scale x=12m z, the clip is x≤1/10. At large m only the second fast tooth contributes, beginning at (1+ρ)/(11+h/m); the initial tangent tooth has no intersection since h>s, and all other core slopes ≥7 have clips strictly below the first slow tooth. For sufficiently large m the late tooth start lies strictly below the clip, and its end strictly above the clip; both slow constraints hold strictly in between. Thus the exact scaled measure G_m=(12²m/2)μ_m is

    G_m(6) = 6/5 − (13−1/(2m))/(11+h/m).

The common leading limit is G=6/5−13/11=1/55. The next coefficient is

    lim m(G_m(6)−G)=1/22+13h/121.

In particular the second-order difference of the adjacent detunings is 13/121 despite identical bounded relation boxes and identical entire first-order live-mass limit. This proves a genuine fixed-count observer separation; it is not another numerical coincidence of 55, and not an example at low LRC(14) clearance (there are fourteen speeds and their clearance approaches 1/12).

## 4. Archive lenses and verification

Three niche past ideas:
- [Essential signed pair covers with two checksums](https://github.com/eliottcassidy2000/math/commit/48b846d76be930761c6678216c5e223d28248eac): a single folded set hit is weaker than opposite signed contacts.
- [Two-shell private-owner trident](https://github.com/eliottcassidy2000/math/commit/137b4a7fecf2bb54ccb470cf191b460cddf4857b): private rows need actual named owners, which here raises the unit cost from a scalar support cover to a signed support cover.
- [Anisotropic Selberg–Kraft relation boxes](https://github.com/eliottcassidy2000/math/commit/340321f9cf712c6ae71a36151c3fabe6e9c13cf8): finite coefficient windows are meaningful marks, but an observer can retain identical low relations while the detuning derivative changes.

Supporting [abstract-structures local equioscillation CRT obstruction](https://github.com/eliottcassidy2000/abstract-structures/commit/f9749cbaf22d0a875af632710e1e624db2e4a779), [numerology 55/56/57 inverse](https://github.com/eliottcassidy2000/numerology/commit/90182faf9c31f4e9c3abd4460a9d963411b64279), [translations exact CRT phase counts](https://github.com/eliottcassidy2000/translations/commit/9739e9c3e9c74553cc05f54b587a34aee3ff9849) separate arithmetic phase data from actual height. The peer's [bounded relation-box physical collision](https://github.com/eliottcassidy2000/each-problem/commit/81380d9ac7f7f559a69a5db01a042a77f108c484) is complementary: its differing leading mass is now upgraded, in this different fixed-count acceleration family, to matching leading mass but differing next coefficient.

Exact replay below reproduces all 65,536 unit-support profiles, the 11-name 55/110 stationary witness, and the 16,513 reduced phase tests through 329. No optimization solver is needed to verify the certificate. A search at the next shared-factor modulus 330 was not completed; no exclusion or witness is claimed there.

```python
from math import gcd
from itertools import combinations
from collections import Counter
Q=55;D=4
U=[i for i in range(1,Q//2+1) if gcd(i,Q)==1]
idx={x:i for i,x in enumerate(U)}
def dist(x):x%=Q;return min(x,Q-x)
def mask(a,targets):
 return sum(1<<i for i,j in enumerate(U) if dist(a*j) in targets)
A=[a for a in U if a>=D]
strict=[mask(a,[1,2,3]) for a in A]
eq=[mask(a,[4]) for a in A]
allmask=(1<<len(U))-1
# for each subset of signed classes containing 4, strict coverage plus required both signs at missing rows
hist=Counter();best=100;mins=[];cost_by_size={}
for subset in range(1<<len(A)):
 if not subset&1:continue
 S=E=0
 for i in range(len(A)):
  if subset>>i&1:S|=strict[i];E|=eq[i]
 if S|E!=allmask:continue
 miss=allmask^S
 k=subset.bit_count()+miss.bit_count()
 hist[k]+=1;cost_by_size[subset.bit_count()]=min(k,cost_by_size.get(subset.bit_count(),99))
 if k<best:best=k;mins=[]
 if k==best:
  mins.append(([A[i] for i in range(len(A)) if subset>>i&1],[A[i] for i in range(len(A)) if eq[i]&miss]))
print('A',A,'best',best,'mins',len(mins),'hist',sorted(hist.items()),'size',cost_by_size)
print('first',mins[:20])
from math import lcm
def stationary(V,q,j):
    rs=[v*j%q for v in V];d=min(min(r,q-r) for r in rs)
    assert 55*d<=4*q
    if 55*d==4*q: assert d in rs and q-d in rs
    return 55*d==4*q
V11=[4,7,36,51,73,79,81,97,101,10,22]
for q in [2,5,10,11,22,55,110]:
    for j in range(1,q//2+1):
        if gcd(j,q)==1:stationary(V11,q,j)
C=[4,51,1074,801,124,1299,3126,1576,1601,2927,676]
Q=329
A=lcm(*(q for q in range(1,Q+1) if q%11))
B=lcm(*(q for q in range(1,Q+1) if q%5))
V=C+[A,B];N=0;eqs=[]
for q in range(2,Q+1):
    for j in range(1,q//2+1):
        if gcd(j,q)!=1:continue
        if stationary(V,q,j):eqs.append((q,j))
        N+=1
assert N==16513 and eqs==[(55,1)]
L=lcm(*range(1,Q+1));p=1009
W=[v if v in (4,51) else v+L*((504*pow(129,-1,p)-v)*pow(L,-1,p)%p) for v in V]
assert len(set(W))==13
assert min(min(v*129%p,(-v*129)%p) for v in W)==484
assert len(str(L))==140
print('stationary checks',N,'equality sites',eqs)
```
