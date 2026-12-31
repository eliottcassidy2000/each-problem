# Kind-pasteur S1 transfer: exact far-tail Farey clipping, maximizers and boundary layer

Actual source: [S1 historical log](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L28990-L29010), and [actual LRCFarPeelDeepWell.lean](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/04-computation/lean/TournamentH7/TournamentH7/LRCFarPeelDeepWell.lean). It reports exactly 12 positive components and length 6617/194040 for the consecutive base 1..12 at threshold 1/14 via native_decide and proves feasibility for all w>=182. The later [THM-826 Farey profile](https://github.com/eliottcassidy2000/math/commit/2d01a067b163c13dc17c15ebbc83a1fe8343508d) and THM-819 already contain the bare interval-core measure/harmonic formula. Here recover the source's value symbolically and extend to an exact marked far-tail profile and maximizer geometry.

Let m>=1, q=m+1, w>=q. Write M(V)=max_t min_{v in V}||vt||. Then
```
M({1,...,m,w}) =
  1/q                          if q does not divide w,
  w/[q(w+1)]                   if q divides w.
```
For q∤w the full maximizing set modulo 1 is exactly all primitive fractions j/q. For q|w and w>q, it is exactly {w/[q(w+1)], 1-w/[q(w+1)]}; for w=q it is the full unit grid modulo q+1. The value formula generalizes the historical deep-well ladder (some earlier archive single-killer formulas already cover special subfamilies). The extra information here is the complete maximizing support and the following entire high-clearance profile.

## Exact Farey windows
For h>0, base safe times lie between consecutive fractions a/b<c/d in Farey order m. For h<=1/m, the only constraints on that interval are a/b+h/b<=t<=c/d-h/d. Indeed every earlier rational a'/b' sits at least 1/(bb') from a/b, so t is outside its h/b' bad arc since 1>=h(b-b'); later rationals are symmetric. This reproves the THM-826 clipping formula and handles closed singleton windows separately. Farey neighbors satisfy bc-ad=1, b+d>m, so the interval is nonempty precisely when h<=1/(b+d). Each ordered coprime denominator pair b,d<=m with b+d>m occurs once.

At h=1/(m+2), positive intervals come only from b+d=q, so their number is phi(q), and their length sums to
```
2/[q(q+1)] * sum_(1<=b<q,gcd(b,q)=1) 1/b.
```
For m=12 this is H_12/91=6617/194040, with 12 intervals, exactly the source's native_decide data. Zero-length intervals (b+d=m+2) are not counted as positive components. At h=1/q every nonempty gap is a singleton at a primitive fraction j/q; the base maximum is exactly 1/q.

Now assume 1/(q+1)<h<=1/q. For each pair b+d=q, center u=(a+c)/q, put epsilon=1/q-h. The exact base-safe interval is
```
[u-epsilon/b, u+epsilon/d].
```
If q∤w all its center times have extra-runner distance >=1/q, proving the first value/maximizer law. If q|w the extra speed is zero at every center. Any point of the safe interval has its extra distance <=w epsilon/min(b,d)<=w epsilon, so h<=w/[q(w+1)]. For w>q this is strictly above 1/(q+1), and it is attained on the left or right flank with denominator 1 (the elementary explicit witness w/[q(w+1)]). Equality in the bound requires min(b,d)=1 and t at exactly that flank of an interval. The only such Farey gaps are adjacent to 0 and 1, so the two maximizers are precisely the displayed pair. For w=q the full base is AP of length q, covered by the base maximizer statement applied at m=q.

## Exact far-tail boundary layer
Continue q|w and h>1/(q+1), and write x=w epsilon. Define
```
G_h(L)=|{0<=y<=L: ||y||>=h}|
      =(1-2h) floor L + max(0,min({L}-h,1-2h)).
```
Then the whole live measure of the joint family is exactly
```
w * |Safe({1,..,m,w};h)| = 2 sum_(1<=b<q,gcd(b,q)=1) G_h(x/b).
```
Indeed each left/right interval shoulder scales by w into length x/b or x/d measured from a zero phase of the added runner. The shoulders have disjoint interiors, and unit denominators occur once on each side. If x<=1-h then G_h(x/b)=(x/b-h)_+, giving explicit slopes and breakpoints h_b=w/[q(w+b)] in the near-max regime. Equivalently for fixed x>=0, along w= qk -> infinity and h=1/q-x/w, the exact scaled live measure tends to 2 sum_{gcd(b,q)=1} G_(1/q)(x/b). This is a physical Farey profile of the remote runner, not a statement of a universal LRC extremizer.

For general w not divisible by q the same marked shoulder formula uses phases wu mod1 and signed displacement (rather than G_h centered at zero); it is a finite exact reduction to primitive centers and their two shoulders.

## Exact replays
1,629 full max-min comparisons m=1,...,18,w=m+1,...,100 using peak/pair-equality candidates; 448 full safe interval comparisons m=1,...,14,w=qk,1<=k<=8 and h in four equally spaced positions in the top Farey range. Both pass.

```js
let cases=0;
function maxM(S){let ds=new Set;for(let i=0;i<S.length;i++){ds.add(2*S[i]);for(let j=i+1;j<S.length;j++){ds.add(S[i]+S[j]);ds.add(S[j]-S[i])}}let a=0,b=1;for(let k of ds)for(let j=0;2*j<=k;j++){let z=k;for(let v of S){let x=v*j%k;z=Math.min(z,x,k-x)}if(z*b>a*k){a=z;b=k}}return[a,b]}
for(let m=1;m<=18;m++)for(let w=m+1;w<=100;w++){let [a,b]=maxM(Array.from({length:m},(_,i)=>i+1).concat(w));let n=w%(m+1)?1:w,d=w%(m+1)?m+1:(m+1)*(w+1);if(a*d!==b*n)throw Error([m,w,a,b,n,d]);cases++}
const gcd=(a,b)=>b?gcd(b,a%b):a;const lcm=(a,b)=>a/gcd(a,b)*b;
function intervals(v,hnum,hden,D){let r=[];for(let j=0;j<v;j++){let l=(BigInt(j)*hden+hnum)*D/(BigInt(v)*hden),u=(BigInt(j+1)*hden-hnum)*D/(BigInt(v)*hden);if(l<=u)r.push([l,u])}return r}
function meet(a,b){let i=0,j=0,c=[];while(i<a.length&&j<b.length){let l=a[i][0]>b[j][0]?a[i][0]:b[j][0],r=a[i][1]<b[j][1]?a[i][1]:b[j][1];if(l<=r)c.push([l,r]);if(a[i][1]<b[j][1])i++;else j++}return c}
const mass=a=>a.reduce((s,[l,r])=>s+r-l,0n);let checks=0;
for(let m=1;m<=14;m++){let q=m+1;for(let k=1;k<=8;k++){let w=q*k;for(let j=1;j<=4;j++){let hnum=BigInt(5*(q+1)-j),hden=BigInt(5*q*(q+1)),D=hden*BigInt([...Array.from({length:q},(_,i)=>i+1),w].reduce(lcm,1));let a=[[0n,D]];for(let v=1;v<=m;v++)a=meet(a,intervals(v,hnum,hden,D));let b=intervals(w,hnum,hden,D),direct=mass(meet(a,b)),sum=0n;for(let i=1;i<q;i++)if(gcd(i,q)===1){let len=(hden-BigInt(q)*hnum)*D/(BigInt(q*i)*hden);sum+=2n*mass(meet([[0n,len]],b))}if(sum!==direct)throw Error([m,k,j,sum,direct]);checks++}}}console.log({cases,checks})
```

Three lenses: [actual far-peel file](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/04-computation/lean/TournamentH7/TournamentH7/LRCFarPeelDeepWell.lean), [later THM-826 finished interval-core profile](https://github.com/eliottcassidy2000/math/commit/2d01a067b163c13dc17c15ebbc83a1fe8343508d), and [joint Fourier collision slots](https://github.com/eliottcassidy2000/math/commit/d7d872b7064483ffb93f8b4b22df2bc17baab3cc) as a separate overlap accounting analogue. The source's actual finite measure is recovered analytically without native_decide; additional far-runner clipping is exact only for the named base family.
