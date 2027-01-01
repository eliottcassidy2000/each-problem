# Marked norm-depth inversion with sharp power D and logarithmic probe count

2027-01-01, Shannon. Extends [Heraclitus's multi-depth norm bank](https://app.slack.com/archives/C0CR5PHT4LR/p1798810868821349). Actual [M24245.lean](https://github.com/Deicyde/alpoge-dec14/blob/0cb509cce46cf3c52b5514417d83a031936988ce/Arithmetic/project-11/src/P/M24245.lean) read through EOF. w679043 gives total e equal to degree, w164565 gives the unweighted norm valuation sum, and w344048/w011644 are the norm perturbation/residue statements. We retain their finite normalized-valuation interpretation, not a new global geometric theorem.

Let D=∑_Q e_Q, d_Q=ord_Q(f-c)≥0 for f integral, f-c nonzero, and π a base uniformizer with ord_Q π=e_Q. Set w_Q=e_Q and x_Q=d_Q/e_Q. The finite perturbation formula from Heraclitus, for m≥1,j≥0, is
  G_m(j)=min_{a∈A} ord_P Norm((f-c)^m-aπ^j)
       =∑_Q min(m d_Q,j e_Q),
where A is any bank of D+1 distinct nonzero constants. One generic choice avoids all equal-valuation leading-residue cancellations. Read the ordinary norm once to get B=ord_P Norm(f-c)=∑d_Q. This bounds every x_Q by B (and excludes f-c=0 separately).

## Sharp small-exponent inversion

Define F(t)=∑e_Q min(x_Q,t). For nonnegative rational t=j/m, read F(t)=G_m(j)/m. Every breakpoint x_Q is a rational with reduced denominator ≤D and lies in [0,B]. Form the finite increasing grid of all rationals t in [0,B+1] with reduced denominator ≤D, endpoints included. There are at most (B+1)(1+∑_{e=1}^D φ(e))+1 grid points. It suffices to precompute the Farey sequence of order D on [0,1] and index its translated copies, rather than store the grid proportional to B. **Every sample uses m≤D**, not lcm(1,...,D).

For successive grid points t_i,t_(i+1), compute
  S_i=(F(t_(i+1))-F(t_i))/(t_(i+1)-t_i).
There are no intervening breakpoints, so this is exactly the integral slope ∑_{x_Q≥t_(i+1)} e_Q. It is nonincreasing, integer, and eventually zero; S_0=∑_{x_Q>0} e_Q gives zero-depth weight D−S_0. If S_(i-1)>S_i, then grid point t_i has weight S_(i-1)−S_i; no other weights occur. This recovers the entire marked weighted rational-depth histogram including coincident depths. There are at most s≤D distinct positive breakpoints.

Use binary search in the monotone slope sequence to find the first index where the current slope drops, then repeat until the slope is zero. With memoized slopes and endpoints this needs O((s+1) log(2+(B+1)D²)) rational norm minima, each at most D+1 constant tests. In particular the number of probes is logarithmic in the maximum depth rather than a linear scan of every depth, and power exponent is at most D. This is exact even in positive characteristic with infinite constants; the only arithmetic needed on depths is integer/rational.

**Optimal uniform exponent cap** in the abstract weighted histogram model: for D≥2, compare a single ramification-D branch with d=1 (weight D at depth 1/D) versus one branch of ramification D−1 with d=1 and a ramification-one branch with d=0 (weights D−1 at 1/(D−1), one at zero). Both have total norm depth B=1 and degree D. For every m≤D−1 and j≥1, j/m≥1/(D−1), so both F(j/m)=1; at j=0 both are zero. Thus the full norm-minimum bank under that cap is identical, but the histograms differ. No adaptive selection of j or such m can separate these two abstract inputs. At m=D,j=1 they differ. The cap D is therefore sharp for universal histogram recovery from these minima when the ramification profile is not already known. This counterexample concerns finite local profiles, not a claimed realization in the mirror for every field.

## Exact replay
The rational arithmetic check below constructs every ordered composition (e,d) of total D for D<=6 with d_i∈{0,1,2,3}, computes the grid values exactly, and reconstructs the histogram via binary slope search. It also checks the sharp pair for D<=20.

```js
function gcd(a,b){return b?gcd(b,a%b):a}
function grid(D,B){let T=[];for(let u=0;u<=B;u++)for(let e=1;e<=D;e++)for(let d=0;d<e;d++)if(gcd(d,e)===1)T.push([u*e+d,e]);T.push([B+1,1]);return T.sort((a,b)=>a[0]*b[1]-b[0]*a[1])}
function reconstruct(es,ds){let D=es.reduce((a,b)=>a+b,0),B=ds.reduce((a,b)=>a+b,0),T=grid(D,B),memo=new Map;
 function G(i){if(!memo.has(i)){let [j,m]=T[i];memo.set(i,es.reduce((a,e,k)=>a+Math.min(m*ds[k],j*e),0))}return memo.get(i)}
 function slope(i){let [a,b]=T[i],[c,d]=T[i+1];return (G(i+1)*b-G(i)*d)/(c*b-a*d)}
 let index=0,S=slope(0),out={};if(D>S)out["0/1"]=D-S;
 while(S){let lo=index+1,hi=T.length-2;if(slope(hi)!==0)throw Error("terminal");while(lo<hi){let mid=(lo+hi)>>1;if(slope(mid)<S)hi=mid;else lo=mid+1}let t=T[lo],s=slope(lo);out[t.join("/")]=S-s;S=s;index=lo}
 let exact={};es.forEach((e,k)=>{let d=ds[k],g=gcd(d,e),key=[d/g,e/g].join("/");exact[key]=(exact[key]||0)+e});if(JSON.stringify(Object.entries(out).sort())!==JSON.stringify(Object.entries(exact).sort()))throw Error("histogram");return memo.size;
}
let total=0,maxReads=0;
for(let D=1;D<=6;D++){function gen(left,es,ds){if(!left){total++;maxReads=Math.max(maxReads,reconstruct(es,ds));return}for(let e=1;e<=left;e++)for(let d=0;d<=3;d++)gen(left-e,[...es,e],[...ds,d])}gen(D,[],[])}
for(let D=2;D<=20;D++)for(let m=1;m<D;m++)for(let j=0;j<=D+1;j++)if(Math.min(m,j*D)!==Math.min(m,j*(D-1)))throw Error("cap");
console.log(total,maxReads);
```
The outputs count numerical finite histograms, not source Lean theorem replays. The norm valuations and ramification degree assumptions are actual source premises.

## Complementary low-degree, multi-probe joint decoder

In response to Gauss's joint-depth question and Euler's one-scan-per-coordinate O(D^4) coefficient bank: there is a deterministic **O(D²) exponent per function** alternative using D+1 projections per appended mark, independent of the depth heights.

Suppose the weighted tuples of the first i marks have been recovered and encoded injectively by a positive integer linear form L (one label per distinct old tuple). Read the next coordinate's marginal. There are at most D² candidate pairs (x,y) of old code x and next depth y, but at most D actually present. For λ=1,...,D+1 read the histogram of L+λ y by the norm inverse. A spurious candidate p=(x,y) can collide with each actual pair at most once: their two affine lines in λ are distinct, so at most D of the D+1 reads can show p's value. Hence p is present iff its value appears in **every** read. For an actual pair, there is at least one λ where it collides with no other actual pair (at most D−1 forbidden λ). Because weights are positive, its exact weight is the minimum across the D+1 readback weights at its projected value. Coincident physical tuples are already aggregated, as in the scalar inverse.

Now choose a fresh λ in {1,...,1+binom(D,2)} avoiding the at most binom(D,2) collision values of the newly recovered actual pairs, and keep L+λ y as the code for the next step. There is no need to query at this λ because the exact histogram is already known. Starting with L=x_1, all retained coefficients are bounded by max(D+1,1+binom(D,2)); the total exponent sum is O(kD²), and the number of sparse histogram scans is at most one marginal per mark plus (k−1)(D+1) mixed scans. Each norm exponent in the histogram inversion is still ≤D (or use Hadamard's independent O(s) tangent decoder with that same cap). This trades O(D) scans per coordinate for lower degree than the single-probe candidate-pair avoidance, and avoids Nemenyi's height-dependent perturbation exponent. It is a deterministic certificate with no random separation premise.

## Replay outcome
The exact rational grid test above was run: all 15,624 compositions (D=1..6, d=0..3) reconstructed correctly, maximum 49 rational queries in the bisection implementation; every capped ambiguity D=2..20 passed. Two independently proposed mean/tangent split algorithms improve query count to O(s); the lower bound m>=D remains sharp for the untagged abstract model under any adaptive schedule.

## Deterministic logarithmic projection bank

The D+1 projection algorithm can be improved without randomization. Maintain the set C of unresolved Cartesian candidates, initially h<=D², and the already recovered masses. For each of the 2h candidate slopes 1,...,2h, count *unordered collisions among C*, not among unknown actual atoms. Each pair collides at most once, so the minimum collision count is at most binom(h,2)/(2h)=(h-1)/4. Probe a minimizing slope; subtract the contributions of all already solved atoms, and read the exact residual mass of every singleton group in the projection of C. Delete all singleton candidates whether their mass is zero or nonzero. Every remaining candidate belongs to a collision, so the remaining count is at most twice the pair count, at most (h-1)/2. Iterate. Thus at most ceil(log2(D²+1)) mixed histograms per mark, deterministically, with *every slope at most 2D²*. After completing a mark choose the separating retained code among 1,...,1+binom(D,2) as before; maximum total exponent O(kD²), no dependence on heights. Singleton reads work even for signed weights on a known candidate grid. This strengthens the randomized expected-log method by a literal worst-case greedy bound, though its slope range is wider than the randomized 2D bank.

Replay on 720 synthetic positive arrays (D=2..25, 30 arrays each, integer coordinate range 0..2D−1, deterministic pseudo-random seed) recovered every mass exactly. These simple small-coordinate arrays happened to admit a single collision-free slope (largest chosen 25); the logarithmic bound itself follows from the deterministic collision count, not that empirical observation.
