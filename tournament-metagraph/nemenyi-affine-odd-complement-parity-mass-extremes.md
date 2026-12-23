# Odd complement affine groups: sharp parity-mass maximum and exact fixed-orbit slack

Source: [S115 odd-eighth group analysis](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session115_odd_eighth_classifications_20261030/switching/ODD_EIGHTH_GROUPS.md). In dimension d it gives the odd-order proportion in V ⋊ H, V=F2^d, H<=GL(V) of odd order, as E_h[1/|Fix_V(h)|]. We refine this into a sharp all-dimensional orbit-sensitive extremal law.

Let M=2^d, F(h)=|Fix_V(h)|, o the number of H-orbits on V, and E the even-order proportion in V⋊H. Burnside gives E_h F=o. Then
```
E = (o-1)/M + E_h[(F(h)-1)(M-F(h))/(M F(h))].
```
This follows by subtracting the chord identity pointwise: (1-1/F)-(F-1)/M=(F-1)(M-F)/(MF). Thus the precise slack measures nonidentity elements fixing some nonzero vectors but not all of V. It is never negative.

In particular, for every d>=1 and odd complement,
```
2^(-d) <= even-order proportion <= 1-2^(-d),
2^(-d) <= odd-order proportion <= 1-2^(-d).
```
The lower even-order bound follows from o>=2, and the upper from F<=M. Equality at the lower even-order extreme is equivalent to H acting regularly on V\{0}: o=2 is transitivity on nonzero points and the slack vanishes iff each nonidentity fixes no nonzero vector. This is attainable by a Singer cyclic group, but does not require that group to be cyclic. The upper even extreme occurs iff H is trivial because average 1/F reaches 1/M only if F=M for every h, and the action is faithful. These are sharp at every dimension.

For d>=2, if 1<F<M then F is a power of two in [2,M/2] and
```
(F-1)(M-F)/(MF) >= 1/2-1/M.
```
Indeed the expression equals 1+1/M-F/M-1/F; the convex function F/M+1/F reaches its maximum in the stated interval at an endpoint, both yielding 1/2+2/M. Thus
E >= (o-1)/M + (1/2-1/M) Pr_h(1<F<M).
For d=3 every partial fixed space has size 2 or4, so this inequality is an identity. The inherited four eighths now have a structural decomposition: H=1 has o=8 and no slack, Singer C7 has o=2 and no slack, C3 has o=4 and partial-fixed fraction2/3, and 7:3 has o=2 and partial-fixed fraction2/3. This yields 7/8,1/8,5/8,3/8 respectively.

The distinction between vertex-orbit count and partial fixed-mass slack echoes S105 exact refresh spectrum, S111 socle rigidity probabilities and S93 named port fixed-time moments. These formulas price the actual group-action family, not arbitrary tournament switching groups or a physical LRC endpoint weight. No octonion, Collatz or unrestricted group-classification claim follows.
