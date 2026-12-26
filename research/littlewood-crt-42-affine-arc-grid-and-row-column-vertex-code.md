# The literal 2×3×7 arc chart is affine, not cyclic: a 64-word parity kernel

Transfer 730/5413, Kind-Pasteur March 16 S116n3 ([source](https://github.com/eliottcassidy2000/math/commit/a757bfbbfd7762b3a52615bde414203d767aeb23)). The source correctly decomposes Z/42 by CRT and notes 21 odd residues and 21 undirected pairs on seven vertices. It incorrectly identifies a single H mod 42 reading (at most 21 outputs) with 21 independent binary comparison bits. It also confuses componentwise ring multiplication with a group operation on zero-containing axes. The repair is a genuine geometric arc chart and three separate linear checks on the whole board.

## 1. The actual arc chart

For vertices in F7, ordered pairs of distinct vertices can be written uniquely

    (x,y)=(m−d,m+d), d=(-1)^s 2^r, s∈Z/2, r∈Z/3, m∈F7.

The unsigned pairs keep (r,m); each tournament selects one s in each cell. This is exactly 42 oriented arcs and 21 binary cells, not one 21-state observer. The incidence geometry is governed by AGL(1,7)=C7⋊C6, acting by (m,d)→(am+b,ad). It is sharply transitive on ordered pairs and its square-multiplier subgroup C7⋊C3 acts sharply transitively on unordered pairs, preserving the Paley orientations. Unlike the CRT additive group, neither affine group is cyclic. The old step-2 orbit is a 21-cycle on odd residues but no permutation of seven vertices induces an element of order 21 on its pairs: such a vertex permutation would need both a 7-cycle and a 3-factor in its order, impossible. So numerical CRT steps need not respect arc incidence. The source's unit group C2×C6 is abelian of order 12, not the nonabelian dihedral group of order 12; equal cardinality is not equivalence.

For all odd primes p use half-distances d=1,...,q=(p−1)/2 and midpoint m∈Fp. One may order the three rows differently from the powers-of-two chart; all code results below are invariant under row permutations.

## 2. Row, midpoint and vertex checks

Fix any reference tournament and write f_d(m)∈F2 for a reversal at cell (d,m). Read all row parities, all midpoint-column parities, and the parity of the number of reversed edges incident to every actual vertex. A pair of charts agrees on these readings iff its difference is in the code C_p:

    Σ_m f_d(m)=0 for every d,
    Σ_d f_d(m)=0 for every m,
    Σ_d [f_d(v−d)+f_d(v+d)]=0 for every v.

**Theorem.** For p≥5 the check rank is q+2(p−1); the nullity is (q−2)(p−1). At p=5 there is no kernel; for every p≥7 this is a binary code of minimum distance exactly eight. At p=7 its weight enumerator is 1+21z^8+42z^12, hence precisely 64 charts agree in each realized check fiber. Any 6 entries of any ONE row resolve the ambiguity given the original checks.

Rank proof: in R=F2[X]/(X^p−1), row parity removes the trivial frequency (evaluate at 1). On each nontrivial pth root ζ, the midpoint and vertex reads become two coefficient rows (1,...,1) and (w_d), w_d=ζ^d+ζ^(−d). All w_d are distinct: equality means ζ^d is a root of the quadratic with roots ζ^e,ζ^(−e), hence d=±e modulo p. Thus the two rows have rank two at every nontrivial character, and all p−1 characters survive because X^p−1 has simple roots in characteristic 2. Counting after scalar extension yields the stated binary rank. It also proves the exact decoder: keep q−2 chosen rows (p−1 entries each since their row parity is known); solve the two equations for the two remaining rows at every nontrivial character, and use row parity at the trivial one. The number of extra bits equals the dimension and is optimal even for an arbitrary adaptive binary observer on a check fiber. At p=7 one row is enough, six entries. The two alternative rows cannot both be zero at a nontrivial frequency without the first being fixed.

## 3. Minimum distance: a finite linear proof valid for every prime

A nonzero codeword satisfies even incidence in the bipartite graph of row names versus midpoint names. Every edge in that graph is a marked cell. Its support decomposes into even cycles. Weight 2 is impossible. At weight 4 it is a rectangle on two distinct rows a,b and two midpoints m,n. Vertex parities demand the equality of the translates m+{±a,±b} and n+{±a,±b}. A four-element set cannot be invariant under a nonzero translation of Fp for p≥5. Thus weight 4 is impossible.

Weight 6 would have to be a single six-cycle of three distinct rows and three distinct midpoints. Translate one midpoint to zero. Its six cells are (a,0),(c,0),(a,m),(b,m),(b,n),(c,n). Every endpoint of the six physical edges must be paired with an equal vertex, by vertex evenness. There are four distinct endpoints within each midpoint column; no equality is possible inside a column. Consequently exactly two pairs connect each pair of columns. This gives only binom(4,2)^3·2^3=1728 pairings. Every paired equality is a homogeneous integer linear equation in (a,b,c,m,n). For each pairing, at least one of the forbidden linear forms a,b,c,a±b,a±c,b±c,m,n,m−n lies in the row space over every Fp with p≥5. This is a finite exact check, detailed below; such a form must vanish, contrary to the distinct nonzero rows up to sign and distinct columns.

Every row of each six-by-five constraint matrix has Euclidean norm at most √6 (one signed difference of endpoints), and each forbidden form has norm ≤√2. Every square minor of either the constraint or augmented matrix has absolute value ≤6^(5/2)<89 by Hadamard. Thus all ranks and row-space membership tests are characteristic-independent for primes ≥89. Checking 5,7,...,83 and one prime above the bound suffices; the replay also checks 89 and 101. For each tested prime, all 1728 pairings are rejected, with rank histogram {2:1,3:21,4:375,5:1331}. There is no untested large-prime asymptotic assumption.

Explicit weight eight at all p≥7: use row pair {1,2} at midpoints 0,5 and row pair {2,3} at midpoints 1,4. Rows and columns even; vertex sum vanishes by the Laurent identity

    (1+X^5)(w_1+w_2)=X(1+X^3)(w_2+w_3)
    where w_d=X^d+X^(−d) in characteristic two.

Both sides equal X^(−2)(1+X)(1+X^3)(1+X^5). The four midpoints and the three rows are distinct. So the minimum is 8, not merely a lower bound.

Pairing replay (subsets and permutations taken literally):

    columns = [(±a,±c), (m±a,m±b), (n±b,n±c)]
    for A,B,C in combinations([0,1,2,3],2)^3:
        # A names endpoints in col0 sent to col1, B col1→col2, C col2→col0
        for swap in {0,1}^3:
            matrix = []
            for i,j,U,V,s in [(0,1,A,complement(B),swap[0]),
                               (1,2,B,complement(C),swap[1]),
                               (2,0,C,complement(A),swap[2])]:
                for k in {0,1}:
                    matrix.append(coeff(columns[i][U[k]]) -
                                  coeff(columns[j][V[k XOR s]]))
            for p in primes(5,101):
                R = rref(matrix,p)
                assert any(reduce_to_rowspace_zero(form,R,p)
                           for form in forbidden_forms)

Tested all 23 primes 5 through 101, 39,744 pairing checks. Thus this small replay proves min distance for all relevant primes.

## 4. The seven-row/column ambiguity and its real symmetry

Direct enumeration of all 2^21 charts, with lexicographic (d,m) cells indexed by (d−1)·7+m, yields weight histogram {0:1,8:21,12:42}. A kernel basis in integer-mask convention is 54315,97405,158928,281994,544575,1067605. There are 15 independent checks and 2^15 realized check vectors, each labeling precisely 64 charts. The [21,6,8] code corrects up to three raw cell errors or detects up to seven, if the actual check vector is independently known; this is a classical Hamming-distance assertion, not assuming check bits themselves reliable.

Under the actual affine group the nonzero words split into four orbits: (representative mask, size, weight)=(54315,21,8),(97405,21,12),(386524,14,12),(456049,7,12). This is the literal 21-cell structure; unlike indexing by H mod 42, the group action comes from the named vertices. Exhaustive kernel test also confirms that any six bits of one row have 64 distinct outputs across those 64 words, by the proven decoder.

## 5. Related archive lenses and bounded claims

- [Frobenius midpoint compressors](https://github.com/eliottcassidy2000/math/blob/b062eb5d11bf494acc9e6fe36e5362eb964115e1/research/project04-frobenius-midpoint-lexicographic-tournaments-and-automorphisms.md): the earlier order-21 nonabelian midpoint theory concerns vertices of a different tournament; here the Frobenius group actually indexes the edges of order seven.
- [Three-adic Sierpinski arc flips](https://github.com/eliottcassidy2000/math/blob/b062eb5d11bf494acc9e6fe36e5362eb964115e1/01-canon/theorems/THM-4754-three-adic-sierpinski-tournament-collatz-arc-flip-steiner-midpoint.md): multiplication carries an affine action, rather than an unmarked residue statistic.
- [Dyadic midpoint parity pooled read](https://github.com/eliottcassidy2000/math/blob/b062eb5d11bf494acc9e6fe36e5362eb964115e1/research/dyadic-midpoint-parity-physical-pooled-error-budget.md): Hamming distance is a certificate for actual bits, distinct from a scalar numerical echo.
- [Peer's Fano gauge census](https://github.com/eliottcassidy2000/each-problem/commit/d4cab7d1a4d754ab7e416c3cffc3ca6fea4e0249): a genuine binary incidence code of 16 optimum orientations, contrasted with this 64-word nullspace of a 21-cell observer. No equality of the codes is asserted.

H mod 42 has at most log₂21 bits and often much less; it is not a full reading of any 21 independent bits. The new check bank is lossless only after the indicated extra bits. The affine edge chart and parity code do not prove either forbidden H-value, Collatz, Chan–Pak or a general tournament reconstruction from H. The next test is a higher-order marked statistic that breaks the residual code with fewer bits for restricted families, e.g. the Fano orientation cube.
