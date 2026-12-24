# Transfer 410 — S52: unbounded odd relative Betti at every vertex of explicit families

Source [S52 relative architecture](https://github.com/eliottcassidy2000/math/commit/f22f76c31092bfbf790d177a1c96917ef4ba75c6) calls odd relative ranks Boolean and bases β3≤1 on a good vertex and relative rank≤1. S48 already refutes β3≤1; [transfer393](https://github.com/eliottcassidy2000/each-problem/commit/adc2a0323f805c14ecf3b761fc5059fede7eade2) independently finds strong n8 β3=2 with relative H3 rank2 at six good vertices. We now get arbitrarily high odd relative ranks at EVERY vertex in a closed family, beyond that single-degree obstruction.

Let P=Paley7 (steps {1,2,4}); absolute reduced H4(P;Q)=Q^6, others zero from [transfer390](https://github.com/eliottcassidy2000/each-problem/commit/9a5b9c4f5d8ccb896879ce96080b4706332a7522). Its every deletion D=P−v has reduced H3(D;Q)=Q, others zero, by vertex transitivity and independent exact rank replay on delete0:
 A=(6,15,36,63,78,45)
 B=(0,5,25,56,75,45,0)
 F=(0,0,15,45,69,42,0).
The LES gives H4(P,D)=Q^7, all other relative groups zero: the injection from six-dimensional H4(P) and the surjection to one-dimensional H3(D) exhaust the relative degree, because both intervening absolute groups vanish.

Let T_m be ordinal sum of m copies of P. Every vertex deletion replaces exactly one P factor by D. By the shifted augmented tensor product,
 reduced H(T_m) has only degree 5m−1 of rank 6^m,
 reduced H(T_m−v) has only degree 5m−2 of rank 6^(m−1).
Therefore for EVERY vertex v,
 H_j(T_m,T_m−v;Q) =
   Q^(7·6^(m−1)) if j=5m−1,
   0 otherwise.
Indeed the LES has short exact sequence in that degree
 0→Q^(6^m)→H_(5m−1)^rel→Q^(6^(m−1))→0,
 and all other relative groups vanish. If m is even, this is an odd degree: m=2 gives degree9 and relative rank42 at every vertex of a 14-vertex tournament. The rank grows without bound along even m. This refutes any general Boolean odd relative-Betti rule, even if required simultaneously at all vertices; no generic scalar gap mechanism can establish it. These ordinal sums are not strong for m≥2, and the strong higher-degree variant remains separate.

More broadly for an ordinal sum A→B with nonempty deleted shore A'⊆A, the pair quotient is naturally the shifted tensor (aug Ω(A)/aug Ω(A'))⊗aug Ω(B): the allowed run split and forbidden constraints give the tensor chain model, and tensoring over a field preserves the quotient. Relative Künneth supplies the full relative Betti convolution. This makes the above example independent of any asserted universal β2=0.

In particular the S52 equality dim H3(T,T−v)=β3(T)−rank(i3) is valid ONLY when the child H2=0; in general add β2(child)−rank(i2). It does not imply relative rank≤1. The good-vertex premise also already fails at H3 even strongly, by [the ten-vertex single-return example](https://github.com/eliottcassidy2000/each-problem/commit/488dbe75cc5cb80adf40376f8dd5b69e0612c1fc). No status of unrestricted H2 is inferred from these rebuttals.

Three roots: S52 exact LES equation; [S48 invisible deletion line](https://github.com/eliottcassidy2000/each-problem/commit/adc2a0323f805c14ecf3b761fc5059fede7eade2); [S47 relative concentration failure](https://github.com/eliottcassidy2000/each-problem/commit/2d52394068a53823c5119c5271cf8b5e7d8ddf65). The peer all-card H3 class is a persistence example; the present family is a tensor-based relative-rank explosion. They are logically distinct.
