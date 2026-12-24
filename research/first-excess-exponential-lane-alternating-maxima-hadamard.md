# First excess: exact alternating maxima for exponentially many lanes

Transfer 283 extends [two/three-lane exact maximizers](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/sessions/2026-12-22_first_excess_two_three_lanes/README.md). Let b>=3,m=2b−1,C=binom(m,b−1),D=binom(m,b−2), r>=2 and F(t) the alternating-repunit residue mass. The following sufficient conditions give an exact all-residue maximum and all maximizing labels:

    C−D > m+5r−2,
    rm <= C,
    3 binom(r,2)m < 2(C−D).

In particular they hold for every integer 2<=r<=sqrt(C)/(2b), an exponentially growing lane range in b. The maximizing central-digit words are those with the fewest equal-neighbor defects under the complemented closing seam: 0 defects for odd r (exactly two alternating words); 1 defect for even r (exactly 2r words). At odd r the value is tr(B^r), at even r tr(A B^(r−1)), where

 A=[[1,C,0],[0,C,1],[0,D,m]],
 J=[[0,0,1],[0,1,0],[1,0,0]],
 B=AJ.

Both sequences obey the recurrence with characteristic polynomial
 λ³−C λ²−(C+m)λ+(mC−D).
This recovers C²+C+D and C³+3C²+3D. No claim beyond the sufficient range (except the archive's all-radix r=2,3 and binary theorem).

## 1. Sharpen the noncentral bound from exponential to linear r
Write the target t as radix-b digits t_i in [0,b−1] if t<b^r, or −1 (digits −1,0,...,0) if t=b^r. Carry relation k_i=t_i+b z_(i+1)−z_i has z_r=−z_0. The wrap bound in the archive gives at most three possible start carries. Normalize each carry transition row by its row sum. The row kernel is stochastically nondecreasing in z_i, by binomial log-concavity: a larger z_i shifts k down at fixed outgoing carry, increasing the ratio of weights toward larger outgoing carries; the consecutive support intervals shift monotonically as well. Common uniform quantile coupling gives a nondecreasing random composed transition map. It intersects z→−z in at most one integer, so the sum of all antireturn path probabilities over start carries is <=1.

Archive row-mass maximum A0=C+1 occurs only in the two edge residue rows, each with central weight C and rare endpoint weight 1. Every other row has mass at most D+m. For t noncentral any path using only maximal rows must contain a rare endpoint. In a normalized path that event at a specified step (while at a max row) has conditional probability 1/(C+1). Union bound per start carry gives <=r/(C+1); over at most three starts, <=3r/(C+1). Multiply by (C+1)^r. Nonmax paths contribute at most (C+1)^(r−1)(D+m) using antireturn probability <=1. Thus

    F_noncentral <= (C+1)^(r−1)(D+m+3r).

This improves the previous 3·2^r rare-path term to 3r. The first displayed condition implies D+m+3r<C and (since rm<=C) (1+1/C)^(r−1)<=1+2(r−1)/C. Hence the bound is strictly less than C^r, so only central words can maximize.

## 2. Central carry excursion comparison
For a central t_i=b−1+b_i, write k_i−t_i=b z_(i+1)−z_i with complemented seam. Max |z|<=b/(b−1)<2 since |k_i−t_i|<=b, so z in {-1,0,1}. Actual weights give A for b_i=0, JAJ for b_i=1. The sum is the anti-trace tr(M_0...M_(r−1)J).

In a path, a nonzero carry run starts via weight 1 from state 0, has constant sign (until seam sign twist if crossing), interior transitions of weight <=m, and exits via weight C or D; the all-nonzero path cannot satisfy the complemented seam. A specified proper subset of nonzero state positions determines at most one path, because every entrance fixes its sign. Empty subset contributes C^r. Singletons contribute C^(r−2)[(r−h)C+hD], where h counts the equal-symbol defects between successive central digits (for wrap compare last with complement of first). Indeed exit weight is C if different, D if equal. Thus the minimum defect class gains at least 2(C−D)C^(r−2) over every higher class: the complemented boundary forces r−h odd, so defect numbers differ in steps of two.

Remaining paths have k>=2 nonzero state positions and s>=1 runs. Weight <=m^(k−s) C^(r−k) <=m^(k−1) C^(r−k), with at most binom(r,k) paths. The entire remainder is at most
    m C^(r−2) binom(r,2)(1+m/C)^(r−2)
 < 3 m C^(r−2) binom(r,2)
by rm<=C. The third displayed condition makes even the full remainder smaller than the leading gap. Every minimum-defect word therefore beats every higher class. The minimum words form one orbit under twisted rotation with global complement (two odd, 2r even), hence tie exactly. Conjugating J's to interdigit transitions gives a trace word in A (defect) and B=AJ (alternation), cyclically invariant, proving the trace formulas. The characteristic polynomial follows by determinant, so Cayley–Hamilton supplies the recurrence.

For the advertised range r<=sqrt(C)/(2b), assuming r>=2, put t=sqrt(C) so t>=4b. Then rm<=t<=C, m+5r−2 < t/2+5t/(2b) < 2t²/(b+1)=C−D, and 3 binom(r,2)m <3r²b <=3C/(4b)<4C/(b+1)=2(C−D). All conditions hold. This is an exact finite-fold result with exponentially many lanes, not merely a fixed-lane asymptotic.

## Replay
Exact central transfer scan b=3,4,5,10, r=2..12 matched minimum defect pattern even beyond the certified range. Full residue convolutions for b=3..12, r=2..6 with b^r+1<=300000 checked 1,144,049 noncentral inequalities. 30 parameter banks satisfying the sufficient conditions matched exact maximizing multiplicity. 
```js
function binom(n){let a=[1n];for(let k=1;k<=n;k++)a.push(a.at(-1)*BigInt(n-k+1)/BigInt(k));return a}
let checks=0,th=[];for(let b=3;b<=12;b++)for(let r=2;r<=6;r++){let M=b**r+1;if(M>300000)continue;let m=2*b-1,a=binom(m),C=a[b-1],D=a[b-2],f=Array(M).fill(0n);f[0]=1n;let p=1;for(let i=0;i<r;i++){let g=Array(M).fill(0n);for(let t=0;t<M;t++)if(f[t])for(let k=0;k<a.length;k++)g[(t+k*p)%M]+=f[t]*a[k];f=g;p*=b}
let cen=new Set;for(let mask=0;mask<2**r;mask++){let t=0;for(let i=0;i<r;i++)t+=(b-1+((mask>>i)&1))*b**i;cen.add(t%M)}let bound=(C+1n)**BigInt(r-1)*(D+BigInt(m+3*r));for(let t=0;t<M;t++)if(!cen.has(t)){if(f[t]>bound)throw Error("bound");checks++}
let c1=C-D>BigInt(m+5*r-2),c2=BigInt(r*m)<=C&&3n*BigInt(r*(r-1)/2)*BigInt(m)<2n*(C-D);
if(c1&&c2){let best=f.reduce((a,b)=>a>b?a:b);let n=f.filter(x=>x===best).length;if(n!==(r%2?2:2*r))throw Error("max count");th.push([b,r]);}}
console.log({checks,certifiedCases:th})
```

## Fresh archive lenses
- [opus:2026-03-24:S303](https://github.com/eliottcassidy2000/math/commit/8e033f481f40da11bbab713110d6b9187d907270): opus-2026-03-24-S303: session close — distance profiles, palindromicity, P(-1)=0
- [codex:2026-06-22:S87e](https://github.com/eliottcassidy2000/math/commit/99a9e024c0413b38ac40fbe30b72f7ba555310f1): codex-2026-06-22-S87e: incorporate resonant nbhd-width rigor checkpoint (commit 591d9f86)
- [opus:2026-07-17:S379](https://github.com/eliottcassidy2000/math/commit/4c3ea9593906d8496ed9b4be1387d0ac211fbc74): opus-2026-07-17-S379: close-out -- THM-1135 two-speed substitution case exhaustive (density bound + LRC(13) termination + swap bound) + two_speed_density_bound in Lean (9 theorems, kernel-pure) + THM-1120 amended + script + HYP-7630 + session log
Distance profiles by parity do not force palindromicity; likewise the complemented seam sets the parity of defects but not their optimality by itself. The resonant-neighborhood rate refinement suggests replacing an exponential path census by per-step probability. The two-speed substitution separates shared coverage from independent components; here the nonzero runs are the irreducible excursion pieces. Euclid's [rich-link endpoint potential](https://github.com/eliottcassidy2000/each-problem/commit/93e27ccbc286d5384ca29424b48be7f9d21ad531) likewise keeps a terminal register rather than mixing raw palette counts. This supplies the sharp maximizing orbit on a large regime, not unrestricted first excess or π's digits.
