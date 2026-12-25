# Transfer 362 — KPS March 6 S23b: a marked rank-one resolvent, and exactly when parity survives

Source: [archived deletion recurrence and determinant search](https://github.com/eliottcassidy2000/math/commit/a3265ed8f3f9011aec42759f64570272570bee28). Transfer 361 already gives a cut-block proof for uniform symmetric edge weight r. This transfer identifies an exact deformation law and a sharp local classification.

Work in R = K[z_i : i in U]/(z_i²) for U the unmarked vertices, where K is a characteristic-zero field (the identities without division by 2 are integral). Write Z=diag(z_i), S for the skew matrix restricted to U, and s_a for its marked row from root a. Let T=s+r ww^T on distinct vertices, with arbitrary scalar weights w_i including roots. Diagonal entries do not affect a squarefree path. Define

 D=(I-SZ)^(-1), U_a=1+s_a Z D 1,
 V_a=w_a+s_a Z D w,
 W=w^T Z D 1, Q=w^T Z D w.

The vectors 1,w in these definitions are restricted to U. All inverse series terminate by nilpotence. For the ordinary rooted start-path polynomial, with the empty path contributing 1, expansion by the first r-edge gives

 F_a(r) = U_a + r V_a W/(1-rQ).

Indeed before the first marked r-edge the initial skew block ends with weight w, each intermediate skew block has both endpoint weights w, and the final block has its first endpoint weighted by w. Distinctness of all sites is enforced by the squarefree variables. Equivalently the formula is the rank-one resolvent identity. With the final endpoint weighted by w, the path polynomial instead is G_a(r)=V_a/(1-rQ).

For the signed two-root cover M, reverse the entire left path before multiplying. The inclusion sign turns every skew factor back into the starting orientation and every symmetric factor into its negative. Hence M_ab(r)=[z_U] F_a(-r)F_b(r). Its odd part is exactly

 (M_ab(r)-M_ab(-r))/2 =
 [z_U] r W (U_a V_b - V_a U_b)/(1-r²Q²).

In particular the obstruction is one named two-row wedge, not a general Pfaffian or ordinary determinant of a numeric matrix. For terminal-weighted paths the complete polynomial is

 [z_U] G_a(-r)G_b(r) = [z_U] V_a V_b/(1-r²Q²).

Thus rank-one symmetric perturbations retain the even-power symmetry if the terminal weights agree with their physical edge weights. For w=1 this recovers the archive and the leading top term (n-2)! at even n. More generally each term Q contains at least one z. The coefficient of r^q for q even is [z_U] V_a V_b Q^q in the weighted case, exactly zero for q odd.

## Sharp classification by three-site cards

Over a field of characteristic zero, suppose nonzero terminal weights w_i are fixed and the symmetric perturbation B is arbitrary on distinct pairs. If the weighted signed cover is even in r for all induced three-site cards with marked a,b and unmarked i, its linear coefficient must vanish. Direct expansion gives w_i(w_a B_bi-w_b B_ai)=0. Therefore for each i, B_ai/w_a is independent of a≠i. Symmetry then forces B_ai=c w_a w_i for a single c. Conversely the resolvent proves this condition sufficient at every order: absorb c into r. This includes the unweighted conclusion that all off-diagonal B entries must be constant if the observer is required on every marked induced card. The nonzero-weight assumption is for necessity; the rank-one sufficiency and odd-part formula need no such assumption.

This is a formal squarefree exact identity, not a polynomial-time determinant for an arbitrary fixed numeric Hamilton count: the ring itself has dimension 2^|U|. It settles the mechanism the earlier ordinary determinant search did not find.

## Links
- [Mixed-sign Gram dead end](https://github.com/eliottcassidy2000/math/commit/7f83a45fe9f53f3ceeb9b695bc7286b622a94c93): positivity cannot be asserted for the signed wedge.
- [Sylvester product orbit](https://github.com/eliottcassidy2000/math/commit/b1beaba755dbad891e2ad28e1a9e372257635a0e): reciprocal products become finite after the squarefree truncation, but no arithmetic identification follows.
- [Pentagon cycle-space match](https://github.com/eliottcassidy2000/math/commit/db5c7ce52974aa1f71820b7de020931f1483317b): distinguish a named match from a numerical match.
- [Named Cayley port](https://github.com/eliottcassidy2000/each-problem/commit/77de4c05ac1b8823f825a23c6926de779fb99430): another marked low-rank wedge survives when unmarked spectral data tie. Here the squarefree path resolvent, not an ordinary Cayley matrix, carries the wedge.
