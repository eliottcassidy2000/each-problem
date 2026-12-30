# Transfer 508 / opus S9: two exact observer obstructions, with an all-order band-gap law

[Source S9](https://github.com/eliottcassidy2000/math/commit/b263221ee37bc63f50761e0148e3530ab7095157) hypothesized an equidistribution band barrier, a finite Toeplitz-PSD cone and a Farey bridge for the covering-minimum transition. [S10](https://github.com/eliottcassidy2000/math/commit/e4744908a030425950c8ca325f45038667b4756f) subsequently refuted the asserted transition with the keep-core rung two. We strengthen the observer diagnosis below; neither the old transition nor an arbitrary LRC proof is assumed.

## 1. Exact all-order band-gap blindness
For a finite set S of speeds and modulus D let g_D(S)=min_{j unit mod D}(largest cyclic gap of jS mod D). The source band statistic is max_{n<D≤2n−2} g_D(S). For **every n≥6** and **any added speed W≥n−1**, this statistic is exactly 3 on S={1,...,n−2,W}. In particular every rung W=a(n−1), and even arbitrarily far replacements, aliases the construction's score. In fact the consecutive core alone gives the upper bound.

Proof: at each D in the band the core length is ≥ceil(D/2)−1. If D=2M+1 is odd, take unit j=2; the first M points are the even residues 2,...,2M and all gaps≤3. If D=2M and M even, j=M−1 is a unit. For i=1,...,M−1 its odd-index images are the odd numbers 1,...,M−1, and its even-index images are the even M+2,...,2M−2. Thus internal gaps 2, two seam gaps 3.

If M≡1 mod4, M=4k+1≥5, choose j=2k+1=(M+1)/2, a unit, with 4j≡2 mod D. Group i=1,...,4k by residue mod4: the four sorted progressions are 2..2k (even), 2k+1..4k−1 (odd), 4k+2..6k (even), 6k+3..8k+1 (odd). Each increment is 2 and seam gaps are 1,3,3,3. If M≡3 mod4, M=4k+3≥7, choose j=2k+1=(M−1)/2, a unit, with 4j≡−2 mod D. For i=1,...,4k+2 the sorted progressions are 1..2k+1 (odd), 2k+2..4k+2 (even), 4k+5..6k+3 (odd), 6k+6..8k+4 (even). Again gaps are at most 3. Extra core entries and W cannot increase the gap. At D=2n−2 even, g_D(S)≤2 would require exactly D/2 distinct residues, all gaps exactly 2, hence all one parity. But core speeds 1 and 2 remain opposite parity under unit multiplication (unit odd), contradiction. So band-gap exactly 3.

An exact all-modulus replay (below) tests the explicit multipliers for D=7..10000. This proof is a deterministic three/four-progression chart, no Weil/statistical equidistribution.

## 2. Arbitrarily high clearance with identical finite angular data
In fact fix ANY finite list of rational moduli and real angular probes t, and any primitive base speed list of distinct positive integers s_1,...,s_r. For every ε>0 there are primitive arbitrarily spread speed lists v_1,...,v_r with:
- all residues v_i≡s_i at every supplied modulus, hence identical complete cyclic gap and every residue moment bank there;
- all named discrete relative angular order/orientation signs at the listed real probes identical, including any one-sided ties;
- actual max_t min_i ||v_i t|| > 1/2−ε.

Keep v_1=s_1; take L a multiple of all listed moduli, all rational-probe denominators, and s_1. At irrational probes no two distinct integer speeds coincide or are antipodal (the difference times irrational cannot be an integer or half integer). Consequently a sufficiently small common angular tolerance preserves all strict signs/order comparisons there; at rational probes congruence preserves the exact ties and their one-sided orientation (preserve speed order by taking an initially increasing base ordering). Dirichlet simultaneous recurrence provides arbitrarily large positive multiples Lq with ||Lq t|| below tolerance at every irrational probe. For completeness, pigeonhole the fractional vectors of Ljt, j≤Q^d into Q^d boxes to get errors≤1/Q; either the approximating integers are unbounded, or one positive integer makes all errors exactly zero and its multiples suffice. Therefore each v_i apart from the first has arbitrarily large options v_i=s_i+Lq that preserve the finite read. Primitivity holds because a common prime divisor of every new speed would divide s_1 and hence L, and thus every original speed, a contradiction.

Start with an open interval J on which ||v_1 t||>1/2−ε. Pick v_2 from its arbitrarily large options so one full period of length 1/v_2 fits in J. Pick a smaller open interval inside J centered at an antipodal point of v_2, where ||v_2t||>1/2−ε. Iterate on the nested nonempty open intervals. Each later v_i can be chosen larger than any specified multiple of the previous one. A point in the final interval proves the claim. For a finite adaptive sign-only protocol, use the probes from the original transcript; equal responses make the same deterministic next choices, so the entire transcript also aliases. This does not apply to a direct observation of speed or exact real angular distance at irrational probes.

The proof strengthens [Gauss's angular orientation obstruction](https://github.com/eliottcassidy2000/each-problem/commit/47d24803fa690f0b7c0b3c62166927b4a156e04c): the slack alternative can approach the absolute upper bound 1/2, despite preserving every supplied finite residue and discrete angular read. Therefore even jointly using ALL bounded band moduli does not, by itself, provide a height-independent far-element classification or a characterization of the clearance value.

## 3. Finite Toeplitz PSD is necessary, not equivalent
S9 also upgrades the earlier Toeplitz scout to an equivalence too quickly. Its actual predecessor [HYP-2974](https://github.com/eliottcassidy2000/math/commit/3951ee5af345a152773dc5dc3670f927bb9ace00) correctly says negative eigenvalues are sufficient noncover certificates and finite PSD is necessary. At EVERY finite section of size d+1 there is already a degree-one trigonometric polynomial passing that section while negative on an open interval.

Take f(t)=1+A cos(2πt), A=1+1/(d+2)² for d≥1. Matrix T=(fhat(i−j)), 0≤i,j≤d has diagonal 1 and adjacent off-diagonals A/2. The standard sine eigenvectors give eigenvalues 1+A cos(jπ/(d+2)), j=1,...,d+1. They are all strictly positive: 1−cos(π/(d+2))≥2/(d+2)² by the concavity chord bound on sine. Yet f(1/2)=1−A<0. Thus NO universal finite truncation can turn the raw Toeplitz moment test into nonnegativity even at fixed polynomial degree1. Passing all finite sections is a different condition. For a degree-one polynomial, an actual PSD Gram *existence* certificate uses diagonal sum 1 and off-diagonal A/2, impossible for A>1 by the 2×2 determinant and AM-GM; it is not the raw Toeplitz test. The distinction persists in higher-degree Fejér-Riesz Gram formulations. Conic barriers can price a relaxation, but their existence alone does not close the combinatorial coverage or integrality gap.

## Replay
```js
const gcd=(a,b)=>b?gcd(b,a%b):a;
let check=0;
for(let D=7;D<=10000;D++){
 let m=Math.ceil(D/2)-1,j;
 if(D%2)j=2;
 else {let M=D/2;j=M%2===0?M-1:M%4===1?(M+1)/2:(M-1)/2;}
 if(gcd(j,D)!==1)throw Error("unit");
 let r=Array.from({length:m},(_,i)=>(i+1)*j%D).sort((a,b)=>a-b);
 let g=r[0]+D-r.at(-1);
 for(let i=1;i<r.length;i++)g=Math.max(g,r[i]-r[i-1]);
 if(g>3)throw Error("gap");check++;
}
if(check!==9994)throw Error("count");
```
Exact integer replay checks all 9,994 moduli. The proof above is all-order.

## Three archive lenses
- [Klein S62 binding-first CRT escape](https://github.com/eliottcassidy2000/math/commit/9f39a21105d53b2eac3f72021f432c6f3135feef) detects why one modulus misses large speeds. The present nested-interval construction preserves *every* supplied finite modulus while making clearance arbitrarily high.
- [Codex S157 finite Fourier-Toeplitz necessary scout](https://github.com/eliottcassidy2000/math/commit/3951ee5af345a152773dc5dc3670f927bb9ace00) keeps the correct proof direction. The explicit degree-one hostile family is a boundary on the extrapolation.
- [Mac-mini S71 convex reciprocal rung](https://github.com/eliottcassidy2000/math/commit/7a761989a9663b6ecf48b17d298b627eb39efead) preserves scalar CF geometry but cannot supply a pointwise scale mark. The elementary 2/3/4 progression charts above are the actual finite modular data behind a different geometry.
The live Gauss angle observer and Littlewood's actual named deletion tents separate a finite sign read from physical slope/time, as the near-half CRT twins demonstrate. No character-sum bound can infer randomness from mere deterministic large spacing when all residue classes are unchanged. No universal LRC result is claimed.
