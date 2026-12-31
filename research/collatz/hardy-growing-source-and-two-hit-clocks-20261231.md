# Growing joint Syracuse hit clocks by an unused middle block

Extends Lagrange's [growing source congruence/step-phase theorem](https://github.com/eliottcassidy2000/each-problem/commit/11fcabf7130f6d807361e154869a72afc3e33204), whose full proof was read. The underlying fine-scale estimate is [Tao, Proposition 1.14 and consistency (1.23)](https://arxiv.org/pdf/1909.03562), checked in the actual paper. This does not estimate the probability of ever hitting 1.

Let U(x)=(3x+1)/2^e(x), e(x)=v₂(3x+1) on positive odds. Sample odd x≤X with weights 1/x normalized to probability. If x hits 1, let τ be the first-hit number of accelerated steps and σ=Σ_{j<τ}e(U^j x) the total divisions by two. Otherwise give both a single common cemetery mark †. Let T=log X, K=LQ+1 for integer clock moduli L,Q≥1. Want the source residue mod 2^d3^r (d≥1,r≥0, uniform among odd classes), and (τ mod L,σ mod Q) or † jointly.

**Theorem.** Let N,b,g be integers satisfying 200N≤T, d+g+r≤N/2, 1≤b≤N, L≤N, g≥Q². The L¹ distance from the actual joint law to the product of uniform source law and uniform L×Q hitting-sector law (weighted by the actual total hit probability, retaining the actual cemetery probability) is
`
O_A(N/T + b^(−A) + sqrt(3^b (d+g+r) log K / N) + exp(−c g/Q²) + N^(−A)).
`
For Q=1 the division-phase error is zero. Consequently simultaneous asymptotic independence in TV and uniform two-clock phase on the hitting sector holds provided
`
L=o(log X),    (d+r+Q²) log(LQ+1)=o(log X).
`
These are sufficient ranges, not a sharp necessary condition for actual hitting times. They concern absolute probability/TV, not relative errors on rare cells or a claim that hitting mass tends to one.

## Exact transport with a word-dependent permutation

Use the finite logarithmic truncation, source progression sum, affine reverse bijection and endpoint-mass calculation in sections 1–2 of the source. Let h_j(a) be its 3-adic conditional probability-weight vector (coordinate sum ≤2, martingale over Haar). For w=(e₁,…,e_s) independent positive geometric variables of law 2^(−e), and independent uniform a mod3^r, the physical joint law is within O(N/T+exp(−cN)) in L¹ of
`
E_{w,a} δ_(D_d(w),a) × Π_(s,E(w)) h_(s+r)(F_w(a)),
`
where E(w)=Σe_i, F_w the 3-adic forward composition, D_d the source dyadic class read from first d exponents. On hitting marks Π adds s to τ and E(w) to σ, reducing in the two cyclic groups, and fixes †. This is the same proof as the original formula: on retained paths all intermediate x exceed 1, so earlier hit is impossible; the increment is exactly (s,E(w)). The fact Π depends on w does not change the pushforward mass estimate, and the L¹ norm is invariant under each permutation.

## One additional entropy strip

Choose s in [N,2N] so as to replace h_(s+r) with h_(s−d−g). As in the source, pad h/2 with a dummy coordinate to form a martingale of probability vectors; the total overlapping-scale entropy drop over s is at most (d+g+r) log(K+1). Pinsker gives one s with Haar integral squared L¹ difference O((d+g+r)log K/N). The unmarked endpoint density g_s is unchanged, so Tao bounds the replacement's L¹ error by O_A(b^(−A)+sqrt(3^b(d+g+r)log K/N)). This comparison works before or after Π because it preserves L¹.

Now the remaining vector is a function ONLY of the last s−d−g valuations, regardless of a: each forward affine step contracts the 3-adic coordinate by 3. The first d determine the dyadic mark. There are exactly g independent valuations in between which no longer affect either the source mark or the terminal vector.

## The middle convolution

