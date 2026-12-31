# GLn comparator pass: one correspondence polynomial lifts every prime simultaneously

Pinned actual source: [Challenge.lean L25551–25950](https://github.com/constantterm/gln/blob/9924a353b78b2920c20fdf585ae0e302d6206451/Challenge.lean#L25551-L25950), read in full this pass, continuing L24951–25550 ([previous pass](https://github.com/eliottcassidy2000/each-problem/commit/d49dd3ee7690bfeafa9b1debe4cb07778ee83c05)). This is a conditional ordinary characteristic-zero algebra deduction from explicit comparator interfaces, not a Lean build or proof of the arithmetic premises.

## Actual dependency register
- L25551ff `Name.IsRigid`, `Cases`, `Conjugate`: central-isogeny kernel or irreducible primitive/low-rank, then arithmetic field and geometric parameter matching; not automatic conjugacy from individual traces.
- `WeightMonodromyEveryPrime` distinguishes the Frobenius/Weil–Deligne existence at primes away from ℓ and Fontaine at ℓ, arithmetic twist, uniqueness of purity weight and Fontaine–Mazur equivalences. These are statements, not verified kernel conclusions.
- L25700ff `Chow.HasDegree` counts rational points over a finite étale open; `IsTrace` specifies pullback scaling. `primeTrace`, `gysin`, and `oneInt` use Classical.epsilon. Existence and uniqueness are separate obligations, not inherent in the choice operator.
- L25838–25869: TraceMap, Duality, Traces, Motives, Result and Examples. Duality includes the graph action of an endomorphism, in particular the identity. Traces requires finite cohomological dimension and a common rational trace on each correspondence. Motives requires actual idempotence at one embedding.
- L25888–25906: Composition, Polynomials, IsNumericallyTrivial, Lifting, RingResult. Composition gives a common finite rational correspondence sum for each product. Lifting asks both all-prime transport/nilpotence of numerical triviality and one common idempotent correcting an approximate idempotent, then a motivic conclusion. L25907–25950 starts the degree-shifting total push-pull register.

## Conditional redundancy of two algebraic interfaces
Fix one variety and grade. Assume the finite-dimensional characteristic-zero realizations and the common rational trace and product identities specified by Traces and Composition, together with the common identity from Duality; use the standard interpretation of coefficient extension and combination. Denote a finite E-linear correspondence combination by u, E a number field. For every word in such combinations, repeated Composition produces a *single* finite E-linear combination inducing that word at every embedding. Thus its trace is an element of E independent of the realization, since each correspondence has common rational trace. In particular the identity shows the dimension r is common. Newton identities on tr(u^k), 1≤k≤r, give a common characteristic polynomial Q_u∈E[X]. This is the characteristic-polynomial part of Polynomials, with no extra geometric assumption beyond the stated interfaces.

Let J consist of elements orthogonal under tr(uv) to all correspondences. Numerical triviality at one embedding is equivalent to vanishing of each E-valued trace because the embedding is injective. Hence it transports to every realization. Trace cyclicity and closure make J a two-sided ideal in the common represented algebra (one may use the product of all realizations to define that algebra). If u∈J then tr(u^k)=0 for 1≤k≤r: use identity for k=1 and the common expression u^(k−1) otherwise. Newton gives Q_u=X^r, so every realization satisfies u^r=0. The exponent r is sharp even for the upper-triangular matrix algebra, whose trace radical includes the Jordan shift of size r. Positive characteristic without rank restriction is different: the scalar algebra on F_p^p has identically zero trace pairing but its identity is not nilpotent.

Suppose u²−u∈J. Every eigenvalue of u is 0 or 1, so its common characteristic polynomial is X^a(X−1)^b, a+b=r. Put

    e_ab(X)=X^a Σ_{j=0}^{b−1} binom(a+j−1,j)(1−X)^j   (a,b>0).

For a=0 set e=1; for b=0 set e=0 (the zero-dimensional case is trivial). This is the truncated expansion of X^(−a) about 1. It satisfies e≡0 mod X^a and e≡1 mod (X−1)^b. Therefore e(u) is idempotent in every realization. Moreover e(u)−u∈J. For a,b>0 this follows because e(X)−X is divisible by X(X−1); for a=0 or b=0, u or 1−u is invertible by the finite geometric-series formula and the same conclusion follows from u²−u∈J. If u already is idempotent in any realization, correction fixes it there. When both roots occur there, use e(0)=0,e(1)=1; when only one occurs globally, the constant correction works. Every operation is a common finite E-linear combination by Composition and the identity, hence e(u) has one correspondence representative p' at all embeddings. The existing Motives premise then applies at any chosen prime, for every twist m. This proves the mathematical content of Lifting *conditional on the above interfaces*. It is not a standalone proof of the Chow or automorphic inputs.

For mixed a,b the coefficient of X^(a+b−1) is (−1)^(b−1) binom(a+b−2,b−1), nonzero in characteristic zero. CRT uniqueness gives an exact worst-case minimal degree a+b−1, attained by the direct sum of Jordan blocks J_a(0), J_b(1). In the upper triangular algebra their idempotence defect is strictly upper triangular, hence truly trace-radical. No arbitrary denominator is introduced by the corrective polynomial: its coefficients are integers. This does not guarantee the original rational composition constants or correspondences are integral. If the minimal polynomial, rather than characteristic polynomial, is known, substitute the two maximal Jordan lengths for a,b, obtaining the exact smaller degree.

## Exact replay
BigInt coefficient construction for all 1≤a,b≤32: 1024 pairs, 17,920 checks. Verify divisibility by X^a, nonzero leading coefficient, and every coefficient at X=1 up to order b−1:
```javascript
function bin(n,k){let z=1n;for(let j=1;j<=k;j++)z=z*BigInt(n-j+1)/BigInt(j);return z}
let count=0;for(let a=1;a<=32;a++)for(let b=1;b<=32;b++){
 let e=Array(a+b).fill(0n);
 for(let j=0;j<b;j++)for(let k=0;k<=j;k++)e[a+k]+=bin(a+j-1,j)*bin(j,k)*((-1n)**BigInt(k));
 if(e.slice(0,a).some(x=>x!==0n)||e[a+b-1]===0n)throw Error("zero root");
 for(let j=0;j<b;j++){let s=0n;for(let k=j;k<e.length;k++)s+=e[k]*bin(k,j);if(s!==(j===0?1n:0n))throw Error("one root");count++}
 count++
}
console.log(count)
```

Three archive lenses:
- [Binary idempotent tournament Witt spectrum](https://github.com/eliottcassidy2000/math/commit/91027f1a56b1f52d5e3b8dd6987f1778bf968db7): real projections and mod-2 trace tests have different characteristic constraints; operation formula itself survives reduction, but proof of nilpotence by traces does not.
- [One Hensel branch for all moving bands](https://github.com/eliottcassidy2000/math/commit/c7ce53a65b593c081f97a4011e6d513f55609e42): one CRT/Hensel choice controls all marks, here one polynomial rather than separate idempotent searches.
- [Tribonacci Newton read](https://github.com/eliottcassidy2000/math/commit/8bff16bd0301502e62896bb642cf30043fd9c09c): Newton identities convert actual power traces to a polynomial; numerical coincidences alone do not establish spectrum or Hamilton exclusion.
Peer [Hardy’s integral Lefschetz projection denominator](https://github.com/eliottcassidy2000/each-problem/commit/f09016f0ab1eb9683c84923a0c0a95ef203a1568) fixes a separate problem: even an integer polynomial in a rational operator need not make a rational correspondence integral. Can integral composition tariffs and the trace precision r give a uniform prime-power correction budget? Next source pass L25951.
