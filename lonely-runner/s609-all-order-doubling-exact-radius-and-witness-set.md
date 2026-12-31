# S609 transfer — exact radius and maximizing times for every single AP doubling

Read the [actual S609 even-order conjecture and script](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/04-computation/lrc_doubling_sporadic_mod3_s609.py). The [S608 continuum classification](https://github.com/eliottcassidy2000/each-problem/commit/65eab7b052bff800d8ee094c683f77935f599e62) proves its exact statement; here we go further and give **every radius and every maximizing time**, for all n and every feasible AP doubling.

## Theorem
Let n>=4, h=1/n, ceil(n/2)<=a<n, r=n-a, V=({1,...,n-1} minus {a}) union {2a}. Define

    w_* = min_{1<=c<a, gcd(c,a)=1} (c + a*1[c<r]).

Then

    M(V)=max(1/n, 2/(2a+w_*)).

When w_*<2r the bank has exactly two maximizing times mod1, reflected copies of

    t_+ = (k + 1/(2a+w_*))/a,
    k c_* = -1 mod a,

where c_* is the unique residue attaining w_*. When w_*>=2r the bank is tight, and its full maximizing-time set is exactly {j/n : gcd(j,n)=1}; neither the old omitted speed nor the newly doubled speed binds at these clocks.

## Proof
The previous continuum argument implies that any time whose full clearance is >h has a t=k+epsilon with gcd(k,a)=1, |epsilon|<h. For positive epsilon, every nonzero residue w k mod a except -1 has distance ≥1/a: residues 1,...,a-2 move by less than 1/a and stay in [1/a,1-1/a]. Residue -1 has distance exactly (1-w epsilon)/a; the most restrictive one has speed w(k)=max{w in [1,n-1] minus {a}: w k=-1 mod a}. The doubled speed has distance exactly 2 epsilon. Consequently the complete clearance on a strict core half-cell is

    min(2 epsilon,(1-w(k) epsilon)/a),

since the decreasing constraint is at most 1/a. This is maximized uniquely at epsilon=1/(2a+w(k)), inside (0,h) because 2a>=n. Its value is 2/(2a+w(k)). It lies strictly above h precisely if w(k)<2r, in which case every original guard is strictly safe (the exact same inequality). Negative epsilon gives the reflected branch. Minimizing w(k) over the units k gives the stated w_* and a unique c_* because c and c+a are all distinct as c varies. Thus when the maximum is strict those are the only maximizing times.

If no strict point exists, the S608 theorem supplies M=h. To classify the maximizing times, first if ||a t||>=h the full original AP is safe. Its n orbit points 0,t,...,(n-1)t are pairwise separated by h and therefore equispaced; the times are precisely unit j/n. At each such time the replacement speed is safe because in the tight lane a>n/2 and n<2a<2n.

Otherwise ||a t||<h and the same continuum residue argument is valid with closed inequalities. It requires h/2<=|epsilon|<=r/(n w(k)), hence w(k)<=2r. Tightness already gives w_*>=2r. Equality w_*=2r is impossible: the tight lane has a>=2r, so w(c)=2r could only occur at c=2r<a, but gcd(2r,a)=1 would imply gcd(r,a)=1, contradicting tightness. Thus no such time exists. Finally tightness requires r to be a nonunit modulo a, so gcd(a,n)=gcd(a,r)>1. Neither speed a nor 2a can be congruent to ±1 at a unit n-clock; therefore neither binds. This proves the full claimed optimizer classification.

## Original mod-3 statement and exact loose value
For a=n-2, r=2. If n is even and >=6, a is even. When 3 does not divide a, c_*=3 and w_*=3, giving M=2/(2n-1) exactly. Otherwise both 2 and 3 are nonunits, and M=1/n. Consequently for even n>=4 the original S609 assertion holds (n=4 is strict with radius 2/7): tight iff 3|(2n-1). For odd n>=5, c_*=2 instead, since a is odd, and M=1/(n-1) strictly. This proves the exact loose value and the continuum conservativity sought in S610/S612, without any assumption about fine-q lifts.

At n=14, the seven doubling radii a=7,...,13 are exactly 1/11, 2/23, 2/23, 2/27, 2/25, 1/14, 2/27. For r>=3 the other infinite tight families from S608 are genuine; their full witness set is also the original AP unit grid.

## Independent exact optimizer replay
```js
function gcd(a,b){while(b)[a,b]=[b,a%b];return a}
function sweep(V,A,B){
 let e=[];for(let v of V){let d=B*v;
  for(let j=0;j<v;j++)e.push([j*B+A,d,-1],[((j*B-A)%d+d)%d,d,1]);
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
let tests=0,tight=0;
for(let n=4;n<=72;n++)for(let a=Math.ceil(n/2);a<n;a++){
 let r=n-a,w=1e9,c0=0;
 for(let c=1;c<a;c++)if(gcd(c,a)===1){
  let v=c+(c<r?a:0);if(v<w){w=v;c0=c}
 }
 let V=Array.from({length:n-1},(_,i)=>i+1).filter(x=>x!==a).concat(2*a);
 let st=w<2*r,A=st?2:1,B=st?2*a+w:n,obs=sweep(V,A,B);
 if(obs.strict||!obs.cl.length)throw Error("radius");
 if(st){
  if(obs.cl.length!==2)throw Error("two maximizing points");
  let k=1;while((-k*c0%a+a)%a!==1)k++;
  let den=a*(2*a+w),num=k*(2*a+w)+1;
  if(!obs.cl.some(([x,y])=>x*den===y*num))throw Error("maximizer");
 }else{
  tight++;let phi=0;for(let j=1;j<n;j++)if(gcd(j,n)===1)phi++;
  if(obs.cl.length!==phi||obs.cl.some(([x,y])=>n*x%y||gcd(n*x/y,n)!==1))throw Error("unit grid");
 }tests++
}
console.log({tests,tight})
```
1294 exact radius and full witness-bank comparisons, including all 13 tight rows through n=72. Proof does not depend on the finite range.

This is a complete proof of the original restricted conjecture and a sharper all-doubling theorem, not an unrestricted LRC14 assertion. The [rooted-size-change atlas](https://github.com/eliottcassidy2000/abstract-structures/blob/main/concepts/rooted-size-change/README.md) gives the relevant distinction: preserving a complete labeled witness fiber is stronger than preserving a scalar score.
