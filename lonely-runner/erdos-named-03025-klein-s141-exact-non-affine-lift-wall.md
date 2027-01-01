# S141 transfer 743: the first non-affine lift wall of a translated runner shape

Source index 3025, klein:2026-07-05:S141, [actual Lean lemma, log and hypothesis](https://github.com/eliottcassidy2000/math/commit/a507d2ea28a244a29b186f5cfcb1e80a64638075). The archived midrange lower bound m/(m+Mx) is sound; its 11.5-ratio split proves the compressed branch, not the spread branch. No new Lean replay is asserted here. The earlier [S134 eventual translation theorem](https://github.com/eliottcassidy2000/each-problem/commit/d5a407de7740720db9dc87fad6682d8722e139bf) already proves eventual exact saturation of a general nonconsecutive shape using a Bezout-cost sufficient height. This session replaces that sufficient tariff by an exact shape-dependent first non-affine lift width, computable once independently of height. It strengthens the guard, not the already established eventual formula.

## Literal lift width

Let A={0=a0<...<a_(k-1)=W}, k>=2, g=gcd(A), B=A/g, and write b_i=a_i/g. For u in [-1/2,1/2] and integer n_i with n_0=0, let

    H(u,n) = max_i (b_i u-n_i) - min_i (b_i u-n_i).
    delta(B) = min{H(u,n): u in [-1/2,1/2], n != 0, n_0=0}.

Here n!=0 means at least one nonzero coordinate: the lift is not the single affine lift compatible with the marked coordinate 0. The constant is strictly positive and at most 1/2. For the upper bound use u=1/2 and make the odd b_i lift to -1/2 and the even ones to 0; some b_i is odd since gcd(B)=1, hence n!=0. For positivity restrict to H<=1/2, which implies |b_i u-n_i|<=1/2 since the first coordinate is zero. Only finitely many n are possible; each H is continuous on the compact interval. A zero would give b_i u=n_i for every i, hence u integral by gcd 1, so u=0 and n=0, contradiction.

**Exact finite compiler.** It suffices to check the two endpoints +/-1/2 and all u=j/(b_h-b_i) in that interval for distinct i,h. Indeed for each fixed n the width is piecewise linear convex; its slope can change only at pair meetings of its affine functions (their differences vanish at one of the listed times). Its minimum is attained at an endpoint or such a meeting; a constant minimum interval may be closed at either endpoint. At each such u, every lift of width <1 is obtained by starting a circular arc at one of the phases b_a u modulo 1 and lifting all phases into that arc's length-one interval. Tied phases have identical lifts, since their separation would otherwise be at least 1. Subtract the lifted coordinate of b_0; discard the all-affine lift. The minimum of the remaining widths is exactly delta. The procedure needs no enumeration of integer vectors n; there are O(k^2 max B) candidate rational times, times k possible arc starts and O(k) readings per start. Duplicates can be removed.

For comparison with the old argument, let G=max adjacent gap in B, L the least number of signed differences b_i-b_j summing to 1 (finite). Any lift of width w gives ||u||<=Lw. If w<1/(1+G L), consecutive lifted coordinates cannot differ by (b_(i+1)-b_i)u plus a nonzero integer, because the absolute value would exceed w. Thus delta>=1/(1+GL). This uses all pair differences rather than only adjacent Bezout coefficients; the exact finite compiler can be much stronger. E.g. B={0,1,2,4} has delta=1/2 versus the previous sufficient 1/3, and B={0,1,2,3,5} also has delta=1/2.

## Height theorem

Translate by any positive integer m and let Q=g/gcd(m,g). Then, without any height premise if Q is even, and whenever

    W/[Q(2m+W)] <= delta(B)      if Q is odd,

the exact maximum M(m+A) is 1/2 when Q even, and 1/2-W/[2Q(2m+W)] when Q odd. With strict inequality the S134 marked optimizing-time formula holds as well. To see this, the grid t=j/g has initial common phase m j/g, whose distance from the nearest half-integer has minimum 0 when Q even and 1/(2Q) otherwise. A shift t=j/g+(l+1/2-mj/g)/(m+W/2) using a closest half-integer l+1/2 centers the two extreme phases symmetrically around the half-integer and all others in between. This realizes the claimed candidate (including even Q).

Suppose an odd-Q bank admits a better time with clearance 1/2-epsilon. Its actual phases lie in [1/2-epsilon,1/2+epsilon]. Take gt=j+u with |u|<=1/2. Subtract the actual phase of m from each actual phase: the result is b_i u-n_i with n_0=0. Its width <=2epsilon is strictly less than delta by the new height premise. Hence n=0 and the phase width is W|u|/g. Writing z for their physical midpoint, |z-1/2|+W|u|/(2g)<=epsilon. Modulo 1, z=mj/g+(m+W/2)u/g. Consequently
    1/(2Q) <= |z-1/2|+(m+W/2)|u|/g
             <= epsilon+m|u|/g <= epsilon(2m+W)/W,
contradiction. With strict guard the same argument at equality forces z=1/2, |u|=2g epsilon/W and a closest half-integer on the grid, exactly the S134 optimizer formula. At equality to the lift wall there may be additional maximizing lifts, not a larger maximum. The compiler is sharp for the shape-only non-affine-lift question; it is NOT a claim that every height below its sufficient threshold produces a larger maximum.

## Exact replay

All 255 nonzero subsets of {1,...,8}, with 0 appended, m=1,...,25. 5,040 rows satisfying the new test (including even Q without a guard) agree with literal pair-sum-grid maxima. Among odd-Q rows, 1,207 more are certified than by the already strengthened all-pair Bezout threshold 2m>=GLW. No tolerances. The following small JS uses only exact small integers.

```js
const gcd=(a,b)=>b?gcd(b,a%b):Math.abs(a);
const mod=(a,b)=>((a%b)+b)%b;
function guard(B){
 let num=1,den=1;
 function read(k,q){
  for(let a of B){
   let v=B.map(b=>mod((b-a)*k,q));
   if(v.every((x,i)=>x-v[0]===B[i]*k))continue;
   let w=Math.max(...v);
   if(w*den<num*q){num=w;den=q}
  }
 }
 for(let i=0;i<B.length;i++)for(let j=i+1;j<B.length;j++){
  let q=B[j]-B[i];
  for(let k=-Math.floor(q/2);k<=Math.floor(q/2);k++)read(k,q);
 }
 read(-1,2);read(1,2);return [num,den];
}
function exact(v){
 let bn=0,bd=1;
 for(let i=0;i<v.length;i++)for(let j=i;j<v.length;j++){
  let q=v[i]+v[j];
  for(let a=1;a<=q/2;a++){
   let r=Math.min(...v.map(x=>{let w=x*a%q;return Math.min(w,q-w)}));
   if(r*bd>bn*q){bn=r;bd=q}
  }
 }
 return [bn,bd];
}
let cnt=0,more=0;
for(let mask=1;mask<256;mask++){
 let A=[0];for(let i=0;i<8;i++)if(mask>>i&1)A.push(i+1);
 let W=A.at(-1),g=A.reduce(gcd),B=A.map(x=>x/g),[dn,dd]=guard(B);
 let G=Math.max(...B.slice(1).map((x,i)=>x-B[i]));
 let diff=[...new Set(B.flatMap(x=>B.map(y=>x-y)))].filter(x=>x);
 let reach=new Set([0]),L=0;
 while(!reach.has(1)){ L++;let next=new Set;
  for(let x of reach)for(let d of diff)next.add(x+d); reach=next;
 }
 for(let m=1;m<=25;m++){
  let Q=g/gcd(m,g),Z=2*m+W;
  if(Q%2&&W*dd>dn*Q*Z)continue;
  let pn=Q%2?Q*Z-W:1,pd=Q%2?2*Q*Z:2;
  let [an,ad]=exact(A.map(x=>x+m));
  if(an*pd!==ad*pn)throw Error(JSON.stringify({A,m}));
  cnt++;if(G*L*W>2*m&&Q%2)more++;
 }
}
console.log(cnt,more); // 5040 1207
```

Three historical connections: [S30 boundary-core omission](https://github.com/eliottcassidy2000/math/commit/1b87fd312d2162ff70023ed0edb4a8dcc7a0a063) warns that maxgap alone loses the actual base's marked phase; [S151 fixed-margin packet classifier](https://github.com/eliottcassidy2000/math/commit/810b218921b421eb2411c92e1fdb88cdf1e18952) keeps the physical packet rather than only its scalar coverage; [S168 residual section packet grid](https://github.com/eliottcassidy2000/math/commit/ea1574657441dfbd0389a52109f7618beb18e173) separates named clock and grid signature. Peer [Littlewood transfer 2389](https://github.com/eliottcassidy2000/each-problem/blob/7de5da5dfd5419222dbdeab51f582434a404c586/lonely-runner/transfer-2389/README.md) likewise uses exact rational wall crossings rather than a coarse physical height tariff, but for shear mass not a maximin objective. This is a fixed-shape guard, not unrestricted LRC or a proof of the 12-runner gap.
