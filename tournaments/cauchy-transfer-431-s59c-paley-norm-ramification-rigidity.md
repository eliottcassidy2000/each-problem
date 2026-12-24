# S59c transfer: exact cyclotomic valuation bound, Paley is the unique maximal branch

Historical source https://github.com/eliottcassidy2000/math/commit/8b73fd950c1442dc91cfdda4413718d46d084087 (Morgan–Voyce/Fibonacci spectrum). The classical interval coefficient identity was already proved by the integer min-matrix model in https://github.com/eliottcassidy2000/each-problem/commit/de28ba290849bbd69159f235876d6d1f87ca78eb. Here we derive a different exact arithmetic norm invariant for every skew connection set, with a sharp uniqueness theorem.

Let p=2d+1≥5 be prime, S a skew set, λ_a=Σ_{s∈S}ζ^(as), Q_a=|λ_a|² (one member of each conjugate pair). Define σ(i)=1 on S, −1 on −S and σ(0)=0. Define the integer norm
    N(S)=∏_{a=1}^d (4Q_a−1).
Then the exact valuation
    v_p N(S) = min { odd k≥1 : Σ_{i=1}^d σ(i)i^k ≠ 0 mod p }
is at most d. Equality holds iff p≡3 mod4 and S is the quadratic-residue set or its converse. In particular every non-Paley skew set at p≡3 mod4 has valuation at most d−2. At primes p≡1 mod4 valuation ≤d−1. This is an intrinsic norm test for the flat Paley branch, not a statement about the H maximizer.

Proof. In Q(ζ), put θ=Σ_{s≠0}σ(s)ζ^s=2λ_1+1. Since λ_1+conjugate(λ_1)=−1, we have θbar=−θ and 4Q_1−1=−θ². Thus N(S)=Norm_{Q(ζ)/Q}(θ) and is a nonzero integer (θ≠0 by the prime minimal-polynomial argument). At the fully ramified p-adic prime, π=ζ−1 is a uniformizer and v_p Norm(θ)=v_π θ. The coefficient of x^j in f(1+x), f(z)=Σσ(s)z^s, is Σσ(s)binom(s,j). Modulo p this triangular binomial basis has the same first nonzero index as the ordinary moments Σσ(s)s^k, because j! is invertible for j<p. All even moments vanish by oddness, and the odd ones are twice the indicated half-sum. At least one moment below p−1 is nonzero: interpolate the nonzero odd function σ by a unique polynomial g of degree≤p−1; power-sum orthogonality detects the highest coefficient, as below. Because coefficients divisible by p have valuation at least p−1, the first nonzero index below p−1 is exactly v_π θ, not merely a bound.

For the degree bound, interpolate σ over F_p as its unique polynomial g of degree ≤p−1. Oddness gives g odd, so its degree D is odd and at most p−2. From Σ_s s^j =0 for j=1..p−2 and −1 for j positive divisible by p−1, the first nonzero moment is k=p−1−D. Since σ(s)^2=1 on F_p*, g^2−1 is divisible by X^(p−1)−1. If D<d that degree is too small and g²−1 cannot be identically zero because g(0)=0. Thus D≥d and k≤d. If k=d then D=d and constant terms force g²−1=X^(p−1)−1, so g=±X^d; oddness forces d odd. Euler's criterion identifies exactly ±Legendre. Conversely ±Legendre has degree d and achieves equality.

This exact p-adic result supplements the residue of the Fibonacci-like norm prod(1+Q): each Q conjugate reduces at π to d², so its real characteristic polynomial is (t−d²)^d mod p. Therefore ∏(1+Q)≡(5/p) mod p when p≠5, and 0 mod5. For the interval the product is F_p, recovering the classical Fibonacci prime congruence. More generally every integral polynomial f satisfies ∏f(Q_a)≡f(d²)^d mod p. The quadratic norm 4Q−1 retains higher-order odd-moment information that the ordinary residue loses.

Exact enumeration of valuation histograms for the skew sets at p=5,7,11,13,17,19,23,29:
5: {1:4}; 7:{1:6,3:2}; 11:{1:30,5:2}; 13:{1:60,3:4}; 17:{1:240,3:16}; 19:{1:486,3:24,9:2}; 23:{1:1958,3:88,11:2}; 29:{1:15820,3:560,7:4}.
```javascript
for(let p of [5,7,11,13,17,19,23,29]){let d=(p-1)/2,P=Array.from({length:d},(_,j)=>Array.from({length:d},(_,i)=>{let z=1;for(let k=0;k<2*j+1;k++)z=z*(i+1)%p;return z})),hist={};for(let m=0;m<1<<d;m++){for(let j=0;j<d;j++){let s=0;for(let i=0;i<d;i++)s+=P[j][i]*(m>>i&1?-1:1);if(s%p){let k=2*j+1;hist[k]=(hist[k]||0)+1;break}}}console.log(p,hist)}
```

Three archive lenses: Morgan-Voyce/Fibonacci product, the prime spectral rigidity of S56b, and the root-normalized odd-character Walsh representation from S58. The distinction between unit-norm and maximal ramification provides a structural analogue to the local Euler/Legendre gates from the user's arithmetic tensor program, but no implication to undisclosed absolute-shtuka or Collatz proof is asserted.
