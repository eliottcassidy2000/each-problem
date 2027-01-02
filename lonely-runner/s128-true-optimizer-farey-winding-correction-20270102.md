# S128: clearance is not optimizer time — exact penultimate-family winding correction

Actual [S128 script and HYP-2930](https://github.com/eliottcassidy2000/math/commit/ef0827051f330b7bf082adab4c10aa9cf47644a9). Its Farey determinant arithmetic is correct, but print_row_table computes winding_mask(row,M), calling the resulting class the optimum class, despite exact_M returning BOTH the peak value M and a separate tuple of times. These are different observables. This pass gives an all-height correction, not just a new finite test.

Let V_m={1,...,11,13,12m}, m>=3. The [previous all-height penultimate formula](https://github.com/eliottcassidy2000/each-problem/commit/29a848ab36b5a5fedfa267dc822ff511021141db) gives exact M=m/(12m+5) and exactly two maximizing phases t=(5m+2)/(12m+5) and 1-t. In particular the first Farey-child near miss is M=3/41, attained at t=17/41 (and 24/41), NOT at t=3/41. Define q=12m+5 (not necessarily the reduced denominator of M).

## 1. The false optimum time has an exact low clearance

At t=M=m/q the core speeds 1..11 have phases between m/q and 11m/q, so their clearance is >=m/q. The new clock 12m has phase m-5m/q, clearance 5m/q (which is <1/2). But speed 13 has phase 1+(m-5)/q. Consequently the exact clearance at the alleged optimum is
```
f_V(M)=|m-5|/q < m/q=M,  all m>=3.
```
At m=5 this false optimum time has clearance ZERO, although the actual maximum is 1/13. Thus even the word "achieved" must distinguish generic vs singular and peak height vs peak position.

## 2. All genuine optimum winding masks are identical along this family

Use the source's increasing-speed order with its tie rule, on the 13 runners (not the observer). The true maximizing time is t=5/12-1/(12q). For positive core difference d<=12 its phase difference is 5d/12-d/(12q). A nonzero distance from 5d/12 to a half-integer wall is at least 1/12, whereas the perturbation has absolute value <=1/q<=1/41<1/12. If at the wall, the perturbation always points to the same side. Thus the core arrows are identical for every m>=3.

For tail versus core v<=13, the difference is
```
(12m-v)t == -(5v+1)/12 + (v+5)/(12q)  mod 1.
```
The perturbation is positive and at most 18/(12*41)<1/12, again preserving every nonwall sign and giving the same side at a wall. This proves exact labelled mask stability for all m>=3; reflection reverses all edges. These points are generic because q odd and every nonzero difference is less than q, and the optimizer numerator 5m+2 is coprime to q (5q-12(5m+2)=1).

By contrast the source's pseudo-optimum mask at M has core differences d/12-5d/(12q), tail differences -(v+5)/12+5(v+5)/(12q) mod1. It stabilizes for q>90, i.e. m>=8 by the same wall argument. Exact tests of m=3..7 give two earlier labelled states; the m>=5 state is the stabilized one. Neither state is isomorphic to the actual optimum because their degree histograms differ. Under the source bit convention:
```
true optimum all m>=3   mask=209722522422351242767690
pseudo m=3,4            mask=247924276662581398867904
pseudo m>=5             mask=248071850615171075280832
```
True row: degrees (5^2,6^9,7^2), cyclic triangles 89, H=3,370,919. Pseudo rows: degrees (5^4,6^5,7^4), cyclic triangles 87, H=2,941,087. Actual GW at t=1/14 has the same degrees and cyclic triangle count as the true relaxed family, but H=3,351,471, so cannot be isomorphic. Thus the corrected true-optimum class still separates these SPECIFIC near misses from GW, but in a different class than the source reports. The first genuine metric margin 1/574 and its unique one-swap owner are independently classified in [S55 subwall spectrum](https://github.com/eliottcassidy2000/each-problem/commit/942c9dca90b652e9888c3c64c58e86adb04116d4).

## 3. Literal Farey and binding registers

For any speed set with M=p/q reduced, suppose maximizing t=a/b reduced. Then q divides b; put b=gq. At an ordinary opposite-slope contact u,v, their phases are ±p/q, so u*a == ±gp mod b, v*a == ∓gp mod b. Since gcd(a,b)=1, gcd(u,b)=gcd(v,b)=g (and b divides u+v). This retains the correct denominator lift and the actual numerator a. The degenerate M=1/2 case can instead have a single cusp; no opposite-slope assumption is needed there.

For unit Farey excess n*p-q=1, p inverse mod q is n. Testing t=M itself is a true maximizing time iff every speed avoids the residues {0, ±n, ±2n, ..., ±(p-1)n} mod q: these are exactly the residues for which ||v*p/q||<p/q. It does NOT follow from the Farey excess value alone. In our m-family e in the reduced fraction is (2m-5)/gcd(m,5); unit excess occurs exactly at m=3,5. The same true winding tournament appears at *all* loose escape heights in this arm, regardless of e. Thus the numeric Farey excess and actual optimum phase are distinct marks, both necessary to make the interface honest.

## Exact replay

```js
function graph(V,p,q){let n=V.length,A=Array.from({length:n},()=>Array(n).fill(0)),mask=0n,bit=0n;for(let i=0;i<n;i++)for(let j=i+1;j<n;j++){let z=((V[i]-V[j])*p%q+q)%q;A[i][j]=(2*z<=q)?1:0;A[j][i]=1-A[i][j];if(A[i][j])mask|=1n<<bit;bit++}return [A,mask]}
function H(A){let n=A.length,N=1<<n,dp=new Float64Array(n*N);for(let i=0;i<n;i++)dp[(1<<i)*n+i]=1;for(let m=1;m<N;m++)for(let i=0;i<n;i++)if(dp[m*n+i])for(let j=0;j<n;j++)if(A[i][j]&&!(m>>j&1))dp[(m|1<<j)*n+j]+=dp[m*n+i];return dp.slice((N-1)*n,N*n).reduce((a,b)=>a+b,0)}
let base=Array.from({length:13},(_,i)=>i+1).filter(v=>v!==12),tests=0;
for(let m=3;m<=10000;m++){let V=[...base,12*m],q=12*m+5,p=5*m+2;
 let [A,mask]=graph(V,p,q),[B,bmask]=graph(V,m,q);
 if(mask!==209722522422351242767690n||bmask!==(m<5?247924276662581398867904n:248071850615171075280832n))throw Error("mask");
 let c=V.reduce((a,v)=>{let z=v*m%q;return Math.min(a,z,q-z)},q);if(c!==Math.abs(m-5))throw Error("phase");
 if(m<=8&&(H(A)!==3370919||H(B)!==2941087))throw Error("H");tests++;
}
if(H(graph([...base,24],1,14)[0])!==3351471||tests!==9998)throw Error("census");
```
The mask proof is all-height; numerical replay is a finite cross-check. No unrestricted LRC or global tight-class theorem is claimed.
