# S6133 transfer: cross-prime section compatibility is a rectangular-box condition

2026-12-24. The adjacent [S6133 all-prime-power pointwise count](https://github.com/eliottcassidy2000/math/blob/main/sessions/2026-12-22_all_prime_power_pointwise_section_count/README.md) and [Euler's original degree shift](https://github.com/eliottcassidy2000/math/commit/e9ac9e4a90a72c80505fe57fd8ffc364a9b66390) already established the all-a theorem; the [S6132 companion transfer](https://github.com/eliottcassidy2000/each-problem/commit/b6c7dae9d4fbe4e19096d86333f2188a77c9edfc) supplies an alternate unique maximal-drop proof and independent checks. This note extends the actual section theorem to coupled CRT digit sections, where the simple product can genuinely fail.

Let M=product p^a_p, P=rad(M), and A be any section of Z/P in Z/M anchored at zero. Index A by tuples r=(r_p), r_p in F_p, and write L_p(r) for its coordinate mod p^a_p. Thus L_p(r) reduces to r_p, but can depend on all digits, not just r_p.

For an anchored degree <=d word f with values in A and reduction g_p mod p, put B_p=image(g_p). Each B_p contains 0. Call a box product B_p compatible if on that box L_p depends only on r_p, for every p. Define C_p(B,d) to be the number of anchored F_p-words of exact image B whose canonical (or any) pointwise section to Z/p^a_p has degree <=d, in all periods. Then the exact count over the coupled section is
```
sum over compatible boxes product_p C_p(B_p,d).
```
This is a finite sum, and the factors are independent of the representative lift. In particular the fully decoupled section product is an upper bound, with an exact count of which image boxes it loses.

Proof. Every coordinate f mod p^a_p has a p-power period by binomial translation of the nilpotent difference; its reduction g_p has a p-power period as well. Since these periods for distinct primes are coprime, all combinations of reduced digits from their images occur at some integer index by CRT. Fix one p, and fix a literal time residue modulo the full coordinate period of f mod p^a_p. All other reduced digits range independently on that arithmetic progression. Therefore L_p must have the same value for that fixed r_p across all choices of other images. Repeating for each r_p proves compatibility.

Conversely any compatible box defines a local section on each B_p (extend it arbitrarily to all F_p, retaining 0); assemble any independent tuple of allowed reduced words using L_p. The coordinate degree is bounded by d precisely when the corresponding factor qualifies by Euler's degree shift. CRT gives degree <=d for the actual word. This construction is injective and inverse to reduction. No cross-prime coupling between separate periods is discarded.

The local numbers C_p can be computed by difference of restricted-alphabet counts, or directly on the maximal T allowed for degree d using the previous kernel formula. Namely enumerate reduced anchored vectors in ker Delta^r with r=min(T,d+1−(a_p−1)phi(T)), and count their exact image B. This is not generally p^(r−1) for a proper alphabet B.

## Minimal destructive coupling
Take M=12 (2²·3), and the section
```
L_2(r2,r3)=r2+2 r2 [r3!=0] mod4,
L_3(r2,r3)=r3 mod3.
```
If both reduced words are nonconstant, their images contain 0 and a nonzero; the F_2 image is {0,1}. The box fails compatibility at r2=1, comparing r3=0 and r3!=0. If either word is constant (zero by anchor), the other has an ordinary pointwise section. Thus for every degree d the count is **F_2(d)+F_3(d)−1**, not their product, where F_p are the unrestricted local counts of S6133 with a_2=2, a_3=1. At d=2 there are 2 and 9 local options (including zero), yielding 10 instead of 18. At d=3 the ternary period-nine channel has 27 local options, yielding 28 instead of 54. At d=4 the new binary period-four bank has 4 words, and the ternary period-nine bank has 81 words, yielding 84 instead of 324.


The exact count replay below checks the box census for d=0,...,5; it uses the proved local counts, rather than enumerating entire words. The two nonconstant coordinates always violate the independent-coordinate periodicity. This models an information-visible collision from a coupled lift, rather than a new proof about actual decimal digits of pi.

```js
function F(p,a,d){let t=1;while((t*p/p)*(1+(a-1)*(p-1))<=d)t*=p;return t===1?1:p**(Math.min(t,d+1-(a-1)*(t-t/p))-1)}
for(let d=0;d<=5;d++){
 let q2=F(2,2,d),q3=F(3,1,d);
 let total=0;
 // All images contain zero; when both nonzero, coupling is inconsistent.
 for(let i=0;i<q2;i++)for(let j=0;j<q3;j++)if(!i||!j)total++;
 if(total!==q2+q3-1)throw Error("box");
 console.log(d,q2,q3,total);
}
```
## Archive links
- [Pisano ramified attachment](https://github.com/eliottcassidy2000/math/commit/94f5716c76a1056590bd70acd8cefc15f41654f2) retains the prime-specific layer.
- [997 second fresh ternary digit](https://github.com/eliottcassidy2000/math/commit/0b533933b35e4c00b87fdfa3bfcad12170294271) distinguishes a genuine period from a denominator.
- [Lucas/Catalan local residues](https://github.com/eliottcassidy2000/math/commit/a67038bf27d23f2c65f3e8ef87e4ec8084c3d5e8) gives the exact prime-power cost.
- [Gauss's mixed-parity Monsky law](https://github.com/eliottcassidy2000/each-problem/commit/702084f86ab55cbc061eb9a4a9ecaaab626d37f8) separates independent local components; here box compatibility is the extra condition needed before a product.