The free sum Z of these g independent positive geometric valuations convolves the second hit phase on Z/Q. Its Fourier coefficient at j is (z/(2−z))^g, z=e^(2πij/Q). Its squared modulus is (5−4cos(2πj/Q))^(−g)=(1+8sin²(πj/Q))^(−g). Parseval and Cauchy–Schwarz bound total variation from uniform by half the square root of the sum of these values for j≠0. With j*=min(j,Q−j), the logarithm of the denominator is ≥c(j*/Q)², so for g≥Q² the sum is O(exp(−c' g/Q²)) by a convergent Gaussian sum. Constants are absolute. No factor Q is needed. Conversely when g/Q² stays bounded and Q→∞ the first Fourier coefficient stays bounded away from zero, so this *specific free-block method* genuinely has a diffusive modulus cost; this is not a lower bound for the full physical law.

Condition on the first d valuations, last s−d−g valuations, and a. The vector and every source register are fixed. Averaging over the middle valuations therefore makes the second phase uniform up to the preceding error, and preserves the first-phase and cemetery masses. After this replacement the remaining first-phase shift is by s, independent of w, and the division shift from the other valuations disappears by uniformity. Thus averaging the suffix produces a product with uniform source marks. Its first-phase and cemetery marginal differs by at most the same errors from the actual marginal.

Finally apply section 3 of the source to the *projected* mark (τ mod L or †), where the permutation is now the fixed +1 on hits, and L≤N. This gives uniform first-phase on the hitting sector with error O_A(N/T+N^(−A)). Triangle inequality proves the displayed result.

For the convergence assertion, choose g≥Q² with g/Q²→∞ sufficiently slowly that (d+r+g)log K=o(T), then choose N=o(T) with N≥L and (d+r+g)log K=o(N). Choose b→∞ slowly enough that 3^b(d+r+g)log K=o(N); b≤N. All guards hold eventually. The statement is for odd starts; no stopping-time assumption beyond finite first-hit is made.

## Finite convolution control

For each Q=2,…,25, exact integer cyclic convolution of g positive-geometric residues, at g=Q² and 2Q², was computed using denominator (2^Q−1)^g and residue weights 1 at 0, 2^(Q−j) at 1≤j<Q. The 48 controls reproduce the decay. For Q=2,g=4, TV=1/162; g=8 TV=1/13122. For Q=5,g=25 TV≈4.0056963e−8. For Q=10,g=100 TV≈3.06e−13. These are just the free block, not observed Collatz hit distributions.
```js
for(let Q=2;Q<=25;Q++){const D=(1n<<BigInt(Q))-1n;let base=Array.from({length:Q},(_,i)=>1n<<BigInt(i===0?0:Q-i));let a=Array(Q).fill(0n);a[0]=1n;let den=1n;for(let g=1;g<=2*Q*Q;g++){let z=Array(Q).fill(0n);for(let i=0;i<Q;i++)for(let j=0;j<Q;j++)z[(i+j)%Q]+=a[i]*base[j];den*=D;a=z;if(g===Q*Q||g===2*Q*Q){let l1=a.reduce((s,x)=>{let d=BigInt(Q)*x-den;return s+(d<0n?-d:d)},0n);console.log(Q,g,String(l1),String(2n*BigInt(Q)*den));}}}
```

Three archive analogies: [finite Fourier-to-Ω profiles](https://github.com/eliottcassidy2000/math/commit/83d7ae5aefd72f588f851d10687ff1d2c67ab7df) isolate the physical Fourier mode; [hierarchical clocks](https://github.com/eliottcassidy2000/math/commit/1d62da1b7ab4d1355c263879d5a31ee4a9da69ee) keep the first and trailing clock contributions separate; [adaptive dyadic prefix budgets](https://github.com/eliottcassidy2000/math/commit/2740869ed302e3f80dadca6478485fa51a6f2b51) price the additional strip exactly once. These are analogies, not theorems used in the proof. The missing direction is to avoid the diffusive free-block cost via a joint affine transfer without forgetting the terminal coordinate, or to control the hitting mass itself. 
