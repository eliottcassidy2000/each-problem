# S610 transfer — exact continuum compiler for every upper-half single replacement of the AP

The [actual S610 source](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/07-reflections/lrc-doubling-law-proof-s610.md) isolates a special 2n-1 pinch lattice but leaves the continuum reduction open. S608/S609 proved the doubling statement without a projected converse assumption. The same exact missing-guard cells give a stronger theorem for arbitrary replacement height, including all n=14 upper-half one-swaps.

## Theorem
Let n>=4, h=1/n, ceil(n/2)<=a<n, r=n-a. Replace a in the AP {1,...,n-1} by any integer b>=n. Put

    w_* = min_{1<=c<a, gcd(c,a)=1} (c+a*1[c<r]).

Then the exact maximum and full witness set are:

1. If a does not divide b: M=1/a exactly, attained precisely at t=k/a with gcd(k,a)=1.
2. If b=ell*a (ell>=2): M=max(1/n,ell/(ell*a+w_*)).
   - If ell*r>w_*, the only maxima are the two reflected times t=(k+1/(b+w_*))/a and 1-t, where k c_*=-1 mod a and c_* uniquely minimizes the maximal representative.
   - Otherwise the bank is tight, and all maxima are precisely the unit j/n clocks; the deleted runner and the new replacement never bind there.

Every upper-half single replacement is therefore lonely, at ALL replacement heights. In particular a multiple of n used as replacement is always strictly safe in this family.

## Proof
Reuse the exact [deleted AP core cells](https://github.com/eliottcassidy2000/each-problem/commit/65eab7b052bff800d8ee094c683f77935f599e62). Any time strictly safe for the undeleted speeds has a t=k+epsilon, |epsilon|<h, k a unit modulo a. At epsilon=0 the core has exact clearance 1/a: all nonzero residues mod a occur. For epsilon>0 every speed except those with residue -1 stays at distance >=1/a; the decreasing guard of maximal representative w(k) has distance (1-w(k)*epsilon)/a. The reflected statement applies to epsilon<0. Hence any noncentral strict-core point has clearance strictly below 1/a.

If a does not divide b, every unit a-clock makes b k a nonzero residue modulo a and has minimum 1/a. No other time attains this above-h clearance. This proves case 1, with the full labeled witness set.

If b=ell*a, its distance is ||ell epsilon||. On each positive half-cell the optimum is at epsilon_*=1/(b+w(k)): for epsilon<=epsilon_* one has ell epsilon<=ell/(b+w(k))<1/a<=1/2, so the replacement distance is ell epsilon and increases to this value. For larger epsilon, including when the replacement wraps, the decreasing core constraint is strictly below that value. The candidate is inside |epsilon|<h since b>=n and w(k)>0. It is strict for the full bank exactly if ell/(b+w(k))>h. Thus the maximum above the floor, if any, is precisely ell/(b+w_*), attained in the unique minimizing residue and its reflected half-cell. This comparison explicitly controls every later period of the high speed, not only the first period.

If no strict case exists, then ell*r<=w_*<n. This forces n not to divide b: if n|ell*a, then n|ell*r, positive, hence ell*r>=n, contradiction. Thus t=1/n is a closed witness and M=h. As in S609, no new tight witness can occur in |epsilon|<h unless w(k)<=ell*r; combined with tightness this implies w_*=ell*r. But w_* is coprime to a, so if equality held, then gcd(r,a)=1. When r<a, c=r is a unit and w(r)=r, so w_*<=r<ell*r, contradiction. When r=a, the strict inequality ell*r>w_* already holds because w_*<=n-1<2r. Thus there is no such noncentral tight point. Every maximizer must satisfy the whole original AP, and hence is a unit j/n from circular pigeonhole. All those ticks work since n does not divide b. Tightness requires gcd(r,a)>1 (otherwise w_*<=r), hence gcd(a,n)>1 and gcd(b,n)>1, so neither the removed nor added speed binds.

This proves the theorem. For the S610 original n even, a=n-2, b=2n-4, the non-tight lane w_*=3 gives unique opposing bottlenecks {3,2n-4}, sum 2n-1, and the tight lane gives the inherited unit n-clock. The source's exact continuum maximum formula now follows without projecting all continuum points onto the fine lattice.

## Independent exact complete-radius and witness replay
```js
function gcd(a,b){while(b)[a,b]=[b,a%b];return a}
function sweep(V,A,B){
 let e=[];for(let v of V){let d=B*v;for(let j=0;j<v;j++)
  e.push([j*B+A,d,-1],[((j*B-A)%d+d)%d,d,1]);
 }
 e.sort((a,b)=>a[0]*b[1]-b[0]*a[1]);
 let z=V.length,prev=[0,1],i=0,cl=[],strict=false;
 while(i<e.length){
  let x=e[i];if(z===0&&x[0]*prev[1]>prev[0]*x[1])strict=true;
  if(V.every(v=>{let r=v*x[0]%x[1];return B*Math.min(r,x[1]-r)>=A*x[1]}))cl.push(x.slice(0,2));
  while(i<e.length&&e[i][0]*x[1]===x[0]*e[i][1])z+=e[i++][2];
  prev=x;
 }if(z===0&&prev[0]<prev[1])strict=true;
 return {strict,cl}
}
let tests=0;
for(let n=4;n<=30;n++)for(let a=Math.ceil(n/2);a<n;a++)for(let b=n;b<=3*n;b++){
 let r=n-a,w=1e9;
 for(let c=1;c<a;c++)if(gcd(c,a)===1)w=Math.min(w,c+(c<r?a:0));
 let V=Array.from({length:n-1},(_,i)=>i+1).filter(x=>x!==a).concat(b);
 let ell=b/a,non=b%a!==0,st=!non&&ell*r>w,A=non?1:st?ell:1,B=non?a:st?b+w:n;
 let obs=sweep(V,A,B);
 if(obs.strict||!obs.cl.length)throw Error("radius");
 if(st){if(obs.cl.length!==2)throw Error("two")}
 else{
  let q=non?a:n,phi=0;for(let j=1;j<q;j++)if(gcd(j,q)===1)phi++;
  if(obs.cl.length!==phi||obs.cl.some(([x,y])=>q*x%y||gcd(q*x/y,q)!==1))throw Error("grid")
 }tests++
}
console.log(tests);
```
9443 exact whole-radius and witness-bank comparisons; all agree. No height limit in proof. The lower-half omitted case a<n/2 has additional actual multiples of a and requires a different core interval; it is NOT included herein. The unrestricted lonely-runner conjecture remains open.
