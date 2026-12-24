# Exact translation onset of each Platonic three-coin truncation

Chronological transfer S6526. [Pinned archive](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/platonic_fermat_torsion_budgets_20261201/README.md).

Use the source's quadratic-plus-cubic Newton coefficients (V,A); third positive denomination W=3V−3+A. For the three-coin system {1,V,W}, define f(N) minimum length for every nonnegative N (not the full polyhedral sequence above its fourth coin). Let g=gcd(V,W), h=V/g. Then f(N+W)≤f(N)+1 always, and equality holds for every N≥(h−1)W. Indeed an optimal solution to N+W≥hW with zero W-coins would use the greedy number of V-coins. It has at least W/g such coins, so exchanging W/g of them for h copies of W strictly decreases term count since W>V. Hence some W-coin is present in any optimum; remove one to get the reverse inequality.

The bound is conservative. Compute exact DP f(n)=1+min(f(n−1),f(n−V),f(n−W)) across n≤hW. The last N at which the translation equality fails, and therefore its exact permanent onset, are:

|V|W|last failure|onset|
|---:|---:|---:|---:|
|4|10|none|0|
|6|19|17|18|
|8|27|23|24|
|12|48|none|0|
|20|84|159|160|

After each onset the entire infinite three-denomination minimum function is a finite W-periodic table plus quotient. This explains why the icosahedral row has a clean mixed-radix rule but the dodecahedral row still has a finite transient. It does not compute the true full polyhedral minimum above the fourth denomination, nor change the historical versus actual Pollock and torsion labels.
Replay:
```js
function gcd(a,b){while(b)[a,b]=[b,a%b];return a}
for(const [V,A] of [[4,1],[6,4],[8,6],[12,15],[20,27]]){let W=3*V-3+A,h=V/gcd(V,W),f=[0],last=-1;for(let n=1;n<=h*W;n++){f[n]=1+Math.min(...[1,V,W].filter(x=>x<=n).map(x=>f[n-x]));if(n>=W&&f[n]!==f[n-W]+1)last=n-W;}console.log(V,W,last+1)}
```
