# Transfer 736 — Klein S135: seven-killer period refresh and positive good mass

Named session index 3018, [S135](https://github.com/eliottcassidy2000/math/commit/2512434d564a2d541826fcb3fa540bb4d85880f7), actual [LRCMultiKillerWindow.lean](https://github.com/eliottcassidy2000/math/blob/2512434d564a2d541826fcb3fa540bb4d85880f7/04-computation/lean/TournamentH7/TournamentH7/LRCMultiKillerWindow.lean) read through EOF, including teeth_mass_far, lonely_of_window_of_fees and lonely_of_window_multi_far. The source has a sharp sub-gap tooth fee but no general seven-killer tail. The previous [six-large transfer](https://github.com/eliottcassidy2000/each-problem/commit/34aa57bb1b6ab073897ce06476bda7e587b91bd1) used a triangular positive test measure. Instead choose a **frequency-adapted positive convolution**; all but one bad marginal refresh exactly, so no loss from near-resonance between frequencies and no independent-phase hypothesis.

## Theorem (general q, radius 1/(2q))

Fix q>=2, distinct positive real speeds f=f_1<f_2<...<f_q with arbitrary phases, and an interval I of length at least
```
L_0=1/f + (q-1)/q * sum_{i=2}^q 1/f_i.
```
There is a positive-length set in I where every distance to an integer is strictly larger than 1/(2q). In particular for q=7, fL>=43/7 suffices, improving an infinite-height threshold to an explicit linear-in-1/L cutoff, even on arbitrary phased seven-speed banks. For equal speeds the positive-length conclusion can fail (equally spaced phases), so keep the distinctness assumption.

For each i>=2 let X_i take the q values 0,1/(q f_i),..., (q-1)/(q f_i) uniformly. Their independent sum X has support [0,L_0-1/f]. Let B_i(t) be the indicator of distance <1/(2q) of f_i t+phase_i. Conditional on all other coordinates, f_i X_i is a complete uniform q-grid, so E B_i(t+X)<=1/q for every deterministic t. It equals 1/q except when a grid point falls on the boundary of the bad arc; those t form a finite set in a bounded interval. Define h(t)=E B_1(t+X). This is periodic of period 1/f, with mean 1/q. Its first Fourier coefficient in the variable ft has modulus
```
C = sin(pi/q)/pi * product_{i=2}^q sin(pi f/f_i)/(q sin(pi f/(q f_i))).
```
Each ratio f/f_i is strictly between zero and one, so all factors are positive. Therefore h is not constant. On a full period in t available inside I, the union bound gives conditional common-good probability >=(1/q-h(t))_+. Integrate t uniformly over a period. Since h-1/q has mean zero, its negative-part mean is half its L1 norm, at least C/2 by the Fourier triangle inequality. The distribution of t+X has density at most f (a mixture of uniform intervals of length 1/f). Thus the **actual Lebesgue good mass is at least C/(2f)>0**. Removing the finitely many exact boundary times does not change mass, so the strict claim follows. No overlap computation or choice of an unknown phase is used. This proof also works if all faster speeds may repeat as long as each exceeds f.

For integer speeds the product is bounded below without dependence on the largest speed. Set r=f/f_i. Since sin(pi r)>=2 min(r,1-r) and q sin(pi r/q)<=pi r, each factor >= (2/pi) min(1,(1-r)/r) >= 2/[pi(f+1)] (indeed f_i-f>=1). Consequently
```
|good ∩ I| >= sin(pi/q)/(2 pi f) * (2/[pi(f+1)])^(q-1).
```
The lower bound has the expected degeneration as physical speeds approach equal ratios. It is not uniform in speed, and no assertion of independence between the runners was made.

There is a useful cheaper *existence* proof with all q components independently uniform on full periods (support length sum 1/f_i): each bad event has exactly mass 1/q. If no common-good point existed, the q relatively open bad sets would cover a connected support interval; no single one covers this interval, so at least two overlap on positive measure, a contradiction. The discrete refresh above both shortens this support and quantifies strict good mass.

## Mixed-regime architecture and replay

For 7 remaining speeds after a literal core-safe window, the new linear cutoff is floor(43/(7L)), in combination with the earlier 1..6 cutoffs. In an actual ordered bank the reciprocal sum is smaller; the condition L>=1/f_min+6/7 sum_{i>1} 1/f_i can discharge more branches. This is a finite compiler for the seven-large branch, NOT a completed census of its residual nodes. At 8 or more remaining speeds the exact single marginal sum already exceeds 1; one needs genuinely higher interaction or sparse-top budgets. The source S135 fee theorem remains useful in that regime.

Independent deterministic 2,000 rational-phase checks (seven distinct integer speeds; f in 1..100 and other speeds sampled from f+1..f+120, phases in {0,...,48}/49) all gave a nonempty open safe interval at 43/(7f). Exact interval endpoint comparisons, no claimed sampling proof; the analytic theorem is the proof. Reproducible code:
```javascript
let seed=79425;function rand(n){seed=(1664525*seed+1013904223)>>>0;return seed%n}
function inter(A,f,phase){let D=98*f,out=[];for(let[a,ad,b,bd]of A){let j0=Math.floor(f*a/ad+phase/49)-1,j1=Math.floor(f*b/bd+phase/49)+1;
for(let j=j0;j<=j1;j++){let l=98*j+7-2*phase,r=98*j+91-2*phase;let u=a,ud=ad,v=b,vd=bd;if(l*ad>a*D){u=l;ud=D}if(r*bd<b*D){v=r;vd=D}if(u*vd<v*ud)out.push([u,ud,v,vd])}}return out}
let fail=0;for(let k=0;k<2000;k++){let f0=1+rand(100),F=[f0];while(F.length<7){let x=f0+1+rand(120);if(!F.includes(x))F.push(x)}F.sort((a,b)=>a-b);let A=[[0,1,43,7*f0]];for(let f of F)A=inter(A,f,rand(49));if(!A.length)fail++}console.log(fail)
```

Archive lenses (actual prior bodies read, fresh to our transfer ledger): [box-convolution smoothing of critical marked carry](https://github.com/eliottcassidy2000/math/commit/d9801ff791fab259185f8f0d9357aacc84b52380) changes the support tariff by a positive convolution; [pairwise uniform-return zero phases](https://github.com/eliottcassidy2000/math/commit/d46a143655c063aa094159bd81a27c04729d52da) separates exact marginal clocks from shared zeros; [row/range dual staircase](https://github.com/eliottcassidy2000/math/commit/8ca4adba6fdc2dad65062bbc6e4d0cc36e16fe62) separates a frequency observer from physical support. These are methodological lenses, not proof dependencies. No general Lonely Runner proof, no Lean replay.
