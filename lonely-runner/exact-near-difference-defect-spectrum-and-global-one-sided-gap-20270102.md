# Exact near-difference-closed loneliness spectrum and the one-sided global gap

Transfer 2537, index 2273/raw 2276, [KPS S37 source](https://github.com/eliottcassidy2000/math/commit/dc2c2928038d2ac2c46d44e5bc7df34644ea08cd). The source labels a single near miss 3/41 above 1/14 as evidence of no spectral gap. That inference is invalid, and the qualitative conclusion is now known to be false in the direction above the tight threshold. We correct it using the published primary theorem and determine the ENTIRE exact loneliness spectrum in the previously proved small-difference-defect class.

## Exact ML for every partition in the small-defect class

Let D be the number of literal pairs in a positive m-site speed bank S whose positive difference is absent from S. The [sharp partition theorem](https://github.com/eliottcassidy2000/each-problem/commit/475a65f370495f08753f18508dd7125c23365443) proves that for m>=2D+2 (or the trivial singleton), normalization by the minimum gives an integral set x_i=i+lambda_i, with nondecreasing nonnegative lambda and sum D. If D>0 let ell be its number of positive parts; for D=0 take ell=0. The maximal exact AP prefix has length a=m-ell. Every later speed is at most 2a, as proved by the theorem (if AP, max=a).

The smallest missing positive integer is p=a+1=m-ell+1. On t=1/p all speeds are nonzero modulo p, since p is absent and max<2p. Thus ML>=1/p. Conversely, the speed bank includes {1,...,p-1}. Dirichlet's elementary pigeonhole theorem on the p points 0,t,...,(p-1)t proves that some k in [1,p-1] has ||kt||<=1/p for EVERY real t. Hence ML<=1/p.

Therefore **ML(S)=1/(m-ell+1)**, exactly. A common dilation changes only the witness time, not ML.

For fixed positive D with m>=2D+2 the complete primitive spectrum in this class is

{1/m,1/(m-1),...,1/(m-D+1)},

with multiplicity p(D,ell) at 1/(m-ell+1), the number of partitions of D into exactly ell positive parts. The smallest level 1/m is attained uniquely, up to common dilation, by {1,...,m-1,m+D}; D=0 gives the AP and 1/(m+1). This proves a gap of exactly 1/[m(m+1)] to the next level in the union of this class (when m>=4 so D=1 allowed).

At m=13,D<=5 the nineteen primitive speed banks have exact ML multiplicities:
- 1/14: 1;
- 1/13: 5;
- 1/12: 6;
- 1/11: 4;
- 1/10: 2;
- 1/9: 1.

Thus the archived near miss 3/41, if verified as the actual ML of a 13-set, necessarily lies outside the low-defect class, with at least six missing-difference pairs. No inference about the entire spectrum from this finite class.

## Global one-sided spectral gap is a theorem

Source: Giri and Kravitz, *The structure of Lonely Runner spectra*, [Theorem 1.4, published primary article](https://doi.org/10.1017/S0305004125101497) (online 2025, journal volume 180, 2026). They formulate the spectrum with distance D(T)=1/2-ML, and prove that its accumulation points come only from larger distance values. After reflecting to the ML coordinate, accumulation can occur only from smaller ML values. Hence for every fixed m and any real c there is an epsilon>0 such that no distinct attained ML value lies in (c,c+epsilon). In particular the actual tight value 1/(m+1) has a positive gap to higher levels, whether or not the lower-bound conjecture holds in full. This is a qualitative existence result, not a numerical gap size.

The single reported value 3/41>1/14 only puts an upper bound of 1/574 on the possible right gap (assuming its exact verification); it cannot show non-isolation. Nor does the theorem assert equality of the general accumulation set with the preceding dimensional spectrum: the paper gives inclusions and explicitly makes that equality a separate conjecture. Its multiset statements show why finiteness of tight shapes requires additional hypotheses. This is a correction based on a published theorem, not a new resolution of LRC.

## Exact finite multiplicity check

The following enumeration verifies all partition lengths and actual modular witnesses through D=12 at eight admissible m values; every speed bank's maximal prefix certifies the matching Dirichlet upper bound. It also reproduces the m=13 multiplicity table.

```js
function parts(d,min=1){if(!d)return [[]];let res=[];for(let x=min;x<=d;x++)for(let p of parts(d-x,x))res.push([x,...p]);return res}
let checks=0,hist={};
for(let D=0;D<=12;D++)for(let m=Math.max(2,2*D+2);m<=2*D+9;m++)for(let part of parts(D)){
 let l=part.length,E=Array.from({length:m},(_,i)=>i+1+(i>=m-l?part[i-m+l]:0)),p=m-l+1;
 if(E.some(e=>e%p===0)||E[p-2]!==p-1||E.some((e,i)=>i<p-1&&e!==i+1))throw Error("witness");
 checks++;
}
for(let D=0;D<=5;D++)for(let part of parts(D)){let p=14-part.length;hist[p]=(hist[p]||0)+1}
console.log({checks,hist})
```

Returns 2176 modular/prefix checks and the full m=13 multiplicity table. The proof applies to all allowed m,D.

Related archive links: [difference-closed source](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L49170-L49182), [sharp small defect partition law](https://github.com/eliottcassidy2000/each-problem/commit/475a65f370495f08753f18508dd7125c23365443), [exact one-far spectral ladders](https://github.com/eliottcassidy2000/each-problem/commit/40d0efb277fafbf10529971a5fef9e0055c8a8db). The low-defect exact spectrum is the new transfer; the global one-sided gap is due to Giri–Kravitz.
