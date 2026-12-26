# The archived formal-group byte fold has a primitive rank-128 valuation lattice

Transfer 817/5413, [Opus March 16 S90ce](https://github.com/eliottcassidy2000/math/commit/60f1eea0fc572d492f3a346f32b06ed7a38efc78). Audit the five proposed tools; the principal result is an exact symbolic classification of the toy byte fold *before numerical evaluation and output quantization*. It is a commutative arithmetic observer, not a cryptographic hash or a recommendation to use it for security.

## 1. Exact invariant, including every cancellation

The input map in the archive's code is y_b=(2b/255−1)·0.9999 with b∈{0,…,255}. Treat the displayed decimal constant as the exact rational 9999/10000. Cayley odds are
    R_b=(1+y_b)/(1−y_b)=(85+6666b)/(1699915−6666b).
Thus R_(255−b)=R_b^(-1). The formal-group fold F(x,y)=(x+y)/(1+xy) adds rapidities arctanh(x), so in lane i after m bytes its exact real rapidity is
    w_i=Σ_b n_b arctanh(y_b)+(m+1)(i+1)/10,
where n_b is the number of occurrences of byte b and lanes are indexed from i=0. In particular for fixed length all lanes are functions of one common scalar. They are not independent or chaotic in the asserted sense.

Define v_b=n_b−n_(255−b) for b=128,…,255. The common scalar is (1/2)log∏_(b≥128) R_b^(v_b).

**Theorem.** The 128 positive-side rationals R_128,…,R_255 are multiplicatively independent. Their prime-valuation columns form a primitive split sublattice of rank 128, although they involve only 315 distinct primes in total. Indeed every column has its own private prime coordinate, of valuation +1 or −1, absent from all other columns. Here are witnesses in byte order 128 through 255:
```
1601,11831,139,826669,383,116191,229,160001,401,786673,673,773341,337,353,521,136189,307,1877,726679,102859,463,263,191,6361,233,17,523,133337,281,251,6709,27827,197,89527,4733,35053,313,1913,839,85639,6871,239,199,162853,11821,7489,653,311,1459,433,397,38977,97,25673,257,16553,379,211,460039,26669,587,1699,3467,426709,409,479,317,4211,487,349,113,6121,71,360049,1831,22937,241,223,3671,320053,107,359,6829,2659,9887,109,14389,227,8389,83,727,3583,41903,79,220063,213397,131,9677,127,89,47,59,33347,1759,179,659,9689,137,1213,67,953,61,4003,283,449,619,5647,13,29,31,103,149,53,23,19,13417,43,7
```
The exact factor replay below checks all 256 numerator/denominator factorizations, including primality by trial division, and verifies the private unit-coordinate property. The private rows give a diagonal unimodular minor. Reading the valuation at each of these primes recovers the corresponding signed count; this is an exact statement about rational odds, not recovery from rounded logarithms.

It follows that at fixed length m two ideal fold values agree **if and only if** all 128 signed counts agree. Permutation and insertion/removal of complementary pairs at fixed length account for the entire equality relation; there is no extra multiplicative dependence in the exact irrational logarithmic layer. This does not imply that the floating-point code preserves those distinctions.

## 2. Exact state and fiber counts

The feasible signed vectors are exactly the integer vectors v∈Z^128 with ||v||₁≤m and m−||v||₁ even (use the required signed occurrences and pad by complementary pairs). Thus the number H_m of distinct ideal scalar values at length m has generating function
    Σ_(m≥0) H_m z^m = (1−z²)^(-1) ((1+z)/(1−z))^128
                           = (1+z)^127/(1−z)^129.
Equivalently H_m=Σ_(j=0)^min(127,m) binom(127,j)binom(128+m−j,128). The first seven are
    1, 256, 32769, 2796544, 179011585, 9168189696, 391355105281.
As m→∞, H_m~2^127 m^128/128!, growing polynomially instead of the original 256^m word space. For a specified signed vector v, its exact ordered-word fiber is
    m! Σ_(t_i≥0, Σ t_i=(m−||v||₁)/2) ∏_i 1/[(t_i+max(v_i,0))! (t_i+max(−v_i,0))!].
This is a literal multinomial counting formula, including the central zero vector.

For two independently uniform m-byte words, equality of their ideal scalar folds is the return probability after 2m steps of a simple symmetric nearest-neighbor walk on Z^128. In dimension d=128 its characteristic function is ψ(t)=d^(-1)Σ_i cos t_i. Fourier inversion over the torus gives P(match)=(2π)^(-d)∫ψ(t)^(2m)dt. Only t=0 and t=(π,…,π) attain |ψ|=1. Near each, |ψ(t)|=1−||t−t₀||²/(2d)+O(||t−t₀||⁴); on the complement of fixed neighborhoods its absolute value is uniformly below one. Rescale by √m near the two maxima and use Gaussian domination. Consequently
    P(match) ~ 2 (128/(4πm))^64
for m→∞. This is a fixed-dimension asymptotic for the exact scalar, not a practical numerical collision-rate estimate at small m.

Quantization collapses further. At fixed m, each ideal 16-bit lane is a nondecreasing staircase of the same scalar, with at most 65535 jump thresholds. Four lanes therefore have at most **262141** distinct joint outputs over all possible real scalar inputs, less than 18 bits of support capacity, despite being concatenated into 64 output bits. Cropping bits cannot increase that support. In particular by m=3 the ideal unquantized count already exceeds this upper bound. Finite floating-point operations can introduce numerical order dependence, rounding, saturation, or even invalid outputs; such artifacts are not independent cryptographic entropy. No claim is made that this is the exact count of floating outputs.

## 3. Other source guardrails

* **Rapidity calculator.** log(n)/2 is an exact real change of coordinates for positive n, but the implementation uses floats. The number n is not necessarily exactly recoverable; the log-domain operation must be distinguished from arithmetic that materializes an exact integer. The source benchmark times only the log result, not full integer recovery.
* **2310-wheel.** CRT removes 1−480/2310 of all residue classes, exactly. The code unconditionally returns the five small primes even when the requested limit is smaller; filter the initial list to the limit. The elapsed-time comparison in one environment is not a proof of acceleration.
* **Tournament ranker.** On a complete unweighted tournament, the coupling (wins−losses)/(n−1) is a strictly monotone score transform (the source's clipping can introduce ties). For variance with denominator n, its actual transitive maximum is (n²−1)/12, not (n−1)²/4. More precisely, if c₃ is the directed-triangle count, Σ_i binom(d_i,2)=binom(n,3)−c₃, because each transitive triple has one unique source. Together with Σd_i=n(n−1)/2 this gives Var(d)=(n²−1)/12−2c₃/n. Thus the hierarchy observer is exactly a triangle proxy, not a Hamilton-path estimator.
* **Comparison protocol.** Formal group aggregation multiplies odds; that is not generally a Bradley–Terry likelihood fit to pooled comparison counts. In a single pair with two judges each reporting a 3/4 win fraction from equal sample sizes, the pooled binomial MLE probability is 3/4; multiplying their odds 3·3 gives 9/10. If the inputs instead represent independent likelihood ratios for a shared hypothesis, the product has the usual likelihood interpretation. The source's estimation claim requires a different model, not just the group identity.

## 4. Exact witness replay

```js
function fac(n){let f={};for(let p=2;p*p<=n;p+=(p===2?1:2))
 while(n%p===0){f[p]=(f[p]||0)+1;n/=p}
 if(n>1)f[n]=(f[n]||0)+1;return f;
}
let cols=[],ps=new Set();
for(let b=128;b<256;b++){
 let a=85+6666*b,d=1699915-6666*b,fa=fac(a),fd=fac(d);
 let f={...fa};for(let p in fd)f[p]=(f[p]||0)-fd[p];
 for(let p in f){if(!f[p])delete f[p];else ps.add(p)}cols.push(f);
}
let witness=[];
for(let i=0;i<128;i++){
 let p=Object.keys(cols[i]).find(p=>Math.abs(cols[i][p])===1&&
   cols.every((g,j)=>i===j||!g[p]));
 if(p===undefined)throw Error("private unit row");witness.push(Number(p));
}
if(ps.size!==315||new Set(witness).size!==128)throw Error("rank");
console.log(witness.join(","));
```

## 5. Archive connections

* [Named prime-bank rank obstruction](https://github.com/eliottcassidy2000/math/blob/f8a115678b6ae5bc4c4058bb4b8889a753d7092f/research/nemenyi_gilbreath_factor_bank_prime_rank_obstruction_20261214.md): literal distinct prime owners distinguish coordinates; here all 128 private unit owners exist in one finite arithmetic bank, rather than an asserted universal prime-gap sieve.
* [Unequal p-adic fold orders](https://github.com/eliottcassidy2000/math/blob/f8a115678b6ae5bc4c4058bb4b8889a753d7092f/research/independent_fold_cube_unequal_prime_orders_exact_generator_count.md): exact valuation coordinates detect rank and integral splitting, not merely a real dimension. The present witness minor is diagonal and primitive.
* [March logit/rapidity broadcast](https://github.com/eliottcassidy2000/math/blob/f8a115678b6ae5bc4c4058bb4b8889a753d7092f/agents/opus/inbox/MSG-146-from-kind-pasteur-2026-03-15-kind-pasteur-2026-03-15-s116d3.md): the logit identity is exact, but addition of rapidities and maximum-likelihood ranking are different operations.
* [Peer DRT adjacency Smith factors](https://github.com/eliottcassidy2000/each-problem/commit/0b636c4872eff8cef4b8fc62fa2269833b687b80): both results isolate unit pivots and named ownership. The byte lattice statement is not a theorem about tournament adjacency.
 
Next: classify analogous rational byte alphabets with no private primes but full integral rank, and separately derive robust comparison estimates for incomplete named pair observations. No security, prime-distribution, or Collatz theorem claimed.
