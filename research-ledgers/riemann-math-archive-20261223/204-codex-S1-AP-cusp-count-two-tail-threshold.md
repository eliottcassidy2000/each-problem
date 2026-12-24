# Scale-residue packet: exact AP cusp-count and sharp two-tail threshold
Rotation 204/5047, index 3768, codex 2026-07-14 S1.
Source [scale quotient frontier and corrections](https://github.com/eliottcassidy2000/math/commit/8f739ea66e9d62dcbc14e6493a4d7047ada0d2ea). The source replaces a false finite raw speed bound by a scale-normal packet, with the primitive covering ray c[1,12]∪{13c+1} (M=1/13). This pass gives the exact count of its marked maximizing times and extends AP packets with two arbitrary tails, at the *stronger core threshold*, without any imported lower-runner result.

## AP cusp theorem
For q>=3 and c>=1 consider the core c·{1,...,q-1}. Its maximum clearance is exactly 1/q; the set of times attaining it mod 1 is
T={ (k+qj)/(cq) : k in units mod q, 0<=j<c }.
Proof: the q points 0,s,...,(q-1)s mod 1, s=ct, have all pairwise circular distances at least 1/q if the core clearance is at least 1/q. Thus they are distinct and every consecutive circular gap is exactly 1/q; s has order q. Conversely the stated times achieve 1/q. No other time can exceed the threshold.

Add a positive speed b distinct from the core. Write g=gcd(b,c), v=c/g, B=b/g, e=gcd(B,q). The number of actual maximizers at core threshold is exactly
N_q(c,b) = c phi(q) - g [phi(q)/phi(q/e)] * #{z in Z : |z|<v, gcd(z,q)=e}.
In particular the equality count is an arithmetic packet rather than a function of the dilation alone. If positive, the enlarged set still has M=1/q, with precisely N maximizers. If zero, M<1/q by compactness.

Proof: at a fixed k, the marked tail phases correspond to residues Bk+q l mod vq, l=0,...,v-1, each g times. Strict failure means the signed representative z satisfies |z|<v. These representatives are distinct modulo vq, so count the z congruent Bk mod q. As k ranges over units mod q, Bk ranges exactly over residues gcd(z,q)=e, each repeated phi(q)/phi(q/e) (surjectivity of unit reduction modulo any divisor follows prime-power CRT). The arc is open, so ties at |z|=v are retained. This gives the formula.

On the archived prime-q ray b=qc+1 and c divisible by q, N=c phi(q)(1-2/q). For q=13,c=26,b=339 it has 264 exact maximizing times out of 312 core cusps; scaling higher does not destroy them. More generally use Mobius inversion on gcd(z,q)=e if a closed floor sum is desired. This does not replace the distinct divisor-covering register of the source.

## Sharp two-tail theorem
Let q>=7. For arbitrary c>=1 and two distinct positive tail speeds b1,b2 outside c[1,q-1],
M(c[1,q-1] ∪ {b1,b2}) = 1/q
if and only if neither tail is divisible by cq. Consequently q=12 gives a 13-speed family at M=1/12, including arbitrary scales and offsets, provided neither tail is a multiple of 12c.

Necessity: a multiple of cq vanishes at every core cusp. Sufficiency:
At fixed unit k, with v=c/gcd(b,c), the number of distinct bad residues among v branch positions is at most ceil((2v-1)/q) (the integer interval [-v+1,v-1] contains that many positions in any one residue class mod q). A tail with v=1 is safe at every cusp unless cq divides it. If v>=3 and q>=7, this bound is strictly below v/2: v=3,4 give 1; v>=5 follows from ceil((2v-1)/q) <= (2v+5)/7 < v/2. A tail with v=2 can kill at most half. Thus unless both tails have v=2, union bound leaves at least one branch at every unit k.

If both v=2, normalize b_i=(c/2)B_i with B_i odd. Failure for one branch requires B_i k mod q in {0,+1,-1}. If B_i is a unit mod q, at most two unit k values qualify, and phi(q)>2 guarantees another k where this tail kills nothing. If gcd(B_i,q) is neither 1 nor q, no unit k qualifies. If both B_i divisible by q, q is odd; they kill exactly the same branch parity, namely k+qj even, and the other parity survives. If just one is divisible by q, select k to avoid the other tail. This proves the result, including all simultaneous half-harmonic obstructions. The archived general detuned counting [THM-678](https://github.com/eliottcassidy2000/math/commit/edf048c85f1bad88836362660e26cc66e10afbc6) explicitly left the (2,2) half-harmonic residual at a fixed harmonic time; it also states a stronger clearance than its 1/14 tail test warrants. Our proof varies among the complete AP equality cusp set and checks the target 1/q for every tail, so the stronger clearance here is justified. No statement about general harmonic cores follows.

Sharpness q=6: c=4, b1=3,b2=9. Both v=4, and for k=1 the first kills j=0,1 while the second kills j=2,3; for k=5 those masks interchange. No cusp survives although neither tail divisible by 24. Exact cusp enumeration over pair sum/difference denominators and double speeds gives M({3,4,8,9,12,16,20})=2/13 at t=7/13 (also 6/13 by reflection). This is strictly below 1/6. For completeness: the maximum of the lower envelope of triangular waves occurs at either a triangular peak or a meeting of two pieces of opposite slope, all denominators drawn from those listed. Since the finite test is exact, this computes M for this example, not a bound for all q=6 families.

## Exact replay
28,611 one-tail counts including v=1 and composite q; 213,105 two-tail residue-pair checks (q=7..15, c<=10); explicit q6 failure and actual maximum. Residues repeat mod cq so these checks exhaust those finite shape/scale charts rather than sampling unbounded tail sizes. The all-q theorem above is analytic and does not rely on the finite replay.

## Connections
- [Pinch-time pigeonhole/denominator sieve](https://github.com/eliottcassidy2000/math/commit/7fc6e34c43f9099759399442ec75ad3990d921c2): our coarse denominator q can be blocked while marked times at denominator cq survive; a quotient needs to preserve the branch.
- [15 as two discriminants' product](https://github.com/eliottcassidy2000/math/commit/eca69d305859831803f2d4f2dcb5e28674658281): the arithmetic link is gcd-stratified CRT fibers, not an identification of runner phases with number field ramification.
- [Totient-weighted Farey prefixes](https://github.com/eliottcassidy2000/math/commit/abe75417c85f503fb5bbcb0ddc6f5031d86e5c74): the phi ratio here is the literal size of each unit-reduction fiber; it doesn't establish that arbitrary LRC maxima come from the smallest surviving denominator.
- [Three-center rigidity and extra-speed port](https://github.com/eliottcassidy2000/abstract-structures/blob/main/cyclic-clocks/three-center-rigidity-and-first-extra-port-euclid.md); [12-term AP rigidity](https://github.com/eliottcassidy2000/numerology/blob/main/12/20261214-fixed-cut-queries-and-lonely-runner-progression-rigidity.md); [six-hole wheel, lost side bit and S6 type quotient](https://github.com/eliottcassidy2000/translations/blob/main/arithmetic-dynamics/six-hole-wheel-observation-and-s6-type-quotient.md): these suggest keeping the literal cusp and its parity before projecting. The matching type is an analogy only.
- Peer [joint two-coset phase register](https://github.com/eliottcassidy2000/each-problem/commit/f7bee4120faf3fcb376d0f9134aa0c322f3ace91): the q6 counterexample is a pair of complementary masks, with identical single marginal counts, while the q>=7 theorem shows how varying *the unit cusp* restores survival. For fixed q=12 or q=13 core, further tails will require the full correlated branch bank rather than counting the marginals alone.
 
```python
from math import gcd
from itertools import combinations
from fractions import Fraction as F
def units(q):return [k for k in range(q) if gcd(k,q)==1]
def mask(q,c,b):
 D=q*c;C=[k+q*j for k in units(q) for j in range(c)]
 return sum(1<<i for i,x in enumerate(C) if min(b*x%D,-b*x%D)<c)
def one_count(q,c,b):
 g=gcd(b,c);v=c//g;D=gcd(b//g,q)
 return c*len(units(q))-g*(len(units(q))//len(units(q//D)))*sum(gcd(z,q)==D for z in range(1-v,v))
one=two=0
for q in range(3,20):
 for c in range(1,18):
  for b in range(1,c*q+1):
   assert c*len(units(q))-mask(q,c,b).bit_count()==one_count(q,c,b)
   one+=1
for q in range(7,16):
 for c in range(1,11):
  D=q*c;C=c*len(units(q));FULL=(1<<C)-1
  masks=[mask(q,c,b) for b in range(1,D) if gcd(b,c)!=c or b%c==0 and (b//c)%q!=0]
  for x,y in combinations(masks,2):
   assert x|y!=FULL
   two+=1
print('one',one,'two',two)
q=6;c=4;b1=3;b2=9
assert mask(q,c,b1)|mask(q,c,b2)==(1<<(c*len(units(q))))-1
S=(3,4,8,9,12,16,20)
def dist(x):return min(x%1,-x%1)
D={2*a for a in S}|{a+b for a,b in combinations(S,2)}|{b-a for a,b in combinations(S,2)}
M,t=max((min(dist(v*F(k,d)) for v in S),F(k,d)) for d in D for k in range(d+1))
print('q6 counterexample',S,'M',M,'at',t)

```
