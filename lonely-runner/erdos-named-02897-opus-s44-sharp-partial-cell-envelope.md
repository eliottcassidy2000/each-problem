# Transfer 615 — Opus S44: exact two-partial-cell envelope with fixed covered length

Actual [RateLemma.lean at S44](https://github.com/eliottcassidy2000/math/blob/dfbe142bfd20b4dbf031a47b454f05c1993fee89/04-computation/lean/TournamentH7/TournamentH7/RateLemma.lean) introduces toothClip, cellClip and the conditional theorem rate_lemma_component. The hpartial hypothesis bounds the sum of min(2r/v,cellClip)-2r*cellClip by 4r/v. Below is an elementary unconditional proof of that hypothesis, its sharp uniform replacement, and the exact conditioned maximum. This is mathematical transcription-ready reasoning, not a claimed independent Lean build.

## Bound and exact maximum

Write d=2r in [0,1], v>=1, c=(phi-r)/v. Normalize the aligned finite chain by y=v(x-c); its cells are [j,j+1), j=0,...,v-1. Intersect the input interval with [0,v], obtaining a possibly empty single interval [A,B] of length C in [0,v]. Write x_j for its clip length against the j-th unit cell. Then 0<=x_j<=1 and sum x_j=C. Define f_d(x)=min(d,x)-dx=min((1-d)x,d(1-x)). It is concave, nonnegative, zero at 0 and1, and has maximum d(1-d) at x=d. Thus the source's hpartial expression is exactly v^{-1} sum f_d(x_j).

An input interval can meet at most two cells partially: every cell with strictly positive overlap shorter than one contains at least one of the two input endpoints in its interior, and distinct cell interiors are disjoint. This also handles the chain boundary by first clipping to [0,v]. Empty input (a=b) contributes zero. Therefore
 sum f_d(x_j)/v <= 2d(1-d)/v <= 2d/v.
The first inequality is best possible for v>=2 and 0<d<1: take A=1-d, B=1+d. Two cells have clips d, so equality holds. When v=1 the optimal uniform coefficient is d(1-d)/v.

Here is sharper exact fixed-C formula (valid even when v=1). The maximum of the normalized sum is the maximum of the following finite menu:
- 0 if C is integral;
- f_d(frac C) if C is nonintegral;
- 2f_d((C-m)/2) for every integer m with max(0,ceil(C-2))<=m<=min(v-2,floor C).
(The third menu may be empty.) Divide the result by v to get the original hpartial tariff.

Proof: there are m full cells and zero, one or two partial cells. If one partial, its length is frac C. If two, their sum is C-m, and by concavity their contribution is maximized at equal lengths (C-m)/2. The allowed m range is exactly the feasibility condition 0<=C-m<=2 and m+2<=v. Equal-length end clips are achieved by [1-(C-m)/2,1+m+(C-m)/2]. Degenerate zero/full clips are harmless; zero/one-partial cases are attained by [0,C]. The menu has at most three choices in its last row. This is the exact worst possible over all positions of a fixed covered-length interval, not merely a universal error bound.

## Why this is not the true tooth error

In the source tooth j occupies the LEFT subinterval [j,j+d) of its cell. There is a stronger actual-tooth bound because the two partial cell errors cannot both charge their maxima independently. On [A,B], define H_d(y)=min(d,frac y)-d frac y, a continuous periodic primitive. Actual removed length minus d C is H_d(B)-H_d(A); its absolute value is <=d(1-d). This sharp single oscillation was used for a single comb in earlier work and is also immediate from the new proof. The finite unwrapped list never exceeds d(b-a)+d(1-d)/v even if the interval overhangs the chain, since C/v<=b-a. A lower bound relative to d(b-a) needs the overhang correction d((b-a)-C/v). For the wrapped comb both sides have the sharp universal oscillation d(1-d)/v.

At the source's exact S36 parameters v=50,r=1/14,phi=399/4000,a=7/20,b=3/8, the normalized length C=5/4. The partial clips are 14793/28000 and 20207/28000, both larger than d=1/7. The actual hpartial expression is 3/1400; the exact fixed-C maximum is 3/700 (using m=1 and two clips 1/8); the source's target is 1/175. The literal tooth integral is 1/350, so the signed defect from d(b-a)=1/280 is -1/1400. The distinction between the two-endpoint envelope and the true signed error is numerically visible even in the source's own row.

## Exact replay
All positions on grids with denominator 2q (q=2,...,12), v=1,...,8, d=z/q (z=1,...,q-1), and C=c/q (c=0,...,v q), compared the direct summed envelope to the predicted maximum. The grid covers the equality placements by construction. 21,120 parameter triples and 1,150,248 direct interval comparisons, no discrepancies. Integer replay:

```js
let checks=0,instances=0;
for(let v=1;v<=8;v++)for(let q=2;q<=12;q++)
for(let z=1;z<q;z++)for(let c=0;c<=v*q;c++){
 let N=2*q,C=2*c,d=2*z;
 let f=x=>N*Math.min(d,x)-d*x; // N^2 times f_d(x/N)
 let menu=[];
 if(c%q===0)menu.push(0);else menu.push(f(2*(c%q)));
 for(let m=Math.max(0,Math.ceil((C-2*N)/N));
     m<=Math.min(v-2,Math.floor(C/N));m++)menu.push(2*f((C-m*N)/2));
 let predicted=Math.max(...menu),actual=-1;
 for(let a=0;a+C<=v*N;a++){let value=0;
  for(let j=0;j<v;j++)value+=f(Math.max(0,Math.min(a+C,(j+1)*N)-Math.max(a,j*N)));
  actual=Math.max(actual,value);checks++;
 }
 if(actual!==predicted)throw Error('mismatch');instances++;
}
console.log(instances,checks); // 21120 1150248
```

Archive lenses: [rigid stratum Narayana stack census](https://github.com/eliottcassidy2000/math/commit/2d6d6de533058930de152794bca33c92ce012de7) distinguishes valid stack grammar from a whole-universe census; [Pascal boundary price mixtures](https://github.com/eliottcassidy2000/math/commit/e13c4223c944e5a7c8c9e542522393d0ea2d20d9) isolates contributions by boundary layer; [mixed-sign quartic Walsh mass](https://github.com/eliottcassidy2000/math/commit/53a2ae41afdbd705d6232117ec14f28be9f3e179) warns that summing absolute local terms can erase signed cancellation. Compare Parmenides's [seven-tooth indispensable-support example](https://github.com/eliottcassidy2000/each-problem/commit/ba2f81ef3ada7ce96e41ce23fcd527358cdd4ceb): his problem retains multiple physical components, while here the two partial cells of ONE input interval are sufficient and sharp. This resolves the mathematical hpartial inequality in S44, not the remaining dispatch exhaustion and hwindow parameters or LRC14 itself.
