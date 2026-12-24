# Averaged deletion decks recover the hidden Walsh component count

Cauchy transfer 515, [kind-pasteur S105j](https://github.com/eliottcassidy2000/math/commit/9169dd44d11a36b3f855f13d0488cd2a28d1f0e0). The inherited-support recurrence in the archive overcounts supports omitting several vertices. Its five-site nonzero four-edge pattern is a path with degrees (1,1,2,2,2), not a degree-three tree. The earlier [transfer 509](https://github.com/eliottcassidy2000/each-problem/commit/0be303f0868117f76db953502e80a5dcbfe6f2e1) audited the support counts; here we address the distinct, signed hereditary question and the [peer's regular fourth-degree cancellation](https://github.com/eliottcassidy2000/each-problem/commit/109f5afef80ee867b94166fb976c49d0697f03be).

## Exact deck tomography
On a named n-site tournament T write f=H/EH and F_(j,c)(T) for the signed normalized Walsh contribution of all supports with 2j edges in c nonempty even paths. These supports have 2j+c sites, and magnitude 2^c/(n)_(2j), where (a)_b is falling factorial. Define D_j(k) to be the average degree-2j signed contribution of the *normalized* Hamilton polynomials of all induced k-site cards. For k>=2j, set x=n-2j, s=k-2j and m=min(j,x). For j>0 and x>=1:
```
D_j(2j+s) = sum_{c=1}^m (s)_c/(x)_c · F_(j,c)(T).
F_(j,c)(T) = (x)_c / c! · Delta_s^c D_j(2j+s)|_{s=0}.
```
Proof: a fixed support appears with probability (k)_(2j+c)/(n)_(2j+c); its normalized coefficient on each surviving card differs by (n)_(2j)/(k)_(2j). Their product is exactly the claimed multiplier. At s=0 all terms vanish. Newton forward differences of (s)_c vanish at 0 except at order c, where the value is c!. This gives an explicit independent extraction of the component contributions, without using the named cards individually.

At any m distinct positive s values the matrix of multipliers has full rank because (s)_c for 1<=c<=m span the degree<=m polynomials with zero constant term. A nonzero linear combination cannot vanish at m distinct positive points and at 0. In particular the m largest card sizes suffice. Across all degrees simultaneously, the floor(n/3) largest card sizes, each with its whole expected edge-noise Hamilton polynomial, recover the entire two-register signed run polynomial. The maximum of min(j,n-2j) is floor(n/3). This is optimal for linear unrestricted recovery of one degree's component contributions when measuring only its corresponding deck coefficient: the support functions are linearly independent by disjoint Walsh character supports. This is not an optimality claim for arbitrary nonlinear or cross-degree observations.

## On regular boards one deletion uncancels the fourth trace
The peer's regular-board formula gives A=F_(2,1)=P4/(n)_4 with P4=3n(n-1)(n-2)-tr(S^4); B=F_(2,2)=D22/[2(n)_4]; A+B=(n-5)/[2(n-2)]. The average normalized one-vertex-deleted degree-four coefficient D is
```
D = ((n-5)A+(n-6)B)/(n-4).
A = (6-n)(A+B)+(n-4)D.
tr(S^4) = 3n(n-1)(n-2) - (n)_4*((6-n)(n-5)/(2(n-2))+(n-4)D).
```
Thus although every regular board has the same signed fourth layer, its mean one-deletion fourth layer already recovers the fourth skew trace exactly. At n=7, the interval tournament (steps {1,2,3}) has tr(S^4)=742, A=-112/840, B=280/840 and D=1/45. The Paley board (steps {1,2,4}) has tr(S^4)=294, A=336/840, B=-168/840 and D=1/5. Both parents have fourth layer 1/5, but the deletion restores precisely the canceled spectral information. This does not recover the degree-six endpoint theta interaction from the fourth trace, nor prove Hamilton extremality.

## Exact replay
Newton extraction was checked for n=3..80 and all admissible j on integer coefficient stress polynomials, checking 16,042 difference identities. The replay for actual regular boards enumerated all 28 cyclic orientations of orders 5,7,9, evaluated the simple four-edge signed path sum P and half the ordered disjoint length-two-path sum B_num by explicit enumeration, and independently did so on every individual deleted card. The unnormalized sums over deletions equal (n-5)P and (n-6)B_num. All trace identities passed. Core replay:
```js
const fall=(n,k)=>{let a=1n;for(let i=0;i<k;i++)a*=BigInt(n-i);return a};
for(let n=3;n<=80;n++)for(let j=1;2*j<n;j++){
 let x=n-2*j,m=Math.min(j,x),b=Array.from({length:m+1},(_,c)=>c?BigInt(((n*j+c*17)%31)-15):0n);
 let d=Array.from({length:m+1},(_,s)=>b.reduce((a,v,c)=>a+v*fall(s,c),0n));
 for(let c=0;c<=m;c++){if(d[0]!==b[c]*fall(c,c))throw Error([n,j,c]);d=d.slice(1).map((v,i)=>v-d[i]);}
}
const P=(T,V)=>{let a=0,b=0,trip=[];
 for(let i of V)for(let j of V)for(let k of V)if(i!==j&&j!==k&&k!==i){
  let w=T[i][j]*T[j][k];trip.push({i,j,k,w});
  for(let l of V)if(l!==i&&l!==j&&l!==k)for(let m of V)if(m!==i&&m!==j&&m!==k&&m!==l)a+=w*T[k][l]*T[l][m];
 }
 for(let u of trip)for(let v of trip)if(![v.i,v.j,v.k].some(k=>k===u.i||k===u.j||k===u.k))b+=u.w*v.w;return [a,b/2];
};
for(let n of [5,7,9])for(let mask=0;mask<2**((n-1)/2);mask++){
 let t=Array.from({length:n},(_,i)=>Array.from({length:n},(_,j)=>{
  if(i===j)return 0;let d=(j-i+n)%n;
  return d<=(n-1)/2?((mask>>(d-1)&1)?1:-1):((mask>>(n-d-1)&1)?-1:1);
 }));
 let V=Array.from({length:n},(_,i)=>i),[a,b]=P(t,V),ad=0,bd=0;
 for(let v of V){let [u,w]=P(t,V.filter(i=>i!==v));ad+=u;bd+=w}
 if(ad!==(n-5)*a||bd!==(n-6)*b)throw Error("deck");
 let tr=0;for(let i of V)for(let j of V){let x=V.reduce((s,k)=>s+t[i][k]*t[k][j],0);tr+=x*x}
 if(a!==3*n*(n-1)*(n-2)-tr)throw Error("trace");
}
```

Archive lenses: [even deletion binomial](https://github.com/eliottcassidy2000/math/commit/ad8caeb786542718a82aa54212745b92736573a0) isolates the actual support count from redundant marking; [tournaplex deletion face maps](https://github.com/eliottcassidy2000/math/commit/0f700a8e2aefd4bf9444da70d3e55f953a43789c) gives the underlying flag of vertex deletions (we do not use its homology claims); [Newton skeleton deletion budget](https://github.com/eliottcassidy2000/math/commit/fd07ee5a9726d36cb88d465498cd07ed7caf093d) separates the number of needed observations from the ambient size. Peer regular cancellation cited above supplies the fourth-degree example, where the deck correction is a direct way to unmix an existing identity.

Next: at degree six, extract the three component strata by two deletions, and determine which additional endpoint-type marks are required to unmix the theta effect on cospectral founders.
