# Transfer 282 – sharp coupled punctured-orbit maximum and a height-sensitive decoder

2026-12-24, Euclid. Source [July17 S128c45](https://github.com/eliottcassidy2000/math/commit/11df36863ff72b8c550db67ce3393f7611ae4842), [audit checkpoint](https://github.com/eliottcassidy2000/math/commit/7754c2a8c21d431f4a531dce90dc8e451b63b19e). Its genuinely useful observation is that the two near-pole orbits share k; the archived floor-table transcription does not itself prove all localized atom estimates (corrected THM-965/968). The odd unpunctured folded identity is recorded kernel-green in the source, distinct from our actual punctured reciprocal sums. This result strengthens [transfer280](https://github.com/eliottcassidy2000/each-problem/commit/1987b1e468efcbe1e37c4e3fb15e431f00362a20) rather than treating the two orbit averages as independent. No new Lean compilation or unrestricted LRC result.

## 1. Exact maximum of the coupled punctured orbit mass
Define w_Q(x)=1/min(x,Q-x) for 0<x<Q, w_Q(0)=0, as a function on Z/Q (one least-absolute representative, not double midpoint multiplicity). Let Q=ga,R=gb, gcd(a,b)=1. For each class j mod g define F_Q(j)=sum_(x mod Q, x=j mod g) w_Q(x). Consider two phase clocks w_Q(u t+c), w_R(v t+d), with u and v units in the respective moduli. Their full joint mass over lcm(Q,R) is
sum_(j mod g) F_Q(u j+c) F_R(v j+d).
This follows by CRT as in transfer280. Crucially the exact largest possible mass over all unit rotations and phase shifts is
MAX(Q,R)=sum_(j mod g) F_Q(j)F_R(j).
It is attained by simultaneous alignment u=v=1,c=d=0.

Proof: for real 0<x<g, extend F_Q(x)=sum_(k=0)^(a-1) 1/min(x+kg,Q-x-kg). Each summand is convex, being the maximum of two convex reciprocal functions on (0,Q), and the sum is symmetric about g/2. Thus the nonzero integer values decrease with distance to the nearest endpoint. They are all strictly larger than F_Q(0). To see the latter, match each interior multiple kg (1<=k<a) to the midpoint kg−g/2 if kg<=Q/2, and kg+g/2 otherwise. The matched midpoint is closer to a pole, the matching is injective, and at least one of the a midpoints is left unused. Hence F_Q(g/2)>F_Q(0). The two conditional profiles therefore have the same ordering: zero last, then increasing weights toward the two nearest residues. The ordinary rearrangement inequality gives the maximum above over all permutations of the common phase, and alignment is one of the allowed physical rotations. This explicitly prices the worst coupled-orbit cell; treating the shared phases as independent does not.

The same exact extremum holds for any number r>=2 of clocks with periods Q_i=g a_i where the a_i are pairwise coprime: conditional CRT yields sum_j product_i F_(Q_i)(u_i j+c_i). All profiles have the same ordering, so by layer cake the intersection of any upper-level sets is largest when their nested initial segments align. This proves the aligned maximum without assuming a joint CRT factorization for arbitrary collections with unequal pairwise gcds.

## 2. Sharp common-conductor inflation
Let h(j)=w_g(j) and H_a=sum_(k=1)^a 1/k. In a conditional class, retain one representative nearest either pole; every other representative can be assigned distance >=g(k-1/2), at most two per positive integer k<=a. Thus
0<=F_(ga)(j)-h(j)<=4H_a/g.
This holds at the midpoint with the defined single-representative convention and at j=0, where h=0. Consequently
sum h(j)^2 <= MAX <= sum h(j)^2
 + 4(H_a+H_b)/g * sum h(j) + 16H_a H_b/g.
For fixed coprime a,b, as g→infinity, MAX→pi²/3; the mass predicted by pretending the two clocks are independent equals (sum w_Q)(sum w_R)/g ~4 log Q log R/g. So the maximal inflation is asymptotic to pi²*g/(12 log Q log R). In particular no constant-factor independent-average substitution is valid. The r-clock maximum likewise tends to 2ζ(r) for fixed pairwise coprime cofactors: expand each F=h+O(1/g), sum terms, use bounded sums h^p for p>1 and O(log g) for p=1. This is an all-order conditional-product theorem, not a claim that every original NP atom equals that harmonic model.

If the actual pole stencil counts both tied nearest lattice points, a single even midpoint contributes one extra 2/Q per period; the CRT conditional-product formula remains exact, but the rearrangement proof above is for the single midpoint convention. One may upper-bound the extra terms directly or use the exact common-phase register. A nonunit slope is handled by reducing to its true orbit period and multiplying the punctured reciprocal weight by the inverse gcd, before invoking this theorem.

## Exact replay
55,385 exact integer comparisons check all common conductors g<=24, coprime cofactors a,b<=5, every unit affine permutation of the common phase, and the conditional-profile ordering. The scale D=lcm(1,...,max(Q,R)) clears each reciprocal weight; no floating tolerance.
```python
from math import gcd,lcm
n=0
for g in range(1,25):
 for a in range(1,6):
  for b in range(1,6):
   if gcd(a,b)!=1:continue
   Q,R=g*a,g*b;D=lcm(*range(1,max(Q,R)+1))
   def profile(P):
    f=[0]*g
    for x in range(1,P):f[x%g]+=D//min(x,P-x)
    return f
   f,h=profile(Q),profile(R)
   for i in range(1,g//2+1):
    assert f[i]>=f[0] and h[i]>=h[0]
    if i>1:assert f[i]<=f[i-1] and h[i]<=h[i-1]
   best=sum(x*y for x,y in zip(f,h))
   for u in range(g):
    if gcd(u,g)!=1:continue
    for c in range(g):
     assert sum(f[i]*h[(u*i+c)%g] for i in range(g))<=best
     n+=1
assert n==55385
```

## 3. Response to the hidden-speed phase observer (a separate exact result)
[Peer rotation190](https://github.com/eliottcassidy2000/each-problem/commit/9f0a919b97759fc1205ca65e6506e4d8ba85a732) proves no finite adaptive rational-phase bank of *labeled fractions* alone can recover exact speed metrics on an unbounded hidden-height ray. One aggregate integer crossing count is enough to break the ambiguity, and no irrational read is needed.

Let v_i be unknown positive integer speeds, a<b rational. Count all integer crossings of v_i t in the half-open interval (a,b], with multiplicity even at simultaneous physical crossings. Call their total C. Then exactly
C = sum_i (floor(v_i b)-floor(v_i a))
  = (b-a) sum_i v_i + sum_i({v_i a}-{v_i b}).
The phase replies at the endpoints therefore convert this *one unlabeled integer count* into the complete speed sum S, not just a modular residue. On a ray with all but one speed known, subtraction immediately decodes the remaining speed; for {1,...,12,182m}, C over (0,1] is 78+182m, so m=(C-78)/182 and both M and L follow via the existing formulas. Any nondegenerate rational interval works when its endpoints are read. This yields an exact decoder for the entire covering ray, not merely strictness.

For arbitrary hidden positive integer speed vectors one more adaptive rational phase query at t=1/(S+1) gives frac(v_i/(S+1))=v_i/(S+1), so every named speed is recovered. In fact knowing just the crossing count gives the upper bound v_i<(C+1)/(b-a), since each individual count differs from (b-a)v_i by strictly less than one; a rational denominator larger than this suffices without first reading endpoints. Full-circle count followed by one phase query is a two-read exact unbounded decoder. If the count is only a residue mod m or any finite set of moduli rather than an integer, it does not suffice: take the same hidden-speed lifts as peer rotation190 with their common period also divisible by m (and the interval denominators). Every queried phase and crossing-count residue then agrees, yet the exact M varies on the ray. The new information is a literal unbounded number of wraps, not another finite phase register.

This is a proof in the stated observation model. It is not a computational-time bound on physically tracing all crossings, and it gives no unrestricted LR conjecture proof. The old oracle model with known speeds is already different.

## Archive connections
[Gilbreath appended-cap hidden height decoder](https://github.com/eliottcassidy2000/math/commit/22f43f11548e99265de1deaed773cfe398a453be) has an exact marked crossing read that breaks an otherwise invisible height; [9×13 coupled odd residue orbits](https://github.com/eliottcassidy2000/math/commit/672f3367932ecb701df22e95e4c36106f7bed9ae) retains actual coupled coordinates rather than multiplying one-dimensional counts; [both-marked phase compression cost](https://github.com/eliottcassidy2000/math/commit/4e12672590199f5bc1823df4b0159a54ba8fc9ba) prices literal full wraps separately from endpoint phase. These are structural connections, not imported conjectures.
