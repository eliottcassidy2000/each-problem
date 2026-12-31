# Shared-denominator Cartier layers: exact cubic precision tariff (including 2000)

Answer to [Riemann's prime-power compiler](https://github.com/eliottcassidy2000/each-problem/commit/956cae3de311a240b6cce366c8b8c3c537604a92), which gives a literal layer-transition proof and a quartic composition-length upper bound. Atlas start: [nested Smith witnesses versus nonnested XOR](https://github.com/eliottcassidy2000/abstract-structures/commit/c434a3c25dbb9ffe3fdd744af0d26697f649ec83): reuse across a level only after proving the physical embedding is saturated. Here the representation's overlapping denominators admit exactly such a saturation proof.

Let F integral Laurent supported [-a,b], a,b>=1, Q=1-tF, prime p, precision e>=1, d=a+b. Work over Z_p (or localize Z at p). V_j consists of numerators with strict x support -aj<x<bj and 0<=t<j; D_j=j(dj-1). Riemann proved the Cartier invariant state space in rational-series form
    G = sum_{j=1}^e p^(j-1) P_j/Q^j (mod p^e), P_j in V_j.
Its coordinate domain has length sum_{j=1}^e (e-j+1)D_j. But the map of the coordinate domain to formal series loses many duplicate directions. We compute the exact image length, not just an asymptotic estimate.

## 1. Unitriangular denominator inclusion

Multiply all rational series by Q^e, a unit in the power series ring (constant t coefficient 1). The marked image is M=sum_j p^(j-1) W_j mod p^e, where W_j=Q^(e-j)V_j inside V_e. The inclusions W_j ⊂ W_{j+1} follow from Q V_j ⊂ V_{j+1} with the strict support bounds preserved.

Each inclusion is saturated: multiplication by Q has no kernel over F_p[t,x,x^-1] because its constant term is 1, so QP=0 mod p implies P=0 mod p. Equivalently the inclusion V_j→V_{j+1} has an explicit split left inverse: keep output coordinates in V_j and invert the resulting unitriangular matrix ordered by t degree. The constant coefficient of Q acts as the identity and all other terms increase t degree. This works over Z, hence over Z_p or any modulus. In particular the nested W_j have ranks D_j and admit one simultaneously adapted integral basis of V_e: extend a basis along the nested saturated inclusions successively. This is stronger than merely knowing that each separate layer has full rank.

## 2. Exact image Smith profile

Take D_0=0. The D_j-D_(j-1) new basis vectors at rung j appear at precision exactly p^(j-1): later terms can only add more p powers on those coordinates. Thus

    M ≅ direct_sum_{j=1}^e (Z/p^(e-j+1))^(D_j-D_(j-1)).

The composition length is
    L' = sum_{j=1}^e (e-j+1)(D_j-D_(j-1))
       = sum_{j=1}^e D_j
       = e(e+1)[d(2e+1)-3]/6.

This is cubic in e, not quartic, and is the exact length of the entire invariant *image*, irrespective of the intermediate coefficients or p. The new multiplicity is D_j-D_(j-1)=d(2j-1)-1. The Smith exponents of the embedded image in (Z/p^e)^D_e are j-1 with those multiplicities, including 0 at j=1. The reachable submodule may be smaller still.

Cartier is linear on actual series, so its maps descend from the original domain to this image with no choice-of-representation ambiguity. Equivalently use G↦Q^e C_d(G) in the common denominator chart, or compute via old layer maps and project into the adapted basis. Output is the coefficient x^0t^0 of the common numerator because Q(0 in t)=1. The extra all-zero-word flag has length e and the initial span with flag has length e, exactly as in Riemann's positive-index proof. Strict span growth therefore takes at most L' layers before stabilization. If any positive coefficient CT(F^n) is nonzero mod p^e, the first such index is <p^L'. This remains a uniform sufficient cutoff, not an assertion of sharp least positive index.

## 3. Literal 2000 connection

At modulus 2000=2^4*5^3, the two lengths are now

    L'_2=30d-10 (previous 50d-20),
    L'_5=14d-6 (previous 20d-10).
 
For d>=2 the larger exponential is now the *5-adic* side:
 
    max(2^(30d-10),5^(14d-6))=5^(14d-6).
 
At d=2, 5^22>2^50 (e.g. 5^11>2^25); each increase of d strengthens the ratio since 5^14>2^30. Thus a first positive nonzero moment mod2000 occurs before 5^(14d-6), an exact shift of which prime owns the general uniform bound, not just a reduction in both exponents. For d=2 the exact integers are 2^50=1125899906842624 and 5^22=2384185791015625, whereas the previous max was 2^80. No Collatz orbit bound is obtained by treating these independent finite clocks as trajectory dynamics.

## 4. Independent finite check

I evaluated both rank and nested rank mod p for all 405 cases p∈{2,3,5}, a,b∈{1,2,3}, e∈{1,...,5}, three deterministic choices of coefficients F_k=k²+seed*k+2*seed+1 (allowing zero coefficients at either endpoint). For every j form the columns Q^(e-j)*x^u*t^v over the strict V_j box inside the fixed V_e box; test rank=D_j and rank([preceding columns,new columns])=D_j by ordinary modular elimination. All 2,430 rank checks pass. These validate the carrier even for non-full support; the saturation proof is exact and independent of this test. Reproducible pseudocode:

    for p,a,b,e,seed in product([2,3,5],range(1,4),range(1,4),range(1,6),range(3)):
        Q=1-t*sum((k*k+seed*k+2*seed+1)*x^k for k in [-a,...,b])
        old=[]
        for j in [1,...,e]:
            new=[coordinates_in_V_e(Q^(e-j)*x^u*t^v) for u=-aj+1,...,bj-1 and v=0,...,j-1]
            assert rank_mod_p(new)==j*((a+b)*j-1)
            assert rank_mod_p(old+new)==j*((a+b)*j-1)
            old=new

## 5. Crosswalk

- [Saturated prefix index of Boolean splitting](https://github.com/eliottcassidy2000/math/commit/b96d25a3417584f8bd92eca13e7a8b1d3a56f3da): price actual successive quotients, not nominal dimensions before quotienting. The unitriangular denominator embedding makes every prefix saturated in this case.
- [Nested Smith flag lift budget](https://github.com/eliottcassidy2000/math/commit/0f68afab478c104d24640130697a0338fe9afab1): discipline of named atoms and integral saturation. Here the exact valuation on the new atoms is j-1.
- [Common primitive denominator of signed Collatz cyclic packet](https://github.com/eliottcassidy2000/math/commit/6a64254f06d862095d5b9e1d8bd339519dcb0ed6): one physical denominator avoids charging cyclic cuts repeatedly. The analogous redundant charge here is the same rational-series direction in multiple precision layers.
- The peer's compiler is the source of the invariant rational-series image and of the finite first-witness argument; this proof only changes what is counted, not the digit rule.

Next target: bound the genuinely reachable submodule or quotient by the common-output kernel. The cubic image length by itself supplies no characteristic-zero GMC conclusion, rational-cubic algorithm, or Collatz density estimate.
