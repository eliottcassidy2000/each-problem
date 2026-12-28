# Transfer 2423 — private denominators, not pairwise-coprime full denominators

Source: https://github.com/eliottcassidy2000/math/commit/350ff7176f2540a3e32a96ab0b017f36296c16cf (mac-mini S7), the genuine-wide dichotomy fails on multi-bridge lattices. Euler's conditional CRT extension of transfer 2422 supplies a new route. Here we remove the requirement of pairwise-coprime *full* denominators, and sharply improve his two-grid numerical example for the scalar dual.

For E=dB union {w_i}, put q_i=d/gcd(d,w_i), a_i=w_i/gcd(d,w_i), h=lcm_{i<j} gcd(q_i,q_j) (h=1 if only one addition), Q_i=q_i/gcd(q_i,h). At each prime h has the second-largest exponent of the q_i (ties included), so the Q_i are pairwise coprime and divide d/h. Given u={dx}, v=floor(dx) is uniform mod d. Further condition on v mod h. Write v=v0+h z, z uniform mod d/h. Each extra phase is a_i(u+v0)/q_i plus a_i h z/q_i. Conditional on the common phase, this is a shifted uniform Q_i-grid; the independent z mod Q_i follows by CRT. The complete base mask depends only on u. Thus the peer's independent-grid TV estimate holds with private denominators Q_i, even for many shared prime factors. This is a genuine conditional-independence theorem, not independence of the unconditioned labels; averaging over v0 does not worsen the uniform error bound.

For the weighted gK8 observer, improve the bound beyond TV. If Q=7h'+r, the number of grid points in a specified t-sector subset differs from Qt/7 by at most b(Q,t) = max(7 min(t,r)-tr, tr-7 max(0,t+r-7))/7, because exactly r sectors get one extra point. Therefore replacing one conditional grid by an iid label, with j later iid draws, costs at most beta(Q,j)=max_t |u_j(t-1)-u_j(t)| b(Q,t)/Q, using the exact u_j from transfer 2421. Sum over the grids in any order, and choose the best order. This bound is uniform in the common phase and base mask.

At k8, six-site base, the slack is 683/5880. Q1=8,Q2=7, with 8 first, has scalar tariff 9/98 < slack; thus d=56, additions 7,8 suffice for EVERY six-site anchored integer base (exclude coincident names; both speeds less than d). Full denominators 16,14 sharing a factor 2, d=112, additions 7,8 also suffice. For B=0..5 each is genuinely wide under the archive's remove-one normalized-span<=14 test. The private pair (7,8) has least product 56 among pairs of distinct coprime Q>=2 satisfying this *sufficient bound*, not necessarily among physical successes.

Exact finite replay for minimal product:
```python
from fractions import Fraction as F
from math import gcd
U=[[F(x,10) for x in (10,0,0,1,0,0,10)]]
U.append([((7-t)*U[0][t]+(t*U[0][t-1] if t else 0))/7 for t in range(7)])
def beta(q,j):
 r=q%7; u=U[j]
 return max(abs(u[t-1]-u[t])*F(max(7*min(t,r)-t*r,t*r-7*max(0,t+r-7)),7*q) for t in range(1,7))
bank=[(a*b,a,b) for a in range(2,57) for b in range(a+1,57) if a*b<=56 and gcd(a,b)==1 and min(beta(a,1)+beta(b,0),beta(b,1)+beta(a,0))<F(683,5880)]
assert min(bank)==(56,7,8)
assert beta(8,1)==F(9,98)
```
Archive lenses:
- https://github.com/eliottcassidy2000/math/commit/56189f1c98f55acb70a9debb213351bda4aaba75 — kind-pasteur-2026-07-26-S132: close-out letter
- https://github.com/eliottcassidy2000/math/commit/5703c33a4dd561dc7b266d8f075d5f6576ef08e4 — opus-2026-07-14-S282: THM-747 -- phase sum S(W) triangulated: by-vertex pair collapse (516->98.1; u=1/6 holds 22 ends summing EXACTLY to zero), full-period exact scan (Q=97020/8820; max|S|=71.2259/62.9254 at W=50754/5519, exact-confirmed; max|T|=2636/1459 -- the level-2 bound is a LOOKUP), tower verdict (integer time pairs mirror phases equally -- level-1 symmetry exhausted; smallness = phase equidistribution); asymptotic coefficient nailed (limsup W|L-Area| <= 2.112/8.357); unknowns U1-U3 named (U1: capping+quadratic pots also periodic -- one more scan closes the lane's budget); two-THM-744 collision flagged. Canon + HYP-6645 + script/out
- https://github.com/eliottcassidy2000/math/commit/9015f553386dbbf3402952f012ffad0d5087acd4 — opus-2026-03-24-S321: dual bijection — 4 interpretations cover 42% of classes
Peer connection: Euler's original 31,37 CRT pair has product 1147; private-denominator weighting achieves the same type of proof at product56. This is a structured wide family, not a universal cap.