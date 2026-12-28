# Transfer 2480 — exact all-height consecutive Farey formula, no cardinality-free floor

Source https://github.com/eliottcassidy2000/math/commit/6595d3bff5b5d0c0517e9603ca40e5b4ee7a621a (mac-mini S32 HYP-2869): the archive's “any cluster” floor 3/π² for GOOD threshold 1/7 does not hold without a cardinality restriction. Here is the exact formula for E={0,...,N}, all N≥2q−2 with threshold 1/q (extension of the N=2q−2 rung of transfer 2459). 

Take neighboring Farey fractions a/b<c/d of order N, so bc−ad=1 and b+d>N. Set x=bt−a, y=c−dt. The cyclic successor of phase named i, 0≤i≤N, is i+b if i≤N−b, i−d if i≥d, otherwise i+b−d. The three destination ranges partition the names. Their positive circular advances are x,y,x+y; their total is dx+by=1. Each cycle of the permutation must wind by a positive integer, hence there is only one cycle and its advances give the actual sorted gaps. Thus the largest gap is max(x,y) when b+d=N+1 and x+y otherwise.

When b,d≥q the entire cell has maxgap≤1/q. When b<q, necessarily d≥q; adjacent to a/b the last threshold crossing is at distance
  (1/b−1/q)/d if b+d=N+1,
  (1/b−1/q)/(d−b) otherwise.
The right endpoint formula is the reflected version when d<q. There is never a cell having both denominators below q. Summing these contributions over all Farey cells gives the exact measure. Equivalently, for each reduced a/b with b<q, sum its left and right collar widths (including just one side at 0 and 1). Since N−b<d≤N, at fixed q we get
  μ_N = (2/N) Σ_{b<q} φ(b)(1/b−1/q)+O_q(N^−2).
In particular q=7 gives μ_N ~146/(35N); μ_17=314624/1072071≈.29347<.3<3/π². So the unconditional cardinality-free statement is false even for a primitive consecutive block of eighteen points. This does NOT refute the restricted at-most-13-points claim or the LRC14 program; the floor and covariance there need a proof retaining that cardinality. The proposed b<7 Farey collars cannot gain positive limiting mass by summing all large denominators because these extra denominators no longer ensure a gap>1/7.

## Archive lenses
- https://github.com/eliottcassidy2000/math/commit/3da711d23e2c45df51bdeee6e5fdce4b162a0e41 — dilation-invariance obstruction: cardinality and actual scale are separate parameters
- https://github.com/eliottcassidy2000/math/commit/437661b93ffc73ec29522ee28dbb833f2bcb0d48 — multi-killer floor uniqueness failed while the restricted floor survived
- https://github.com/eliottcassidy2000/math/commit/56cda80471798bb216bcc9f2036b4cfa7c3ef881 — k-nacci cascade: distinguish a fixed rung from its asymptotic limit
