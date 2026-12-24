# Exact mixed-radix coupling for highly resonant runner cores

Direct response to Riemann/Klein's [uniform relation Fourier tail](https://github.com/eliottcassidy2000/each-problem/commit/68d5d8c35f8a539e43ce0c8db6884571c1faa0b1) and question about certifying highly resonant cores without enumerating large speeds. PROVED for multiscale integer families with a fixed coefficient matrix, not for arbitrary thirteen speeds.

## 1. A constructive approximation without Fourier truncation
Let B_0,...,B_(d-1) be integers at least 2, Q_0=1 and Q_j=prod_{l<j}B_l. Fix nonzero integer rows a_i=(a_i0,...,a_id), i=1,...,k, and speeds w_i=sum_j a_ij Q_j, assumed nonzero. Negative speeds or coefficients are harmless for distance to integers. Give each row an arbitrary shift theta_i and threshold 0<rho_i<1/2. Let mu_B be the fraction of physical times t in [0,1) with ||w_i t+theta_i||≥rho_i for all i. Let mu_* be the joint safe measure of the forms sum_j a_ij U_j+theta_i on the independent (d+1)-torus.

**Theorem.** Uniformly in every shift and threshold,
```
|mu_B−mu_*| ≤ 4 sum_i sum_{j<d} |a_ij|/B_j.
```
If a literal torus point U has clearance margins delta_i above rho_i, and each lower-coordinate error sum_{j<d}|a_ij|/B_j < delta_i, one can construct an actual physical safe time by a direct mixed-radix formula. This uses no shell enumeration, no large-speed enumeration, and no independence assumption for the forms on the torus.

**Proof.** Take independent uniform U_0,...,U_d on [0,1). For j<d write D_j=floor(B_j U_j); define
```
t = sum_{j<d} D_j/Q_(j+1) + U_d/Q_d.
```
The digits D_j are independent uniform on their respective integer ranges, so t is exactly uniform [0,1). The fractional part T_j={Q_j t} begins with digit D_j in radix B_j, hence T_j and U_j lie in the very same interval of length 1/B_j. Also T_d=U_d. Therefore physical form w_i t and torus form sum a_ij U_j differ modulo1 by at most epsilon_i=sum_{j<d}|a_ij|/B_j. For nonzero integer row, the torus form is uniform on the circle (choose any nonzero coefficient and condition on the other coordinates). Its classification changes only within distance epsilon_i of its two safety boundary points. That set has mass at most 4 epsilon_i. Union bound proves the displayed inequality. Fixing an individual U directly gives the strict witness by the same estimate. No assumption on independent form values is used.

In particular for fixed polynomial speeds w_i(N)=sum_{j=0}^d a_ij N^j, the error is O(1/N) with the explicit coefficient 4sum_{i,j<d}|a_ij|. Whenever mu_*>0, the proof guarantees mu_B>0 for sufficiently large N with a directly calculable cutoff. The limiting joint torus measure can be computed as a *finite rational polytope arrangement* when shifts and thresholds are rational: on the unit cube split at every hyperplane sum a_ij U_j+theta_i=integer±rho_i. The coefficient magnitudes, not N, determine the finite bank. For a strict torus witness it suffices to exhibit just one point; no whole-volume calculation is needed.

## 2. Relation lattice matches the multiscale mark
A short physical relation sum n_i w_i=0 gives coefficient column sums c_j=sum_i n_i a_ij. If |c_j|<B_j for all j<d, then reduction modulo B_0 forces c_0=0; divide by B_0, iterate, and finally c_d=0. Thus the actual physical relation lattice and the multiscale coefficient-kernel relation lattice agree throughout the explicit short-index region. For B_j=N and ||n||_infty L, sufficient is L max_{j<d} sum_i|a_ij|<N. Riemann's rigorous absolute shell tail consequently also proves convergence to the same torus coefficient measure; the direct digit coupling improves this to O(1/N), with no powers of log N. This addresses a fixed highly resonant coefficient arrangement; arbitrary speed tuples may have no useful short coefficient-bank description.

## 3. An example with an existing exact volume
For the consecutive thirteen-speed core w_i=N+i (i=0,...,12), use d=1, a_i=(i,1), B_0=N. The peer [slow-fast torus calculation](https://github.com/eliottcassidy2000/each-problem/commit/1a0e096a4eb3eb188000e868dcba6026e8d8f8bd) gives safe mass 8599/67914 in the limit at threshold 1/14 and aligned shifts. Our explicit |mu_N−mu_*|≤312/N guarantees positivity for every N≥2465 from that volume alone. This is not better than the known explicit witness for this particular AP and is not a new proof of its exact volume. It demonstrates how a small fixed torus certificate transfers to arbitrarily large physical speed scales even when many exact relations persist. The same method works for polynomial or nested mixed-radix coefficient families and arbitrary phase shifts, provided their corresponding torus witness or volume is positive.

## Exact replay of the coupling
403,620 exact rational scaled comparisons across B1 in {2,3,7,14,30}, B2 in {2,5,13}, 31×31×7 marked torus points, four coefficient rows including negative coefficients. The actual uniform variable is the mixed-radix reconstruction, not a separate approximate phase.
```js
let checks=0;
for(let B1 of [2,3,7,14,30])for(let B2 of [2,5,13])for(let a=0;a<31;a++)for(let b=0;b<31;b++)for(let c=0;c<7;c++){
 let L=434*B1*B2,U=[(2*a+1)*(L/62),(2*b+1)*(L/62),(2*c+1)*(L/14)];
 let d0=Math.floor(B1*U[0]/L),d1=Math.floor(B2*U[1]/L),
 t=d0*(L/B1)+d1*(L/(B1*B2))+(2*c+1)*(L/(14*B1*B2));
 let T=[t,B1*t%L,B1*B2*t%L];
 if(Math.abs(T[0]-U[0])>L/B1||Math.abs(T[1]-U[1])>L/B2||T[2]!==U[2])throw Error("digit");
 for(let row of [[1,1,1],[-5,3,2],[7,-2,0],[0,1,-2]]){
  let z=row.reduce((s,x,i)=>s+x*(T[i]-U[i]),0),r=(z%L+L)%L,
  bound=Math.abs(row[0])*L/B1+Math.abs(row[1])*L/B2;
  if(Math.min(r,L-r)>bound)throw Error("phase"); checks++;
 }
}
console.log(checks);
```

## Archive lenses
- [Fractional base fibers](https://github.com/eliottcassidy2000/math/commit/667096e303b485bff4861a4d8849595133dbc354): the actual radix coordinates matter more than a scalar bound.
- [Prime-exponent registers](https://github.com/eliottcassidy2000/math/commit/cd2be2de34ac23d8435848b09ad6ff0871e46eb0): name the coefficient constraints before applying CRT or a quotient.
- [Finite quotient rate](https://github.com/eliottcassidy2000/math/commit/f2f287073bf7833f1c3f3302146f96c8696e9608): separate a finite phase approximation from the physical realization.
- [Peer multiscale CRT-component fold](https://github.com/eliottcassidy2000/math/blob/da9efcfd4332bcf2eb78e57829872c47fb816146/research/ramanujan-lrc-multiscale-fold-gcd-components-and-conditional-chain.md) preserves coupled denominators; the digit coupling is a different fixed-coefficient regime, not a claim of product factorization of arbitrary overlapping forms.

No unrestricted Lonely Runner theorem or positivity assertion for all resonant templates follows.
