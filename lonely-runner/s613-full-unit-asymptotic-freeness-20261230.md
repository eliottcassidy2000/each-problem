# The full unit action on raw S613 rows is asymptotically free

[Raw S613 row count](https://github.com/eliottcassidy2000/each-problem/commit/b97fb6aff956123c27b508d3b967aa6011c2b09f) and [full-unit Burnside extension](https://app.slack.com/archives/C0CR5PHT4LR/p1798669234809939).

For odd C ≥ 3, put K=(C−1)/2, u=φ(C)/2, and v=K−u. A row A is a K-subset of the nonzero residues meeting every unit antipodal shell. Let R count rows and Q count orbits under the full unit group. With b=(1+√2)/3<1, the following hold uniformly:

- Each nonidentity unit fixes at most b^u of the rows.
- The nonfree labeled fraction is at most δ=(2u−1)b^u, and 1≤Qφ(C)/R≤1+δ.
- Uniform labeled rows pushed to orbits and uniform orbits are within 2δ in total variation. Both conditionals on the free orbits are uniform. The count of nonfree orbits is (1/φ(C))Σ_{A nonfree}|Stab(A)|≤(2/φ(C))Σ_A(|Stab(A)|−1)≤2δR/φ(C).

Proof. If J is the number of doubled unit shells, its weights under uniform rows are
```
binom(u,j) 2^(u−j) binom(2v,v−j).
```
Therefore J is Bin(u,1/3) reweighted by a nonnegative decreasing function (including its zero tail). For every increasing f, its expectation cannot increase: the covariance of an increasing and a decreasing function of the same variable is nonpositive by the two-copy covariance identity.

Condition on the doubled unit shells and all nonunit choices. The u−J remaining unit orientations are fair independent bits. Multiplication on the unit shells is translation in the group of units modulo ±1, so all shell cycles have a common length ℓ. For a∉{±1}, ℓ≥2. A shell cycle of mixed occupancy cannot be fixed. In an all-single cycle, a negative return leaves no solutions and a positive return leaves exactly two orientations. Thus the conditional fixed fraction is at most 2^{−(1−1/ℓ)(u−J)}, giving the sharper bound ((1+2^{1/ℓ})/3)^u by binomial domination. For a=−1 the unit choices can all be fixed only if J=u, with probability at most 3^{−u}. This proves the first claim. The union bound and Burnside prove the next. Since φ(C)≥√C for odd C by the prime-power factors, the relative error is exponentially small in φ(C), uniformly as C grows.

This applies only to the raw residue-shell layer, not to lift-constrained rows or later D/N survivors. A separate question is whether those layers leave an extensive collection of independently orientable unit shells.

Archive comparisons:
- [paired self-converse tournaments](https://github.com/eliottcassidy2000/math/commit/e534cfa86537f54300116885d6103381d9da1aaa): separates the labeled law from uniform orbit classes by stabilizer size.
- [six-plane waiver families](https://github.com/eliottcassidy2000/math/commit/19bb71e5b0222f296b0d69c0006336a2644153cb): a selected family has free action although individual planes have shorter orbits.
- [rank-two simultaneous lattice stabilizers](https://github.com/eliottcassidy2000/math/commit/71befa2de9d10e04e3dbff45cf21a1a6bec6f3ff): counts a common stabilizer rather than combining individual fixed-set sizes.

## Independent exact check

The JavaScript below uses cycles on actual nonzero residues, rather than signed shell cycles. It tests all 60 odd moduli up to 121 using a rational relaxation t=81/100>b. It returns the values for C=9,11,15,17,21,23,25,27,29,31,33 as 6,4,128,16,1990,94,1912,19016,586,1096,755500.

```js
const gcd=(x,y)=>y?gcd(y,x%y):x;
function replay(C){
const K=(C-1)/2, units=Array.from({length:C-1},(_,i)=>i+1).filter(i=>gcd(i,C)==1), u=units.length/2, fixes=[];
for(const a of units){
const seen=new Set(), ep=new Set();
let poly=Array(K+1).fill(0n);poly[0]=1n;
function step(weights){const q=Array(K+1).fill(0n);for(let i=0;i<=K;i++)if(poly[i])for(const [j,c] of weights)if(i+j<=K)q[i+j]+=poly[i]*BigInt(c);poly=q;}
for(let r=1;r<C;r++)if(!seen.has(r)){
let x=r,orbit=[];do{seen.add(x);orbit.push(x);x=x*a%C;}while(x!==r);
const L=orbit.length;
if(gcd(r,C)!==1){step([[0,1],[L,1]]);continue;}
const s=C-r;
if(orbit.includes(s))step([[L,1]]);
else if(ep.has(r))continue;
else{for(const y of orbit)ep.add(C-y);step([[L,2],[2*L,1]]);}
}
fixes.push(poly[K]);
}
const R=fixes[0], fixSum=fixes.reduce((x,y)=>x+y,0n);
if(fixSum%BigInt(units.length)!==0n)throw Error('Burnside');
for(const f of fixes.slice(1))if(f*100n**BigInt(u)>R*81n**BigInt(u))throw Error('bound');
return [C,fixSum/BigInt(units.length)];
}
const xs=[];for(let C=3;C<=121;C+=2)xs.push(replay(C));
console.log(xs);
```
