# Exact minimax linear reading budget for the overlapping Haar board

Archive rotation 5869. Source [overlapping tournament Haar energy](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/grh_overlapping_tournament_haar_20261208/README.md). Read adjacent [first-prime lower bound](https://github.com/eliottcassidy2000/math/tree/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/grh_first_prime_lower_bound_20261208) and [pinned dyadic average](https://github.com/eliottcassidy2000/math/tree/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/grh_pinned_dyadic_prime_average_20261208). Structural inputs: [compactness versus construction](https://github.com/eliottcassidy2000/abstract-structures/tree/main/concepts/compactness-vs-construction), [adaptive pivot charging](https://github.com/eliottcassidy2000/abstract-structures/tree/main/concepts/adaptive-pivot-charging), and [hidden mixed direction](https://github.com/eliottcassidy2000/abstract-structures/tree/main/concepts/hidden-mixed-direction). The classical Borsuk-Ulam switch construction is the Hobby-Rice proof mechanism (see [Pinkus's primary paper](https://pinkus.net.technion.ac.il/files/2021/02/hr.pdf)); the application to this discrete sharp variance budget is given directly below. Cauchy's finite affine receiver and Hardy's partially coherent pentagon zone both distinguish actual independent reads from a count of local sites.

## Exact theorem

On N ordered sites let f be any real vector with |f_(i+1)-f_i|<=L. Write
 V(f)=sum_i(f_i-mean(f))².
This is precisely the variance in the rank-two skew tournament encoding of the source. An observer is allowed r deterministic, possibly adaptive, real LINEAR queries of f, including dense forms with arbitrary real coefficients. For 0<=r<N, put d=r+1, N=dq+s, 0<=s<d, and
 R(N,r,L)=(L²/12)[(d-s)q(q²-1)+s(q+1)((q+1)²-1)].

**The sharp worst-case residual budget on the zero transcript is R.** More precisely every such observer admits an input of variance at least R with the same transcript as f=0; an explicit bank of r linear reads guarantees all inputs sharing the zero transcript have variance at most R. Furthermore the exact minimax additive error for estimating the variance from r reads is R/2. No restriction to local comparison pairs or nonadaptivity is needed for the lower bound.

### Upper bank: balanced physical intervals

Partition the sites into d consecutive blocks of lengths q or q+1. Read the difference between each other block mean and the first block mean (r real numbers). These determine all block means up to a common additive offset. The between-block energy E=sum_j h_j(mu_j-mu)² is exactly computable after centering; orthogonal variance decomposition gives
 V=E+sum_j sum_at_block(f_i-mu_j)².
Each remaining block variance equals (1/h)sum_(i<j in block)(f_j-f_i)² and is bounded by L² h(h²-1)/12 using the increment bound. Thus E<=V<=E+R. Return E+R/2 for the minimax absolute-error estimator; return E+R for a safe upper certificate.

Balanced block lengths minimize the residual among all interval partitions, by discrete convexity of h³-h. They attain R even on their zero transcript: use centered unit ramps of alternating slopes +L,-L on successive blocks. Within-block variance is exactly L² h(h²-1)/12; adjacent block endpoint difference has magnitude at most L/2 because lengths differ by at most one. The whole vector obeys the increment bound. In fact the upper bound for the zero transcript is therefore exact.

### Lower bank: antipodal signed path

Fix the sequence of actual r linear forms asked along the zero-input transcript (even for an adaptive observer). We construct another input in their simultaneous kernel. On x=(x_0,...,x_r) in S^r, divide real interval [0,N-1] into d consecutive pieces of lengths (N-1)x_j². On each piece choose slope L sign(x_j), with zero-length pieces ignored. Let F_x(t) be the integral of this slope from 0, and take f_x=(F_x(0),...,F_x(N-1)) after subtracting its discrete mean. Every such vector has the required increment bound, and x->f_x is continuous and odd, since each disappearing piece has vanishing length and its sign change causes a vanishing integral. The vector of r fixed linear reads of f_x is a continuous odd map S^r->R^r. Borsuk-Ulam gives a point where all reads vanish. Because the observer is adaptive only through previous responses, it follows the exact same zero transcript on that f_x. This does not require a rational or computationally efficient oracle.

On each real piece all integer sites belonging to it lie on a straight ramp of slope magnitude L; assign any cut site to exactly one neighboring piece. This partitions the N integer sites consecutively into d groups (empty groups allowed), of sizes h_j summing to N. Their within-group total variance is exactly L² sum_j h_j(h_j²-1)/12. Global variance is at least this sum since the between-group variance is nonnegative. Convexity minimizes the expression at balanced integer sizes, giving at least R, regardless of which cuts the topological argument found. Thus zero and the constructed signal with V>=R are observationally identical, forcing worst-case additive error at least R/2. The upper bank proves equality.

This is a sharp finite topological readout theorem; the antipodal existence proof supplies the bound, and the explicit balanced bank attains it. It is not an assertion that a compactness argument solves a computationally hard search.

## Consequences for the source's Haar cutoff and for generalized streams

For d growing sublinearly in N, R~L²N³/(12d²). On the archived overlap window N=2X and bounded increments L=O(log X), the required query exponent for worst-case residual X² log² X is exactly 1/2 (up to constant). More explicitly with L=log X the minimal d is asymptotic to sqrt(2/3)*sqrt X at that target. For an increment allowance X^theta log^C X and desired residual X^(2+epsilon), the sharp exponent where sublinear is 1/2+theta-epsilon/2, with logarithmic factors. At theta>=1/2 the linear ceiling becomes relevant. The old upper Haar levels were sufficient; this proves that **even arbitrary adaptive dense linear measurements cannot improve their exponent** in the entire real increment-bounded comparison model. The between-block means bank matches the scale in a non-Haar basis.

Integer prime coefficient sequences form a constrained subset; arbitrary exact real linear queries could even encode a bounded discrete set injectively in one number. The lower bound here applies only to the real increment class and deterministic linear measurements, not to nonlinear, integer-specific or stochastic prime estimators. The GRH arithmetic burden remains the signed large-scale prime cancellation, not the read budget itself.

## Exact check on the attaining integral-ramp family

```js
let checks=0;
for(let N=1;N<=100;N++)for(let r=0;r<N;r++){
 let d=r+1,q=Math.floor(N/d),s=N%d;
 let sizes=Array.from({length:d},(_,i)=>q+(i<s?1:0)),f=[];
 for(let j=0;j<d;j++){
   let vals=Array.from({length:sizes[j]},(_,i)=>(j%2?-1:1)*(2*i+1-sizes[j]));
   if(vals.reduce((a,b)=>a+b,0)!==0)throw Error("mean");f.push(...vals);
 }
 if(f.some((v,i)=>i>0&&Math.abs(v-f[i-1])>2))throw Error("slope");
 let V4=f.reduce((a,b)=>a+b*b,0),R4=sizes.reduce((a,h)=>a+h*(h*h-1),0)/3;
 if(V4!==R4)throw Error("energy");checks++;
}
console.log(checks); // 5050
```
The doubled integer vector checks exact means, Lipschitz constraints and energy for every query budget in all lengths through 100. The all-observer lower bound follows from the antipodal proof, not this enumeration.
