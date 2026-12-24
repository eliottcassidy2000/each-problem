# A sharp missing slope interval for all transitive plane seams

Recovered archive session 5196 (kind-pasteur Nov4 S11), [THM-4879](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/01-canon/theorems/THM-4879-two-port-transitive-seam-gadgets-closed-transfer-matrices-with-a-three-power-entry-and-the-seam-parity-r-equals-s-mod-2.md). It proves even determinants for arbitrary plane-preserving gadgets and computes transitive matrices at every order. We sharpen the latter subfamily to an exact determinant valuation, a missing interval of slopes at every depth, and a complete lattice image on the lower band.

The state is (H,S,R) with S=0, H positive odd, R positive even. Only transitive gadgets TT_k with both ports u,z>=1 preserve this plane (indices start at zero), as follows directly from the source S-row for k>=2. No other transitive gadget is included. Let a=k-1-u and d=z-u.

Their (H,R) map is

    H'=H+2^a R,
    R'=2^z H+cR,
    c=2^(a+z) if d<=0, otherwise 2^(k-d) 3^(d-1).

## Determinant
If d<=0 the map is rank one. Otherwise

    det=2^(k-d) [3^(d-1)-2^(2d-1)]<0.

The bracket is odd, so the exact dyadic valuation is k-d, at least 2 because u>=1 and z<=k-1. Thus ANY nonzero determinant word of such individually plane-preserving transitive moves has valuation at least twice its length. A singular factor remains singular. This refines the archive's even determinant assertion for the restricted subclass, not for all gadgets.

## Sharp lower band
For slope s=R/H>0, the output slope is a positive weighted average of 2^z and c/2^a. For d<=0 it is identically 2^z>=2. For d>0 the second endpoint is 2^u(3/2)^(d-1), strictly below 2^z and at least 2. Only u=1,d=1 can produce an output strictly between 2 and 3, since u>=2 or d>=2 puts its two endpoints at least 3. In that case

    s' = 2 + 2/(1+2^(k-2) s), k>=3.

So once one plane-preserving transitive gadget has been used, s>=2, and every subsequent such gadget avoids the entire interval (12/5,3]. The endpoint 12/5 is sharp, attained with actual TT_2 at its sink (H,S,R)=(1,0,2), then TT_3 with entry1 and exit2, giving (5,0,12). To exhibit sharpness at actual depth two, TT_2 with u=z=1 maps the same seed to (3,0,6), then TT_3 to (15,0,36), same slope. Rank-one moves never give 3, and the nonsingular endpoints at 3 are approached only at infinite slope. This is independent of the maximum permitted gadget size.

## Exact congruence band
On the abstract positive plane lattice H odd/R positive even, the union over every transitive plane-preserving move of outputs (X,Y) with 2X<Y<3X is exactly

    X positive odd, Y positive, 2X<Y<3X, Y=4 mod 8.

Proof: only u=1,z=2 can contribute. Then H=(Y-2X)/2 and R=(4X-Y)/2^(k-1). H odd and R even imply Y=4 mod8. Conversely choose k=3: the displayed congruence makes H odd and R even, and the inequalities give positive H,R. Direct substitution verifies the output. Any k>3 image is contained in the k=3 image because one can absorb 2^(k-3) into the abstract R. This is exact lattice reachability for a single move; the inverse is not asserted to be a physical tournament state. Among targets in the band with odd X and even Y, the asymptotic density of these allowed lattice points is exactly 1/4 (each of the four even residues mod8 is equidistributed over the growing interval). For inputs already satisfying s>=2 there is additionally the sharp missing slope interval above.

## Replay
744,000 exact integer comparisons at k=2..16, all 1<=u,z<k, H=1,3,...,29 and R=2,4,...,80. 8,323 outputs in the lower band, all from u=1,z=2 and all Y=4 mod8. The gap and determinant checked directly. Assertions are all-order consequences of the closed formula, not extrapolated numerical evidence.

Related [first actual ternary source repair](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/orbit_spectrum_session_20261103/coverage/NOTE.md): changing the source or marks repairs a forbidden fixed interface. Here no enlargement of a transitive plane-only alphabet removes this open interval; any universal induction must use other kinds of move or leave the plane. The restriction does not exclude any prescribed scalar Hamilton count globally, since the same H may have other slope or source witnesses.