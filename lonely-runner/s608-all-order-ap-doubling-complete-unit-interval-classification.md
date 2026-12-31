# S608 transfer — complete all-order classification of single AP doublings (including further tight families)

Read the [actual S608 reflection](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/07-reflections/lrc-n14-tight-census-enum-s608.md), together with the independent [all-order skip-middle corridor](https://github.com/eliottcassidy2000/each-problem/commit/ebb584750b0c411bd247bc468566c7809592a0f8). S608's n=14 finite doubling census now has an all-height, all-order proof. The classification includes the requested mod-3 sporadic and further infinite families that are absent from the small census.

## Theorem

Let n>=4 be total runners, h=1/n, ceil(n/2)<=a<=n-1, r=n-a, and

    V(n,a) = ({1,...,n-1} minus {a}) union {2a}.

Then M(V)>=1/n always. Moreover:
- If a<2r, the bank is strictly safe, M>1/n.
- If a>=2r, the bank is tight, M=1/n, **if and only if every c in [r,2r-1] is a nonunit modulo a**.

In particular r=1 is always strict. For r=2 and n>=6, tightness is equivalent to 6|a, i.e. n=2 mod 6. For even n this is exactly the earlier 3|(2n-1) criterion for doubling n-2. There is no additional continuum hypothesis.

## Proof: exact deleted-AP strict cells

The standard AP has maximum 1/n (circular pigeonhole on n orbit points). Therefore if every speed other than a is STRICTLY safe at t, the omitted speed must have ||a t||<h. Equality at a is impossible: its unique tent is locally affine at h<1/2 and can be increased by a one-sided perturbation while all other guards stay strict, contradicting the AP bound.

Write a t=k+epsilon, |epsilon|<h, k integral. Necessarily gcd(k,a)=1: if g=gcd(k,a)>1, speed a/g is in the undeleted AP and has distance |epsilon|/g<h. Conversely at such a unit k, every remaining speed w has a nonzero residue r_w=w k mod a, since a>=n/2 ensures no other multiple of a in 1,...,n-1. Its fractional phase is

    (r_w+w epsilon)/a

without wrap, because |w epsilon|<1. For epsilon>0 every guard automatically clears the lower endpoint h since r_w>=1 and 1/a>h. Every residue r_w<=a-2 likewise clears the upper endpoint because r_w+w epsilon<a-1<a(1-h). The ONLY possible upper blocker has r_w=a-1. Its strict inequality is w epsilon<1-a h=r/n. Hence in this positive half-cell the exact strict-core interval is

    0 < epsilon < min(h, r/(n w_-)),
    w_- = max{w in [1,n-1] minus {a}: w k = -1 mod a}.

For negative epsilon the analogous maximal physical representative w_+ has w k=+1 mod a. At epsilon=0 the core is strict as well. This describes ALL strict-safe points of the deleted AP; it came from the exact AP bound, not from a local guess around selected pinches.

The doubled runner 2a has distance 2|epsilon| throughout these cells (since 2|epsilon|<2/n<=1/2). It is strict iff |epsilon|>h/2. Therefore the enlarged bank is strictly safe iff some maximal representative w_+ or w_- is <2r.

As k ranges over units, the residue c=±k^{-1} ranges over all units modulo a. Its maximal representative in the physical bank is exactly

    w(c)=c+a if c<r, and c otherwise, for 1<=c<a.

We have proved strictness iff some unit c has w(c)<2r. If a>=2r, every c<r has w(c)>2r, and the exact condition reduces to a unit in [r,2r-1]. If a<2r-1, c=1 works (here r>=2). If a=2r-1, the unit c=a-1=2r-2>=r works. This proves the strictness classification in every case. For a>n/2 the closed time 1/n is safe, since 2a is strictly between n and 2n, and all other speeds are <n. When a=n/2 the strict case a<2r applies. Thus all non-strict cases are precisely tight, not counterexamples.

## Consequences

At r=2 the relevant unit interval is {2,3}; neither is a unit iff 2|a and 3|a. This proves the full mod-3 doubling theorem for even n, including the continuum direction previously left open in S610/S612. The n=14 row is the unique tight doubling there.

For general r>=2, take a>=2r divisible by the product of all primes <=2r-1. Then every c in [r,2r-1] shares a prime with a, so the doubled AP is tight. In particular there are infinitely many tight doubling families at each fixed offset r>=2, not only r=2. The first r=3 case (a,n)=(30,33), then (60,63), appears in the exact replay. The first r=4 case is (210,214), since the necessary prime divisors of a are 2,3,5,7. This gives a genuine reason the original small even-order census did not see another offset. It is not an unrestricted classification of one-swaps by arbitrary replacement speeds.

## Exact replay
```js
function gcd(a,b){while(b)[a,b]=[b,a%b];return a}
function strict(V,n){
 let e=[];for(let v of V){let d=n*v;
  for(let j=0;j<v;j++)e.push([j*n+1,d,-1],[((j*n-1)%d+d)%d,d,1]);
 }
 e.sort((a,b)=>a[0]*b[1]-b[0]*a[1]);
 let z=V.length,prev=[0,1],i=0;
 while(i<e.length){
  let x=e[i];if(z===0&&x[0]*prev[1]>prev[0]*x[1])return true;
  while(i<e.length&&e[i][0]*x[1]===x[0]*e[i][1])z+=e[i++][2];
  prev=x;
 }return z===0&&prev[0]<prev[1]
}
function predicted(n,a){
 let r=n-a;for(let c=1;c<a;c++)if(gcd(c,a)===1){
  let w=c+(c<r?a:0);if(w<2*r)return true
 }return false
}
let checked=0,tight=[];
for(let n=4;n<=72;n++)for(let a=Math.ceil(n/2);a<n;a++){
 let V=Array.from({length:n-1},(_,i)=>i+1).filter(x=>x!==a).concat(2*a);
 let p=predicted(n,a),obs=strict(V,n);
 if(obs!==p)throw Error(JSON.stringify({n,a,obs,p}));
 if(!obs)tight.push({n,a,r:n-a});checked++;
}
console.log({checked,tight})
```
1294 exact interval comparisons, all agree; the proof, not this census, establishes every n. The exact deleted-AP formula is the useful missing physical-continuum ingredient; the [local edits versus reads atlas](https://github.com/eliottcassidy2000/abstract-structures/blob/main/concepts/local-update-global-read/README.md) motivates retaining the largest representative of each residue instead of the unmarked residue set. This is a complete restricted-family result, not a proof of the unrestricted lonely-runner conjecture.
