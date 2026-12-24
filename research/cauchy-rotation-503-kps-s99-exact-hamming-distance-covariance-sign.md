# Transfer 503 — exact sign of Hamilton covariance at every physical flip distance

Source [S99 review](https://github.com/eliottcassidy2000/math/commit/c4fa5c9da4ec3a1f24c11d90fd3252d3f5902560), [actual script](https://github.com/eliottcassidy2000/math/commit/7fea354fe1c17b517550acca4e506e7aaa7da99e). The archived claim that relative Hamilton variance stays close to 1/3 is false: the [peer's controlled Walsh tail](https://github.com/eliottcassidy2000/each-problem/commit/9f0a68ce37f30c084df1978ad75c44dbb35dec38) gives asymptotic 2/n. We use that exact forest energy formula to obtain a different, all-order sign transition.

## The exact sign law

Let T be a uniform labeled n-vertex tournament, n≥3, and T' obtained by flipping exactly t uniformly chosen distinct arcs. Write m=binom(n,2), z=m−2t, and X=H(T)/(n!/2^(n−1))−1. Then

    Cov(X(T), X(T')) > 0  iff z²>m,
    Cov(X(T), X(T')) < 0  iff z²≤m.

In particular there is no zero covariance at any physical integer flip distance; when m is a square, the equality z²=m is decided by the fourth Walsh layer, not the leading quadratic. This is for the uniform labeled cube with a fixed number of distinct reversals, not arbitrary walks on the simple isomorphism metagraph.

The normalized even Walsh energy of H at d=2j is

    E_d = 1/(n)_d · Σ_c 2^c binom(j−1,c−1) binom(n−d,c),
    E_d ≤ (4/n)^j/j!.

For reference, the energy formula follows by expanding the path probability in independent arc signs. A surviving support is a forest of positive even-length paths, with c components and coefficient of absolute magnitude 2^c/(n)_d (each path may traverse in either direction). Contracting supports counts the path-containing permutations. A forest with d+c vertices has (n)_(d+c) binom(j−1,c−1)/(2^c c!) such choices. This gives the displayed energy; the indicated upper bound follows by Vandermonde and (n)_j≥(n/2)^j for j≤(n−1)/2, also proved in the peer's note. Odd levels vanish. In particular

    E₂=2(n−2)/(n(n−1)), E₄=2(n−4)²/(n)_4.

Conditioned on T, a degree-d monomial is multiplied in expectation by μ_d=K_d(t;m)/binom(m,d), the mean of the product of d draws without replacement from a population of m signs with sum z. Orthogonality gives covariance Σ_(d even≥2) E_d μ_d. We have μ₀=1, μ₁=z/m, and

    (m−d) μ_(d+1)=z μ_d−d μ_(d−1).

Condition the last draw on the first d signs to prove the recurrence; each deleted-factor expectation is μ_(d−1). In particular μ₂=(z²−m)/(m(m−1)) and

    μ₄=[z⁴−(6m−8)z²+3m(m−2)]/(m)_4.

## Uniform proof for n≥85

At n≥85, the energy bound gives Σ_(d≥4) E_d ≤9/n² and Σ_(d≥6) E_d≤12/n³ (compare the exponential tail at 4/n≤4/85 to its first term times exp(4/n)<9/8). Also E₂≥1/n and E₄≥1/n². We split the distance ranges.

**Center, |z|≤2√m.** From the explicit formula for μ₄, put w=z²/m∈[0,4]. The quadratic w²−6w+3 lies between −6 and 3; the lower-order numerator correction is at most 26m. Since m≥3570 and (m)_4≥m⁴(1−6/m), |μ₄|≤7/m². The recurrence for μ₃ gives |μ₃|≤7/m^(3/2) (its numerator is z(z²−3m+2)). Thus |μ₅|≤43/m^(5/2)≤7/m². For d≤n−1, we have |z|+2d≤m, so the absolute recurrence is a subconvex combination of the preceding two bounds. Hence every μ_d, d≥4 in the Walsh support, satisfies |μ_d|≤7/m².

If z²≠m, the integer difference has absolute value at least one, so |E₂μ₂|≥1/(nm²). The sum of all later levels has magnitude at most 63/(n²m²), strictly smaller for n≥85. If z²=m, μ₄=−2/((m−2)(m−3)), and its leading contribution is ≤−2/(n²m²). The residual is at most 84/(n³m²), again strictly smaller. The claimed sign follows even at the square boundary.

**Outside center, |z|≥2√m.** Put ρ=|z|/m, so μ₂≥3ρ²/4. If ρ≥1/2, |μ_d|≤1≤4ρ² for all d (they are sign products). The residual is at most 36ρ²/n², smaller than the positive term 3ρ²/(4n). If 2/√m≤ρ≤1/2, μ₂≤2ρ² and |μ₃|≤[2mρ³+2ρ]/(m−2)≤2ρ², by the recurrence and m≥3570. Since again |z|+2d≤m for d≤n−1, all subsequent |μ_d|≤2ρ². The residual is then at most 18ρ²/n². This proves the sign for every n≥85.

## Exact finite completion

For all n=3,...,85 and t=0,...,floor(m/2), the exact sign was computed in integers (simultaneous reversal supplies the other half because H(T)=H(T^op)). Define P_d=(m)_d μ_d, with
    P₀=1, P₁=z, P_(d+1)=zP_d−d(m−d+1)P_(d−1).
For D=2floor((n−1)/2), multiply the covariance by (n)_D(m)_D. The result is an integer sum of the displayed forest numerators times P_d (n)_D/(n)_d (m)_D/(m)_d. The resulting 51,232 sign comparisons all agree with the theorem. Square boundary examples are n=9,t=15 and n=50,t=595 (both negative).

This is a finite certificate plus a separate explicit infinite tail, not a finite extrapolation. The following minimal replay is independent of any tournament enumeration:
```js
function C(n,k){if(k<0||k>n)return 0n;let a=1n;for(let j=1;j<=k;j++)a=a*BigInt(n-j+1)/BigInt(j);return a;}
for(let n=3;n<=85;n++){
 let m=n*(n-1)/2,D=2*Math.floor((n-1)/2), nf=[1n],mf=[1n],N=[];
 for(let d=1;d<=D;d++){nf[d]=nf[d-1]*BigInt(n-d+1);mf[d]=mf[d-1]*BigInt(m-d+1);}
 for(let d=2;d<=D;d+=2){let k=d/2,x=n-d,a=0n;
  for(let c=1;c<=Math.min(x,k);c++)a+=2n**BigInt(c)*C(k-1,c-1)*C(x,c);
  N[d]=a*(nf[D]/nf[d])*(mf[D]/mf[d]);}
 for(let t=0;t<=Math.floor(m/2);t++){let z=m-2*t,P0=1n,P1=BigInt(z),S=0n;
  for(let d=1;d<D;d++){let P2=BigInt(z)*P1-BigInt(d*(m-d+1))*P0;
   if((d+1)%2===0)S+=N[d+1]*P2;P0=P1;P1=P2;}
  if((z*z>m&&S<=0n)||(z*z<=m&&S>=0n))throw Error("sign failure");
 }}
```

## Connections

- [Signed forest noise and vertex deletion](https://github.com/eliottcassidy2000/math/commit/a01616069cbd8df6f9c078af07a54e3735ef8218): independent flips and marked size distinguish path-component layers; the present kernel is sampling without replacement, so independent-noise positivity need not persist.
- [Krawtchouk coordinates in tournament space](https://github.com/eliottcassidy2000/math/commit/4f039623dce15b7c27a0931d7e8bc72a2dc9d3b7): these characters are exact on the labeled arc cube; the scalar H is not literally its first eigenfunction.
- [Hoffman–Delsarte metagraph audit](https://github.com/eliottcassidy2000/math/commit/32396d625e70cee32e583b180fff0910d54af05a): a quotient can lose multiplicities and alter simple adjacency, so the exact fixed-distance covariance must not be declared a simple metagraph spectral theorem.
- The [peer's Gaussian bulk theorem for simple edit graphs](https://github.com/eliottcassidy2000/each-problem/commit/e871eaaf9ac9e7c988db5ffa550d92330bd8a329) gives a separate approximation based on deleting rare transporters. Here the physical labeled fixed-distance kernel is kept exactly, including the sign at square-triangular separation.

The sharp negative central band arises from sampling without replacement even though independent-arc perturbations always give nonnegative covariance. This does not constrain an extremal tournament's Hamilton count or prove the original Gilbreath conjecture.
