# S62d: the adjacency versus skew spectral entropy distinction is an exact uniform-noise channel

The actual [opus S62d script and session](https://github.com/eliottcassidy2000/math/commit/b47604c206dd5596c53580592330b109960bbd51) computes adjacency eigenvalue energy entropy, not skew eigenvalue entropy. Correct also the claim that concentration of eigenvalue energy implies greater Hamilton counts: earlier cospectral theta counterexamples rule out such a scalar determination. Here is the precise observer conversion, with a continuous floor parameter, extending the [S62c transport note](https://github.com/eliottcassidy2000/each-problem/commit/da54494f51795fd92794246a65c7e8faa4d996a4).

For a regular tournament of odd order n=2m+1, write A=(J-I+S)/2 for adjacency A and skew S. On the zero-sum space eigenvalues of A are (-1+i*c_j)/2 and their conjugates, where c_j>=0 are the positive skew singular values, including possible zeros. The sum of c_j^2 is mn by skew Frobenius norm. Thus the energy measure on the m conjugate pairs for ordinary adjacency is Q_j=(c_j^2+1)/(m(n+1)), while the skew measure is P_j=c_j^2/(mn). These are related EXACTLY by Q=(n P+U)/(n+1), U uniform. More generally P^(s)=(nP+sU)/(n+s), s>=0. This holds for all regular tournaments, not just circulants. The full nontrivial eigenvalue measures duplicate each pair equally; all comparisons with uniform are unchanged (ordinary entropy adds log 2).

Consequences for all regular tournaments:
- TV(P^(s),U)=n/(n+s) TV(P,U).
- P^(s) majorizes P^(t) for 0<=s<=t: P^(t)=(n+s)/(n+t) P^(s)+(t-s)/(n+t) U. Every Schur-concave entropy monotonically increases as the floor increases. This is an exact global comparison of an observer with its own smoothing, not a comparison of two differently ordered tournaments.
- The Rayleigh and skew spectrum can be recovered algebraically from the adjacency energy alternatives, but a local small-energy cutoff cannot merely be carried over because the uniform floor changes the bottom mass. For any DRT, P=U and smoothing changes nothing.

## Exact interval floor determinant

For the interval, c_j=cot(pi(j-1/2)/n) as above. Let E_n(z)=((1+z)^n+(1-z)^n)/2, even polynomial degree n-1. Its zeros are z=+/- i tan(pi(j-1/2)/n) by solving ((1+z)/(1-z))^n=-1; the missing ratio -1 corresponds to no finite z. Since constant term 1, E_n(z)=prod_j(1+c_j^2 z^2). Consequently

F_n(s)=prod_j(s+c_j^2)= [(1+sqrt(s))^n+(sqrt(s)-1)^n]/[2 sqrt(s)], s>0,
F_n(0)=n (the top coefficient of E_n).

The reverse KL divergence is exactly K_n(s)=log(n+s)-(1/m)log F_n(s). In particular the skew value is (1-1/m)log n whereas the ordinary adjacency value is log(n+1)-log 4; these differ by asymptotically log 4, not a vanishing error despite TV(P,Q)<=1/(n+1). At every fixed s>0, K_n(s)=log n-2log(1+sqrt(s))+O_s(1/n) using the strictly smaller exponential term |sqrt(s)-1|^n. This demonstrates a genuine logarithmic-tail sensitivity. In contrast for fixed s the S62c two-term overlap law becomes
1-TV(P^(s),U) = 4/(pi sqrt(n))+(s-1)/n+O_s(n^(-3/2)).
The 1/n term cancels exactly for adjacency s=1.

There is a critical floor window at s=kappa^2/n^2: for fixed kappa>=0, F_n(s)/n -> sinh(kappa)/kappa (continuous value 1 at zero), by binomial limit applied to the exact product. Hence
m[K_n(kappa^2/n^2)-K_n(0)] -> -log(sinh(kappa)/kappa).
This is an explicit rounding/precision transition at the *smallest skew mode* (tan(pi/n)^2 ~ pi^2/n^2), not at the bulk mean energy n. The archivable observation is that a vanishing amount of noise can change a logarithmic statistic by a finite constant, but its first-order critical window detects the actual low-mode spacing.

Three lenses: [finite value gaps](https://github.com/eliottcassidy2000/math/commit/0d181b43d51f4d5f9031045961a41beca6bf8151), [Frobenius rank versus gluing](https://github.com/eliottcassidy2000/math/commit/b01dd16e92e0953c8363628ba4082b7d0681c249), [moment-tail decomposition](https://github.com/eliottcassidy2000/math/commit/eb365f33823562e249ac53b0e32b43e9775f7301). Compare the peers' critical weighted-binomial interval and the half-limit persistent Selmer statistics: a bounded or close first observer need not control a singular logarithmic observer. None of these comparisons yields a Hamilton extremum from eigenvalue concentration.

Numerical controls at 8 odd sizes and 7 floors (56 comparisons):
```javascript
let checks=0;for(let n of [3,5,7,9,13,19,33,101]){let m=(n-1)/2;for(let s of [0,1e-6,.01,.25,1,4,9]){let P=[],Q=[],prod=0,TV=0,TV0=0;for(let j=1;j<=m;j++){let c=1/Math.tan(Math.PI*(j-.5)/n);let p=c*c/(m*n),q=(c*c+s)/(m*(n+s));P.push(p);Q.push(q);prod+=Math.log(c*c+s);TV+=Math.abs(q-1/m)/2;TV0+=Math.abs(p-1/m)/2;}let r=Math.sqrt(s),exact=s===0?Math.log(n):Math.log(((r+1)**n+(r-1)**n)/(2*r));if(Math.abs(prod-exact)>1e-8||Math.abs(TV-n/(n+s)*TV0)>1e-10)throw Error('identity');checks++;}}text({checks})
```
