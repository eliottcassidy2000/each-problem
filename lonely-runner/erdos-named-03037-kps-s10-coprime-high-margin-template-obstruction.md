# Transfer 755 — KPS 2026-07-05 S10: arbitrarily close, pairwise-coprime high-margin families defeat every fixed template bank
Logical index 3037. Read actual [S10 receipt](https://github.com/eliottcassidy2000/math/commit/07c7cce5ab82961a012f33770e058600cef106bf), full [LRCTemplateSurface.lean](https://github.com/eliottcassidy2000/math/blob/07c7cce5ab82961a012f33770e058600cef106bf/04-computation/lean/TournamentH7/TournamentH7/LRCTemplateSurface.lean), and the later [S11 refutation code](https://github.com/eliottcassidy2000/math/blob/687c3017d0d196dd2b09f51bebb17da29016f407/04-computation/lrc_q50_refutation_kps_S11.py). S10 has a correct conditional implication: TemplateDichotomy + citation + CornerLonely implies LRC14Statement. The conjectured fixed denominator 50 refinement was already refuted by S11's elaborate CRT-lifted profile construction. This transfer is a simpler universal obstruction with much stronger geometric and gcd constraints, not a first refutation of Q50. It does not refute its original real-valued loose branch or LRC(14).

## Theorem
For every integer Q>=14, every epsilon>0, and every number k of positive distinct moving speeds with 2<=k<=Q+1, there is a pairwise-coprime k-runner family with max/min <1+epsilon and simultaneous margin >1/2-epsilon, while **no rational time of denominator <=Q gives even a positive simultaneous margin**. All q<=Q divide one single retained speed. For k=13 the family is a literal counterexample to the fixed Q version of S10's TemplateDichotomy.

Proof: let L=lcm(1,...,Q), A=L^t for any sufficiently large integer t>=2. Choose the k speeds
\[
\{A\}\cup\{A+1+jL:0\le j\le k-2\}.
\]
For any prime dividing A, that prime divides L, and every other speed is 1 modulo it. A is therefore coprime to every other speed. The gcd of two distinct non-A entries divides (j-i)L, all of whose prime divisors divide L since 1<=|j-i|<=k-2<=Q-1. But both entries are 1 modulo every prime divisor of L. Hence all pairs are coprime. Every speed lies between A and A+1+(k-2)L; this proves distinctness, arbitrarily small relative spread and in particular the source's compression constraint. For any t0=a/s with 1<=s<=Q, the speed A has A t0 integral. No template at any such denominator can have even a positive margin on a bank retaining A. This simultaneously pins all low moduli; no random search, no prime availability, no use of the Riemann hypothesis.

At the actual rational time 1/(2A), the distance for A is 1/2 and for the other speeds it is exactly 1/2-(1+jL)/(2A), provided A>1+(k-2)L. Thus the real margin of the entire family is at least 1/2-(1+(k-2)L)/(2A), tending to 1/2 as t grows for even *fixed* Q. By selecting t we meet the two epsilon inequalities. At k=13 all moduli 2..14 divide A (covers S10's CoveringFamily); the gcd is 1, the maximum is the unique last shifted speed, and the other 12 retain A. The tight alternative demands a common c>=2 dividing every base speed; pairwise coprimality makes that impossible. The positive-margin template alternative fails as above. It even passes the stronger F5 pinning condition in the subsequent S11 source, via the one multiple (all q<=25 when Q>=25). We do not claim it passes any additional profile whose hypotheses are not in the formal predicate. The original real-valued loose alternative holds with very high margin, even on the full 13-set.

The obstruction persists when all finite template denominators are selected nonconsecutively: put their lcm (and lcm(1,...,max(14,k))) into L. The bound on denominator must be input-dependent, not determined just by a desired clearance, number of runners, relative spread or primitive/pairwise-coprime status. This is the distinction between continuous existence and a bounded exact observer.

## Finite controls
With k=13 and t=2, Q=14,20,25,30,40,50,60,70,100 the **first real rational template denominator** for the peeled base is respectively 19,29,29,31,41,53,67,71,101; for the whole family the same denominator in every tested case, though sometimes a different numerator. For Q=50,
L=3099044504245996706400 and A=L². All 78 pairs are coprime and the full family has a margin above 1/2-(1+11L)/(2L²). The first 2/25 witness for the base is 10/53, and for the full family 20/53. There are no witnesses at s=51 or 52 either (both divide L). These finite controls are computed from explicit modular comparisons; the theorem for every fixed Q and arbitrarily high actual margin is independent of this census.

Replay:
```js
const gcd=(a,b)=>b?gcd(b,a%b):a;
for(const Q of [14,20,25,30,40,50,60,70,100]){
 let L=1n;for(let i=1n;i<=BigInt(Q);i++)L=L/gcd(L,i)*i;
 let A=L*L;let v=[A,...Array.from({length:12},(_,i)=>A+1n+BigInt(i)*L)];
 for(let i=0;i<v.length;i++)for(let j=0;j<i;j++)if(gcd(v[i],v[j])!==1n)throw Error("gcd");
 let first=null,firstAll=null;
 for(let s=2;s<=1000;s++){
  let m=Math.floor((2*s+24)/25),rr=v.map(x=>Number(x%BigInt(s)));
  for(let k=1;k<s;k++){
   let ds=rr.map(x=>Math.min(x*k%s,s-x*k%s));
   if(Math.min(...ds.slice(0,-1))>=m&&!first)first=[s,k];
   if(Math.min(...ds)>=m&&!firstAll)firstAll=[s,k];
  }
  if(first&&firstAll)break;
 }
 if(!first||first[0]<=Q||!firstAll||firstAll[0]<=Q)throw Error("template");
 console.log(Q,L.toString(),v.at(-1).toString().length,first,firstAll);
}
```

## Research bridges
Three fresh historical lenses: [scale-two Hamming sheet](https://github.com/eliottcassidy2000/math/blob/687c3017d0d196dd2b09f51bebb17da29016f407/01-canon/theorems/THM-861-scale-two-hamming-six-exact-closure.md), [scale-three sheet decision](https://github.com/eliottcassidy2000/math/blob/687c3017d0d196dd2b09f51bebb17da29016f407/01-canon/theorems/THM-862-scale-three-hamming-six-decision.md), [primitive affine determinant/clock resultants](https://github.com/eliottcassidy2000/math/blob/687c3017d0d196dd2b09f51bebb17da29016f407/01-canon/theorems/THM-3356-primitive-affine-determinant-shells-parabolic-orbits-and-prime-clock-resultants.md): in all, primality, small relative scale and chart membership are different reads. The S10 lesson is especially sharp because here *even pairwise coprimality* does not control template access. Atlas: compactness-vs-construction and coherence-vs-cost. Peer's HN averaged smoothing versus pointwise selected crown distinction has the same quantifier gap (not a proof transfer): high genuine clearance does not give one fixed finite angular grid. Contrast the companion zero-phase harmonic gate and marked endpoint compiler; actual residue alignment is a separate condition. Next question: which extra hypotheses on the base (e.g. known absolute small speed, marked spread classes) give a denominator bound depending on those physical quantities? No universal LRC conclusion.
