# Arbitrary single-omission chamber law and exact n=18 debt

S383 [above-14 favorites](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L59761-L59771) selected n=18 as the next composite ladder. [S373](https://github.com/eliottcassidy2000/each-problem/commit/8f106d33d83f3d7ebc6e9cc820a96bf97642085f) treated q=n/2-1. [S381](https://github.com/eliottcassidy2000/each-problem/commit/851cd518c15d0f712749add6739499276031806f) established scale minimization independent of q. Here the full positive-chamber profile for *every* omission q is exact.

Let n>=3, 1<=q<n. Let A_q be the safe set at height 1/n for speeds {1,...,n-1} excluding q. For q>=2, let a be a unit residue modulo q and s=+1 or -1. Define J(a,s) as the largest j<=n-1 satisfying aj=-s mod q. Then all non-unit-root safe points come in the following chambers, writing x=a/q+s h:

* if 2q<n, 1/(2nq)<=h<=(n-q)/(nq J(a,s));
* if 2q>=n, 0<=h<=(n-q)/(nq J(a,s)).

Include the unit fractions k/n, gcd(k,n)=1, unless already endpoints. They are the only additional points. In the second case the two arms meet at the center a/q; in the first they do not. The q=n/2 boundary belongs to the second case, since speed 2q=n is *not* in the original initial segment. For q=1 the positive intervals are [1/(2n),1/n] and its reflection, plus the other unit fractions.

## Proof

If ||qx||>=1/n as well, every initial-segment speed is safe; the n points 0,x,...,(n-1)x then have pairwise circular gaps >=1/n and must form the regular n-gon. Thus x is a unit fraction k/n. Otherwise ||qx||<1/n and x=a/q+s h, 0<=h<1/(nq). If gcd(a,q)>1, there exists a proper denominator speed j<q for which ||jx||<1/n, impossible. Therefore a is a unit.

For q>=2 the displacement of any j<n is jh<1/q. If j is divisible by q and retained, its distance is jh<1/2. Such speeds exist iff 2q<n, and their safety gives exactly h>=1/(2nq). If j is not divisible by q, its original nonzero phase has denominator q. Under positive displacement, only the phase (q-1)/q can come within 1/n of an integer; all other phases stay at distance >=1/q>1/n. The reflected argument gives the phase 1/q for negative displacement. Thus the upper constraint is exactly (n-q)/(nq j) for each j with aj=-s mod q, and J is the strongest. Since J lies in [n-q,n-1], the upper bound is at most 1/(nq). At equality the original all-speed test provides the unit endpoint, so the closed chamber formula holds. For 2q<n it is strictly wider than the lower threshold since J<=n-1<2(n-q). The q=1 case follows from all j=2,...,n-1 acting on h<1/n. Distinct centers a/q have disjoint neighborhoods for n>=3.

The exact largest base width W(n,q) therefore is:
- q=1: 1/(2n);
- 2q<n: (2(n-q)-J_min)/(2nq J_min), where J_min is the first integer >=n-q coprime to q;
- 2q>=n: (n-q)/(nq) times max over 1<=j<q, gcd(j,q)=1, of [1/J(j)+1/J(q-j)], where J(j)=j+q floor((n-1-j)/q).

This replaces interval-union enumeration by a small divisor-residue scan. It is not a claim that the optimal omission is given by one simple closed arithmetic formula.

## n=18 debt, exact explanation

At n=18 the unique smallest width among q=1,...,17 occurs at q=8, W=1/352. Scale d=9 gives 1/3168 and gap/threshold=1/176. The eight positive x-chambers have eight complete time copies apiece, hence 64 positive components. The six isolated unit phases (q even, no coincidences) have eight copies, hence 48 singleton events. The 176 exposed endpoints are 128 positive ends plus 48 singletons. This is the exact chamber explanation for S383's favorite 18-row.

The single-optimum omissions at n=14,16,18,20,22,24 are respectively 6,14,8,18,20,10, so the switch in omission is not a simple monotone parity rule. It occurs because the two-branch maximum uses different extremal residues, not because the largest divisor changes.

## Independent replay

All 1769 (n,q) pairs for 3<=n<=60 agree with exact direct interval union. No sample of heights or rounded gap widths is used.

```javascript
function gcd(a,b){while(b)[a,b]=[b,a%b];return a}
function cmp(a,b){return a[0]*b[1]-a[1]*b[0]}
function red(x,y){let g=gcd(x,y);return [x/g,y/g]}
function maxGap(V,n){
  let T=[];for(let v of V)for(let j=0;j<=v;j++)
    T.push([[Math.max(0,n*j-1),n*v],[Math.min(n*v,n*j+1),n*v]]);
  T.sort((a,b)=>cmp(a[0],b[0])||cmp(a[1],b[1]));
  let end=[0,1],best=[0,1];for(let [a,b] of T){
    if(cmp(a,end)>0){let d=red(a[0]*end[1]-end[0]*a[1],a[1]*end[1]);if(cmp(d,best)>0)best=d}
    if(cmp(b,end)>0)end=b
  }return best
}
function W(n,q){
  if(q===1)return [1,2*n];
  if(2*q<n){let j=n-q;while(gcd(j,q)>1)j++;return red(2*(n-q)-j,2*n*q*j)}
  let best=[0,1];for(let j=1;j<q;j++)if(gcd(j,q)===1){
    let J=j+q*Math.floor((n-1-j)/q),K=q-j+q*Math.floor((n-1-(q-j))/q);
    let z=red((n-q)*(J+K),n*q*J*K);if(cmp(z,best)>0)best=z
  }return best
}
let checks=0;for(let n=3;n<=60;n++)for(let q=1;q<n;q++){
  let a=W(n,q),b=maxGap(Array.from({length:n-1},(_,i)=>i+1).filter(x=>x!==q),n);
  if(cmp(a,b))throw Error([n,q,a,b]);checks++
}console.log({checks})
```

The theorem classifies a specific family of cores. It does not bound every LRC speed set, nor prove the existence of lonely times for arbitrary 18-runner instances.
