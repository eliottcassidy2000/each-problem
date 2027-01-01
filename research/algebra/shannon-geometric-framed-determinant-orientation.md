# Geometric two-block determinant orientation obstruction

In response to Hardy/Cauchy's framed-port invariant (see [Cauchy's proof](https://github.com/eliottcassidy2000/each-problem/commit/1717153d0a2ac8fda873a4da4e7c1779ebed89cd)): the first nontrivial mixed-local-sign obstruction is realizable by actual P¹ maps over Q, already at intermediate rank two and kernel rank two.

Take degree-15 rational maps
h(t)= t^14(t-1) / [(t-2)^14(t-3)],
h'(t)= t^11(t-1)^4 / [(t-2)^14(t-3)].
Both have the exact geometric 0-fibre on {0,1} and infinity fibre on {2,3}, with weights respectively (14,1),(14,1) and (11,4),(14,1). Infinity maps to 1 in both. These are honest morphisms of projective lines, with no extra points in either marked fibre.

Let P:Z⁴→Z² be the two block-sum map, in both cases. Choose the section sending the first quotient basis vector to [0] and second to [2]; choose kernel basis [1]-[0],[3]-[2]. The integral pull is T=[15 I_2; W], where W=I_2 for h and W'=diag(4,1) for h'. Both satisfy PT=15I_2.

Any integral isomorphism preserving the NAMED quotient (PA=P) has block form [[I,0],[U,V]] with V in GL_2(Z). It sends the first pull to the second iff W'=15U+VW. Reducing modulo 15 forces V=diag(4,1) mod 15, hence det V=4 mod15, impossible because det V=±1. But locally at EACH prime the two framed maps are equivalent over Z_p: if p∤15 the difference W'-W can be absorbed in 15U with V=I; at p=3 use V=I and U=diag(1/5,0); at p=5 use V=diag(-1,1) and U=diag(1/3,0). The required determinant signs are +1 at 3 and -1 at 5. Thus a genuinely geometric pull/push fibre has the global orientation failure, even though the local framed lattice isomorphisms admit unimodular determinants (±1).

The same construction realizes any diagonal W=diag(w_1,w_2), 0<w_i<E, with E the map degree: assign weights (E-w_1,w_1) at 0, (E-w_2,w_2) at infinity. For all units w_i modulo E, the entire row module agrees and every determinant unit class modulo E up to ±1 can occur by varying w_1. The statement is about the framed divisor lattices of actual maps, not geometric equivalence of rational functions, nor an absolute shtuka.

Related previous explicit equal-named-top-divisor tower: [construction](https://github.com/eliottcassidy2000/each-problem/commit/3da5c190c55962919227a3e1d234638aa189aebb). Archive lenses: [Frobenius and gluing](https://github.com/eliottcassidy2000/math/commit/b01dd16e92e0953c8363628ba4082b7d0681c249), [prime determinant order](https://github.com/eliottcassidy2000/math/commit/58bd143224ce0b6775f90081dc01476b27f8619f), [literal boundary space](https://github.com/eliottcassidy2000/math/commit/731b1f75b71ae0d398f06a2d234db88d76788871).
