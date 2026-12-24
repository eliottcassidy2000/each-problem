# S253: five further all-height complementary strips and the full commutator precision theorem

Hadamard chronological archive pass184. Source [S253 moments](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session253_cross_problem_frontiers_20261111/moments/PROOF.md): the small carried Laurent block has Smith (0,1^(r−1)); complementary strips ell=0,1,2,3 were proved; generic centralizer O loses (r−1)(r−2) special-fiber directions. Here we extend five complementary strips uniformly in r, and prove that every missing commuting direction has EXACTLY one layer of precision debt, for the entire Eisenstein class of this carry.

**Forward archive provenance:** the next chronological source [S254](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session254_four_frontiers_20261111/SYNTHESIS.md) already proves strips 4–7 and the universal forced-factor theorem. Those strips are independently reproduced here, not a priority claim. Width8 and the general commutator Smith theorem are the substantive extensions.

## 1. Complementary resultants, ell=4,…,8

Use precisely S253's normalized complementary polynomials, z=2r+1:

    P = Σ_(i=0..ell) [ell!/(i!(3ell−3i)!)] Π_(j=2i+1..2ell)(z+j) t^i,
    Q = Σ_(i=0..2ell) [(2ell)!/(i!(6ell−3i)!)] Π_(j=2i+1..4ell)(2z+j) t^i.

To retain integers, multiply P by (3ell)!, Q by (6ell)!. Let R_ell(r) be their scaled Sylvester resultant (first 2ell rows from P, last ell rows from Q, descending t coefficients). Its degree in r is ≤8ell² because 2ell P coefficients each have degree≤2ell, and ell Q coefficients each have degree≤4ell. The following exact certificate extends the known pattern:

    R_ell(r)=(-1)^ell C_ell Π_(j=1..ell)(r+j)^j(2r+2j+1)^j B_ell(r),

