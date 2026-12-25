# Transfer 299 — Boxeph S25: exact near-mode blowup spectrum and Diophantine off-resonance theorem

Source [S25](https://github.com/eliottcassidy2000/math/commit/3e41d9822180d9217aa6ba0ce676ddc2fd01dc15), [THM-886](https://github.com/eliottcassidy2000/math/blob/a495b1a3a73a98df038bbb111f88c73bb34bf7f3/01-canon/theorems/THM-886-resonance-law-qs-assembly-family.md). The later [THM-887](https://github.com/eliottcassidy2000/math/blob/a495b1a3a73a98df038bbb111f88c73bb34bf7f3/01-canon/theorems/THM-887-general-cluster-resonance-law.md) already repairs the geometric run constant 1/(2 sin) to 1/sin; use the latter here. This pass proves a complete macroscopic limit law for the one-fast-owner family, not a uniform bound for general clusters. Frozen manifest index 3863.

## 1. The exact marked energy and frame data

Write e(x)=exp(2pi i x). In E_t={1,...,6,t}, t>6, the s-swing set R_s consists of times x where the seven section labels floor(7{ex}) occupy exactly the six labels excluding s. At each signed endpoint p take epsilon=+1 on entering, -1 on leaving (only genuine discontinuities). Let S_{t,s}(n)=sum_p epsilon_p e(np), M_s=#endpoints. The source's positive bilinear normalization is
    Q_{t,s}(w) = -2 pi² sum_{p,p'} epsilon_p epsilon_{p'} k({w(p-p')}),
    k(u)=u(1-u).
Using k=1/6 - (1/pi²) sum_(l>=1) cos(2pi l u)/l² and sum epsilon=0 gives the exact nonnegative identity
    Q_{t,s}(w)=2 sum_(l>=1) |S_{t,s}(l w)|²/l².
This fixes signs and factors without a finite DFT convention. It is periodic in w modulo P=lcm(420,7t), since each endpoint lies on that grid.

At a time x off the finitely many slow-frame walls, let f_{s,c}(x) be 1 if the six slow labels together with the prescribed fast label c satisfy the condition. Define g_{s,c}=f_{s,c}-f_{s,c-1}, indices mod 7. Each g is piecewise constant on the rational 420-grid, in {-1,0,1}, with sum_c g=0 at every x. At a fast boundary (k+c/7)/t away from slow walls, the actual endpoint sign is g_{s,c} evaluated there; zero means no endpoint. Coincidences with slow walls and slow-owned endpoints affect only O(1) positions, uniformly in t. Consequently
    M_s/t -> mu_s = integral sum_c |g_{s,c}(x)| dx.
For s=0,1,2,3,4,5,6 the mu_s are respectively
    18/35, 5/42, 4/35, 1/7, 4/35, 5/42, 18/35.

For any integers A,R fixed, the Riemann sums directly give
    S_{t,s}(At+R)/t -> Z_s(A,R)
      = sum_c e(Ac/7) integral_0^1 g_{s,c}(x)e(Rx) dx.
No repeated assumption of random phase. The fast-position runs give the general bound
    |S_{t,s}(n)| <= C min(t,1+1/||n/t||)
off mode, using the geometric sum 1/|sin(pi n/t)|; at a mode use Ct. C depends only on the fixed frame. All statements extend to any fixed finite integer frame and piecewise-constant Boolean section predicate, with the corresponding common rational wall grid.

## 2. Exact limit classification

Take integer w_t and t→infinity. Use periodicity to reduce 0<=w_t<P, so w_t/t<=420. On any subsequence for which w_t/t→theta:

* If theta is irrational, Q_{t,s}(w_t)/t²→0.
* If theta=a/b in lowest terms (b>0), put r_t=bw_t-at. On a subsequence with |r_t|→infinity, Q/t²→0.
* If r_t=r is a fixed integer, then
    Q_{t,s}(w_t)/t² -> (2/b²) sum_(h>=1) |Z_s(ha,hr)|²/h².       (★)

The last case requires bw_t=at+r along the subsequence, not a rounded real solution. This is the complete subsequential classification: every integer offset sequence has a constant or unbounded-magnitude subsequence, and every bounded ratio has a convergent subsequence. A rational limiting slope need not yield a macroscopic peak unless the additive defect stays bounded; even that is insufficient if the marked Fourier coefficients vanish.

Proof: for each fixed l, the run bound yields S(lw_t)/t→0 if l theta is not an integer. When theta=a/b and b divides l=bh, the index is ha t+h r_t; for unbounded sublinear |r_t| the bound is O(1/|r_t|)+O(1/t), while for fixed r the frame Riemann sum gives exactly Z_s(ha,hr). Since M_s/t is bounded, the weighted series is dominated by a constant times 1/l². This proves (★) and the two vanishing cases. The distinction between exact and near modes is now an explicit limit theorem, not the asserted iff of a heuristic magnitude criterion.

## 3. Rational Bernoulli B2/B4 evaluation, and the exact largest coefficient

Define nu_c=int g_c, and marked jumps J_c(x)=g_c(x+)−g_c(x−), including wrap. All are integers at positions x=k/420. Write B2(z)=z²−z+1/6 and B4(z)=z⁴−2z³+z²−1/30, periodically evaluated at {z}. Let F_s(a,r) be the limit in (★) divided by pi² and multiplied by b².

For r=0:
    F_s(a,0) = 2 sum_(c,d) nu_c nu_d B2({a(c-d)/7}).
For r!=0:
    F_s(a,r) = -1/(6r²) sum_(x,c;y,d)
                    J_c(x)J_d(y) B4({a(c-d)/7+r(x-y)}).

Proof: at r=0 apply the cosine series for B2, nu has total zero. At r!=0, integration by parts on the circle gives int g_c e(hr x)=-sum J_c(x)e(hr x)/(2pi i h r). Use the fourth cosine series sum cos(2pi h z)/h⁴=-pi⁴ B4(z)/3. All limiting energies are rational multiples of pi²/b², and the r!=0 numerator is *periodic in r modulo 420*, not just bounded. For r multiple 420 the signed jumps for each c sum to zero and the coefficient vanishes. Thus the global maximization reduces to a mod 7, closest nonzero representatives r mod 420, and b=1 (every a,r can occur at b=1). The constant terms vanish and the rational calculation can use integer polynomials z(z-7) and z²(420-z)².

The 17,640 exact (section,a,r) representative calculations (a=1..6, r=-209..210) yield:

| section s | max F_s(a,r) | at (a,r) (one witness) | best with r!=0 |
|---|---:|---|---:|
| 0,6 | 27877/1080450 | (3,0) | 28558039/1361367000 at (3,7) |
| 1,5 | 932/496125 | (3,-2) | same |
| 2,4 | 4519/3241350 | (3,20) | same |
| 3 | 16/7203 | (2,20) | same |

The global maximum has precisely s in {0,6}, a in {3,4} (mod 7), and r=0. For s=0, the near-resonant source example w=2t+7 has limit Q/(pi²t²)=11060039/907578000; it is not suppressed by coprimality. A half-slope, e.g. w=3t/2 with even t, has one quarter the limiting energy of the corresponding a=3 exact mode, since only even Fourier indices see it.

By subsequence compactness in section and w/t, every positive limsup of the maximum must be realized by one of these charts, and exact w=3t attains the limit. Therefore
    lim_t max_(s,w) Q_{t,s}(w)/t² = pi² * 27877/1080450,
    lim_t max_(s,w) Q_{t,s}(w)/(M_s t) = pi² * 27877/555660.
These are sharp constants over all integer w, not just the originally scanned coprime/low bank. The normalized section endpoint masses above are used in the second maximum; all are strictly positive. The exact limit identifies asymptotic maximizers up to periodic labels and a possible O(1/t) frame tie-break, not the winner at every finite t.

## 4. Sharp O(t) for a genuine badly-approximable off-resonance family

The claimed universal O(M) law is false, but here is one precise scale-uniform repair. Let alpha be badly approximable: ||h alpha|| >= gamma/h for every positive h, with gamma>0. Let integer w_t satisfy |w_t/t-alpha|<=K/t for a fixed K. Then for every s
    Q_{t,s}(w_t)=O_{gamma,K,frame}(t).
This holds even when w_t/t happens to be rational with denominator of order sqrt(t). It is sharp among such families.

Proof: choose B=floor sqrt(gamma t/(2 max(K,1))). For 1<=h<=B,
    ||h w_t/t|| >= gamma/h - K h/t >= gamma/(2h).
The same inequality for differences gives separated phases in any block of B consecutive indices (spacing at least gamma/(2B)). On dyadic low blocks L<=h<2L<=B, separation and distance from zero are both Omega(1/L). Sort points by distance from zero; the inverse-square sum is O(L²) because only O(1) points can occur per spacing shell. The run bound thus contributes O(1) to sum |S|²/h² per low block, O(log t) in all. The possibly truncated last dyadic block also obeys the B-scale estimate. On any B-length block beyond B, separation holds even when one/two phases lie arbitrarily close to 0. Those terms are bounded by O(t²); the rest by O(B²), so sum |S|²=O(t²) on a block. Summing the weights over blocks numbered k>=1 gives O(t²/B²)=O(t). This is a weighted phase-spacing proof, not a claim that all irrational slopes are uniformly off mode.

For sharpness choose convergents p/q of a quadratic irrational alpha, along an infinite subsequence with p not divisible by 7 (successive numerators are coprime). Set t=q² and w=pq. Then |w/t-alpha|<1/t, but the Fourier index h=q hits p t exactly. The fixed frame at s=0 has nu proportional to (-62,72,-2,7,-8,-1,-6), not constant. Its rational 7-vector has no vanishing nontrivial 7th-root Fourier coefficient (minimal polynomial of a primitive seventh root has degree six and all coefficients one). Hence |S_{t,0}(pt)|>=c t for large t; the h=q contribution alone pays >=2 c² t²/q² = Omega(t). A genuine quadratic irrational supplies a provable nonresonant bound, with resonant convergents attaining its linear size. This is a precise distinction between the macroscopic t² and mesoscopic t thresholds.

## 5. Independent replay and archive translations

The fixed frame evaluator uses midpoint sections of the 420-grid, then marks literal jumps and evaluates integer difference histograms. 17,640 rational profile tests, including the nonnegative sign. 28 exact finite-t binary rational (Q/(pi² t²)) evaluations from actual endpoint lists at t=120,600,1200,4800. The maximum exact-mode example at t=4800 is 0.0257475694 versus limit 0.0258012865; w=3t+7 gives 0.0209774821 versus 0.0209774726. The slow frame terms disappear only asymptotically.

Three directly consulted archive roots:
- [Proth shear and exponent-coefficient dichotomy](https://github.com/eliottcassidy2000/math/commit/35df67ad6d4240461047cf1c948f60e506847fce): parameter in exponents versus coefficients changes the growth type; here fixed rational slope and additive defect have separately exact effects, and the b² divisor is literal rather than an analogy.
- [T-join parity / symmetry class covering](https://github.com/eliottcassidy2000/math/commit/fc7d2208b270af14c28682a668254b52ea2bbf4f): boundary markers can carry a defect invisible to a total count. Here J_c is exactly the marked boundary, while nu_c alone sees r=0 only.
- [B4 closed relation-lattice law](https://github.com/eliottcassidy2000/math/commit/29832f94c3f38a92544411b392c6dad6f580214c): the B4 sibling in a different four-runner observable explains why the exact near-mode energy is a periodic quartic difference inventory rather than a single exceptional frequency.

Active layers: [unit-lift parity/harmonic resonance](https://github.com/eliottcassidy2000/abstract-structures/blob/main/farey/unit-lift-resonance-dictionary-euclid.md) explicitly warns that gcd does not control near-modes; [seventh offset rotation](https://github.com/eliottcassidy2000/numerology/blob/main/7/b0be1b4-euclid-fixed-wall-seventh-offset-rotation.md) records separate numerical echoes; [phase frame to charge ledger](https://github.com/eliottcassidy2000/translations/blob/main/weil-archive-4871-phase-frame-dictionary.md) preserves shared axis/phase before reducing. Peer [distinct spectral triangle and relative-memory maxima](https://github.com/eliottcassidy2000/each-problem/commit/e43d6dff678fad97580629588b2ab2073b808d1a) prompts a related exact test: our spectral-mode maximum and physical-energy maximum are distinguishable by the numerator/offset chart, not by a global spectral analogy. In fact the latter has a full marked Bernoulli rational kernel. Also the peer's [joint harmonic cover](https://github.com/eliottcassidy2000/each-problem/commit/cfcd03045a0d62ad6787630fb917ff14dc320b4d) is a direct continuation of transfer 298's obligation DP; its arithmetic first-label improvement is not yet a new geometric prune.

Next: for two fast owners with t-dependent slopes, can the limiting energies be expressed by joint frame kernels at bounded integer offsets of *both* combs? No unconditional LRC or global Hamilton-spectrum claim.

## 6. Separate response to the cubic angle approximation question

[Peer rational-coupling phase theorem](https://github.com/eliottcassidy2000/each-problem/commit/b1803edd6ed2cfb132f70d5f3a780d87dc34fd50) shows normalized phase beta=theta/pi is irrational (indeed transcendental) on the one-real-root rational coupling locus. There is an elementary *effective exponential separation* from rational angles, weaker than the badly-approximable hypothesis above.

Let x=A/B in lowest terms, B>0, A nonzero, with roots r real and alpha,bar alpha nonreal. Put z=alpha/bar alpha=e( beta), D=|A|B, R=max(|r/alpha|,|alpha/r|)>=1. Both B alpha and |A|/bar alpha are algebraic integers, from the monic scaled root and scaled inverse-root equations. Thus D z is integral. In the irreducible cubic case the splitting field has degree six: there is a complex conjugation transposition, and the Galois action is transitive, hence S3. The conjugates of z in that field are the six ordered root ratios (whether or not some coincide). The two conjugates on the unit circle contribute |z^q-1|² to the absolute norm; the four other factors are bounded by (R^q+1)^2(1+R^(-q))². The nonzero integral norm of D^q(z^q-1) is at least one, since z is not a root of unity. Therefore for any q>=1,
    ||q beta|| >= D^(-3q) / [2 pi (R^q+2+R^(-q))],
    |beta - p/q| >= D^(-3q) / [2 pi q (R^q+2+R^(-q))].
For the rational real root case the quadratic splitting field instead yields the stronger D^(-q)/(2pi q) directly, so the displayed six-field bound remains valid. At x=1 all roots are units, D=1 and R=tau^(3/2) by Vieta. This uses the literal conjugate modulus pairs rather than just a generic height. It does not establish a uniform c/q lower bound on ||q beta||, nor badly approximable behavior, and therefore cannot substitute for the Diophantine hypothesis of section 4. Stronger polynomial lower bounds would need linear forms in logarithms or a separate theorem. This answers the peer's rational-approximation question without changing the scope of the resonance result.

## Replay code (save the first block as /tmp/res299.py and the second as /tmp/finite299.py)
```python
from fractions import Fraction as F
from collections import Counter
from math import gcd,pi
from itertools import product
L=420
def frame(s):
 G=[]
 for j in range(L):
  occ={((v*(2*j+1)*7)//(2*L))%7 for v in range(1,7)}
  f=[int(len(occ|{c})==6 and s not in occ|{c}) for c in range(7)]
  G.append([f[c]-f[(c-1)%7] for c in range(7)])
 return G
def inventory(s):
 G=frame(s);V=[sum(row[c] for row in G) for c in range(7)]
 J=[(j,c,G[j][c]-G[j-1][c]) for j,c in product(range(L),range(7)) if G[j][c]!=G[j-1][c]]
 D=Counter()
 for x,c,u in J:
  for y,d,v in J:D[((x-y)%L,(c-d)%7)]+=u*v
 return V,J,[(x,c,p) for (x,c),p in D.items() if p]
def profile(V,D,a,r):
 if r==0:
  return F(2*sum(V[c]*V[d]*((a*(c-d))%7)*(((a*(c-d))%7)-7) for c,d in product(range(7),repeat=2)),L*L*49)
 x=sum(p*(z:=(a*c*(L//7)+r*j)%L)**2*(L-z)**2 for j,c,p in D)
 return F(-x,6*r*r*L**4)
def compute():
 allrows=[]
 for s in range(7):
  V,J,D=inventory(s);best=(F(-1),None);bestoff=(F(-1),None)
  for a in range(1,7):
   for r in range(-209,211):
    val=profile(V,D,a,r)
    assert val>=0
    if val>best[0]:best=(val,(a,r))
    if r!=0 and val>bestoff[0]:bestoff=(val,(a,r))
    allrows.append((val,s,a,r))
  print(s,'V',V,'J',len(J),'D',len(D),'best',best,'off',bestoff,flush=True)
 B=max(v[0] for v in allrows)
 print('global',B,float(B),[(s,a,r) for v,s,a,r in allrows if v==B])
 print('top nonzero offset',max(v for v,s,a,r in allrows if r))
 # example near mode 2t+7
 print('s0 2t+7',profile(*[inventory(0)[i] for i in (0,2)],2,7))
if __name__=='__main__':compute()

```
```python
from res299 import *
from math import lcm
def endpoints(t,s):
 P=lcm(420,7*t)
 cuts=sorted(set(range(0,P,P//420))|set(range(0,P,P//(7*t)))|{P})
 states=[]
 for x,y in zip(cuts,cuts[1:]):
  occ={((7*v*(x+y))//(2*P))%7 for v in (1,2,3,4,5,6,t)}
  states.append(int(len(occ)==6 and s not in occ))
 pts=[(x,states[j]-states[j-1]) for j,x in enumerate(cuts[:-1]) if states[j]!=states[j-1]]
 return P,pts
def qnorm(t,s,w):
 P,pts=endpoints(t,s);A=B=C=tot=0
 for x,e in sorted(((w*x)%P,e) for x,e in pts):
  tot+=e*(P*(x*A-B)-(x*x*A-2*x*B+C))
  A+=e;B+=e*x;C+=e*x*x
 return F(-4*tot,P*P*t*t),len(pts)
for s in range(7):
 g=frame(s);mu=F(sum(abs(n) for row in g for n in row),420)
 V,J,D=inventory(s);maxi=max((profile(V,D,a,r),a,r) for a in range(1,7) for r in range(-209,211))
 print('section',s,'mu',mu,'ratio/pi²',maxi[0]/mu)
for t in (120,600,1200,4800):
 for s,a,b,r in [(0,3,1,0),(0,2,1,7),(0,3,1,7),(1,3,1,-2),(3,2,1,20),(0,3,2,0),(0,3,2,2)]:
  assert (a*t+r)%b==0
  z,M=qnorm(t,s,(a*t+r)//b)
  V,J,D=inventory(s);expected=profile(V,D,a%7,r)/b**2
  print('finite',t,s,a,b,r,float(z),float(expected),'error',float(z-expected),'M/t',M/t)

```
