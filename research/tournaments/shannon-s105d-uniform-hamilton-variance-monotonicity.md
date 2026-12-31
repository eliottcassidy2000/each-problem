# S105d: strict monotonicity of the uniform tournament relative variance

Actual [S105d source and outputs](https://github.com/eliottcassidy2000/math/commit/678c69a0fd4d578c281b40bad9d11e99eec1c855) give the first four ratios and conjecture a decreasing sequence, with a quadratic extrapolation that eventually becomes negative. This note proves the real monotonicity question at every order.

**Theorem.** For H_n the number of Hamilton paths of a uniformly random labeled n-tournament, let V_n=Var(H_n)/(EH_n)^2. Then V_3=V_4=1/3, and V_n>V_{n+1} for every n≥4. V_n decreases to zero. At n=7 it is 131/504, not the archived proposed 1/4.

Proof uses the named even-block energy, not the empirical differences. With L_n=H_n/EH_n, a squarefree Walsh support with d edges contributes only if a disjoint union of paths (it must occur in a permutation); odd-length blocks cancel by reversal. Thus for d=2j and r components of positive even lengths its normalized coefficient has magnitude 2^r/(n)_{2j}. The number of such supports is binom(j−1,r−1)(n)_{2j+r}/(2^r r!), by choosing an ordered composition of j and ordering the occupied vertices, then quotienting path reversals and component order. Therefore
 V_n=Σ_{j≥1} Σ_{1≤r≤min(j,n−2j)} T_{j,r}(n), 
 T_{j,r}(n)=2^r binom(j−1,r−1)(n−2j)_r/[r!(n)_{2j}].
This is the established even-block formula; the new point is the uniform sign of the finite difference after summing all shells.

For supports already present, the term ratio is
 T_{j,r}(n+1)/T_{j,r}(n)=(n+1−2j)^2/[(n+1)(n+1−2j−r)].
It is ≤1 whenever n+1≥4j because r≤j. All terms in those levels are already present at n (n≥3j). The j=1 energy decreases by Δ=2(n−3)/[n(n−1)(n+1)]≥1/n² for n≥6.

For any N, split the 2j denominator factors into the lower j and the upper j. Since (N−2j)_r≤(N−2j+1)^j,
 (N−2j)_r/(N)_{2j}≤(N−j+1)^(−j)≤(2/N)^j.
Dropping r! and summing 2^r binom(j−1,r−1)≤3^j proves T summed over r ≤(6/N)^j. Hence all possible increases from levels 4j>n+1 have total at most
 Σ_{j>(n+1)/4}(6/(n+1))^j ≤ (5/4)5^(−n/4) < 1/n² for n≥32.
The last strict inequality holds at 32 and persists since 5^(1/4)(32/33)^2>1. Thus shell births/possible increases never compensate the leading strict drop. Also V_N≤Σ_{j≥1}(6/N)^j→0.

The exact finite comparison below fills n=4..31. The first values n=3..12 are 1/3,1/3,19/60,13/45,131/504,131/560,1097/5184,3121/16200,3523279/19958400,9743981/59875200. This is a complete proof with an elementary finite integer tail, not a fit to the first six points.

```js
const F=[1n];for(let i=1;i<=32;i++)F[i]=F[i-1]*BigInt(i);
const C=(n,k)=>F[n]/F[k]/F[n-k];
function varR(n){
 let num=0n,den=F[n]**2n;
 for(let j=1;2*j<n;j++)for(let r=1;r<=Math.min(j,n-2*j);r++)
  num+=2n**BigInt(r)*C(j-1,r-1)*(F[n]/F[n-2*j-r]/F[r])*F[n-2*j]**2n;
 return [num,den]
}
let prev=varR(3);
for(let n=4;n<=32;n++){
 let a=varR(n),d=prev[0]*a[1]-prev[1]*a[0];
 if(n===4?d!==0n:d<=0n)throw Error("monotonicity");
 prev=a
}
```

The variance of the cube model is distinct from the spherical quadratic's variance, and from Hamilton weighting on a fixed switching orbit. The monotonicity does not bound a deterministic extremum or prove the signed open-menu intermediate-shell estimate.
