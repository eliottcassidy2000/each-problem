# S65: Hamilton–Euler–Eisenstein observer and the exact 7→21→63 lattice

Source [kind-pasteur S65](https://github.com/eliottcassidy2000/math/commit/0e1a7f0a2174ec484af7347569ae56611be677b8) correctly observes I(2)≡I(-1) mod3 but labels a formal cubic coefficient decomposition as a complete permanent-gap theorem. A polynomial with nonnegative integer coefficients need not be the odd-cycle-pack polynomial of any tournament. This archive argument does not prove the unrestricted Chan–Pak conjecture (see [Chan/Pak assumption](https://www.math.ucla.edu/~pak/papers/DominoPermanent16.pdf#page=17)). We isolate the exact realizability theorem for the *formal integer polynomial lattice*, with the triple 7/21/63 arising from the observed arithmetic, not guessed count gaps.

Let f(x) in Z[x] have f(0)=1. Read H=f(2), the arbitrary truncated Euler jet J(z)=f(-1+z) mod z^s, and E=f(x) mod Φ_3(x)^u. Here s,u>=1 and E is represented by a polynomial of degree<2u. The third read is an Eisenstein jet, not just its norm.
**Theorem.** Given arbitrary H,J,E in these integer coordinate lattices, they are simultaneously attainable iff
    H ≡1 mod2,
    H ≡ J(3) mod3^s,
    H ≡ E(2) mod7^u.
Whenever attainable there is exactly one realizing polynomial of degree <=s+2u+1. Consequently the formal integer observer on coefficients 1,...,s+2u+1 has nonunit Smith factor 2*3^s*7^u, with all the other factors 1.

Proof. Necessity follows by evaluating representatives at 2 and observing Φ_3(2)=7. The two polynomials (x+1)^s and Φ_3(x)^u are comaximal over Z[x] (Φ_3(-1)=1, and powers of comaximal ideals remain comaximal). Combine the Euler and Eisenstein jets by integer CRT into f0 of degree<s+2u, unique modulo g=(x+1)^sΦ_3^u. Because g(0)=1, add an integer multiple of g to set f1(0)=1. Then g(2)=3^s7^u, so the two congruences imply H≡f1(2) mod3^s7^u. Since H and f1(2) are odd, the difference is a multiple of 2*3^s*7^u; add the appropriate integer multiple of xg(x) to attain H without altering f(0) or the other reads. This has degree<=s+2u+1. The difference of two such solutions is divisible by the monic x(x−2)g, of degree s+2u+2, proving uniqueness. The image is the kernel coset of the three independently surjective congruence conditions (CRT in H alone), yielding the cyclic cokernel.

At u=1, retaining just the integer Euler value (s=1) determines H modulo21 together with the Eisenstein value (and modulo42 including oddness). Keeping the first Euler derivative as well (s=2) raises that to modulo63 or 126 including parity. H=I(2), J(0)=I(-1) gives the archive's mod3 identity as the first rung. For the independence complex, I(-1)=1−ordinary Euler characteristic (or minus reduced Euler characteristic), not literally the ordinary Euler characteristic unless conventions are adjusted. Replacing E by its Eisenstein norm generally loses the needed residue at 2.

This is genuinely the successive 7,21,63 arithmetic mark, but no formal congruence excludes 7 or21 Hamilton counts: nonnegativity and realizability of the coefficients are extra constraints. For instance 1+10x has f(2)=21 and perfectly legal formal congruences, while its attainability as an odd-cycle-pack polynomial is a different question.

## Extension with several Hamilton Taylor coordinates

Read instead the full order-r Hamilton jet K(z)=f(2+z) mod z^r. The three-point joint cokernel before fixing f(0) is exactly the direct sum of
    Z[z]/(z^r,(z+3)^s)
    Z[z]/(z^r,(z^2+5z+7)^u).
Indeed first combine the Euler and Eisenstein residues into the coprime-product ring Z[x]/g; the difference map with the Hamilton residue has cokernel Z[x]/((x−2)^r,g). In Z[x]/(x−2)^r the two factors of g remain comaximal. This yields the direct sum, supported at 3 and 7 respectively. Fixing f(0)=1 adds the independent cyclic factor 2^r, since x is a unit in the Euler and Eisenstein quotient rings, while multiplication by x on the Hamilton jet has cokernel obtained by setting z=−2. Thus the only resulting defect primes are 2,3,7.

The [S63 small-depth Smith theorem](https://github.com/eliottcassidy2000/each-problem/commit/b6e4362028dcd58854249f7649be07d0f5218d47) computes the 7-primary factors as 7^(|r−u|+1),...,7^(r+u−1) with step two when r+u<=7. The same bottom-corner minor proof applies at3 when r+s<=3: nonzero factors 3^(|r−s|+1),...,3^(r+s−1). Beyond these depth cutoffs the matrices themselves still give exact finite Smith computations, but the factorial unit proof no longer guarantees the simple odd-spaced list. For example r=s=2 already has a 3-adic departure: multiplication by (z+3)^2 on Z[z]/z² has matrix [[9,0],[6,9]], Smith (3,27), still fits the list, while r=2,s=3 has matrix [[27,0],[27,27]], Smith (27,27), not (9,81). It matters which prime the seam traverses.

A further [full affine Hamilton stabilizer](https://github.com/eliottcassidy2000/each-problem/commit/7853eb4873cad0c15c88c4a1d5152d7dc302e085) gives a structural veto to affine count manipulation. This theorem gives exact compatible readings, not a graph-level lifting to the ambient formal lattice.
