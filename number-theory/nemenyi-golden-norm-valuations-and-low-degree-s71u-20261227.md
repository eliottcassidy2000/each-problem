# Golden norm exact local valuation and low-degree observer rigidity

Source [S71u](https://github.com/eliottcassidy2000/math/commit/b19230bb50617a6fd0c948505e100546ead9a846). Let phi=(1+sqrt5)/2, z=a+b phi, N(z)=a²+ab−b². The archived square-residue claim at 5 is actually a complete local norm valuation formula.

Put U=2a+b. Then 4N=U²−5b². With v5(0)=infinity,

    v5(N)=min(2v5(U),1+2v5(b)).

If N=0 then z=0 and both valuations infinite. Otherwise the two finite exponents have opposite parity and cannot cancel; 4 is a unit. Thus N mod5 is (U/2)^2, and each step of the ramified valuation is read by two explicit integer coordinates. In particular for a polynomial P with integer coefficients, a+b phi=P(phi) and U/2 mod5=P(3) mod5, since phi reduces to 3 at the ramified prime. Norm vanishing mod5 does not by itself specify either coordinate.

At any prime p≠5 for which x²−x−1 irreducible modp (including p=2), the norm of a primitive residue vector is nonzero in F_p. Therefore v_p(N)=2 min(v_p(a),v_p(b)). For split primes, lift the two distinct roots alpha,beta to Z_p (simple-root lifting) and use v_p(N)=v_p(a+b alpha)+v_p(a+b beta). These are the exact local regimes, including the distinction between even valuations at inert primes and unrestricted split/ramified behavior. They follow from the explicit quadratic algebra, not from identifying unrelated Fano group actions.

## A rigidity theorem for OCF degree at most two

With P_T(x)=1+c1 x+c2 x², put K=(H−1)/2=c1+2c2 and t=c2. Then a=1+t,b=K−t, and

    N = 1+K−K²+(1+3K)t−t².

For t∈[0,floor(K/2)] this expression is strictly increasing: its integer forward difference is 3K−2t>0 whenever there is a second admissible t. Consequently **H and golden norm together determine the entire packing polynomial through n8**, including distinct formal nonnegative coefficient vectors. The norm alone already collides at H1 and3 (P=1 vs1+x), and the full golden value first collides at n9 as previously certified. The present theorem is precisely a low-degree joint decoder, not a claim of n9 injectivity.

This gives an exact pairwise rigidity result beyond the residue test. The peer's [simultaneous spectral/permanental finite census](https://github.com/eliottcassidy2000/each-problem/commit/0a117c16e4d83d2edd9430f54022e92fb48df645) likewise distinguishes actual injectivity from linear rank; our norm-based decoder is nonlinear and provable without enumeration in this degree range.