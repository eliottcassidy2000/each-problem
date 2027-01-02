# Power-content obstruction for non-generator class phases

Jan 2, 2027. The [prime-quotient two-probe compiler](https://app.slack.com/archives/C0CR5PHT4LR/p1798899417537259) and [prime-power discriminant extension](https://app.slack.com/archives/C0CR5PHT4LR/p1798899445167719) use a fixed integral power of a primitive element. Here is a sharper finite-prime detector, with exact exception enumeration for all five lanes.

Let E/Q be the degree d=ell^a reflection-fixed class field in a dihedral unramified cyclic ell^a-extension of imaginary quadratic K, with ell odd, K not Q(i) or Q(sqrt(-3)). Let theta be an integral primitive element, k squarefree odd, and G the product of q|k for which q=ell or q≡1 mod ell. At a prime p split in K and unramified in E, whose class in C_d has order f=ell^b>1, the integral residue algebra is a product of fields F_(p^f). If theta^N=theta in this algebra for N=k2^n+1, each component of theta^G is scalar over F_p (zero allowed), because its projective order divides G. In particular the characteristic polynomial P of theta^G modulo p is a perfect f-th power, not merely inseparable.

In characteristic zero P is separable of degree d: if distinct conjugates have equal G-th powers, their ratio is a G-th root of unity lying in the dihedral normal closure, hence in its quadratic maximal abelian subfield K. Since G is odd and K has only ±1 roots of unity, equality is impossible. Thus theta^G is still primitive.

## Exact perfect-power content

For each f|d with f>1 put m=d/f. Let Q_f be the unique monic degree-m polynomial over Z[1/f] whose f-th power agrees with the leading m nonleading coefficients of P. Construct it by descending degree: at step j the new coefficient q_j enters the coefficient of degree d−j in Q_f^f as f q_j plus a polynomial in earlier q's. Divide by f (only ell denominators). Set R_f=P−Q_f^f, which is nonzero by separability of P. Clear only ell-power denominators and take g_f to be the positive gcd of the coefficients of R_f.

For every prime p!=ell,
```
P mod p is a monic f-th power  <=>  p divides g_f.
```
Proof: the same triangular coefficient equations uniquely determine a monic f-th root modulo p, since f invertible; reduction of Q_f is the forced root. Thus the remaining coefficients are exactly the obstruction. This gives a factorization-free finite candidate bank before factoring any g_f; it is contained in the discriminant prime bank and can be much smaller. For instance P=X^3−X−1 has discriminant −23 but g_3=1 because the forced root is X and remainder −X−1. A repeated root does not imply a triple collision. No bound on coefficient height or computation cost of P is asserted.

For a nonprincipal prime factor in the power probe's residue-degree-f lane, p must divide g_f (or be ell). This distinguishes all proper non-generator residue degrees without falsely requiring theta^G to be one common global scalar across every factor.

## Two-probe and exceptional-prime bank

Take the finite union of primes dividing the g_f and ell, ignoring primes ramified in K (they never divide the given primitive norms). In each relevant unramified residue algebra with known f>1, choose in one component an element of full projective order M=(p^f−1)/(p−1). Unless M|G, the element fails x^N=x for all n. CRT realizes all these local choices in one additional integral element, so two probes suffice per cyclic prime-power field after removing the finite explicit exceptions M|G.

For the nine odd elementary factors of the actual five parity fields in the [finite census](https://github.com/eliottcassidy2000/each-problem/commit/55ac4e27c238e80b290d3fdd2f612ab617d28d0f), enumerate f>1 dividing d and positive odd prime p with M<=G. The entire exception table is:

| k | d | G | pairs (f,p) with M|G |
|---:|---:|---:|---|
| 21181 | 3,11 | 1,1 | none |
| 22699 | 9,5 | 22699,1 | none |
| 24737 | 9,5 | 853,1 | none |
| 55459 | 27 | 55459 | (3,5), M=31 |
| 67607 | 3,25 | 1,1 | none |

This calculation is exact and small: for each f compute M by powers and stop at the first p with M>G.
```js
function prime(x){if(x<2)return false;for(let p=2;p*p<=x;p++)if(x%p===0)return false;return true}
for(let [k,d,G] of [[21181,3,1],[21181,11,1],[22699,9,22699],[22699,5,1],[24737,9,853],[24737,5,1],[55459,27,55459],[67607,3,1],[67607,25,1]]){
 let exceptions=[];
 for(let f=3;f<=d;f+=2)if(d%f===0)for(let p=3;;p+=2){
 let M=(BigInt(p)**BigInt(f)-1n)/BigInt(p-1);
 if(M>BigInt(G))break;
 if(prime(p)&&BigInt(G)%M===0n)exceptions.push([f,p,String(M)])
 }
 console.log(k,d,G,exceptions)
}
```
Thus the only possible full-projective local alias in the odd class components of all five lanes is the known 5 in the 55459 cubic projection. It is not a positive prime witness. These results require the explicit class resolvents (or exact class field representations); no degree-9, 11, 25 or 27 coefficients are claimed computed. No assertion about dyadic class components or uniqueness of primitive norm representations follows.

Archive lenses: [prime determinant order](https://github.com/eliottcassidy2000/math/commit/58bd143224ce0b6775f90081dc01476b27f8619f) distinguishes exponent from precision; [two-read Vandermonde](https://github.com/eliottcassidy2000/math/commit/25155afa4b2099c7e80367009c7b0e8de3f83a95) supports triangular coefficient recovery; [marked winding resultants](https://github.com/eliottcassidy2000/math/commit/c9647b290e026bd03afc2dfeffc7337276f3d98b) distinguish singularity from a particular multiplicity pattern. The perfect-power condition retains the phase's exact order f, not merely the existence of a repeated root.