where C_ell is positive integer and EVERY coefficient of the primitive integer polynomial B_ell is strictly positive. All coefficients and positive factors are stored in [the exact certificate JSON](https://github.com/eliottcassidy2000/each-problem/blob/3dfca8f6188d44eaabe173d377a75136d6a20cd2/laurent-moments/archive-S253-complement-strip-4-to-8-certificate.json), ascending degree.

     ell | resultant degree | residual degree | exact evaluations
       4 |  64 |  44 | 129
       5 | 100 |  70 | 201
       6 | 144 | 102 | 289
       7 | 196 | 140 | 393
       8 | 256 | 184 | 513

Total 1,525 exact integer Sylvester determinants of the new strips. Reconstruction by Newton differences is exact: evaluate at r=0,…,8ell², form Δ^jR(0), expand Δ^jR(0)/j! times falling factorial (r)_j. Division by j! is exact here because a polynomial in Z[r] has integer coefficients in the falling-factorial basis. If using rational arithmetic, it is also directly valid. The resulting coefficients satisfy exact linear-factor division with zero remainder, then positive-sign gcd extraction; the full residual list gives the positivity certificate. Since the identity holds at more than the polynomial degree bound, this is a univariate identity proof holding for all r, not a sampled sign trend. The original ell=1,2,3 controls give degrees4,16,36 and residual2,10,24, matching S253. The new residual degrees satisfy 3ell²−ell; all coefficients checked, not assumed by pattern.

Thus for every r≥2 and h=r+ell with ell=0,…,8 the complementary block is invertible and the full response multiplication Smith partition is

    (0^(ell+1),1^(r−1)).

The old four strips are now nine. This does not assert the positivity pattern at ell≥9 or noncancellation at physical x≥1.

## 2. A separate integral theorem: when does a special-fiber centralizer lift?

Let A=k[[δ]], k characteristic zero, O=A[t]/P for an Eisenstein monic P of degree r≥2. O is a DVR, t uniformizer, valuation v(t)=1, v(δ)=r. Let R∈O have t-order r−1, exactly the S253 carried Laurent element. Set M=End_A(O), C=Cent_M(M_R)=O acting by multiplication, as S253 proved (R generates Frac(O) since gcd(r,r−1)=1). Define the A-linear commutator operator D(X)=[M_R,X].

**The full Smith exponents of D are**

    0 repeated 2r−2;
    1 repeated (r−1)(r−2);
    infinity (zero diagonal entry) repeated r.

In particular there is no depth-two commutator obstruction. The special centralizer's extra dimensions are exactly one-layer obstructions, for any Eisenstein coefficients and any unit multiplying the carried element R of valuation r−1.

### Proof of the discriminant-length identity

We give a slightly more general length computation, valid whenever gcd(r,ν)=1, ν=v(R)>0, so L=Frac(O)=Frac(A)(R). The powers R^j, j=0,…,r−1, have valuations νj with distinct residues modulo r. In basis 1,t,…,t^(r−1), factor δ^(floor(νj/r)) from column R^j. The remaining column has leading nonzero modδ entry in row of degree νj mod r; all rows of lower degree reduce to zero, by valuation. Permuting columns by these distinct degrees makes the residual matrix triangular with unit diagonal. Consequently

    length_A(O/A[R])=Σ_(j=0..r−1) floor(νj/r)=(r−1)(ν−1)/2.

M carries the unimodular trace pairing tr(XY) (matrix units pair with their transposes), and C is saturated since a commuting relation over a domain is torsion free. The annihilator Cperp for this pairing equals the intersection of M with the image of D over the fraction field: over a splitting field, R has distinct eigenvalues, so the diagonal centralizer and off-diagonal commutator directions are orthogonal and complementary. Restriction of the unimodular pairing gives a surjection M→C^* (because C is an A-direct summand as module), kernel Cperp. Under it the image of C has determinant the field-trace discriminant disc(O), so the index length of C+Cperp in M is v_δ disc(O).

The restriction D|Cperp is full-rank over the fraction field with determinant, up to sign, Π_(i≠j)(λ_i−λ_j) = ±disc(A[R]), where λ_i are the distinct conjugates of R. Over A, D injects Cperp into Cperp, and D(M)/D(Cperp)≅M/(C+Cperp), because kernel D=C. Subtracting the two index lengths yields

    length_A(Cperp/D(M))
       = v_δ disc(A[R])−v_δ disc(O)
       = 2 length_A(O/A[R])
       = (r−1)(ν−1).

The second equality is just the change-of-basis determinant squared in the trace Gram matrix. The torsion part of coker D is exactly Cperp/D(M), since Cperp is saturated. This proves the advertised length without any monomial model assumption.

### Exact partition at ν=r−1

S253 shows R modδ is c t^(r−1) with c a unit, a rank-one square-zero operator. Its centralizer dimension is r²−2r+2, so the special-fiber commutator rank is 2r−2. The generic rank is r²−r. Therefore the number of strictly positive finite Smith exponents is (r−1)(r−2). Their sum by the length theorem is (r−1)(r−2) as well. Each is a positive integer, so each is exactly one. The kernel rank r gives the zero entries. QED.

## 3. Named precision and gluing implications

For any n≥1, the length of the commuting kernel modulo δ^n is exactly

    nr + (r−1)(r−2).

Indeed in Smith basis the actual centralizer contributes r freely chosen δ^n registers, and each nonliftable direction contributes only a single final digit δ^(n−1). In particular every matrix commuting modulo δ^n reduces modulo δ^(n−1) to the *actual* centralizer's image, for n≥2. This is sharper than a dimension difference; the lift obstruction is a single carry step. At ternary collision r=3 the two extra directions are precisely S253's e≠d and i≠o in the five-dimensional interface. Both cannot survive even to the second level, while the central switch lifts.

This is an algebraic transport result, not an assertion that all three liftable directions correspond to physical tournament operations or supply positive-x Laurent returns.

## 4. Verification recipe (exact integer, no SymPy required)

For each ell the certificate is reproducible by the following pseudocode; integer divisions are checked:

    fac(n)=n!
    coefficients(l,z):
      for i=0..l:
        c_i=fac(l)*fac(3*l)/(fac(i)*fac(3*l-3*i))
             * product(z+j, j=2*i+1..2*l)
      return reversed(c)
    for r=0..8*ell*ell:
      P=coefficients(ell,2*r+1)
      Q=coefficients(2*ell,4*r+2)
      S=zero matrix of dimension 3*ell
      insert 2*ell shifted rows of P, ell shifted rows of Q
      y[r]=Bareiss_exact_determinant(S)
    reconstruct coefficients as sum_j (Δ^j y[0]/j!)*falling_factorial(r,j)
    assert degree≤8*ell*ell
    for j=1..ell:
      repeat j times exact divide polynomial by (r+j) and (2r+2j+1)
    multiply by (-1)^ell; assert every coefficient>0
    extract positive integer gcd C; match primitive B in certificate.

Bareiss forms each next subdeterminant as (a_ij*pivot−a_ik*a_kj)/previous_pivot, exact at every step; pivot swaps track sign. The direct integer execution of this recipe produced the published list. No empirical floating fit is involved.

## 5. Archive provenance and links

S253's integral lane already proves the universal index16, affine index32 and seven-read Smith factors noted during S252 pass183. We credited it in an [explicit provenance amendment](https://github.com/eliottcassidy2000/each-problem/commit/86717be1619fb94d4b70b0bcbfd205e8c1e917d2); the all-transitive unimodular basis, radius lower bound and exact locality window were the independent additions, not the prior lattice law.

- [March 25 S2](https://github.com/eliottcassidy2000/math/commit/5785a1fe6d96801f95c3bb6a2d03686ec798de83): lossless codec's adaptive predictors and header debt. Here falling factorial reconstruction plus exact primitive coefficient compression preserves the polynomial, rather than trusting sample accuracy.
- [July 6 S9](https://github.com/eliottcassidy2000/math/commit/7c5ce975542a0a5210b2c2b5f86671d72d39cb50): circle-floor dichotomy retains tight phase coupling when scalar margins fail. The trace dual lattice is the missing coupling in comparing generic and specialized centralizers.
- [July 17 S363](https://github.com/eliottcassidy2000/math/commit/3da711d23e2c45df51bdeee6e5fdce4b162a0e41): BONF5 dilation invariance rules out an absolute threshold; normalize to primitive shape instead. Here we factor parameter-independent boundary roots and compare primitive resultant, not a large-r empirical threshold.
- [Shannon Opus S80](https://github.com/eliottcassidy2000/each-problem/commit/0f26e1d5586b6292e35d2763b42f92eb143708bd) asks whether a polynomial counter can be retained as a second radix register. The commutator theorem gives exact information-age separation at all Eisenstein ranks: the singular-only directions never accumulate a second persistent digit; the genuine centralizer retains all deeper digits. This is a mathematically explicit restriction on a candidate carried register.
