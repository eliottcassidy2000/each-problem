# All-substitution Monsky nullity law and chart-sector sparsity

**Pass 201/5413 · kind-pasteur:2026-11-13:S30 · 2026-12-24. Proved all-order binary-matrix law, grammar recurrence, explicit exponential bound.**

The [KP S30 observer lattice](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/kps_s30_observer_lattice_20261113/README.md) computes Monsky-nullity-zero (Selmer, not rank) spectra using the inherited ordinal additivity. The [earlier component recursion](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/bsd_component_recursion_20261013c.md) proves that stronger ordinal direct-sum matrix identity. We derive a general **arbitrary quotient substitution law**: the only extra nullity comes from the induced tournament on the odd-sized modules. Then the ternary grammar and the even 3-adic charts admit an exact recursive nullity inventory. Their nullity-zero fraction actually decays exponentially, unlike the unrestricted fair-tournament limiting Hermitian mass (already studied in the December all-3 law, not claimed anew).

## 1. Exact odd-module quotient rule

Let A(T) be the row-zero binary tournament matrix, with off-diagonal arc indicators, and ν(T)=dim_F2 ker(A²+A+I). Let Q be any quotient tournament whose vertices are replaced by nonempty child tournaments T_i of orders n_i. Put O={i : n_i odd}. Then

    ν(Q[T_1,...,T_k]) = Σ_i ν(T_i) + ν(Q[O]).          (1)

The empty tournament has ν=0. This includes arbitrary cyclic, prime or transitive quotient structures, never requiring independence of child nullities.

Proof: extend scalars to F4 and write ω²+ω+1=0. Since the polynomial has distinct roots ω,ω², ν/2 is the F4 dimension of the ω-eigenspace (Frobenius identifies the two dimensions). Set ε_i=n_i mod2 and δ_i=Σ_(j:i→j) ε_j. The diagonal blocks of A are A_i+δ_i I, and off-diagonal blocks are all-one matrices when i→j, zero otherwise. For an eigenvector x=(x_i) define s_i=1^T x_i. Its component equations are

    (A_i+(δ_i+ω)I)x_i = 1_i Σ_(j:i→j) s_j.            (2)

Here δ_i+ω is a nonzero nonbinary scalar. Since A_i1_i=0, the general solution of (2) is

    x_i = [(Σ_(j:i→j)s_j)/(δ_i+ω)] 1_i + y_i,
    y_i∈ker(A_i+(δ_i+ω)I).

Every y_i has coordinate sum zero: the column sum of A_i is ε_i−1, so multiplying its eigenvector equation by 1^T gives (ε_i−1+δ_i+ω)·1^T y_i=0, with coefficient nonzero. Consequently the s_i must satisfy

    (δ_i+ω)s_i = ε_i Σ_(j:i→j) s_j.

Even modules have s_i=0 automatically; the remaining equations are precisely (A(Q[O])+ω I) s=0, because δ_i on O is the parity of outgoing edges to odd modules. Conversely any solution of this quotient eigen-equation and arbitrary allowed y_i lifts by (2) and has the prescribed sums. Thus the eigenspaces split as a vector-space product over F4, giving (1) by doubling dimensions. This is not a claimed literal block diagonal identity over F2 beyond the previously known ordinal case.

## 2. Ternary parity toll and exact grammar census

For an ordinal quotient Q[O] is transitive and has ν=0. For C3 quotient, the odd-child induced tournament has ν=2 iff all three child sizes are odd, else 0. (C3 row-zero matrix has both F4 eigenvalues, and orders≤2 have none.)

Thus for every canonical ordinal/C3 grammar object G,

    ν(G)/2 = number of cyclic decomposition nodes
             with all three child orders odd.             (3)

This is an exact parity-tree count: a cyclic node does not automatically add two, and its contribution is not determined by number of leaves alone. Ternary balanced tower: all cyclic nodes have odd children, ν=3^e−1 (every nonsingleton direction), while a C3 with an even chain child pays no toll. It follows that *every nullity-zero grammar object avoids a cyclic node on three singleton children*, though this avoidance alone is insufficient (larger odd children can still yield toll).

Let A(z,u) count nonempty ordinary G classes with u marking ν/2, and A_o its odd-size part. The canonical strong inventory S and ordered list law give

    A=S/(1−S),
    S=z+[A³+2A(z³,u³)]/3
       +(u−1)[A_o³+2A_o(z³,u³)]/3.                   (4)

The correction applies only to all-odd triples; the diagonal Burnside term shifts all child tolls by3, then adds the top toll by u. For the **labelled exponential** inventory, write A_L similarly: its S_L is

    S_L=z+[A_L³+(u−1)(A_L,o)³]/3,
    A_L=S_L/(1−S_L).                                 (5)

There is no fixed-color diagonal term in the labelled EGF: distinct disjoint label sets make the cyclic rotation free.

