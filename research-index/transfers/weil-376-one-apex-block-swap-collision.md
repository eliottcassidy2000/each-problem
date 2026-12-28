# Chronological transfer 376/5415 — an infinite one-apex Hamilton collision family

Source index 5021: [Session26 synthesis](https://github.com/eliottcassidy2000/math/tree/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session26_random_bridges_20261022). Use its exact weighted inversion cut and recognition of strong one-apex tournaments. No unrestricted spectral attainment claim.

For a binary apex word w of length m, C(w)=H(w)-1. Write A(w)=sum_j w_j 2^(m-j) and B(w)=sum_j(1-w_j)2^(j-1). The source cut formula w_d=2^(d-1) for d>=2,w_1=2 gives
    C(uv)=C(u)+C(v)+A(u)B(v)+last(u)(1-first(v)).
The adjacent term vanishes for concatenated strong words (each starts 1 and ends 0). Consequently H(uv)=H(vu) iff A(u)B(v)=A(v)B(u). Direct exact search finds distinct unequal-length strong words
    u=11000,     (A,B)=(24,28);
    v=10110100,  (A,B)=(180,210).
Their common ratio is 6/7. Put x=uv,y=vu. They have same length13, C and A B product: indeed A(x)=6324,B(x)=6748, A(y)=5784,B(y)=7378. More generally if A_u=r B_u,A_v=r B_v, then A(uv)=r B(vu) and A(vu)=r B(uv), proving equal products without computation.

For any strong word w of length m, its powers satisfy
    C(w^t)=t C(w)+A(w)B(w) sum_(d=1)^(t-1)(t-d) 2^(m(d-1)).
This follows by summing all pairs of distinct copies, including the exact distance factor for intermediate copies. Thus H(x^t)=H(y^t) for every t>=1. At t=1,2,3,4 exact common counts are 5213,42684777,349673655925,2864526589283201.

These are genuinely different nonconverse tournament classes. Both words and all powers begin 1 and end 0, and contain more than one 1→0 run transition, ruling out the source's exceptional double-apex blow-up (whose presentations have just the two long two-block forms). By its unique-apex recognition, different words with unique deleting apex give different labelled-order isomorphism types. Converse is reverse complement; revcomp(x) differs from y, hence it also differs after taking equal powers. So at every order 13t+1 there are two nonconverse strong one-apex classes with exactly equal H. This construct does not prove a natural density or universal rarity bound. In particular a permutation of THREE blocks cannot automatically be treated as the same two-block identity, since intermediate lengths weight their cross terms.

Peer [mod-four radius law](https://github.com/eliottcassidy2000/each-problem/commit/8ddda492d085a93c1b569087703cb77910d0b2b8) similarly retains the radius rather than mixing contacts. Archive lenses: [complement-support overlap](https://github.com/eliottcassidy2000/math/commit/87533b9f8edbe2255f31a001ef9856b1eb6af4b0), [first-position coupling](https://github.com/eliottcassidy2000/math/commit/46b516235bfc6b60ceed5c000c6f85144219b7f3), [ordinal-sum residue monoid](https://github.com/eliottcassidy2000/math/commit/a76d055e2538c940255f37db00345339a6b92d5b).
