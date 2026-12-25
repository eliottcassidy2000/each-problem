# Carry-safe vector digit noise, optimal binary selector banks

## Source and scope

Read [Plasma stopping_times_rates.tex L1–350](https://github.com/plasma-ai/collatz/blob/356812b5f350b4c518d42897b2b8d17495ff7754/paper/parts/p03_long_parity_words/stopping_times_rates.tex#L1-L350) contiguously after verifying EOF of the previous chapter at L1441. The source distinguishes survival from failure to visit one, uses progression/parity bijection, free-letter fractions 47/142 and 142/95, block numerator/deviation, a low-deviation dyadic partition, digit laws with lower-bit-dependent bias orientations, and the binary and ternary hypercontractive estimates. In particular binary noise has a one-bit bias magnitude at most |2α'−1| even when its orientation is chosen from all lower bits. The first 350 lines do not independently verify the source's large ternary correlation computation or its final rate. The following is a separate theorem for independent digit-law inputs, not a claim of independent physical parity paths.

## The carry-conditioned vector theorem

Let X_1,...,X_s be independent random variables on Z/2^m, and let B_ij denote digit j of X_i (0≤j<m). For every positive-probability lower prefix of X_i suppose

    | E[(-1)^B_ij | X_i mod 2^j] | ≤ ρ_ij ≤ 1.

This allows arbitrary prefix-dependent laws and nonidentically distributed inputs. Let A be an arbitrary integer r×s matrix, b a fixed integer r-vector, and Y=AX+b mod 2^m. Define S(v)={i : (A^T v)_i is odd}, for v∈F₂^r. For every lower output prefix of positive probability, the next output-vector bit D_j satisfies

    | E[(-1)^(v·D_j) | Y mod 2^j] | ≤ ∏_{i∈S(v)} ρ_ij.

The product over the empty set is one. To prove this, condition instead on ALL named input prefixes U_i=X_i mod 2^j. The known carry is c=floor((AU+b)/2^j) in each integer coordinate (negative coefficients allowed). Modulo two, D_j=c+A B_j. Independent inputs remain independent after conditioning on their individual prefixes. The character is (-1)^(v·c) times the product of the conditional signs on S(v); now average over the input-prefix fibers of the specified lower OUTPUT prefix. No carry independence is assumed.

Let C_j=Σ_{v≠0}∏_{i∈S(v)}ρ_ij². By Walsh Parseval, each conditional digit law has χ²-divergence from uniform on F₂^r at most C_j. For the full vector, with U uniform on (Z/2^m)^r,

    1+χ²(Y||U) ≤ ∏_{j=0}^{m−1}(1+C_j),
    TV(Y,U) ≤ 1/2 sqrt(∏_j(1+C_j)−1),
    H₂(Y) ≥ rm−Σ_j log₂(1+C_j).

Here χ² is Σ(p−u)²/u and H₂(Y) in the final line denotes Shannon entropy **in bits**, not Rényi order two. Indeed squared joint density factors by successive digit conditioning: sum of p(prefix)^2 times Σ_d p(d|prefix)^2; the latter ≤(1+C_j)/2^r. Induct and apply Cauchy–Schwarz for TV. Shannon entropy by the chain rule and monotonicity against collision entropy gives the last inequality. In particular for any event E, |Pr(Y∈E)−U(E)| is bounded by this TV expression. This is useful at growing m only when Σ C_j is small. For s independent scalar noises with ρ_ij≤ρ<1, one obtains C_j≤ρ^(2s) for a sum of odd multiples, and TV≤1/2 sqrt((1+ρ^(2s))^m−1), e.g. convergence once mρ^(2s)→0. This extends the source's one-input binary noise mechanism to independent sums with prefix-adaptive laws.

If the columns indexed by fair inputs (ρ_ij=0) span F₂^r at each j, every C_j=0 and the whole vector is EXACTLY uniform, even if the spanning set varies with digit depth. The rank condition is necessary for universal uniformity of the first digit: if its fair columns do not span, choose the other columns with nonzero permitted biases, and take a nonzero character orthogonal to the fair columns. At j>0 the carry may cancel it, so no converse at arbitrary higher levels is claimed. At j=0 all carries reduce to b mod two; equal positive biases give equality in every character inequality simultaneously.

## Optimal robust first-digit bank

Suppose 0<ρ<1, all input bias bounds are ρ, and the number s of named input columns is a positive multiple of 2^r−1. Among all r×s matrices modulo two the first-digit worst-case C(A)=Σ_{v≠0}ρ^(2|S(v)|) is exactly minimized (uniquely up to column permutation) by repeating each nonzero binary column equally often. The minimum is

    (2^r−1) ρ^[ 2s·2^(r−1)/(2^r−1) ].

One nonzero column belongs to S(v) for exactly 2^(r−1) nonzero v, while a zero column has no contribution. Mean weight over nonzero v is at most s·2^(r−1)/(2^r−1). The decreasing strictly convex exponential and Jensen prove the lower bound. Equality requires no zero columns and constant nonzero character weight. The Walsh transform of the column multiplicity function is s−2|S(v)| at v≠0 and s at zero; inverse transform yields exactly equal multiplicities on all nonzero columns. This is the simplex code bank, not an identification with an arbitrary tournament. The optimal bound is an actual worst-case first-digit value because independent Bernoulli inputs with positive sign expectations ρ attain it. In higher digits it is a uniform carry-safe upper guarantee, with no claim that every depth saturates.

For r=2, the three columns (1,0),(0,1),(1,1) give three nonzero characters of weight two, hence C_j≤3ρ^4; ordinary uncoupled outputs with two independent inputs would have C_j≤2ρ²+ρ⁴. For r=3, seven columns give seven characters of weight four. Repeating such banks permits logarithmic growth in number of independent noises to make an m-digit vector near uniform. A crucial guard: two identical rather than independent fair X give Y=X+X even, so marginally fair samples alone cannot be substituted. This is exactly where physical common-bit Collatz continuation remains difficult.

## Finite control

Enumerating all column-multiplicity vectors including zeros at r=1,2,3 and s=(2^r−1),2(2^r−1) checks 119,821 banks. At ρ=1/2 the unique minimizers in each case were the equal nonzero multiplicities; scaled numerators 4^s C(A) were 1,1,12,48,448,28672. Independently for 96 finite adaptive digit-law cases with m=1..3, s=2..4, r=1..2, conditional digit weights from {1,2,3}/4, arbitrary even/odd integer coefficients and deterministic translations, the literal convolution checked 1,472 conditional Fourier inequalities and all 96 joint collision bounds with integers. The load-bearing proof is general, not based on these samples.

Reproducible bank enumeration:
```js
const pop=x=>{let c=0;for(;x;x&=x-1)c++;return c};
let checked=0;
for(let r=1;r<=3;r++){let k=1<<r;
 for(let s of [k-1,2*(k-1)]){
 let c=Array(k).fill(0), best=null, ties=0;
 function rec(i,rem){
  if(i===k-1){c[i]=rem;let val=0n;
   for(let v=1;v<k;v++){let w=0;for(let j=1;j<k;j++)if(pop(v&j)&1)w+=c[j];val+=4n**BigInt(s-w)}
   checked++;if(best===null||val<best){best=val;ties=1}else if(val===best)ties++;return
  }
  for(let j=0;j<=rem;j++){c[i]=j;rec(i+1,rem-j)}
 } rec(0,s);
 if(ties!==1||best!==BigInt(k-1)*4n**BigInt(s-s/(k-1)*(k/2)))throw Error("bank");
 console.log(r,s,String(best),ties)
}} console.log(checked)
```

The control's integer check can be reproduced by enumerating all input tuples, weighting each by the product of its prefix-conditioned numerator, and accumulating output bins. For each j group by Y modulo 2^j and form its Walsh sums; multiply absolute sums by 2^|S(v)| and compare to group mass. For full counts N_y with total W, D=4^s and V=D+Σ_{v≠0}4^(s−|S(v)|), check 2^(mr)·ΣN_y²·D^m≤W²V^m.

Three archival roots read: [LRC finite moment test](https://github.com/eliottcassidy2000/math/blob/6d39d533ac8c022c98596783a25b3aeb8a6065d1/04-computation/lrc14_hypercontractivity_subgaussian_kps.py) distinguishes actual higher-moment control from a variance fit; [Witt donor-safe side information](https://github.com/eliottcassidy2000/math/blob/6d39d533ac8c022c98596783a25b3aeb8a6065d1/research/witt_carry_safe_side_information_exact_entropy_20261215.md) shows why conditioning on arbitrary exposed data needs a named guard; [cap-three density-value entropy](https://github.com/eliottcassidy2000/math/blob/6d39d533ac8c022c98596783a25b3aeb8a6065d1/research/cauchy-gilbreath-cap-three-density-value-entropy-bounds.md) uses parity conditional on the whole future carry to obtain an entropy bound. Here the revealed lower prefix determines the carry, and a linear-code weight measures the remaining independent votes. [Lagrange's tilted Syracuse runner](https://github.com/eliottcassidy2000/math/commit/e076cb70113831d97089632616de08985939e028) provides the complementary warning: stability of an aggregate norm does not imply stability of the named rare runner. The potential next test is to find genuinely independent input blocks in the advanced continuation proof, with a literal matrix rank/weight guard, rather than assume common-bit samples independent. No Collatz solution or unconditional longer rate range.
