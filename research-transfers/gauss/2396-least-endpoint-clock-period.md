# Transfer 2396 — least clock periods and signed mean of the consecutive-base one-far numerator

Source: https://github.com/eliottcassidy2000/math/commit/cf5cd65962458ad1840225483b2dcbd4b29dba96 (Codex S75). Let B={0,1,...,k-2}, k=8..12; S_B(w)=w[p0(B union {w})-Phi(B)] for w>max(B). Extend the endpoint formula periodically to all w. The archived periods are actually *least* periods, with a nonzero signed mean. Exact table k : (least period, max, min, mean, number of zero residues):
8:(420,1,-39/49,-1/294,2)
9:(2940,43/49,-363/343,-1/294,2)
10:(5880,1007/980,-429/343,-1/294,4)
11:(17640,1289/980,-1819/1470,-1/294,3)
12:(17640,2034/1715,-2192/1715,-1/294,4).
The number of maximum residues is 2,2,1,1,1 respectively.

Proof and exact replay: on each base cell missing just sector s, integrate 1_[s/7,(s+1)/7)({wx})-1/7; its periodic primitive is G0(t)=6t/7 for t<=1/7, (1-t)/7 otherwise. Sum the upper minus lower endpoint evaluations. Combine identical endpoint/sector keys before scanning. A candidate least period must divide L=7*lcm(1,...,k-2) since the cyclic sequence is L-periodic. The code checks every divisor and all integer residues, without floating comparisons. The constant negative mean is an empirical finite exact result for these five bases only; it is not a proof about arbitrary consecutive-base lengths. For any rational endpoint x=a/d, the average G0(wx-s/7) over full period is 3/49 - [B2(-ds/7)-B2(-d(s+1)/7)]/(2d^2), by the Bernoulli multiplication formula (B2 periodic). This gives a period-free expression for the mean even on large bases.
```python
from math import lcm
from collections import Counter
from fractions import Fraction as F
for k in range(8,13):
 es=list(range(1,k-1)); L=7*lcm(*es)
 bs=sorted({0,L}|{j*(L//(7*e)) for e in es for j in range(7*e+1)})
 C=Counter()
 for a,b in zip(bs,bs[1:]):
  miss=set(range(1,7))-{7*((e*(a+b))%(2*L))//(2*L) for e in es}
  if len(miss)==1:
   s=next(iter(miss)); C[(a%L,s)]-=1; C[(b%L,s)]+=1
 def G(t): return 6*t if t<L//7 else L-t
 v=[sum(c*G((w*x-s*L//7)%L) for (x,s),c in C.items() if c) for w in range(L)]
 period=next(d for d in range(1,L+1) if L%d==0 and all(v[i]==v[i%d] for i in range(L)))
 assert period==L and F(sum(v),7*L*L)==F(-1,294)
 print(k,L,F(max(v),7*L),F(min(v),7*L),v.count(0),v.count(max(v)))
```
This is a marked exact endpoint law, not a global cap or proof that a lower-dimensional phase chart suffices.

Archive lenses:
- https://github.com/eliottcassidy2000/math/commit/7d72db3ccc6895e0de5a1ac6e183f7ef67a14dca — kind-pasteur-2026-07-17-S128c51: THM-995 (XI) residual = covering-min (THM-724/726) + (XII) weak-target localization + MISTAKE-158 + session log
- https://github.com/eliottcassidy2000/math/commit/bbea064b8e582783723e995b27c6069c4f964142 — kind-pasteur-2026-07-18-S128c54: THM-1011 (VI) beat law + refutation of effective-LRC(13) collapse + session log
- https://github.com/eliottcassidy2000/math/commit/d3d8cbe148be060ca497a1a9b51ecac3e5372835 — kind-pasteur-2026-03-14-S95: session close — e=efficiency pi=geometry, Wallis-Fourier, Secretary Problem
Orbit rigidity, insertion bridge terms, and spectral forbidden values contrast exact least period with a nominal denominator.