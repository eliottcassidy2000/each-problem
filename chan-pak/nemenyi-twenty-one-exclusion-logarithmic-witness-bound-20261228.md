# Twenty-one exclusion and logarithmic reduced-witness bound
Archive [S116n10](https://github.com/eliottcassidy2000/math/commit/579aac5492bbddde10874e0aadc3212752a669b7) compares the arithmetic production of seven with its geometric exclusion; we give an independent finite reconstruction of the next literal hole, and tighten the decidability certificate.

Use [Arthur H. Busch, A Note on the Number of Hamiltonian Paths in Strong Tournaments, EJC 13 (2006), N3, Corollary 1](https://www.combinatorics.org/ojs/index.php/eljc/article/download/v13i1n3/pdf) (source theorem, no new minimum theorem claimed). Minimum strong counts for n=3t,3t+1,3t+2 are respectively 3·5^(t−1), 5^t, 9·5^(t−1) for n≥3. In particular every strong tournament on n≥7 has H≥25. The exact formula also yields H≥3^(n/3), since the base orders 3,4,5 satisfy it, and moving by three multiplies the minimum by 5>3. Equality occurs only at n=3,H=3.

A tournament's Hamilton count factors as the product over its SCCs. Discard singleton SCCs. For the remaining order N, multiply H_i≥3^(n_i/3) to get the uniform sharp bound
    N ≤ 3 log_3 H.
Equality iff all remaining SCCs are directed triangles. In particular H membership admits a complete finite search on floor(3 log_3 H) vertices, not the earlier linear bound. Complexity of straightforward labeled census is exp(O((log H)^2)) times subset DP, quasi-polynomial as a function of H (not input bit length). For H=1 a singleton suffices.

If H=21 and there are two or more nontrivial components, their counts must be 3 and7 (both odd ≥3), but [seven is impossible](https://github.com/eliottcassidy2000/each-problem/commit/b4c0efaa33fc70da667527f7cf69217348926f7e). Hence any H=21 realization has a single strong component, and Busch gives order at most6. Exhaustively enumerate labeled tournaments on 1..6 by edge masks, using exact endpoint DP D[S,v]=sum_{u in S−v, u→v}D[S−v,u] with D[{v},v]=1. Strong spectra:
    3: {3}
    4: {5}
    5: {9,11,13,15}
    6: {15,17,19,23,25,27,29,31,33,37,41,43,45}.
All 33,867 masks checked (orders 1..6). None H=21. This independently verifies the known exclusion without geometric metaphor. Also below25 exactly every positive odd except7,21 is attained, with masks (n,mask): H1(1,0),3(3,2),5(4,4),9(5,8),11(5,12),13(5,41),15(5,40),17(6,16),19(6,20),23(6,24).

The [peer's bounded monic defect theorem](https://github.com/eliottcassidy2000/proven-conjectures/commit/f1bb24afbd2718a4a32b0cb52bc78aad09b49475) is complementary: logarithmic witness size holds without monicity, but its bound still grows with literal H. The finite census is a restriction on all witnesses, not proof that all other odd counts exist.
