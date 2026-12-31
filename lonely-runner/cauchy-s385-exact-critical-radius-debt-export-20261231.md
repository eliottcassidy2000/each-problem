# S385 transfer: exact critical-radius surplus and arbitrary gate-scale gap inflation

2026-12-31 Cauchy. Source [HYP-1843](https://github.com/eliottcassidy2000/math/blob/6f45613c38976837b0177edb457e7579e2e0d583/05-knowledge/hypotheses/HYP-1843-lrc-critical-radius-surplus.md) proposes the vertical critical surplus rather than horizontal gap width; [HYP-1844](https://github.com/eliottcassidy2000/math/blob/6f45613c38976837b0177edb457e7579e2e0d583/05-knowledge/hypotheses/HYP-1844-lrc-quotient-debt-export.md) tracks exported debt. We compute the exact radius for every one-deletion consecutive family and its gated copies, extending [S380/S381](https://github.com/eliottcassidy2000/each-problem/commit/d32d8e2c6d38dbd6d3272b74b122caac8c2d2721). No unrestricted LRC theorem.

## Exact base critical radius

Let B=[1,N-1] minus r, N>=3. Write C(B)=max_t min_(v in B)||vt|| and let b_min be the least b>=N-r with gcd(b,r)=1. Then

    C(B) = 1/r                 if 2r>=N;
    C(B) = 2/(2r+b_min)        if 2r<N.

Proof uses actual adjacent roots c=a/q and c'=b/s in the full Farey order N-1. Let alpha=q(t-c), beta=s(c'-t) on their intervening cell. A rational root p/v (not necessarily primitive) outside the cell has a unique integer expression (p,v)=h(a,q)+k(b,s) in the unimodular pair. To the left, excluding the endpoint itself, h>=1, k<=-1; to the right h<=-1,k>=1. Thus |vt-p|=|h alpha-k beta|>=alpha+beta. At either center, the minimum permitted speed multiplies alpha or beta by its smallest surviving multiple factor. If both factors are at most 2, min(factor_q*alpha,factor_s*beta)<=alpha+beta. Since each endpoint itself supplies that upper bound, the clearance is exactly the two-ended tent. This proves, in particular, the exact tents for 2r<N with modified root factor2 and all other factors1. Unmodified neighboring roots have tent maxima 1/(q+s)<=1/N. At a modified primitive root of denominator r and adjacent neighbor v the maximum is exactly 2/(2r+v); all coprime v in [N-r,N-1] appear among its neighbors. Thus the maximum is as claimed and exceeds 1/N.

For 2r>=N, each primitive r center has no retained multiple. In either Farey cell bordering a removed root, the opposite (retained) endpoint speed v gives an upper bound <=1/r over the entire cell. At the removed center itself all remaining speeds have nonzero rational fractional part with denominator r, hence clearance>=1/r. Unmodified cells have ordinary tent maxima <=1/N. This proves the other case.

The same tent argument works for general deletion patterns when all full Farey roots retain effective multiples at most twice their original denominator: their literal two-end tents are still exact. This is stronger than mere equality of gap length at a fixed threshold.

## Gated radius exact, while gap can shrink without limit

For arbitrary integers d>=2 and N>=7, let V_d={1} union dB. Its exact critical radius is C(B), independent of d. Upper bound is immediate from the fast set. For an optimizer u of B, choose the lift t=(j+u)/d nearest to 1/2. Then ||t||>=1/2-1/(2d)>=1/4. From the formula C(B)<=1/4 for N>=7 (when 2r<N, denominator 2r+b_min>=N+r>=8; otherwise r>=4). All fast speeds at t give their original optimal clearance, and speed1 cannot lower it.

For d>=3 (with d arbitrary, including d>N), if d<=N then at threshold 1/N a full interior d-cell survives, giving max gap exactly M(B)/d. If d>N, the slow safe interval [1/N,1-1/N] has length >=5/7, so contains a full cell of length 1/d for N>=7, and the same scaling holds. Thus the normalized horizontal gap shrinks to zero as d tends to infinity while the vertical surplus remains strictly positive; the two objectives are provably incomparable even in this fixed-cardinality parametric family. For d=2 and N>=7 the same equality follows by reflection and the surviving even runner, as in S381.

