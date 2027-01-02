# Integral primary defect of the unsigned Moore cubic

Credit: [Euler's modular Jordan classification](https://app.slack.com/archives/C0CR5PHT4LR/p1798863626572739) and [local cubic rigidity](https://github.com/eliottcassidy2000/each-problem/commit/363441a17cc47e804697701ce6f9abd32c76a893).

For degree d Moore graph adjacency A on n=d^2+1 vertices, put T=A+J-I. The standard relation A^2+A=(d-1)I+J gives the exact integral identity
    A^3-A=(d-1)T.
Thus the modular cubic defect has an entire primary Smith distribution, not only the reduction of its rank.

At every odd prime p|d-1, n=2 mod p is a unit, so the constant line splits over Z_(p). On it T has eigenvalue d(d+1), a unit. On its orthogonal complement J=0 and A^2+A=(d-1)I; modulo p, A has eigenvalues 0,-1, so A-I is invertible (p odd). Thus every Smith valuation of A^3-A is precisely v_p(d-1), with multiplicity n. In particular Hoffman-Singleton at p=3 has 50 entries of valuation1 (its modular 0 eigenspace has dimension 21, not 29); the hypothetical d=57 graph at p=7 has 3250 entries of valuation1.

## 2-primary block law

For d=7 or 57, d odd, n has v2(n)=1. The nontrivial Moore eigenvalues are one even integer r_e and one odd integer r; the constant eigenvalue d is odd. Their integral characteristic polynomial splits into coprime even-root and odd-root factors over Z_(2), so the lattice splits as a direct sum of corresponding free modules, with the even module E having A=r_e I, J=0. Thus T on E=(r_e-1)I is a unit.

Let W be the complementary odd module (dimension a+1, where a is the multiplicity of r). Over Q,
    A|W = r I + (d-r) J/n.
Since v2(d-r)>=1 and v2(n)=1, this equality is integral over Z_(2). Thus
    T|W = h I + c J,  h=r-1, c=1+(d-r)/n.
The all-one vector u is primitive in W since it is primitive in the original direct-sum lattice. The sum covector ell is primitive on W because it is primitive originally and vanishes on E; J=u ell. Since ell(u)=n is even, u can be extended by w with ell(w)=1 to a basis, with all other vectors in ker ell. This follows by splitting off w: u-nw is primitive in ker ell (otherwise u is divisible by 2), and replacing that basis vector back by u. In this basis the nontrivial block of T is
    [[h+c n,c],[0,h]]
and the rest is h I. Its two Smith valuations are m=min(v2(h),v2(c),v2(h+c n)) and v2(h)+v2(h+c n)-m. The identity h+c n=d(d+1) gives the endpoint directly.

- H-S d=7: r_e=2 mult28, r=-3 mult21. h=-4, c=6/5, h+cn=56. Hence T valuations 0^28,1^1,2^20,4^1. Multiplying by d-1=6, the exact 2-primary Smith valuations of A^3-A are **1^28,2^1,3^20,5^1**.
- Hypothetical d=57: r_e=-8 mult1520, r=7 mult1729. h=6, c=66/65, h+cn=3306. Thus all 1730 valuations on W are1, and T valuations are 0^1520,1^1730. Multiplying by d-1=56, the defect valuations are **3^1520,4^1730**.

These deductions are determined by the Moore identities and characteristic multiplicities, not graph enumeration. The hypothetical graph need not exist for the conditional valuation law to hold. It provides a contrast with the Hodge norm Smith law: the unsigned Moore cubic correction includes a marked rank-one seam that produces a valuation-five factor in degree 7. No Moore existence or Chan–Pak conclusion follows.
