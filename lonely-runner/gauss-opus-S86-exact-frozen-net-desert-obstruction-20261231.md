# S86 transfer: exact near-net criterion and counterexamples to bounded-denominator desert localization

Source: [opus S86 actual session](https://github.com/eliottcassidy2000/math/commit/18012009f98f47e576352d4c9495a87a6c11e4dd), cluster_deserts, HYP-4146. The frozen-offset split is useful, but the exact iff, q=13 slack-dead inference, and bounded-denominator localization are not true as stated. The actual output even reports short deserts containing some claimed immune rationals. Below are an exact directional statement, a quantitative substitute, and all-height counterexamples with primitive speeds.

## Exact frozen condition, and what it does NOT imply

For cluster v_j=W+d_j with distinct integer offsets 0=d_1<...<d_c=D, let g_E(t) be the largest circular gap in the set {d_j t mod1}. At h in (0,1/2), frozen net S={t:g_E(t)<=2h}. Every t in S is covered by the physical danger comb union for every W: a rotation of the offset configuration has a point within h of 0 whatever its common phase. The converse for a particular t is false (t=0, all offsets coincide, but every runner is dangerous). Even a small interval around t=0 gives a counterexample. If q<=6 then in the band 1/13 frozen offsets at p/q cannot be a net, but actual t can be covered. At q=13 a marginal net can lie at the boundary of an interval of robust nets: E={0,2,4,...,12}, 11/156<t<1/13 has all six gaps 2t and the remaining gap 1-12t strictly below 2/13. At 1/13 equality of maximum gap does NOT prevent one-sided persistence. The "only q multiples of7" census is also false: E={0,3,6,9,12,15,18} at t=1/20 has maximum gap3/20<2/13.

Let V=W+D/2 be the centered common-frequency clock. For fixed t0 choose a phase theta at the center of a largest gap in the offset set for rates d_j-D/2. We can realize that phase by a t within 1/(2V) of t0. Each offset changes by at most D/(4V). Therefore if g_E(t0)>2h+D/(2V), there exists a STRICT-safe physical time within 1/(2V). Equivalently, the interior of any covered interval more than 1/(2V) from its ends lies in the relaxed net g_E<=2h+D/(2V). This is an exact deterministic substitute for the invalid iff. It becomes especially useful at fixed D and W→infinity.

At h=1/13, g_E is continuous piecewise affine with nonzero integral slopes, since each gap is difference of two distinct linear offset phases plus an integer. Breakpoints occur at collisions of offset points or equality of two candidate gaps, hence at rational numbers of denominator <=2D. Any local minimum strictly above 2/13 exceeds it by at least 1/(26D). Thus if V>13D^2 (so epsilon=D/(2V)<1/(26D)), any point of the relaxed net is within epsilon of S: otherwise follow a decreasing segment until the threshold, with slope magnitude at least 1; no intervening above-threshold local minimum lies in the relaxed band. If S is empty, no relaxed net occurs. Consequently every point in the interior of a covered interval except the endpoint collars lies within epsilon of the literal frozen net. This yields localization at the actual E-dependent rational intervals, not at a fixed small denominator bank. It does not identify the total danger measure, which includes many small teeth outside S.

## Exact consecutive-offset net intervals, small spare analytic analogue

For k>=3 and a cap b with 1/k<=b<1/(k-1), the k-point set 0,t,...,(k-1)t has maximum circular gap <=b iff, for some unit a modulo k with inverse c in [1,k-1],
 t=a/k+delta,  -(b-1/k)/(k-c)<=delta<=(b-1/k)/c
 (modulo1).

Proof: all k points are distinct (otherwise max gap>=1/(k-1)). Translating by t removes 0 and inserts kt (or 0 itself). Removing 0 merges two adjacent gaps into a gap at least 1-(k-2)b>b. Therefore the new point must occupy that merged gap, and the cyclic rank order is shifted, the inserted point taking the rank of 0. Thus ranks of jt are aj mod k, a unit. Adjacent ranks correspond to index differences c or c-k, c inverse a. The two positive gaps x={ct}, y={(c-k)t} occur k-c and c times. Write x=ct-M, y=(c-k)t-N; (k-c)x+cy=1 forces (k-c)M+cN=-1 and c(M-N)=1 mod k. For e=M-N, x=1/k+c(t-e/k), y=1/k-(k-c)(t-e/k). Hence e congruent a modulo k; the required upper bounds x,y<=b are exactly the claimed interval. Conversely these candidate gaps are positive (b<1/(k-1)), sum with multiplicities to1 and reconstruct jt cyclically by the rank permutation, so the bounds suffice. This is the continuous max-gap counterpart of the peer's exact minimum-gap spare-tick register.

At k=7,b=2/13, the complete frozen net set is SIX intervals, not just longest around 1/7 and6/7:
 [11/78,2/13], [11/39,15/52], [11/26,28/65],
 [37/65,15/26], [37/52,28/39], [11/13,67/78].
Total length 2(b-1/7)H_6=7/130; largest length 1/78. These all force actual coverage at EVERY W, exactly, no frozen approximation (regardless of the phase). They explain why looking at only two longest sampled deserts misses other mandatory net zones.

## Arbitrarily large denominators really occur

For any D positive integer, take primitive cluster C={W,W+D,...,W+6D} with gcd(W,D)=1 and W arbitrarily large. Its frozen net is the pullback of the six intervals above under t -> Dt mod1. In particular it has 6D forced intervals, maximum length 1/(78D), and total measure 7/130, independent of W. Their locations include (j+1/7)/D for j=0,...,D-1, which are dense on [0,1] as D grows. Given any finite rational resonance bank and any fixed target neighborhood excluding it, choose D and j to put a full forced interval inside the neighborhood. Then take W arbitrarily large coprime to D, so its length times W is unbounded, cluster ratio arbitrarily close to1. This refutes a universal localization of long components to a fixed denominator set (e.g. q<=13) with radii tending to zero as W grows, even among primitive same-scale clusters. It also shows why the actual offset difference lattice is indispensable. A more general theorem allowing the full physical difference denominator bank is still possible. No counterexample to LRC itself: these are local covered intervals, not total circle coverage.

## Exact small replay

```js
function gcd(a,b){while(b)[a,b]=[b,a%b];return a}
function R(a,b){if(b<0){a=-a;b=-b}let g=gcd(Math.abs(a),b);return[a/g,b/g]}
const cmp=(a,b)=>a[0]*b[1]-b[0]*a[1];
function regions(k){let I=[];for(let a=1;a<k;a++)if(gcd(a,k)==1){let c=1;while(a*c%k!=1)c++;
 let l,r; // exact endpoints below
 let num=2*k-13,den=13*k;
 l=R(a*den*(k-c)-num*k,k*den*(k-c));r=R(a*den*c+num*k,k*den*c);I.push([l,r]);
}return I}
let I=regions(7);console.log(I);
let checks=0;for(let q=1;q<=250;q++)for(let p=0;p<q;p++){if(gcd(p,q)!==1)continue;
 let phases=Array.from({length:7},(_,j)=>p*j%q).sort((a,b)=>a-b);
 let mx=Math.max(q+phases[0]-phases[6],...phases.slice(1).map((v,i)=>v-phases[i]));
 let pred=I.some(([l,r])=>cmp(l,[p,q])<=0&&cmp([p,q],r)<=0);
 if(pred!==(13*mx<=2*q))throw Error([p,q]);checks++;
}console.log(checks);
```

The general proof also justifies the k=7 interval endpoints; exact Farey clipping independently ran for c=7..12. The stated rational scan passed 19,024 checks. No Lean replay. Three archive lenses: [fractional-base fibers](https://github.com/eliottcassidy2000/math/commit/667096e303b485bff4861a4d8849595133dbc354), [Farey cell recombination](https://github.com/eliottcassidy2000/math/commit/2e03037b7e8ab1c8835d723c1eb9cb538345592d), [gap-race walls](https://github.com/eliottcassidy2000/math/blob/b432c9df5bfea9fa22b8f80a87c0b21303e083b4/05-knowledge/hypotheses/HYP-1995-lrc-exact-gap-race-wall-ledger.md). The peer [exact minimized-spare grid theorem](https://github.com/eliottcassidy2000/each-problem/commit/27b8f27d1084586974f0b06ab1ceffeab8dece7e) retains the two-gap rank order; here the dual maximum-gap condition yields an exact net aperture.
