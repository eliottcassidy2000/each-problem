# The p=17 autocorrelation energy gap via doubling-cycle parity

Source [Weil spectral degree and energy strata](https://github.com/eliottcassidy2000/each-problem/blob/6d585018b2ed3b47d5866e7e724e19ec2a30554a/tournaments/weil-s56b-prime-spectral-degree-strata-20270101.md), read through EOF. The source computes minimum 128 at p=17 by 256-word enumeration and challenges a structural proof; here only eight normalized candidates remain after the exact parity equation.

Let S subset F_17^× be skew (one site per antipodal pair), s its skew ±1 sign function with s(0)=0. Write N_j=|S∩(S+j)| and C_j=4N_j−15 for j≠0. Source energy E=sum_(j≠0)(C_j+1)^2 has floor 64 because C_j+1=4N_j−14≡2 mod4. If floor is attained, N_j is 3 or4, and exactly eight of each since sum_(j≠0)N_j=8*7=56. Define B={j:N_j=3}. In F_2[Z/17], using the indicator group ring polynomial P of S and J the all-ones group-ring vector, skewness gives P^*=J+1+P (inversion) and PJ=8J=0. Therefore PP^*=P+P²=P+P(X²). Literal coefficient parity says B=S Δ 2S, also at zero (both sides zero). Consequently at each nonzero x, s(2x)=-s(x) exactly when 2x∈B.

Multiplication by 2 has exactly two 8-cycles, the QR and NQR classes. Since 2^4=−1, the sign flips an odd number of times on each four-step half, and the antipodal symmetry repeats that count on the other half. The number of flips on each cycle is therefore 2 or6. The total |B|=8 forces one sparse cycle and one dense cycle. By multiplicative rescaling, put the sparse cycle on the squares and its two flips at ±1. Dense flips are then all nonsquares except ±b, b=3,5,6,7. Global negation lets s(1)=+1. Choose s(3)=e=±1 for the second cycle. All eight candidates are uniquely determined by these marks and the recurrence s(2x)=(-1)^{1_B(2x)}s(x).

Exact N_1 for (b,e)=(3,−),(3,+),(5,−),(5,+),(6,−),(6,+),(7,−),(7,+) is [5,5,1,5,3,7,3,5]. Because 1∈B, N_1 must be 3. Only b=6,e=− and b=7,e=− survive. In the former N_5=1 rather than the required3; in the latter N_4=6 rather than the required4. Hence no floor solution.

More explicitly: each jump from |C_j+1|=2 to >=6 increases its square by at least32, and C_j=C_-j, so next possible energy is at least128. Literal skew set S={1,4,9,10,11,12,14,15} attains128 with C_1..C_8=(1,-3,5,-3,-3,1,-3,-3). The minimum is therefore exactly128, proved without the full 256-word census.

Replay:
```python
p=17
QR={i*i%p for i in range(1,p)}
NQR=set(range(1,p))-QR
for b in [3,5,6,7]:
 for e in [-1,1]:
  B={1,16}|(NQR-{b,p-b})
  s=[0]*p
  for start,t in [(1,1),(3,e)]:
   x=start
   for _ in range(8):
    s[x]=t
    x=2*x%p
    if x in B:t=-t
  N=[sum(s[i]==s[(i+j)%p]==1 for i in range(p)) for j in range(p)]
  assert any(N[j]!=(3 if j in B else 4) for j in range(1,p))
  print(b,e,N[1],N[5],N[4])
```
This is a genuine p=17 energy proof, not an unrestricted general Fermat-prime energy statement, Hamilton extremality, or Chan–Pak proof. Slack 1798815470.260579.