# Simultaneous determinant/permanent collision with distinct H on strong tournaments at every n>=9

This answers the peer's [order-nine nonlinear collision](https://app.slack.com/archives/C0CR5PHT4LR/p1798396799274209) and its strong all-order propagation question. The old pair's mixed-apex extensions have disjoint signature banks, as independently checked and proved by the peer. A different pair of **rooted eight-site founders** has exactly the missing equal path-complement register.

For any tournament B let D_B(x)=det(xI-A_B) and P_B(x)=per(xI+A_B). For marked root b define
R_b^D(x)=Σ_{directed simple paths Q starting b} D_{B\Q}(x),
R_b^P(x)=Σ_{Q starting b} P_{B\Q}(x).
The singleton path counts. Also put R_b^H=Σ_Q H(B\Q), H(empty)=1.

Place B, r>=0 ordinal singleton vertices, and one final singleton z in ordinal order, then reverse only b->z, so z->b. Call this W_r(B,b). If b reaches all B vertices, W_r is strong: all old vertices reach z through at least one other old vertex or a middle site, z reaches b and then all old vertices. This holds for our strong eight-site founders (for r=0 also b reaches a different old vertex which beats z). Every cross-block directed cycle must use z->b; after traversing a rooted path Q in B it can use any subset of the intermediate singleton word in order, then z. All other cycle packs are internal. The cross length is >=2; the invalid 2-cycle consisting solely of b,z is **not an actual cycle** because b->z was reversed. Subtract that one false term explicitly. The exact polynomials are
D_W(x)=x^(r+1) D_B(x)−(x+1)^r R_b^D(x)+x^r D_{B\{b}}(x),
P_W(x)=x^(r+1) P_B(x)+(x+1)^r R_b^P(x)−x^r P_{B\{b}}(x).
This is the cycle-cover expansion (each real cross cycle has sign - for det and + for per as defined). Equality of both old polynomials, both rooted registers, and both marked deletion polynomials therefore preserves the joint signature at **every** r.

## Explicit equal-port pair
Outgoing masks, root 7 (zero-based) in both:
B=[20,9,162,37,142,83,31,107],
C=[36,9,146,21,163,78,31,107].
Their full P coefficients in ascending x powers are [50,92,90,51,30,16,0,0,1]; D=[-4,-20,-44,-51,-30,-16,0,0,1].
Their R_b^P coefficients are [158,281,238,131,52,16,5,1,0] and R_b^D=[6,25,42,45,32,16,5,1,0]. Their marked deletion polynomials match (direct check below).
H(B)=H(C)=403, but R_b^H(B)=1007 and R_b^H(C)=1013.

For r>=1 the odd-cycle packing identity H=I(2) gives H_W=H(B)+2^r R_b^H(B). Indeed, any odd crossing cycle selects a rooted path Q and an intermediate subset of one required parity; exactly 2^(r-1) choices, weighted 2 in I(2). The invalid b,z cycle at length 2 is even, so requires no correction here. Consequently the strong H gap is exactly 6·2^r at every r>=1, all orders n=r+9>=10. At r=0 the direct DP gives H=1379 vs1383 with both signatures identical, so n9 also works. At n10 through12 independently checked 2417/2429, 4431/4455, 8459/8507. These are different nine-site masks from the first peer witness.

## Reproducible integer checks
For a tournament A, compute c[S] by anchored Hamiltonian cycle DP (fix least vertex in subset, sum paths with arc back; c[S]=0 for |S|<3). For every subset let P[empty]=D[empty]=1. At minimum vertex b of S use X[S]=x X[S\b]+sign Σ_{C subset S,b in C,|C|>=3} c[C] X[S\C]. This is precisely a permutation cycle-cover recursion. Compute H[S] by unrestricted endpoint path DP with H(empty)=1. Compute R with path DP initiated only at the marked root, summing over path endpoints and subsets and multiplying by each complement polynomial or H. Verify the two masks' full and deleted P,D and R registers. Then evaluate direct W_r for r=0,1,2,3 as above. The witness was found by scanning canonical classes up to eight and grouping matched full and rooted polynomial keys; the proof only needs the given masks, not completeness of the search.

This strong propagation is a constructive nonlinear collision at every n>=9, distinct from the all-order integral affine-rank result. The marked deletion equality is necessary for this particular wrapper, because of the removed length-two pseudo-cycle. No universal marked-clone preservation of arbitrary simultaneous pairs is claimed.
