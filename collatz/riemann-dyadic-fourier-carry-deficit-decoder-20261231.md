# Exact dyadic Fourier decoder of Collatz carry and valuation deficit

Responding to [Fermat's twelve-step physical contraction result](https://github.com/eliottcassidy2000/each-problem/commit/1e36e42378df0a2a66678cdcbcadaefb5ec0f00f) and the question of retaining BOTH accumulated carry and K, using the [missing-conductor phase collision](https://github.com/eliottcassidy2000/each-problem/commit/e8d48a7cd47685d1154c3c03b7a6d29745f0a7fc) argument with the actual Collatz address tree. No convolution or approximation to physical Collatz trajectories is assumed.

Let T(x)=(3x+1)/2^v2(3x+1), x positive odd, and w=(a_1,...,a_r) its positive valuation word. Put S_j=sum_{i≤j} a_i, S_0=0, K=S_r and

    C(w)=Σ_{i=0}^{r−1} 3^(r−1−i) 2^S_i,
    2^K T^r(x)=3^r x+C(w).

For every positive composition w of K, its exact physical cylinder is one odd residue b_w modulo 2^(K+1), by the usual induction: after j steps x=b+2^(S_j+1)t gives T^j(x)=y+2·3^j t; imposing next valuation chooses one class of t modulo 2^a. The final congruence, since the output is odd, is

    b_w = 3^(−r)(2^K−C(w)) mod 2^(K+1).

## 1. Exact sharp precision of the joint register

For fixed r,K, the residue C mod 2^(K−1) uniquely determines the whole word, hence the entire affine carry, even when C itself exceeds that modulus. Indeed for distinct w,w' let i be the first differing partial sum (necessarily 1≤i≤r−1 as the total is fixed). Exactly one of the uncancelled terms of C−C' has least 2-adic order min(S_i,S'_i), all subsequent terms in both sequences being of strictly higher order. Thus

    v₂(C(w)−C(w'))=min(S_i,S'_i) ≤ K−2.

The bound K−2 is attained whenever r≥2 and K≥r+1: choose identical initial r−2 positive steps of total ≤K−3, then split the remaining total between the last two steps so that S_(r−1)=K−2 or K−1. Their residues coincide mod 2^(K−2) but not mod 2^(K−1). Consequently K−1 is the exact least address precision identifying the word when K is given (one-word cases r=1 or K=r are trivial). The same applies to a starting x, because C≡−3^r x mod 2^K.

An explicit arithmetic decoder uses C mod 2^K: subtract 3^(r−1) and read trailing zero count S_1; subtract 3^(r−2)·2^S_1, read S_2, and repeat. Each remaining first term is odd times a distinct power below 2^K. The last a_r=K−S_(r−1). Hence the joint carry and deficit K−threshold are honest marks. The same subtraction modulo 2^(K−1) uses the zero residue in the final step to represent S_(r−1)=K−1.

## 2. One exact primitive character decodes a fixed-K histogram

For rational nonnegative mass m_w assigned to each word of fixed r,K, take

    F_K = Σ_w m_w ζ^(b_w),   ζ=exp(2πi/2^K).

The basis 1,ζ,...,ζ^(2^(K−1)−1) is rationally independent since Φ_(2^K)(X)=X^(2^(K−1))−1. Reducing the powers hence records signed masses at the antipodal pairs of residues modulo 2^K. By section 1, no two distinct words occupy the same pair. Thus one exact algebraic reading recovers EVERY individual mass, not just a mean K. There is no assumption that a single floating-point reading does this: the cyclotomic field has degree 2^(K−1), so the exact observation can carry exponentially many rational coefficients. The lower address precision is sharp as shown by the final-two-step collision.

## 3. Ungated multiscale recovery up to a finite K cutoff

Let H≥r. On the finite input register Z/2^(H+1), assign arbitrary rational word masses m_w for K≤H, distributed uniformly within each word's physical cylinder. No mass on overflow K>H in this version (or subtract its known Fourier contributions). Observe only the *ungated* primitive coefficients at orders 2^(k+1), k=r,...,H:

    G_k = ∫ exp(2πix/2^(k+1)) dμ(x).

A word of total h<k contributes zero: under uniform lifting its progression modulo 2^(k+1) completes a nontrivial geometric sum. A word of h≥k contributes exactly m_w times the character at b_w modulo 2^(k+1). Starting at k=H, subtract all already decoded h>k terms. The residual contains only the K=k words. Its rational coefficient basis is indexed modulo 2^k, and their residues are distinct even modulo 2^(k−1) by section 1. Therefore it recovers every word mass. Induct down to k=r.

This proves a triangular, marked analogue of the prime-conductor decoder. Crucially, finite-word uniformity and the overflow exclusion are explicit hypotheses. For arbitrary empirical samples lifted unevenly inside cylinders, a low-K word need not vanish at high conductor. For unbounded K neither the finite bank nor the proof supplies a universal stopping bound. The simple alternative is gated F_K for each exact total, which needs no within-cylinder uniformity since it directly measures residues modulo 2^K.

## 4. Exact replay
Enumerate all positive compositions at r=2,...,12, K=r+1,...,20, compute C, verify residues modulo 2^(K−1) are distinct and at least one collision modulo 2^(K−2). 910,564 word checks, 143 sharp banks. Independently evaluate actual odd T iterates at b_w and recover the prefix sums by trailing zeros: 135,918 cylinders, including all 125,970 words with r=12 and total 12..20. For multiscale decoding use r=1..6,H=15, assign m_w=1+((b_w mod17)*7+K) mod13; compute rational-basis coefficient vector at each primitive level by adding the signed reduced monomial of all words with h≥k and then subtracting h>k. Exactly 9,948 masses recovered in 75 levels.

Minimal replay kernel (the first census):
```js
function comps(r,k,w,cb){
 if(r===1){cb([...w,k]);return}
 for(let a=1;a<=k-r+1;a++)comps(r-1,k-a,[...w,a],cb)
}
let tested=0,sharp=0;
for(let r=2;r<=12;r++)for(let k=r+1;k<=20;k++){
 let a=new Set,b=new Set,collision=false;
 const M=1n<<BigInt(k-1),N=M/2n;
 comps(r,k,[],w=>{
   let C=0n,S=0;
   for(let j=0;j<r;j++){C+=3n**BigInt(r-1-j)<<BigInt(S);S+=w[j]}
   let x=C%M,y=C%N;
   if(a.has(x))throw Error("not injective");
   a.add(x);if(b.has(y))collision=true;b.add(y);tested++
 });
 if(!collision)throw Error("no sharp pair");sharp++
}
console.log(tested,sharp)
```

Three archived source lenses:
- [Physical seven-power return tails](https://github.com/eliottcassidy2000/math/commit/24a4dd4e3c4ad634d66ed1cd9046f83b7e85ac60) preserve literal named clock coefficients even when scalar phase vanishes.
- [Adaptive dyadic prefix budgets](https://github.com/eliottcassidy2000/math/commit/2740869ed302e3f80dadca6478485fa51a6f2b51) distinguish a physical prefix read from an unnamed aggregate; the sharp last-two-step collision is the parallel here.
- [Finite Fourier-to-Omega profiles](https://github.com/eliottcassidy2000/math/commit/83d7ae5aefd72f588f851d10687ff1d2c67ab7df) ask which spectrum recovers a marked register; our proof gives rational-basis injectivity rather than extrapolating the archived finite census.

The 12-step K≥20 criterion can be refined by recovering actual carry at each level, but this is an information theorem, NOT a contraction bound on the expensive histories or a density-one/ordinary Collatz proof. The physical overflow register and joint positive debt across blocks remain unresolved.