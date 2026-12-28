# Transfer 2597 — The five-replacement AP frontier is now empty at every height
Source: https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L69938 (S147 strict Haar-open versus taut wavefront). Status: exact recursive analytic reduction plus complete integer endpoint census. This extends the [peer's three/four-replacement theorem](https://github.com/eliottcassidy2000/math/commit/ed51f04db88b4b540a640bdddeaac013505823ec) and our all-height two-replacement theorem. It does not settle six replacements or LRC14.

**Theorem:** Drop any five distinct elements from [1,13], add any five distinct integer speeds >13. Then M>2/27. No upper bound on the replacement speeds is assumed.

At every recursive node keep all strict-safe intervals of the current core on [0,1/2] by rational intersection. Set β=4/27. If j speeds remain, all at least u, and current core has a positive component length ℓ, then the mean-zero primitive bound on each future runner's bad mass βℓ+β(1−β)/u forces u≤jβ(1−β)/[(1−jβ)ℓ] in a non-strict completion. This is meaningful for j≤5 since jβ<1. At j=1 use the stronger β/ℓ, because one connected safe component must lie in one connected bad component (endpoints don't affect the strict-interval test). At each level choose a longest currently safe interval, compute the integer upper bound, and insert each possible ordered next speed. If an intermediate strict set is empty, record its unrestricted tail as a blocker instead of discarding it. The tree is finite if every intermediate core has a positive interval and the computed bound is finite.

Use scaled coordinate 27t, interval endpoints (27q+2)/w,(27q+25)/w, initial [0,27/2]. All comparisons by integer cross multiplication, keep positive lengths only. Starting at all 1287 five-drop cores, full replay:
depth | inserted rows | maximum speed cap
1 | 79,318 | 179
2 | 2,335,316 | 260
3 | 6,609,663 | 238
4 | 3,177,170 | 197
5 | 78,296 | 114
No empty intermediate core. No surviving terminal row. Total 12,279,763 insertions. Every terminal has a strict interval, so the analytic pruning covers all arbitrarily large omitted tails.

Reproducible JS (all integer products exactly representable as numbers at the observed caps; integer quotient floors have denominator at most (27−4j)·27·260², the rational spacing is much larger than the floating error at these caps; cross products ≤27·260⁴ well below 2^53):
```js
function cut(I,w){let O=[];for(let p=0;p<I.length;p+=4){
 let [a,b,c,d]=I.slice(p,p+4),q=Math.max(0,Math.floor((w*a-25*b)/(27*b)));
 while(q<w){let l=27*q+2,r=27*q+25;if(l*d>=c*w)break;
 if(r*b>a*w){let A=l*b>a*w?l:a,B=l*b>a*w?w:b,C=r*d<c*w?r:c,D=r*d<c*w?w:d;
 if(A*D<C*B)O.push(A,B,C,D)}q++}}return O}
let tested=Array(5).fill(0),mx=Array(5).fill(0),empty=[],surv=[];
function rec(drop,I,j,lo,tail){
 if(!I.length){(j?empty:surv).push([drop,tail,j]);return}if(!j)return;
 let len=0,den=1;for(let i=0;i<I.length;i+=4){
 let n=I[i+2]*I[i+1]-I[i]*I[i+3],d=I[i+1]*I[i+3];
 if(n*den>len*d){len=n;den=d}}
 let U=Math.floor(j===1?4*den/len:j*4*23*den/((27-4*j)*len));
 mx[5-j]=Math.max(mx[5-j],U);
 for(let w=lo;w<=U;w++){tested[5-j]++;rec(drop,cut(I,w),j-1,w+1,[...tail,w])}
}
function choose(D,m){if(D.length===5){let I=[0,1,27,2];
 for(let w=1;w<=13;w++)if(!D.includes(w))I=cut(I,w);
 rec(D,I,5,14,[]);return}
 for(let i=m;i<=13-(5-D.length)+1;i++)choose([...D,i],i+1)}
choose([],1);console.log(tested,mx,empty,surv)
```
The current step uses the exact longest-interval certificate, no multi-component acceleration needed for five. For a six-replacement tree jβ=24/27<1 still allows the same analytic mechanism, with a weaker initial constant; complexity rather than the argument is now the first obstacle.

Archive lenses:
- https://github.com/eliottcassidy2000/math/commit/f23349419026eff9f4f718d2f87533f751a02dfb — Support decomposition: the replay preserves each actual interval instead of its cardinality.
- https://github.com/eliottcassidy2000/math/commit/07874ea98aad6b286e73f9fbf4818e5403571ba7 — Cospectral ties: different objects need a named discriminator before quotienting.
- https://github.com/eliottcassidy2000/math/commit/dd3fdd8adad684a1e6b9fdb97bbdcfe122ce85bf — Doubled-prime bridges: ordered replacement layers preserve the additive address.
