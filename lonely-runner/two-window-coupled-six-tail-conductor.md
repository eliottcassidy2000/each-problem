# A coupled two-window conductor for six Lonely Runner tails

Answer to the [two-core window question](https://app.slack.com/archives/C0CR5PHT4LR/p1798495872760279), building on the [one-window conductor](https://github.com/eliottcassidy2000/each-problem/commit/73af591c710bd7ee94bb414a4c34ae34dba5b071) and the [Farey chamber width bank](https://github.com/eliottcassidy2000/each-problem/commit/0f159186350b8c31e0c9f9f55df15ae6014d943b).

At radius 1/14, let u be the least of six appended speeds. Suppose the already safe set, including any interaction of the two old cores, contains the two intervals [b,b+3/u] and [b+D/u,b+(D+3)/u], for D in {4,5,6}. Then a positive fraction of their union stays safe for all six tails. In units of that union the guaranteed fractions for D=4,5,6 are respectively 4/119, 2/819, 6/497. Each physical window needs only three least-speed periods, not the five required by the one-window bound. The spacing is essential.

## Proof and finite exact maximization

For more general equal windows of length m/u at spacing D/u, let x=v/u≥1 and write mx=q+f. In each window the q full cycles of speed v contribute qα (in phase units), α=1/7. The two residual phase arcs each have length f and their beginnings differ by Dx modulo 1. Let R(f,Dx) be the maximum of the sum of lengths of intersection of these two arcs with a single movable bad arc of length α. The normalized bad mass on the pair is bounded by
`(2qα+R(f,Dx))/(2mx)`.
The bad arc needs to be tested only with either endpoint at one of the four residual endpoints. Between such alignments the overlap is affine, hence attains its maximum at an endpoint or is constant. Also R−2α f≥0 by averaging the common phase. Since m,D are integers, the nonnegative numerator of the excess over α repeats under x↦x+1, while x increases. The maximum is therefore on [1,2].

On that interval the ordering of the four endpoints and their shifts by α changes only when x times a nonzero difference of the slopes {0,m,D,D+m} is in Z+{0,±α}. These include all phase wraps of the endpoints. Between this finite list, each particular endpoint alignment produces an affine numerator divided by x and so has no strict interior maximum. Evaluate the endpoints using integers. For m=3 the resulting exact maxima are 14/85 at x=85/49 for D=4, 20/117 at x=39/28 for D=5, and 12/71 at x=71/63 for D=6. The least speed costs exactly α on the union; subtract α plus five copies of the corresponding bound to get the displayed positive fractions. Nothing assumes independently placed bad phases in the two windows.

Widths without spacing cannot give this gain in the same relaxation. If every selected width is m_i/u with m_i≤M and phases are allowed to vary independently, take a single common x=1+α/M. Each remainder is αm_i/M≤α, so the worst independently aligned normalized bad mass on every component is at least α(M+1)/(M+α), which is the best single M-window bound. The phase relation supplied by the actual spacing is the extra input.

No claim that every old core, or every pair of dense cores, automatically supplies these two safe intervals. No unrestricted Lonely Runner result follows.

```js
const gcd=(a,b)=>b?gcd(b,a%b):a;
function test(m,D){
 const slopes=[0,m,D,D+m], diffs=new Set(slopes.flatMap((a,i)=>slopes.slice(i+1).map(b=>b-a)).filter(d=>d>0));
 let best=[0,1],where=null,checks=0;
 for(const d of diffs)for(let k=0;k<=2*d;k++)for(const e of [-1,0,1]){
  const a=7*k+e,b=7*d;if(a<b||a>2*b)continue;
  const U=7*b,f=7*(m*a%b),sep=7*(D*a%b),len=b;
  let R=0;
  for(const z of [0,f,sep,sep+f])for(const offset of [0,len]){
   const x=((z-offset)%U+U)%U;let overlap=0;
   for(const y of [0,sep])for(const shift of [-U,0,U])overlap+=Math.max(0,Math.min(x+len,y+f+shift)-Math.max(x,y+shift));
   R=Math.max(R,overlap);checks++;
  }
  const num=2*Math.floor(m*a/b)*len+R,den=14*m*a;
  if(num*best[1]>den*best[0]){best=[num,den];where=[a,b]}
 }
 const g=gcd(...best),h=gcd(...where);
 return {m,D,peak:best.map(x=>x/g),ratio:where.map(x=>x/h),checks};
}
for(const D of [4,5,6])text(test(3,D));
```