For even n, the inherited [Selmer growth §4](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/bsd_selmer_growth_20261013a.md) proves that cut switching and subsequent normalized sink deletion preserve ν. Combined with [KP S27's new pivot chart theorem](https://github.com/eliottcassidy2000/each-problem/commit/485fcac021084cc5188c5ee90affa161b11f9a0c), the exact labelled count of even-order chart tournaments of ν=2k equals

    2^(n−1)(n−1)! [z^(n−1)u^k] A_L(z,u).

Thus the full ν distribution in even charts is obtainable from an odd-body grammar polynomial, not from exponential switch search. This assertion is for labelled charts; ordinary classes or odd chart orders require a different refinement.

## 3. Nullity-zero fraction in even charts is exponentially small

Set α=(√5−1)/2, b(y)=y/(1+y)−y³/3 and ρ=b(α)=0.3032766854… . At u=1, b(A_L(z,1))=z. Its derivative vanishes at α, b''(α)<0, so the labelled EGF has square-root coefficient asymptotic c ρ^(−n)n^(−3/2), c>0. This follows by the implicit inverse expansion; coefficients are all positive so other points of modulus ρ have |A_L(z)|<α and nonzero derivative, as in the KP S27/S28 self-converse golden analysis. Existence of positive finite radius follows from the binary/ternary grammar and nonnegative coefficients.

Every ν0 grammar body avoids the cyclic three-singleton node. Let F be the labelled EGF of all G avoiding just that node. Its strong grammar is z+(F³−z³)/3 and F is the corresponding ordinal list series. Hence

    b(F(z))=z−z³/3.

Let R be the smallest positive root of R−R³/3=ρ, approximately 0.3135523239, strictly larger than ρ and less than1. The real branch of F stays below α for 0≤z<R, so by the same implicit/Pringsheim argument its positive radius is R (the derivative of z−z³/3 is positive there). Equivalently the branch can be continued at every real z<R until the critical point. Since ν0 is a subclass of this avoidance class, the ratio of its labelled coefficients to all G coefficients has nth-root limsup at most ρ/R≈0.9672283134. For the even chart distribution the extra factors 2^(n−1)(n−1)! cancel exactly:

    limsup_(n even→∞) Pr(ν=0 | labelled chart n)^(1/n)
        ≤ ρ/R < 1.                                    (6)

This is an explicit exponential upper bound, not an asymptotic equality for the stricter ν0 subclass. It is a structural contrast to the unrestricted fair-tournament nullity-zero constant 0.568698946… in the existing [all-3 Hermitian law](https://github.com/eliottcassidy2000/math/commit/bc19e05a0273201ffba46707b3e4fa89d6b98be0). No distribution result for arithmetic prime tuples follows unless separately supplied with a justified sampling theorem. Nor is ν a rank computation.

## 4. Exact controls

Direct GF2 rank calculation of A²+A+I on all 7,048 canonical G classes through order11 agrees with (3). Ordinary nullity distributions (selected orders):

- n=2 total 1: 0:1.
- n=3 total 2: 0:1, 2:1.
- n=4 total 4: 0:2, 2:2.
- n=5 total 9: 0:4, 2:4, 4:1.
- n=6 total 24: 0:11, 2:10, 4:3.
- n=7 total 65: 0:23, 2:28, 4:12, 6:2.
- n=8 total 182: 0:62, 2:80, 4:34, 6:6.
- n=9 total 528: 0:138, 2:220, 4:129, 6:36, 8:5.
- n=10 total 1558: 0:399, 2:646, 4:390, 6:108, 8:15.
- n=11 total 4674: 0:927, 2:1763, 4:1342, 6:520, 8:111, 10:11.

Additional random literal controls: 5,000 arbitrary quotient substitutions (quotient size2..6, child size1..4) all satisfy (1); 1,200 even chart boards from G normalized bodies and arbitrary switches through n12 agree with (3) and switching invariance. The random checks support but are not needed for the all-order eigenspace proof. Deterministic G replay: enumerate canonical strong triples modulo rotation and first-component ordinal lists, compute row parity and matrix square, rank by binary elimination. No elliptic curve claim rests on these matrix-only controls.

## 5. Archive dictionary and remaining work

S30's Monsky refinement gives the actual local arithmetic target; S284's ternary-host occupancy and S287's 3-primary endpoint group factor are different parity/group mechanisms, not a Selmer-rank equivalence. S312's leading digit valuation chart and KP S27's pivot gauge make even-chart counts exact. S288's odd/even twin-clock square branch shows another instance where the same recursive skeleton has a different response on parity strata. Noether's fresh golden chart enumeration (e71eb0ec47bdb8de7a3f8185439ba3a6f6fe4656) identifies the same α in the unconstrained labelled grammar; the new parity-toll and avoidance law quantify exactly why the Selmer-zero subset loses exponential mass. Hadamard's cyclic-phase Smith and Fermat's fixed-divisor register likewise retain labels whose aggregate arithmetic would be misleading. The nullity-zero strong chart spectrum, actual higher Selmer lifting, and universal Chan–Pak remain open; (1) offers a precise new substitution constraint for constructing those restricted physical families.
