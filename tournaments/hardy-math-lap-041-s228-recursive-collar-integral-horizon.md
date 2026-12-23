# S228: exact factorial Smith law and finite modular horizon for arbitrary-depth collars

Source [S228 recursive compiler and linear summary](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session228_recursive_constructions_20261108/recursive/PROOF.md). Its rational dimension grows with depth. The new integral statement sharply distinguishes this from modular observation. It is on the span of actual profile polynomials, not an unrestricted recursive scalar compiler.

For physical nonempty T, its ordered path-cover polynomial Q_T(t)=sum pc_T(j)(t)_j belongs to Z[t] with zero constant. Transitive tournaments of each positive order realize t^j, so the integer span of these polynomials is EXACTLY t Z[t]. Let f_j=(t)_j for j≥1, an integral basis of that span. The archived unary cyclic collar acts by

    L p(t)=t[p(t+1)−p(t−1)]+t²p(t).

Observe h_k(p)=(L^k p)(1). A direct calculation gives
    L f_j=f_(j+2)+(2j+1)f_(j+1)+(j²+2j)f_j+j(j−1)f_(j−1).

Indeed shifted falling factorial differences equal j[(t)_(j−1)+(t−1)_(j−1)]; t times the second term equals f_j, and t f_(j−1)=f_j+(j−1)f_(j−1). Expand t² in the same basis. The j=1 downward coefficient is zero, so the zero-constant span is preserved.

**Theorem.** For k+1 successive observations h_0,...,h_k on the full integral span, the nonzero Smith factors are

    D_j=j!(j−1)!, j=1,...,k+1.

Proof: evaluation at 1 reads only f_1. A transfer path starting at j can decrease its index only by one at a time. To reach 1, it must traverse each downward gate r→r−1 for r=j,...,2, whose coefficient is r(r−1). Therefore every h_i(f_j) is divisible by D_j, is zero if i<j−1, and equals D_j when i=j−1 (only the descending path). Higher j>k+1 produce entirely zero columns. The matrix after dividing each retained column by D_j is lower unitriangular over Z. This gives exact Smith since D_j divides D_(j+1). The first entries are 1,2,12,144,2880,86400,3628800,203212800.

**Finite modular horizon despite unbounded rational dimension.** For modulus M≥2 define J=max{j≥1:M does not divide D_j}. Later factors are all divisible by M. Then the first J scalar reads determine the entire infinite unary collar sequence mod M, on every actual profile and on their integer span. Indeed all higher-index basis columns vanish mod M at *all* depths, and the first J rows recover D_j times each of the remaining profile coordinates by the integral unitriangular inverse, without dividing by nonunits. Every later read is an integer combination of these products. J fixed scalar reads are necessary on the span: choose a prime power p^e||M for which v_p(D_J)<e. The image under the entire observation sequence has a p-primary subgroup with J nonzero cyclic factors, because the first J row transform is unimodular. Fewer than J scalar linear observations modulo M cannot faithfully distinguish it (a subgroup of (Z/p^e)^r has at most r generators). This is not a minimal-query claim restricted to the subset of actual physical profiles. For prime M=p the exact horizon is p−1; for M=8 it is 3; for M=16 likewise 3. For arbitrary M, v_p(D_j)=sum_{l≥1}(floor(j/p^l)+floor((j−1)/p^l)), an explicit factorial valuation test.

Finite controls: 576 integer transfer checks for basis j=1..24 and depth0..23 confirm zero band, exact diagonal and each divisibility. Reproduce by starting coefficient vector e_j, iterating the displayed four-term nonnegative transfer and reading coordinate1. The all-order proof is the forced descending gates. In contrast to S226's fixed four-dimensional graft language and S227's actual dyadic ghosts, this unary collar language grows without bound over Q, yet has a finite exact modular memory due to factorial barriers. S210's different parity-Newton Smith gate supplies the earlier analogy, S215's cap index and S225's 8^j clock supply two more. Fermat's S5978 scalar/address distinction is complementary: this measures the actual linear response lattice, not density of realizable target counts. The modulus horizon covers ONLY unary collars (not general adaptive binary cyclic composition), and Chan–Pak remains open.
