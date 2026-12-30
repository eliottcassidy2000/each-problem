# Klein S119 transfer: exact maximizer for every tail, every consecutive core

Source https://github.com/eliottcassidy2000/math/commit/840f1d5ea229933009bd441facf1a7df582f1185 gives the Lean-checked deep-well witness at the cyclotomic fraction. Extend the witness to an exact upper-and-lower theorem.

For n>=3 and integer V>=n, let L be the maximum clearance of the core [1,n-1] plus the tail V. Then:
  if n does not divide V, L=1/n;
  if n divides V, L=V/(n(V+1)).
The first case follows at t=1/n and the core pigeonhole upper bound. In the second, t=V/(n(V+1)) has all core multiples between t and 1-t, and Vt=V/n - V/(n(V+1)), giving exact tail clearance t. To prove the upper bound, suppose clearance h>V/(n(V+1))>=1/(n+1). The previous Farey lemma with m=n-1 shows t=j/n+u with |u|<=1/n-h. Since V is divisible by n, ||Vt||<=V|u|<h, contradiction. Equality for V=n (ordinary AP) included.

In Klein's original notation N>=4 the core [1,N-2] has n=N-1. Covering all moduli 2,...,N forces V a multiple of N(N-1); on V=kN(N-1) the exact maximum is kN/[kN(N-1)+1], strictly increasing in k. Thus the pronic deep well uniquely minimizes clearance in that single-defect covering sector, with value N/(N^2-N+1). This is a full all-height proof of the restricted minimization, not a global covering lower bound.

Exact replay: enumerate the break candidates q=a+b or |a-b| (including q=2a) and k/q in [0,1/2], compare min(a*k mod q,q-a*k mod q)/q by cross product. Every positive maximum is an intersection or a half-integer peak, so this is exhaustive. m=2..10 and V=m+1..60 yield 486 banks and 139151 literal reads, all agree with formula.
