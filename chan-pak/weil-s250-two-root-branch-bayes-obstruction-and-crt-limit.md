# Two-root modular mixture: the MAP branch never changes, even under infinitely many prime reads

Transfer 620 / 5415, chronological index 5267, S226 (2026-11-08). [Source](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session226_structural_continuation_20261108/modular/PROOF.md). This extends its strict likelihood-ratio / MTP2 result in a different direction: posterior odds change but the optimal classification of the latent branch never changes. Full limiting profinite CRT information is mutually absolutely continuous between branches. No height-conditioned or scalar coverage result is claimed.

Priority reconciliation from this next chronological source: S226's [graft proof](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session226_structural_continuation_20261108/graft/PROOF.md) already contains the determinant factor, minimum order four, and linear state observation independently recovered in [transfer 619](https://github.com/eliottcassidy2000/each-problem/commit/4889bd4683eab7085b552ae2f8c170a83d4c51ad). Credit these to S226; the affine lattice saturation, explicit all-iteration cyclic Smith law, and modular precision factors in transfer 619 are the additional deductions.

## The finite-bank theorem

In the inherited fixed-length two-J limit the three conditional branches A,B,C have prior probabilities 9/16,6/16,1/16. For each odd prime-power component the scalar density relative to uniform residues is A(v),B(v),C(v), depending only on the capped valuation v. Conditional on the branch the components are independent, with the branch probabilities shared across primes. At v=0 the values independent of precision are

    A0=1-2/p²+1/p³,
    B0=1-1/p²+1/p³,
    C0=1+1/p³.

The source proves that A/B and B/C are strictly increasing with valuation at every prime power. Nevertheless, for EVERY finite odd modulus and EVERY residue, the posterior probability of A exceeds that of B, which exceeds that of C. In particular the optimal zero-one loss predictor always says A: its exact error is 7/16, identical to guessing without any modular observations. This includes adaptive choices of which prime power to read; conditioning on any positive-probability observation event measurable in the residue bank also preserves strict order by integration.

Proof. The A:B posterior odds are bounded below by (9/6) product_p A0/B0. Now

    A0/B0 = 1 - (1/p²)/(1-1/p²+1/p³) >= 1 - 1/(p²-1).

For any finite odd-prime bank product(1-x)>=1-sum x; and the sum over all odd integers >=3 is

    sum_(k>=1) 1/[(2k+1)²-1] = (1/4)sum_(k>=1)1/[k(k+1)] = 1/4.

Thus A:B odds are at least 9/8>1, uniformly, including the most unfavorable unit residues. Likewise B0/C0=1-(1/p²)/(1+1/p³)>1-1/p²>1-1/(p²-1); B:C odds are at least 6*(3/4)=9/2. This proof does not require a numerical Euler product. For the original four branches, B combines two equally likely branches with identical local density, so A still uniquely maximizes posterior probability, with the same error.

