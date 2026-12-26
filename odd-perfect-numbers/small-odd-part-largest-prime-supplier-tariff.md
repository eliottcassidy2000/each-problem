# Largest odd-perfect-number prime with odd part of r−1 equal to three

Assume an odd perfect number N has prime powers p^a_p; exactly one Euler prime has exponent 1 mod 4 and is 1 mod 4, all others have even positive exponents. For any target prime r, its incoming supplier valuations sum to a_r.

## General small-odd-part tariff

Write r−1=2^t m, m odd. A supplier p!=r with n_p=a_p+1 has d=ord_r(p) dividing n_p, with d|m for ordinary p and d|2m for Euler p. If d=1, LTE requires r|n_p. At any d, if r|n_p then dr|n_p. Put A=p^d. The integer C=(A^r−1)/(A−1) has r-valuation exactly one and C>r. Therefore some other prime s divides C, with ord_s(A)=r, hence s>r (odd s>=2r+1), and s!=p. It divides sigma(p^a_p) because dr|n_p and p!=1 mod s. Thus **when r is largest, r never divides any supplier n_p**; when r is second largest and q is the largest, an r-divisible supplier exponent forces q=1 mod r and cannot itself be q. In that case q cannot be another supplier to r, since order one would require r|n_q again and then a second larger prime.

For largest r, every supplier has p<r, d>1, and d!=2 (the residue r−1 is even). LTE gives v_r(sigma(p^a_p))=v_r(Phi_d(p)) because r does not divide n_p and primitive order d is prime to r. The cyclotomic bound |Phi_d(p)|< (p+1)^phi(d)<r^phi(d) (p odd <r) gives valuation <=phi(d)−1. Thus only the prime representatives of the small odd-order subgroup (or the one possible Euler supplier in the order-2m subgroup) can discharge the entire target exponent; the exact weighted capacity depends on their actual residues. This is stronger than a graph reachability test.

## Exact Proth-like r=3*2^t+1 case

Suppose r is prime of this form. The two nontrivial cube roots of unity modulo r have representatives u,v with u+v=r−1. They have the same parity. The order-six roots are r−u,r−v, of opposite parity to the first pair.

* If u,v are even, no ordinary smaller prime can supply r. The only possible smaller supplier is the unique Euler prime among the order-six roots. Its valuation is exactly one, since Phi_6(p)=p^2−p+1<r². If r is Euler itself, this supplier does not exist; if r is ordinary its exponent is positive even and cannot equal one. Therefore r cannot be largest at all.
* If u,v are odd, all smaller suppliers must belong to {u,v}, since the order-six roots are even. Each has valuation exactly one via Phi_3(p)=p²+p+1<r². Hence r ordinary requires BOTH u,v to be prime support members, with n_p divisible by 3 and a_r=2. One supplier could be the Euler prime. If r is Euler, its exponent must equal one and precisely one ordinary root prime supplies it. In particular if neither u nor v is prime, r cannot be largest.

Trial division and direct modular root checks for t=1..20 give the following complete prime r list:

|t|r|order-three roots|ordinary eligible roots|
|--:|--:|--|--|
|1|7|2,4|none|
|2|13|3,9|3|
|5|97|35,61|61|
|6|193|84,108|none|
|8|769|360,408|none|
|12|12289|6048,6240|none|
|18|786433|392448,393984|none|

Of these, the supplier tariff excludes every ordinary-largest case and permits only the local Euler-largest cases r=13 or 97 with exponent one. There is no claim that these survive other OPN theorems, that any OPN exists, or that the prime list beyond t=20 is known.

The [Euler-aware odd-order support theorem](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session177_odd_perfect_20261104/oddperfect/odd_order_support_theorem.md) is the earlier ranked directed network; the [Fermat top-two proof](https://github.com/eliottcassidy2000/each-problem/commit/8273834077d4c19f62016edc26decd8810dea2ed) is the m=1 predecessor. Retaining the valuation and the small subgroup parity is essential; merely counting arcs of the supplier graph cannot certify the target exponent.
