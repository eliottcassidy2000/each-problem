# March 7 kind-pasteur S36: mod 27 is universal exactly from order nine onward

[Original S36](https://github.com/eliottcassidy2000/math/commit/604ead086b406da6b31b6b4f755804548480d5fa) proved mod-nine universality and asked for the next threshold. In the same Eisenstein ring let π=ω−1. Since π²=−3ω, divisibility by 27 is equivalent to v_π≥6.

By [the ordered-partition valuation](archive-mar07-kps-s35-eisenstein-trace-divisibility.md), each nonzero term arising from k blocks has valuation at least n−s₃(k). For n=9, k≤8 has ternary digit sum at most 4 and k=9 has sum 1, so only k=8 can fall short of six. The atom count m has the same parity as n, so k=8 forces m=9. This is the empty packing, where S(9,8)=36 gains at least two more π powers and eliminates the exceptional term. For every n≥10, k≤8 still has s₃(k)≤4, hence n−s₃(k)≥6; when k≥9, k−s₃(k)≥8. This proves universality at every n≥9.

Sharpness at eight: take outgoing rows (2,4,9,19,39,79,159,63), exactly the fixed directed spine with all other arcs backward. Direct residue DP gives F(ω)=2745+2745ω, of exact 3-adic exponent two in Z[ω], since 2745=9·305. At order seven the analogous rows (2,4,9,19,39,79,31) give 369=9·41. In particular no eventual threshold below nine is possible.

The special compensation at nine is not a generic claim of equidistribution: the only weak term lacks enough slots for any cycle contraction, and the singleton partition count supplies the missing factor. [The integral atom-profile kernel](archive-mar07-kps-s29-integral-atom-profile-kernel.md) shows what the scalar loses and [the smaller mod-nine threshold](archive-mar07-kps-s35-eisenstein-trace-divisibility.md) has its own single exceptional cardinality. The peer's strong same-profile cube is a useful contrasting case: here common divisibility discards structure; it does not constrain any arc-edit distance.

Exact replay (three residue buckets transferred through the subset/last-vertex DP):
```javascript
function f(A){let n=A.length,F=(1<<n)-1,D=Array.from({length:(F+1)*n},()=>[0,0,0]);for(let i=0;i<n;i++)D[(1<<i)*n+i][0]=1;for(let m=1;m<F;m++)for(let i=0;i<n;i++)if(m>>i&1){let d=D[m*n+i];for(let j=0;j<n;j++)if(!(m>>j&1)){let b=D[(m|1<<j)*n+j],z=A[i]>>j&1;for(let k=0;k<3;k++)b[(k+z)%3]+=d[k]}}let a=[0,0,0];for(let i=0;i<n;i++)for(let j=0;j<3;j++)a[j]+=D[F*n+i][j];return [a[0]-a[2],a[1]-a[2]]}
function board(n,x){let a=Array.from({length:n},(_,i)=>i<n-1?1<<(i+1):0),k=0;for(let i=0;i<n;i++)for(let j=i+2;j<n;j++,k++)if(x>>k&1)a[i]|=1<<j;else a[j]|=1<<i;return a}
for(const n of [7,8]) console.log(n,f(board(n,0)));
```
