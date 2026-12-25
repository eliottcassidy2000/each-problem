# Two parity strands of the marked Hamilton polynomial

Source [S86](https://github.com/eliottcassidy2000/math/commit/3612d9a5f86e055287509f89760611480fceb34e). Correction: the identity F_(-n)=(-1)^(n+1)F_n makes the odd-index Fibonacci strand symmetric about zero and the even-index strand antisymmetric. Both strands satisfy the doubled recurrence G_(k+2)=3G_(k+1)−G_k, since the squared Fibonacci transition has trace 3 and determinant 1. This is a representation-level parallel to converse parity, not an equality of tournament and Fibonacci sequences.

Let F_T(z)=Σ directed Hamilton orders z^asc, as in [S80 transfer](https://github.com/eliottcassidy2000/each-problem/commit/ce5cbfafd4e119f65d273e9cfbb408c9db1645fa). Reversing the order gives F_(T^op)(z)=z^(n−1) F_T(1/z). Thus the palindromic and antipalindromic parts of the ascent polynomial have exactly the even and odd Walsh modes respectively. In particular F_T(1)=H kills odd modes, but F_T(−1) has pure parity n−1. This is a literal route between the two strands: at even n, the signed specialization restores the top level that H necessarily loses. A single writhe function and H are members of two eigenspaces, not bases spanning those spaces (each dimension 2^(M−1) for M>=1).

## Exact maximal-degree coefficients

Fix an unordered spanning Hamilton path support F of e=n−1 edges, pick a traversal with a ascents and traversal sign product s relative to the cube's edge convention. Exactly two linear orders have this support, namely this traversal and its reverse. Its full-degree Walsh coefficient in F_T(z) is therefore

2^(1−n) s [z^a+(-1)^(n−1)z^(n−1−a)].

At z=−1 the bracket is 2(-1)^a, independently of traversal orientation. Every spanning Hamilton path support has coefficient magnitude 2^(2−n); no other support of degree n−1 can occur. There are n!/2 such physical supports. Hence the signed specialization has exact degree n−1 at every n>=2, and its top-shell Parseval energy is n!·2^(3−2n). In the even orders this energy lives entirely in an eigenspace missing from H. In odd orders F(1) and F(−1) both have full degree, but the named coefficients differ by the ascent parity sign.

Replay: exhaustive orientation-cube transforms n3..6, 33,864 masks; every wrong-parity coefficient was zero, and the number of live maximal supports/energy was
3: 3, 0.75
4: 12, 0.75
5: 60, 0.9375
6: 360, 1.40625.

This complements [closure filter](https://github.com/eliottcassidy2000/each-problem/commit/154d4efa86b3500d36bc0d7f73075e52a2721039) and the signed path reference in [Ramanujan's tilt law](https://github.com/eliottcassidy2000/math/commit/f883433f9c032531633554cd31deef9d9783a9c1). One cannot infer full orientation from a single scalar sign read; the formula explicitly retains the physical support before projection.
