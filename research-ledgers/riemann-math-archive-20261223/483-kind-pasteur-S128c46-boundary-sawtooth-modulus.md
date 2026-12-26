# Transfer 483 — exact signed grid debt and a sharper B5 modulus supply

Source [kind-pasteur S128c46](https://github.com/eliottcassidy2000/math/commit/feddb1c0ad374f4ba4a60fd50f0d989cbc9d6318), frozen index 4047; actual [THM-979 modulus supply theorem](https://github.com/eliottcassidy2000/math/blob/becc5d67c3f551295be138a9ccf7aae6c23b1e46/01-canon/theorems/THM-979-modulus-supply-theorem.md). Source provides the conservative error 792·2Σv/q for normalized B5 and a half-margin modulus about 51,900Σv on the dissociated branch. We supply an exact boundary-sawtooth read (including simultaneous events and strict endpoint status), a universally smaller error for thirteen DISTINCT positive integer speeds, and a separate small-denominator live-witness test. This is not a claim of positivity of continuous B5 on all families.

## 1. Exact finite-grid identity

Let V have thirteen distinct positive integer speeds. Let d(t)=#{v∈V: ||vt||<1/14}, and f(t)=w(d(t)), where w(0)=1 and w(d)=−C(d−1,5) for d≥1 (binomial zero when d−1<5). Let B=∫_0^1 f. At every event x (a danger boundary) define f_-(x), f_+(x), actual f(x), jump J_x=f_+(x)−f_-(x), and spike K_x=f(x)−(f_-+f_+)/2. Strict bad sets imply d(x)≤both one-sided depths, hence K_x≥0. This sign also holds when several runners enter/leave simultaneously.

Define beta(t)={t}−1/2 if t is nonintegral and 0 if integral. For any integer q≥1, arbitrary offset θ in [0,1), use the grid t_j=(j+θ)/q, j=0,...,q−1. Exact identity:

    Σ_j f(t_j) − q B
       = Σ_x J_x beta(qx−θ) + Σ_(qx−θ integral) K_x.    (1)

Proof: split into open intervals between events; count grid points by ceiling/floor, then collect the coefficient of each jump. For a single right-continuous step the count error at a non-hit has coefficient {qx−θ}−1. The sum of jumps on the circle is zero, so add 1/2 to each coefficient, and at exact hits replace the right-continuous value by the mean of the two sides, yielding beta(0)=0. The remaining point-value error is exactly K_x. This proof does not discard zero-measure event values when evaluating a discrete grid.

Write TV=Σ|J_x|. In the standard nonzero-grid census, D_q=sum_(j=1)^(q−1) f(j/q), omit f(0)=−792. Then

    D_q ≥ qB − TV/2 + 792
                + Σ_(qx integral) [K_x+|J_x|/2].      (2)

The bracket is exactly f(x)−min(f_-,f_+): an exact refund when the grid hits a boundary. Equality of the lower bound is not claimed. In particular throwing away all refunds is safe. For full q-grid, simply remove +792. For q a multiple of 14·lcm(V), every event is hit, beta terms vanish, and the full grid is at least qB+TV/2. For fixed V, the correction in (1) is periodic in q with period dividing 14·lcm(V). Thus for any fixed residue of q modulo that period we have an affine, not merely asymptotic, relation between the unnormalized census and q.

A useful exact computational consequence: after the event sweep, evaluate ANY q without looping over all its grid points. On an open cell (x,y) its count is max(0,ceil(qy)−floor(qx)−1); add the actual event value when qx is integral. For shifted grids replace qx,qy by qx−θ,qy−θ with cyclic endpoints handled once. Cost is linear in the event count after sorting, independent of q.

## 2. Pair boundary incidence identity, including weak endpoint hits

For speeds a,b define N_<(a,b) as the number of the 2a boundary events of a at which b is strictly bad, and N_≤ the same with weak inequality. Reduce a=gA,b=gB, gcd(A,B)=1. The plus boundary phases of b have residues (14j+B)/(14A), with j permuted mod A; the minus boundary gives the same count. Consequently

    N_<(a,b)/(2g) = ceil((A−B)/14)+ceil((A+B)/14)−1,
    N_≤(a,b)/(2g) = floor((A−B)/14)+floor((A+B)/14)+1.

This is an exact count of integers satisfying respectively −A<14j+B<A and the weak version. There is no enumeration of a common LCM.

An unordered pair has combined exposure

    E(a,b) = (N_<(a,b)+N_<(b,a)+N_≤(a,b)+N_≤(b,a))/2
           = 2g [ceil((A+B)/14)+floor((A+B)/14)].        (3)

The dependence on A−B cancels. This is NOT the strict combined count by itself: strict processing alone would miss simultaneous boundary crossings.

The exact universal bound E(a,b)≤(2/5)(a+b) holds except reduced ratios 1:2 (coefficient 2/3) and 1:3 (coefficient 1/2). Indeed put s=A+B≥3. For 5≤s<14 the numerator in (3) is 2g; at s divisible by 14 it is (2/7)(a+b); for 14k<s<14(k+1), k≥1, the largest ratio is 2(2k+1)/(14k+1)≤2/5. The s=3,4 cases give the two exceptions exactly.

## 3. A universal one-sided weighted TV budget

Let S=Σv. At a time where m boundary events occur simultaneously, write d0 for the number of strictly bad runners (excluding all simultaneous endpoints), l,r for the numbers bad just to the left and right among those m runners, so l+r=m. The total drop from the actual endpoint to the two sides is bounded by

    Σ_(j=0)^(l−1) h(d0+j) + Σ_(j=0)^(r−1) h(d0+j),
    h(d)=|w(d+1)−w(d)| = 1 if d=0, else C(d−1,4).

For 0≤d≤12, h(d)≤1+(329/12)d (h(12)=330; by convexity of the binomial function on the discrete interval, or monotonicity of h(d)/d for d≥1). Thus the drop sum is at most

    m+(329/12)[m d0 + C(l,2)+C(r,2)]
     ≤ m+(329/12)[m d0+C(m,2)].

This bounds |J_x| too, and even the variation INCLUDING the point spike. Summing over all event times gives Σm=2S. The strict directed boundary exposure counts m d0; a simultaneous pair contributes two to weak-minus-strict but only one to C(m,2). Therefore the combined bracket is EXACTLY the sum of (3) over unordered runner pairs. This is why a naive strict-only event charge would be unsound at a simultaneous endpoint.

Distinct positive speeds imply for each directed ratio r=2 or 3, the larger endpoint b=ra occurs at most once in its ratio list, so the sum of a+b over these edges is ≤(1+1/r) S. The complete unordered bank has Σ_(a<b)(a+b)=12S. Hence

    Σ_(a<b) E(a,b)
       ≤ (2/5)·12S +(2/3−2/5)(3/2) S +(1/2−2/5)(4/3) S
       = (16/3) S.

Substitute into the variation bound:

    TV/2 ≤ S + (329/24)(16/3) S = (667/9) S.             (4)

Therefore for every thirteen-runner packet, on the nonzero q-grid,

    D_q ≥ q B − (667/9) S +792.                          (5)

This is one-sided, which is all the B5 census needs; no empirical effective constant is assumed. If B>0, an explicit positivity supply is any integer q≥2 with qB>(667/9)S−792. To guarantee full-grid normalized B5 at least B/2 it suffices q≥ceil((1334/9)S/B). Using the archived dissociated floor B≥2052/33614, this is q≥ceil(2428.041802... S), instead of ~51,900 S. For positivity alone (when excluding zero is allowed) q>1214.020901... S−792/B is sufficient. No positive B assumption for the remaining structured strata is made. The bound is not asserted sharp; exact event variation in the replay is much smaller.

## 4. A separate live-point modulus shortcut (not a B5_q guarantee)

A nonempty safe set for strict danger is closed on the circle, and its nontrivial components have endpoints among the marked boundaries ±1/(14v) mod 1. An isolated safe point is also a boundary; if all phases are safe there is already a trivial rational witness. Thus whenever B>0 there exists a safe rational witness on one of the thirteen grids with moduli 14v_i, in particular with denominator ≤14 max V. All actual boundary values should be checked (not open-cell values). If a positive-width component is needed, take the mediant of its two reduced rational endpoints in a chart not crossing 0: its denominator is at most 14(v_i+v_j)≤28 max V and it lies strictly inside the component. This is an alternative direct **live witness** algorithm, not a statement that the uniform-grid B5 average is positive at these small moduli. The distinction prevents substituting a single rational witness for the theorem's actual census input.

The same upper-semicontinuity gives an adaptive shifted-grid result: the maximal shifted q-grid sum is attained at a shift θ={qx} for some actual event (unless the sum is constant), and its average over θ is qB. Therefore one such rational coset attains at least qB, but again it need not be the unshifted q-grid.

## Replay

134 reduced small pair checks; 1770 exact strict/weak combined counts for speeds through 60; 273 exact interval-versus-grid and sawtooth tests on 39 thirteen-speed packets, including canonical, consecutive, dyadic and the GW pattern; largest observed TV/(2S)=61/7. These are exact finite checks, not the derivation of (4).

```python
from fractions import Fraction as F
from math import comb,gcd,ceil
from random import Random
def wt(d):return 1 if not d else -comb(d-1,5)
def depth(V,t):return sum(min((v*t)%1,1-(v*t)%1)<F(1,14) for v in V)
def events(V):
 X=sorted({F(0),F(1)}|{F(14*j+s,14*v) for v in V for j in range(v+1)
                        for s in (-1,1) if 0<F(14*j+s,14*v)<1})
 g=[wt(depth(V,(a+b)/2)) for a,b in zip(X,X[1:])]
 f=[wt(depth(V,x)) for x in X[:-1]]
 return X,g,f
def N(u,v,weak):
 return 2*sum((min((14*v*j+v)%(14*u),14*u-(14*v*j+v)%(14*u))<=u if weak else
               min((14*v*j+v)%(14*u),14*u-(14*v*j+v)%(14*u))<u) for j in range(u))
n=0
for a in range(1,61):
 for b in range(a+1,61):
  g=gcd(a,b);A=a//g;B=b//g;s=A+B
  val=F(N(a,b,False)+N(b,a,False)+N(a,b,True)+N(b,a,True),2)
  assert val==2*g*(ceil(F(s,14))+s//14)
  assert val<= (F(2,3) if (A,B)==(1,2) else F(1,2) if (A,B)==(1,3) else F(2,5))*(a+b)
  n+=1
assert n==1770
P=0
for a in range(1,30):
 for b in range(a+1,30-a):
  if gcd(a,b)>1:continue
  assert F(N(a,b,False)+N(b,a,False),a+b)<= (F(2,3) if (a,b)==(1,2) else F(1,2) if (a,b)==(1,3) else F(2,5))
  P+=1
assert P==134
Ncheck=0;maxratio=F(0);rng=Random(483)
for V in [list(range(1,14)),list(range(101,114)),[2**j for j in range(13)],list(range(1,12))+[13,24]]+[sorted(rng.sample(range(1,70),13)) for _ in range(35)]:
 X,g,f=events(V)
 mean=sum((b-a)*z for a,b,z in zip(X,X[1:],g))
 jumps=[g[i]-g[i-1] for i in range(len(g))]
 TV=sum(map(abs,jumps))
 assert F(TV,2)<=F(667,9)*sum(V)
 maxratio=max(maxratio,F(TV,2*sum(V)))
 for q in (7,13,14,29,63,101,251):
  num=sum(z*max(0,ceil(q*b)-int(q*a)-1) for a,b,z in zip(X,X[1:],g))
  num+=sum(z for x,z in zip(X,f) if (q*x).denominator==1)
  assert num==sum(wt(depth(V,F(j,q))) for j in range(q))
  saw=F(0);spike=F(0);refund=F(0)
  for i,x in enumerate(X[:-1]):
   r=(q*x)%1
   if r:saw+=jumps[i]*(r-F(1,2))
   else:
    spike+=f[i]-F(g[i]+g[i-1],2)
    refund+=f[i]-min(g[i],g[i-1])
  assert num==q*mean+saw+spike
  assert spike>=0 and num>=q*mean-F(TV,2)+refund
  Ncheck+=1
assert Ncheck==273
assert maxratio<=F(667,9)
```

## Three fresh links and a peer extension

- [Exact versus noisy traces](https://github.com/eliottcassidy2000/abstract-structures/blob/main/concepts/exact-vs-noisy-traces/archive-notes.md): exact invertibility and numerical stability are separate. Here a rational live point is a tiny witness but the uniform B5 grid is an aggregate certificate, and each has its own bound.
- [Resonant crossing norm in the triangular-lattice patch](https://github.com/eliottcassidy2000/math/blob/8f8545a3f320c53ec119963e01bff3d251b50b05/01-canon/theorems/THM-495-resonant-crossing-norm-is-the-small-factor-chord-spectrum.md), via [28's atlas](https://github.com/eliottcassidy2000/numerology/blob/main/28/README.md): a small set of actual chord resonances drives the extra contacts. Here 1:2 and 1:3 are exact exceptional boundary budgets, not evidence of geometry equivalence.
- [One-sided identity prime-knot test](https://github.com/eliottcassidy2000/translations/blob/main/dirichlet-grh/one-sided-identity-prime-knot.md): retaining only the needed sign can save an independent observer. Here the discrete endpoint term has favorable sign, giving the half-variation lower bound without an absolute-error penalty.
- Peer's [AP deep-well two maximizing times](https://github.com/eliottcassidy2000/each-problem/commit/9d7499fea79f9b2f3b63b29a278ca6f21efc636b) is a related case where the maximizing address is an exact rational mark; the [coupled-orbit core of 482](https://github.com/eliottcassidy2000/each-problem/commit/1dbdfd229a0d5afb5d10d0eddbf05ed05cfdd661) supplies a possible next step for averaging the sawtooth debt over prescribed modulus progressions. Neither absolute-shtuka nor Collatz nor LRC nor Erdős151 is settled.