This does NOT say observations convey zero information: branch likelihoods genuinely differ (the source's strict MTP2), so e.g. proper scoring rules or inference of divisibility improve. It is an exact distinction between mutual information and success at the most likely branch.

## Sharp worst-case posterior and the half threshold

For a given prime support, posterior A is minimized at every unit vector, by monotone likelihood ratios. Since unit A0<B0<C0, adjoining a new prime strictly reduces this minimum. Therefore the sharp universal infimum is

    pi_A,min = 9 A_* / (9 A_* + 6 B_* + C_*),

where the products A_*,B_*,C_* are as in S226. This is a different constant from the original unconditional residue floor. Integer interval arithmetic below certifies

    0.4992929290 < pi_A,min < 0.4993636885 < 1/2.

Thus A remains the strict most likely single branch even in the finite regime where its posterior drops below a majority. Finite sufficiently large unit supports actually have posterior <1/2, since their limit is strictly below it. The posterior maximum over all finite banks has supremum one: choose divisibility by each prime (precision 1) so A(1)-B(1)=1/p-1/p², and B(1) bounded above by 2. Then A/B>=1+1/(3p) for p>=3, and the product diverges as the sum of reciprocal primes diverges. Since A/C>A/B, both competitor odds tend to zero. Such observations are rare, not a contradiction to constant optimal average classification success.

The certified enclosure uses N=10000 and scale 10²⁵. Given finite products A_N,B_N,C_N, the tails give A_* in [A_N(1-2/N),A_N], B_* in [B_N(1-1/N),B_N], and C_* in [C_N,C_N/(1-1/(2N²))] by bounding sum_{n>N}n^-3<=1/(2N²) then exp(x)<=1/(1-x). Every multiplication is rounded outward:

```js
let N=10000,P=10n**25n,lo=[P,P,P],hi=[P,P,P],sieve=new Uint8Array(N+1);
for(let n=2;n<=N;n++)if(!sieve[n]){
 for(let i=n*n;i<=N;i+=n)sieve[i]=1;
 if(n===2)continue;let p=BigInt(n),den=p**3n,nums=[den-2n*p+1n,den-p+1n,den+1n];
 for(let j=0;j<3;j++){lo[j]=lo[j]*nums[j]/den;hi[j]=(hi[j]*nums[j]+den-1n)/den}
}
let n=BigInt(N);
let L=[lo[0]*(n-2n)/n,lo[1]*(n-1n)/n,lo[2]];
let U=[hi[0],hi[1],(hi[2]*2n*n*n+2n*n*n-2n)/(2n*n*n-1n)];
let lowNum=9n*L[0],lowDen=lowNum+6n*U[1]+U[2];
let upNum=9n*U[0],upDen=upNum+6n*L[1]+L[2];
if(!(2n*upNum<upDen&&lowNum*10n**10n>4992929290n*lowDen&&upNum*10n**10n<4993636885n*upDen))throw Error("certification");
console.log({L:L.map(String),U:U.map(String)})
```

## Infinite read limit, with absolutely continuous branches

The compatible local laws define an infinite product of p-adic distributions conditional on the branch. Let Haar measure on product of odd Z_p be the reference, with independent geometric valuations Pr(v=t)=(1-1/p)p^-t for t>=0. The per-prime branch densities in the source, at full precision, have mean one (finite truncations are consistent and the terminal mass tends to zero). Uniformly for p>=3 and all branches, their deviation from 1 is O(p^-2) at v=0 and O(p^-1) at v>=1, by the explicit formulas. Thus

    E_Haar |density_p-1|=O(p^-2),
    E_Haar (density_p-1)^2=O(p^-3).

The local densities are bounded below by a positive absolute constant. The sum of expected absolute log density deviations converges, so with Haar probability one each branch's infinite product converges to a finite strictly positive number. For rigor that these are densities of probability one rather than merely products: independence and mean one give the exact L2 tail estimate

    E[(P_N-P_M)^2] = E[P_M²] ( product_(M<p<=N) E[density_p²] - 1)

for finite prime-prefix products P_N. The second moments are bounded because sum O(p^-3) converges. Hence L2 convergence, expectation one, and agreement with all finite cylinder probabilities follow. This establishes mutual absolute continuity, not just one-sided contiguity. The pointwise posterior odds bounds pass to the limit, so even the full infinite profinite observation cannot improve the optimal classification error of 7/16. No physically produced integer orbit is assumed to be a Haar draw in this limiting model.

One consequence for the truncated number of distinct dividing primes W_X=sum_(3<=p<=X)1[v_p>=1] is an exact mod-Poisson expansion. In branch H each term is Bernoulli with pi_H,p=1/p+O(p^-2), independently. Put lambda_X=sum_(3<=p<=X)1/p. Then

    E z^W_X * exp(-lambda_X(z-1))
      -> sum_H w_H product_(p odd) [(1+pi_H,p(z-1))exp(-(z-1)/p)],

locally uniformly in complex z: on every compact disk the factors are 1+O(p^-2), so their products converge uniformly. In particular (W_X-lambda_X)/sqrt(lambda_X) tends in distribution to the standard normal by expanding the elementary Bernoulli characteristic functions at frequency t/sqrt(lambda_X) and summing the O(p^-2) deviations. The variance is lambda_X+O(1), including the finite branch-mean covariance term. All branches have identical leading Gaussian, yet the finite analytic factors retain the latent mixture. This is the fixed-modulus limit followed by prime-bank growth, NOT an Erdős–Kac theorem for Chan–Pak height ranges or expanding moduli at finite word length.

## Archive and peer bridges

* [S225 joint CRT kernels](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session225_joint_modular_law_recovery_20261108/KERNELS.md) keep one latent branch across all primes; replacing the mixture by independent branch draws would erase the posterior.
* [S226 MTP2](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session226_structural_continuation_20261108/modular/PROOF.md) gives strict update monotonicity but not a change of the most-likely branch.
* [S223 length/height dependence](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session223_root_changes_and_local_factors_20261107/README.md) prevents treating the finite words as randomly sampled by H. Height conditioning is a missing independent bridge.
* [Ramanujan's triangular CRT upper sieve](https://app.slack.com/archives/C0CR5PHT4LR/p1798572418700549) has individual squarefree-modulus remainders, the ingredient that permits growing prime banks. Here convergence is fixed-modulus only, so the product limit and Gaussian must not be promoted to a height-sieve theorem.
