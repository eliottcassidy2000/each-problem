# Largest proper divisor is the unique minimizing scale of one-divisor ladders

The ten composite observations in [S381](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L59833-L59845) suggested that the best ladder divisor always equals lpd(n). Here is an all-order proof for that exact ladder search class, independent of the choice of omitted speed.

For composite n>=6, 2<=d<n a divisor of n, and 1<=q<n, let

    V(d,q) = {1} union {dj : 1<=j<n, j!=q}.

Let A_q be the safe subset of the x-circle for speeds {1,...,n-1} excluding q at threshold 1/n, and let W_q be the largest width of its components. We prove (1) W_q>0 for every omitted q; (2) the largest safe gap of V(d,q) is exactly W_q/d. In particular minimizing over q and d forces d=lpd(n) *strictly*. Every omitted q has a positive-width witness. The order n=4 has only one proper nonunit divisor, so the divisor-selection assertion there is vacuous.

## Positive gap for every omitted speed

If q<=n/2 use x=a/q+h where a=1 for q>1, a=0 for q=1. Consider

    1/(2qn) <= h <= (n-q)/(nq(n-1)).

Its length is (n-2q+1)/(2nq(n-1)), strictly positive. For j not divisible by q, ||ja/q||>=1/q and ||jx||>=1/q-jh>=1/n by the upper h bound. For j=lq, l>=2 because the omitted speed is q, one has jh>=1/n. Moreover jh<=(n-q)/(nq)<=1-1/n. Thus all remaining speeds are safe. For q=1 there are only the latter multiple-speed tests, giving the same conclusion.

If q>n/2, there is no other positive multiple q among the retained speeds. At x=1/q every retained speed has distance >=1/q>1/n. The complete interval with |x-1/q| <= (n-q)/(nq(n-1)) remains safe by the distance Lipschitz bound.

These two explicit constructions yield W_q>=1/[n²(n-1)] for every q (for the first use q<=n/2, for the second use n-q>=1 and q<n).

## Scale identity

The outer speed restricts t to [1/n,1-1/n] and the inner condition is {dt} in A_q. Therefore each safe component is contained in a translated copy of A_q divided by d and its width is at most W_q/d. No copies meet across integer x because x=0 is unsafe.

For d>=3 the entire lift x in [0,1] maps to the interval [1/d,2/d], wholly contained in [1/n,1-1/n] since d<n and n>=6. Thus some copy of the largest chamber is retained intact. For d=2 there is still an intact copy: A_q excludes x=1/2 because among the two speeds 2 and 4 at most one is omitted. Every component is confined to one half-circle, away from 0 and 1/2. A component in the lower half has its lift t=(1+x)/2 inside [1/n,1-1/n], and in the upper half its lift t=x/2 does. Therefore the upper width bound is attained.

Taking the minimum over omitted q leaves a positive constant W_min(n) independent of divisor d, so the objective is exactly W_min(n)/d. The largest proper divisor uniquely minimizes it among scales. The finite empirical ordering was thus forced by the outer anchor geometry, not by an arithmetic correlation. Indeed d need not divide n for the scale identity, only 2<=d<n. The proper-divisor restriction is a search constraint; [S380's scaled ladder aliasing](https://github.com/eliottcassidy2000/each-problem/commit/356f800b5bb079eb8eebced933083107e55db3e1) explains what happens when arbitrarily larger scales are allowed.

In particular every such divisor ladder has max gap at least 2/[n³(n-1)], using d<=n/2. This is a proved but deliberately coarse bound and not an unrestricted Lonely Runner result. The optimal omitted q and the exact shape of W_min(n) remain separate questions.

## Independent interval-union replay

557 exact scale identities checked for all proper nonunit divisors and all omissions at composite n=6,...,24. The optimum q need not remain on the 14 pattern: q=20 at n=22, q=10 at n=24. Replay:

```javascript
function gcd(a,b){while(b)[a,b]=[b,a%b];return a}
function cmp(a,b){return a[0]*b[1]-b[0]*a[1]}
function diff(a,b){let x=a[0]*b[1]-b[0]*a[1],y=a[1]*b[1],g=gcd(x,y);return [x/g,y/g]}
function maxGap(V,n){
  let T=[];for(let v of V)for(let j=0;j<=v;j++)
    T.push([[Math.max(0,n*j-1),n*v],[Math.min(n*v,n*j+1),n*v]]);
  T.sort((a,b)=>cmp(a[0],b[0])||cmp(a[1],b[1]));
  let end=[0,1],best=[0,1];
  for(let [a,b] of T){
    if(cmp(a,end)>0){let d=diff(a,end);if(cmp(d,best)>0)best=d}
    if(cmp(b,end)>0)end=b
  }return best
}
let count=0,mins=[];
for(let n=6;n<=24;n++){
  let ds=[];for(let d=2;d<n;d++)if(n%d===0)ds.push(d);
  if(!ds.length)continue;let best=[1,1],qs=[];
  for(let q=1;q<n;q++){
    let A=Array.from({length:n-1},(_,i)=>i+1).filter(j=>j!==q),w=maxGap(A,n);
    if(w[0]<=0)throw Error("zero");
    for(let d of ds){let g=maxGap([1,...A.map(v=>d*v)],n);
      if(g[0]*w[1]*d!==w[0]*g[1])throw Error(n+"/"+q+"/"+d);count++}
    let z=cmp(w,best);if(z<0){best=w;qs=[q]}else if(z===0)qs.push(q)
  }mins.push({n,d:ds.at(-1),qs,w:best})
}
console.log({count,mins})
```
All integer products within exact Number range. This independent union algorithm does not use the center-gap formula.
