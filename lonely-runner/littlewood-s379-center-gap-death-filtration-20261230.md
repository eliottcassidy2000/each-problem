# Exact death filtration for named runner-center gaps

[S379](https://github.com/eliottcassidy2000/math/commit/3c49d52fccd892bccd49c50c0c283e8a4c43e5f9) distinguished a short visible complement interval from a low maximum loneliness height. The archived [directed arc cover certificate](https://github.com/eliottcassidy2000/math/blob/dad137c0f78f87a4d10e7d975c0a1f4cf2d0231c/05-knowledge/hypotheses/HYP-2970-lrc14-dual-cover-certificate.md) concerns existence of a winding cover. We extend the marked picture with a complete radius-death register, without repeated interval union at varying radius.

## All-speed formula

For a finite nonempty speed set V of positive integers, write F(t)=min_{v in V} ||v t||. Let the *center deck* be all distinct fractions j/v in [0,1], including 0 and 1. It depends on V but not on height h. In any open cell I=(c,d) between consecutive centers, take any interior sample t*. For each v define a_v=floor(v t*). On the whole cell the nearest unsafe centers of speed v to the left and right are a_v/v and (a_v+1)/v. Hence F(t)>=h exactly when

    L(h)=max_v (a_v+h)/v <= t <= min_w (a_w+1-h)/w = U(h).

For h>0 the condition forces t strictly inside (c,d) whenever feasible, since the cell boundaries themselves are centers of at least one speed. Thus no center cell ever splits into multiple safe pieces as h grows. It only contracts from both ends and becomes a singleton at its death height. This argument applies to closed safe sets (unsafe arcs are open).

The death height of the cell is precisely

    H_I = min_{v,w in V} [v(a_w+1)-w a_v]/(v+w).

Indeed L(h)<=U(h) iff every pair of inequalities holds. Its attaining pair gives an explicit singleton t=(a_v+H_I)/v=(a_w+1-H_I)/w. Both formula and location are rational, and no root search or approximate sample of the physical gap is involved. The ordinary critical radius is max_I H_I.

A complete marked certificate at target h is therefore the list of all cells with H_I>=h. Those with H_I=h are isolated safe witnesses; those with H_I>h are positive chambers. Each of the latter dies at one specific bottleneck, not inferred from its length. Before death, its width is the minimum of affine functions U_w(h)-L_v(h), hence piecewise-linear concave and strictly decreasing. There can be no new component or merger as h increases, because unsafe centers themselves are permanent separators and no feasible interval subdivides. This is a finite exact filtration of the safe set, independently of how endpoint-protection degree or peeling is encoded.

This is not a uniform positive lower bound on max_I H_I as a function of the number of runners.

## The seven-ladder's 84 endpoints explained

Take V={1} union {7j:1<=j<=13,j!=6}, n=14. There are exactly 406 center gaps. At h=1/14 precisely 60 of them remain, with this death distribution:

* 36 at 1/14 (already singleton safe witnesses).
* 12 at 2/25 (positive intervals).
* 12 at 2/23 (positive intervals).

Consequently the 84 unprotected endpoints in the archived shape table are 36 singleton events plus 2*24 positive-chamber ends. The two higher bottlenecks explain why the tiny gap width does not mean near-tight height. All 12 chambers at the last height achieve the archived maximum 2/23. At h=1/14 their actual interval lengths are not interchangeable with the other count. By contrast for initial segments at n=14 and 15 there are only 6 and 8 surviving center gaps respectively, all dying exactly at 1/14 or 1/15. This separates the unit boundary skeleton from positive-height phase families without estimating either from pressure.

## Exact replay

```javascript
function gcd(a,b){while(b)[a,b]=[b,a%b];return a}
function profile(V,n){
  let cs=new Map([["0/1",[0,1]],["1/1",[1,1]]]);
  for(let v of V)for(let j=1;j<v;j++){
    let g=gcd(j,v);cs.set(j/g+"/"+v/g,[j/g,v/g])
  }
  let C=[...cs.values()].sort((a,b)=>a[0]*b[1]-b[0]*a[1]);
  let hist={},live={},best=[0,1],checks=0;
  for(let i=1;i<C.length;i++){
    let [a,b]=C[i-1],[c,d]=C[i],num=a*d+b*c,den=2*b*d,L=V.map(v=>Math.floor(v*num/den));
    let x=1,y=1;
    for(let j=0;j<V.length;j++)for(let k=0;k<V.length;k++){
      let u=V[j]*(L[k]+1)-V[k]*L[j],v=V[j]+V[k];
      if(u*y<x*v){x=u;y=v}checks++
    }
    let g=gcd(x,y);x/=g;y/=g;let key=x+"/"+y;
    hist[key]=(hist[key]||0)+1;
    if(x*n>=y)live[key]=(live[key]||0)+1;
    if(x*best[1]>y*best[0])best=[x,y]
  }return {C:C.length-1,hist,live,best,checks}
}
let V=[1,...Array.from({length:13},(_,j)=>7*(j+1)).filter(v=>v!==42)];
console.log([profile(V,14),profile(Array.from({length:13},(_,j)=>j+1),14),
profile(Array.from({length:14},(_,j)=>j+1),15)]);
```

90,960 exact cross-multiplied pair comparisons. All sample denominators/products within safe integer bounds. For the three examples the critical radius and starting witness counts agree with the independent original S379 exact interval/height computation. The pair proof explains the new marked profile in all scales, without claiming the global Lonely Runner conjecture.
