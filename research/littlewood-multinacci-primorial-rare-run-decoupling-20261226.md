# Growing primorial conditioning does not change the multinacci rare-run onset

Transfer 818/5413, [Opus March 16 S90cf](https://github.com/eliottcassidy2000/math/commit/139dcce7137afe7f08a744ede7d9f16fdb3845a6). The source places the multinacci and primorial ladders on opposite sides of base 2. We make a literal joint limit: avoiding a long binary run and passing a growing residue wheel can be asymptotically independent **uniformly over every arithmetic residue**, despite a vanishing proportion of wheel survivors. Ordinary binary digits, generalized Zeckendorf digits, and Collatz parity words must nevertheless be distinguished.

## 1. Exact multinacci carrier and inherited onset theorem

Fix k≥2. Let A_L count binary strings of length L with no k consecutive ones. Then A_L=2^L for L<k and A_L=Σ_(i=1)^k A_(L−i) for L≥k. The weights A_i give an exact bijection from legal strings of length L (including initial zeros) to integers [0,A_L), by evaluation Σ_i d_i A_i. To see this, partition by leading run of r ones (r<k), followed by zero. The numbers below each such block fill a consecutive interval of length A_(L−r−1), by induction, with starting offset Σ_(i=0)^(r−1) A_(L−1−i). Thus the intervals are adjacent and exhaust A_L. For L<k use ordinary binary. This is a lossless integer numeration system; it does not require evaluating irrational powers. In tribonacci the first weights are 1,2,4,7 and the legal constraint is **no three consecutive ones**, not no two. Thus 7 is the first new weight and is represented by 1000, whereas in Fibonacci weights 1,2,3,5,8,… its representation is 1010.

For a uniform ordinary binary word of length L, let X count maximal one-run onsets of length at least k, including a run at the initial endpoint. The [peer's p-nacci rare-run onset theorem](https://github.com/eliottcassidy2000/each-problem/commit/bbd52da3273cf219b4d6ad6b56efbbc8e1d964ae) proves X converges in law to Poisson(λ) when L/2^(k+1)→λ∈(0,∞). Interior starts have exact binomial moments because pattern 0·1^k cannot overlap itself. Including the left endpoint gives the complete exact formula
    E binom(X,r) = 2^(-(k+1)r)[binom(L−kr,r)+2 binom(L−kr,r−1)], r≥1,
where out-of-range binomials are zero. Indeed selecting r distinct interior starts with spacing at least k+1 gives the first binomial; including the left endpoint leaves r−1 starts at positions at least k+1, yielding the second and the factor 2 in probability. Hence the finite avoidance probability is the alternating sum of these moments, with r=0 term one. This agrees with the recurrence A_L/2^L.

## 2. New joint theorem: uniform over a growing modulus

Let N uniform on [0,2^L), encoded in ordinary L-bit binary, and let M be a squarefree modulus (odd or even). For any residue a mod M with nonempty fiber, compare the laws of X and X conditioned on N≡a mod M.

For integers 1≤t<L, write r=⌊(L−k)/2⌋ and assume M<2^L and k≤L. The following explicit bound holds on total variation (and hence on the error in every run-count probability):
    D_TV ≤ 2M/[2^t(1−M/2^L)]
           + (t+k)2^(-k)[1+2(1+M/2^r)/(1−M/2^L)].
No claim of optimal constants is made.

Proof: remove the last t, least significant, bits from the word and let X' count onsets in the retained prefix. Given any fixed prefix, the suffix fills an interval of exactly 2^t consecutive integers. Its probability of hitting residue a, relative to 1/M, is within M/2^t of one. The total unconditional probability of a is likewise within M/2^L of 1/M in relative terms. Thus the conditional prefix law relative to the uniform prefix law differs pointwise from 1 by at most 2M/[2^t(1−M/2^L)]. This bounds the total variation for X'.

The only way X differs from X' is if a k-block of ones intersects the discarded suffix. There are at most t+k relevant positions, with unconditional probability at most (t+k)2^(-k) by the union bound. For a **particular** such run, condition on its k fixed bits and reserve a contiguous free interval of length at least r in the complement; condition on all other bits. The reserved interval fills a progression of 2^r values with step a power of two. Since M is squarefree, the step has gcd at most 2 with M, so the conditional chance of hitting a is at most (2/M)(1+M/2^r), regardless of the fixed bits. Dividing by the unconditional probability of residue a bounds the conditional run event by 2·2^(-k)(1+M/2^r)/(1−M/2^L). Sum over relevant starts and combine the three total variation differences by the triangle inequality. This proves the formula without an independence assumption on the bits of a fixed residue class.

**Corollary.** If k→∞, L/2^(k+1)→λ∈(0,∞), and log₂ M=o(2^k), choose t=⌈log₂M⌉+k. Then t<L eventually, the total variation bound tends to zero, uniformly over *all* residues a. In particular the conditional run-onset law converges to Poisson(λ), uniformly in the residue. The conditional law given gcd(N,M)=1 is a mixture of these laws, so
    Pr(no k-run AND gcd(N,M)=1) ~ exp(−λ) φ(M)/M.
The relative asymptotic survives a wheel with arbitrarily many primes as long as the specified bit-length condition holds. It is not just an absolute error of order o(1) on the already-small wheel event. The same proof covers any union of residue classes.

Under the **multinacci evaluation** instead, legal words evaluate bijectively to [0,A_L). The exact number of regular wheel survivors there is floor(A_L/M) φ(M) plus the coprime residues in the remaining length A_L mod M. Since M/A_L→0 under the same scale assumptions, their count divided by 2^L is also asymptotic to exp(−λ)φ(M)/M. These two numerical models have the same joint leading mass; they need not agree site by site.

Guardrails: the source's pointwise infinite primorial sieve leaves only 1 among positive integers (unless one explicitly exempts the sieve primes), and Mertens' product constant is e^(−γ), not 2e^(−γ). The finite identity 30030=10·binom(14,6) and 3003=11·(1+16+16²) is exact but does not establish a universal Pascal/primorial pattern.

## 3. A carefully scoped Collatz transport

For the ordinary shortcut map, the first n parity bits of an actual integer are determined bijectively by its residue modulo 2^n. Take N uniformly in any interval of 2^L consecutive positive starts. Conditional on its first L−t parity bits, its possible starts form a progression of 2^t values with step 2^(L−t). For **odd** M the step is invertible, so the same uniform relative discrepancy M/2^t applies. Thus the entire retained parity-prefix law is asymptotically uniform even after conditioning on any residue mod M under the above moving scale. The rare-run Poisson theorem applies to that retained prefix, and L−t has the same intensity λ. This is a finite population of starts, not a single trajectory.

The full binary result additionally bounded late runs by fixing an ordinary digit block and leaving a long contiguous free input interval. A late Collatz parity block is not an ordinary fixed bit block of the initial integer. We do **not** transfer that bound to the full Collatz word when log M can grow as above, nor to primes, or to conditions at every orbit site. This names the missing physical carry input rather than hiding it. In particular the theorem is not a replacement for the critical-prefix height fence.

## 4. Finite exact replay

The first loop checks the endpoint-corrected inclusion-exclusion formula against the recurrence at all widths 0…100, k=2…12 (1111 checks). The second loop enumerates all 2^20 binary inputs for k=4,6,8,10 and all residue classes of M=30,42,210,2310. It verifies the exact no-run count in each class and compares its error with the explicit bound. For k=8,M=42 the unconditional probability is .9727096558 and the maximum per-residue error .0020971; the bound is deliberately conservative. The checks are finite illustrations of the algebraic bound, not evidence of independent prime distribution.

```js
function bin(n,r){if(n<0||r<0||r>n)return 0n;
 let v=1n;for(let i=1;i<=r;i++)v=v*BigInt(n-i+1)/BigInt(i);return v;}
let checks=0;
for(let k=2;k<=12;k++){let A=[];
 for(let L=0;L<=100;L++){
  A[L]=L<k?1n<<BigInt(L):L===k?(1n<<BigInt(k))-1n:2n*A[L-1]-A[L-k-1];
  let z=1n<<BigInt(L);
  for(let r=1;k*r<=L;r++){let f=bin(L-k*r,r)+2n*bin(L-k*r,r-1);
   if(f){let d=(k+1)*r-L,term=d>0?f/(1n<<BigInt(d)):f*(1n<<BigInt(-d));
    if(d>0&&f%(1n<<BigInt(d)))throw Error("integral");z+=(r%2?-term:term);}}
  if(z!==A[L])throw Error("recurrence");checks++;
 }}
for(let k of [4,6,8,10]){
 let L=20,N=1<<L,bank=[30,42,210,2310].map(m=>({m,t:Math.min(L-1,Math.ceil(Math.log2(m))+k),total:new Uint32Array(m),good:new Uint32Array(m)}));
 let good=0;
 for(let n=0;n<N;n++){let z=n;for(let i=1;i<k;i++)z&=n>>>i;
  let ok=z===0;if(ok)good++;for(let b of bank){let r=n%b.m;b.total[r]++;if(ok)b.good[r]++;}}
 for(let b of bank){let err=0;for(let r=0;r<b.m;r++)err=Math.max(err,Math.abs(b.good[r]/b.total[r]-good/N));
  let r=Math.floor((L-k)/2),bound=2*b.m/(2**b.t*(1-b.m/N))+
   (b.t+k)/2**k*(1+2*(1+b.m/2**r)/(1-b.m/N));
  if(err>bound)throw Error("bound");checks+=b.m;
 }
}
console.log(checks); // 11479
```

## 5. Archive connections

* [Zeckendorf target selection and strong neutral repair](https://github.com/eliottcassidy2000/math/blob/f8a115678b6ae5bc4c4058bb4b8889a753d7092f/05-knowledge/results/zeckendorf_target_selection_20261113/selection/PROOF.md): an additive numeration address and a physical tournament realizability assertion are different layers.
* [Gilbreath periodic parity wheel reset](https://github.com/eliottcassidy2000/math/blob/f8a115678b6ae5bc4c4058bb4b8889a753d7092f/research/gilbreath-every-periodic-parity-tape-has-a-wheel-reset.md): actual wheel members and actual prime adjacency require different certificates. Here the wheel only conditions the initial numeral.
* [Critical Farey survival word Poisson law](https://github.com/eliottcassidy2000/math/blob/f8a115678b6ae5bc4c4058bb4b8889a753d7092f/research/collatz_critical_farey_survival_run_poisson_20261225.md): unlike its canonical cut of a fixed-count height-safe word, our prefix count is unconditioned by height; it is jointly compatible with arbitrary fixed arithmetic residues. The suffix is a precise outstanding register.
* [Fermat's five genuine untranslated Lucas prime rungs](https://github.com/eliottcassidy2000/each-problem/commit/22a3da343eccafc5e6ca2435c72236a005157cda): this addresses actual primes from the previous discussion, whereas our growing prime wheel remains a candidate filter.

Next: obtain uniform control on the late parity starts for odd M growing with L, or prove a physical counterexample to such a strengthening. No Collatz or prime-distribution conjecture is claimed.
