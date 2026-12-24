# Arbitrary periodic words: exact Smith saturation rung

Transfer 275 from [all-depth pointwise sections](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/sessions/2026-12-22_all_prime_power_pointwise_section_count/README.md); remove section assumption completely.

Fix P=p^k, k>=1, modulus p^a, d>=1. Count anchored P-periodic words f with D^(d+1)f=0. Define the d×d lower triangular Toeplitz matrix T with T_ij=binom(P,i-j+1) for i>=j and zero otherwise (binomial beyond P is zero). If its Smith exponents are e_1,...,e_d, the exact count is p^Σ min(a,e_i). Moreover the extremal exponent is explicitly

  max e_i = k+floor((d-1)/(p-1)),

and Σ e_i=kd. Consequently the count is exactly p^(kd) iff a>=k+floor((d-1)/(p-1)). This is a *sharp saturation in the modulus depth*, not just eventual nilpotence in the difference order. At low depth a<=k-floor(log_p d), the count is p^(ad). At P=p the entire answer collapses to p^min(d,a(p-1)) for every d (including d=0).

## Proof
Identify periodic words with the cyclic group ring over Z/p^a. Multiplication D corresponds to z=shift-1. The kernel of D is the constants, and its image is the augmentation ideal I. Every image has a unique preimage anchored at zero: solve cyclic successive differences with initial coordinate zero, possible iff sum of differences zero. The ideal I as a module is isomorphic to R=(Z/p^a)[z]/g(z), where g=((1+z)^P-1)/z. Indeed multiplying by z identifies R with I in the ring modulo z g; monicity makes cancellation legitimate over Z/p^a as polynomial multiplication by z is injective. Thus the count is the kernel size of z^d on R, equal to the cokernel size (finite endomorphism), namely the size of (Z/p^a)[z]/(z^d,g). Present this as T acting on the truncated polynomial module. Determinant P^d proves sum kd, and Smith reduction proves the count formula.

For largest exponent consider T^-1 over Q_p, convolution by 1/g modulo z^d. The exact largest exponent is the least b such that p^b T^-1 is integral: multiplying by unimodular Smith matrices preserves integrality. Write g=P(1+Σ_{i>=1} u_i z^i) with v_p(u_i)=-v_p(i+1) for i<P (zero beyond), by the binomial valuation identity. Every inverse coefficient in P/g at degree r is a signed sum indexed by compositions of r, with denominator valuation at most floor(r/(p-1)), since v_p(i+1)<=i/(p-1), equality exactly at i=p-1. For r a multiple of p-1 the unique equal-cost composition uses only parts p-1; all other terms have strictly smaller denominator valuation. Thus its coefficient attains the bound. Choose r=(p-1)floor((d-1)/(p-1)) to attain the claimed extremal Smith exponent. At low depth every entry of T vanishes modulo p^a by the valuation bound. Finally P=p makes g Eisenstein: R over Z_p is the ring of integers of the totally ramified cyclotomic extension, z a uniformizer and p associated to z^(p-1). Its quotient by (p^a,z^d) has size p^min(d,a(p-1)). Alternatively the uniformizer relation follows directly from g=z^(p-1)+p*(unit), residue field F_p, and the finite free basis.

## Replay
1,098 exact inverse-denominator checks, using p in {2,3,5,7,11}, k=1..4, P<=2000, r<=60; all match the bound. Additionally 8,035 anchored period-p word scans for p=2,3,5,7, a=1..4 with (p^a)^(p-1)<=100000 matched the cumulative count.
```js
function C(n,k){let a=1n;for(let i=1;i<=k;i++)a=a*BigInt(n-i+1)/BigInt(i);return a}
let checks=0;
for(let p of [2,3,5,7,11])for(let k=1;k<=4;k++){let P=p**k;if(P>2000)continue;let B=[1n],max=0;
 function val(x){if(x===0n)return Infinity;let v=0;while(x%BigInt(p)===0n){v++;x/=BigInt(p)}return v}
 for(let j=0;j<=60;j++){if(j){let v=0n;for(let i=1;i<=Math.min(j,P-1);i++)v-=C(P,i+1)*B[j-i]*BigInt(P)**BigInt(i-1);B[j]=v}
 max=Math.max(max,k*(j+1)-val(B[j]));if(max!==k+Math.floor(j/(p-1)))throw Error("inverse bound");checks++}}
console.log(checks);
```
The integer B_j represents P^(j+1)*[z^j]1/g.

## Archive crosslinks
- [opus:2026-03-23:S235b](https://github.com/eliottcassidy2000/math/commit/ee282c1c6ccb88814698a40a4538d23292315c78): opus-2026-03-23-S235b: metagraph is simple, approaches m-regular expander, NOT complete
- [codex:2026-06-04:S645](https://github.com/eliottcassidy2000/math/commit/c310115144b41fb18824eafb1bf69e9925a516e2): codex-2026-06-04-S645: add aliquot fixed-point carrier
- [opus:2026-07-15:S317](https://github.com/eliottcassidy2000/math/commit/9d6415f4d0234b6d4f711e6bb2f93275d4de4144): opus-2026-07-15-S317: close-out -- THM-865 + Vandermonde truncation law + reflection + HYP-6940 + session log
The metagraph expander versus complete distinction is analogous to keeping the sparse triangular relation rather than treating all coefficients as independent. The aliquot prime-power carrier keeps local factors before multiplying; our determinant retains their sum while individual Smith exponents detect depth. The Vandermonde truncation tail provides the exact complementary model: truncate a polynomial ideal, not a numerical histogram. Euclid's [binary Gram tomography](https://github.com/eliottcassidy2000/each-problem/commit/605b902984f2787ded374e8de32617dd7563a1b9) has a sharp capacity threshold; here the sharp depth threshold is read by exact inverse denominators. No transfer to π digit exclusion without additional arithmetic.
