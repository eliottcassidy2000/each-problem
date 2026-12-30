# A cyclic-doubling Lyapunov certificate gives uniform record tariff at exponent 157/50

This improves the all-generation exponent-11 bound and the [exact suffix-record physical tariff](https://github.com/eliottcassidy2000/each-problem/commit/6f9cf345de1df73cdf27e953d2e93c84e6f7cc08). It uses the finite unit-residue Lyapunov idea developed by Shannon/Arithmetic Bridges (the peer's r=5/8 certificate gives exponent 161/50). We change the tilt to r=13/20 and use the exact cyclic doubling recurrence rather than a long exponent truncation to verify every row. The resulting exponent 157/50=3.14 is slightly below pi, although the proof is entirely a rational certificate, not a pi identity.

Let N=3^9=19683, M=3N, r=13/20, p=157/50, lambda=3/2^(7/4). On an accelerating odd reverse step from v a legal inverse exponent k>=1 has 2^k v=1 mod3 and predecessor (2^k v−1)/3. Let F assign nonnegative integer weights to residues modulo N, positive exactly on units. Define the complete one-step operator on unit residues by

\[
QF(i)=\max_{b=0,1,2}\sum_{\substack{k\ge1\\2^k(i+bN)\equiv1\ (3)}} r^k\,F([(2^k(i+bN)-1)/3]_N).
\]
The maximum over next-digit lifts makes this an upper bound for the genuine physical operator on any positive target in the residue i. Nonunit targets have no legal predecessor.

## Exact cyclic verifier

The units modulo M form a single doubling orbit of length C=2N: ord_(3^j)(2)=2·3^(j−1), since v_3(2²−1)=1 and the same valuation increases by one upon cubing (or LTE). Define h(x)=F((x−1)/3) for x=1 mod3, zero otherwise, on representatives 0<=x<M. On the unit orbit let H(x)=sum_(k>=1) r^k h(2^kx mod M). It satisfies

    H(x/2) = r [H(x)+h(x)].

Start at x=1 with upper value ceil(13 maxF/7), an upper bound from the geometric series. Traverse backward using x/2 mod M, updating H by ceil(13(H+h)/20). Each update preserves an integer upper bound on the exact infinite tail. After one cycle, traverse a second and record max H over the three lifts of each residual i. This visits all 39366 unit lifts; no exponent cutoff or approximation of a tail is required. Integer rounding is upward throughout.

The following completely reproducible candidate generator and verifier use floating-point only for proposing F. Every inequality subsequently checked is an exact integer comparison. A candidate that fails any check does not certify anything.

```js
const N=3**9,M=3*N,C=2*N,r=13/20,S=2**30;
let f=new Float64Array(N);
for(let i=1;i<N;i++)if(i%3)f[i]=1;
for(let it=0;it<120;it++){
  let q=new Float64Array(N),v=1,H=r/(1-r);
  for(let j=0;j<2*C;j++){
    const h=v%3===1?f[(v-1)/3]:0;
    v=(v%2===0?v:v+M)/2;
    H=r*(H+h);
    if(j>=C){let i=v%N;if(H>q[i])q[i]=H}
  }
  let max=0;
  for(let i=1;i<N;i++)if(i%3)max=Math.max(max,q[i]);
  let mx=0;
  for(let i=1;i<N;i++)if(i%3){f[i]=Math.sqrt(q[i]/max*f[i]);mx=Math.max(mx,f[i])}
  for(let i=1;i<N;i++)if(i%3)f[i]/=mx;
}
const F=Int32Array.from(f,z=>Math.round(z*S));
let minF=S,maxF=0;
for(let i=0;i<N;i++){
  if(i%3===0){if(F[i]!==0)throw Error('nonunit');continue}
  if(F[i]<=0)throw Error('nonpositive unit');
  minF=Math.min(minF,F[i]);maxF=Math.max(maxF,F[i]);
}
let Q=new Float64Array(N),v=1,H=Math.ceil(13*maxF/7);
for(let j=0;j<2*C;j++){
  const h=v%3===1?F[(v-1)/3]:0;
  v=(v%2===0?v:v+M)/2;
  H=Math.ceil(13*(H+h)/20);
  if(j>=C){let i=v%N;Q[i]=Math.max(Q[i],H)}
}
if(v!==1 || minF!==39112055 || maxF!==1073741824)throw Error('orbit or weight data');
for(let i=1;i<N;i++)if(i%3 && 5000*Q[i]>3367*F[i])throw Error('row');
if(!(3367n**200n*3n**628n*20n**350n <
     5000n**200n*2n**1099n*13n**350n))
  throw Error('negative drift');

```

The integer operations are exact in Number: H is at most an upward-rounded constant of order (13/7)maxF plus the rounding reserve, so products by 13, 20, 5000 and 3367 are far below 2^53. The largest numerical checked ratio was .6733117302766 at residue16402, versus the strict rational upper c=3367/5000=.6734. The rigorous certificate is the full comparison bank, not the displayed decimal.

## Physical power tariff

Let τ_d(v) be the sum r^K over all legal reverse words of d accelerated steps. The one-step sum is at most r/(1−r). For a unit target, τ_1(v)≤A F(v modN), A=r/[(1−r)minF]. At any nonunit target no such word exists. Inductively QF≤cF implies τ_d(v)≤A c^(d−1) F(v modN), d>=1. This is actual legality, not Haar independence.

On a suffix-record word we have K>=7d/4; as 2^(-p)<r,

\[
G_w^p=(3^d/2^K)^p\le(\lambda^p r^{-7/4})^d r^K.
\]
The exact last BigInt comparison says c lambda^p r^(-7/4)<1 (raise to power200), with value about .9992534. Hence summing G_w^p over every record word of every depth is uniformly finite, with a geometric tail. The exponent improves the earlier exponent-4 and exponent-11 bounds; the normalized physical offset is bounded by c0=lambda/[3(1−lambda)]<3 as in the previous theorem, so for v>=3 each actual inverse source u has v/u<=G_w/(1−c0/v). Thus the sum of u^(-p) across all distinct record sources of v is bounded by a universal constant times v^(-p), uniformly over every positive odd v>=3. The corresponding reciprocal-debt price tariff also obeys this exponent by the pinned Discharge gain identity if the component escapes.

The exponent-one harmonic problem remains open. A stronger power-price bound cannot simply be substituted into the Principia quadratic reciprocal-debt lower bound or the harmonic PowerBoundarySummable hypothesis; its currency is genuinely different. The proof is a finite unit-residue Lyapunov certificate for an infinite physical tree, not a convergence proof.
