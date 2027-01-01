# S71j transfer: the Hadamard corner count is not a dissection

Actual [S71j source](https://github.com/eliottcassidy2000/math/commit/213abb58b3d710bbc6766e0fc6f3518c33cc74aa) read (script and complete output). It compares weighted k-nacci, trinomial Pascal, Fano/Baer counts, PSL(2,4)=A5 and simplex/cube nesting. Several speculative identifications in its print statements are not theorems: the ordinary Walsh grading is not a C3 Fourier decomposition, distinct F4 cube roots are not equal, and two opposed cycles on the same triple never coexist in one tournament. Here are exact corrections.

## The 7-simplex has overlapping facet-exterior caps

Normalize a Hadamard of order n+1 so first column is all ones; delete that column to get cube vertices v_i∈{±1}^n, with v_i·v_j=−1 and |v_i|²=n. Their simplex is exactly {x: v_i·x≥−1 all i}; volume fraction in the cube is (n+1)^((n+1)/2)/(2^n n!), not the source's printed √(n+1)/n! for general n. For n=7 this equals 2/315. There are 120 unused cube vertices, but they do not count disjoint simplicial corner pieces.

For n=3 the four facet-exterior caps {v_i·x<−1} are disjoint. For every Hadamard n≥7, two distinct rows agree on m=(n−1)/2 coordinates and disagree on m+1. Set x opposite to them on agreements and split the signs evenly on disagreements; since n≡3 mod4, m+1 is even. Both dot products are −m<−1; a small interior perturbation preserves both. Thus every pair of caps overlaps with positive volume.

In n=7, scale the cube to seven independent U[0,1] coordinates. A cap volume fraction is P(ΣU<3)=(3^7−7·2^7+21)/7!=82/315. For two caps write A as sum of the three agreeing coordinates and B sum of four disagreeing coordinates, after signed flips. Their intersection requires A+B<3 and A+4−B<3, i.e. A<1 and A+1<B<3−A. Integrate using A density a²/2 on [0,1], and symmetry of B about 2. F_B(a+1)=((a+1)^4−4a^4)/24. The intersection fraction is ∫_0^1 a²/2 [1−2F_B(a+1)]da=43/840. Hence the complement is not recovered by simply summing one cap per unused vertex, or even one cap per facet.

## Exact corner multiplicity, Sylvester order 8

The eight retained vertices C form a binary distance-4 code. The eight negatives −C have mutual distance4 and cross distance at least3 from C. The two families of disjoint radius-one Hamming balls cover all 128 cube corners. At x∈C no facet cap is violated. At x∈−C or x at distance one from −C, exactly one cap is violated (membership means distance≤2 to the corresponding negative codeword). At distance one from C, exactly three caps are violated: for a flipped coordinate j the three other codewords agreeing there yield distance2 to their negatives, by balance of each Hadamard column. Thus cap multiplicity histogram at cube vertices is 0:8, 1:64, 3:56, with no multiplicity2. Independently enumerated all 128 signs. The 56 are a literal multiple-incidence obstruction, not 120 disjoint corner regions.

## Correct weighted recurrence and projective flag

The dominant positive root λ_k(x) for weights 1,x,...,x^(k−1), fixed x>0, satisfies λ=x+1−(x/λ)^k for k>x (multiply the characteristic equation by λ−x). The root is increasing in k and tends to x+1; its gap δ has asymptotic δ=(x/(1+x))^k[1+O(k(x/(1+x))^k)]. Indeed fixed lower root bound >x gives an initial geometric estimate, then the exact equation gives δ/r^k=(1−δ/(x+1))^(−k)=1+O(kδ); substitute back. Here x=2 gives limit3, but the finite k=3 root is 2.467504..., not3.

A literal interpretation of 1+q+...+q^(k−1) is the count of projective points stratified by their first nonzero coordinate in an ordered coordinate flag: normalize that coordinate to1, giving q^j possible remaining coordinates. Powers count products of marked projective spaces. This is a graded set count rather than a C3 representation character evaluated at2: the representation ring satisfies x³=1, which evaluation at2 does not preserve. The finite field F4 and projective count 7 are real objects; no forbidden Hamilton result follows from equating their scalar counts.