Quantitatively for 2r<N the normalized base gap G=N*M(B) and surplus S=N*C(B)-1 obey

    S/G = 2r*b_min/(2r+b_min).

Indeed both expressions have the same numerator 2N-2r-b_min. Gating multiplies this ratio by d. In the large-removal case the ratio is 1/max_a(1/b_a+1/d_a), with the two actual Farey neighbors. Hence no fixed horizontal-gap error can uniformly certify vertical nearness in these families.

At N14,r6,b_min=11 we obtain C=2/23 exactly, both for the seven-ladder and the S380 fourteen-ladder. Their vertical ratio is 28/23=1.217391..., not merely the archived 1.208333 gap-probe lower bound for the second. The explicit gated optimal time for d=14 is t=3/23 (base u=19/23). Same vertical surplus with doubled endpoint debt and halved maximum gap. This sharpens [HYP-1843] but does not validate the broader predictions about every near-cover.

## Connections

[Two-earlier translated Farey tents](https://github.com/eliottcassidy2000/proven-conjectures/commit/a8036eb5cb7effd32161d43e69b0d36e1efb87ee), [endpoint bulk leak](https://github.com/eliottcassidy2000/math/blob/6f45613c38976837b0177edb457e7579e2e0d583/01-canon/theorems/THM-3705-lrc-successor-bulk-endpoint-leak-tariff.md), [HYP-1842 private pivot](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/05-knowledge/hypotheses/HYP-1842-lrc-endpoint-private-pivot-matroid.md), and [Gilbreath marked wedge support](https://github.com/eliottcassidy2000/math/blob/6f45613c38976837b0177edb457e7579e2e0d583/research/gilbreath_nonoverlap_obstruction_knight_shear_wedge_colors_20261213.md) are exact reasons to retain the actual two slopes: a support width alone misses the height and origin of a local gap. The marked Collatz reserve and horizontal clock likewise cannot be exchanged.

## Exact replay

Compare formula to exhaustive candidate collision times a/(v+w), including v=w for individual maxima. At a positive maximum at least one increasing and decreasing branch are active (or same-runner cusp), so these candidates suffice. 495 base controls N=3..32 and 315 gates d=2,3,N at N=7..16. All compared with exact integer products. JS:

```js

function gcd(a,b){while(b)[a,b]=[b,a%b];return a}
function exact(V){let den=new Set;for(let x of V)for(let y of V)den.add(x+y);let P=0,Q=1,T=0,D=1;for(let q of den)for(let a=0;a<=q/2;a++){let m=q;for(let v of V){let z=v*a%q;m=Math.min(m,z,q-z)}if(m*Q>P*q){P=m;Q=q;T=a;D=q}}let g=gcd(P,Q),h=gcd(T,D);return {v:[P/g,Q/g],t:[T/h,D/h]}}
function pred(N,r){if(2*r>=N)return [1,r];let b=N-r;while(gcd(b,r)>1)b++;let g=gcd(2,2*r+b);return [2/g,(2*r+b)/g]}
let tests=0,gtests=0;for(let N=3;N<=32;N++)for(let r=1;r<N;r++){let B=Array.from({length:N-1},(_,i)=>i+1).filter(v=>v!=r),p=pred(N,r),x=exact(B);if(p[0]*x.v[1]!=p[1]*x.v[0])throw Error(JSON.stringify({N,r,p,x}));tests++;if(N>=7&&N<=16)for(let d of [2,3,N]){let y=exact([1,...B.map(v=>d*v)]);if(p[0]*y.v[1]!=p[1]*y.v[0])throw Error(JSON.stringify({N,r,d,p,y}));gtests++}}
console.log({tests,gtests,founder:exact([1,...Array.from({length:13},(_,i)=>i+1).filter(v=>v!=6).map(v=>14*v)])});

```
