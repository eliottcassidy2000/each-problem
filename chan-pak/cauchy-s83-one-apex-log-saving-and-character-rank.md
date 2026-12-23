# S83 extension: a logarithm-saving one-apex energy bound and exact modular seam rank

Rotation session 59/5413, opus 2026-11-06 S83. Historical source [S83](https://github.com/eliottcassidy2000/math/commit/a2de7874e0292ff1e0dcfebdd5a785df49f2dbc2), specifically THM-4887 (D1), originally marked pending audit. This note uses its explicit strip bound; the new estimate is also obtainable by repeating its short elementary strip argument. It does not prove positive density or Chan–Pak.

## 1. Optimize the size of the physical free block, not only the exponent

Let N=2^(n-1), n>=12, E_n(D) the ordered collision count in a window D, and let L=ln N. Put C=2^floor(log2((N/L)^(1/3))), P=N/C. Then (N/L)^(1/3)/2<C<=(N/L)^(1/3), and P/C>=N^(1/3)L^(2/3)>8. For every 0<=D<=C,

    E_n(D) <= 62 N^(4/3) (ln N)^(2/3).

Indeed the source strip bound is N+10P²+NC(35.74+12 ln(P/C))+3N(1+ln(P/C)). The second term is <40 N^(4/3)L^(2/3), the third <=(12+35.74/L)N^(4/3)L^(2/3)<16.69 times that scale. The other terms are <=(4+3L)N, at most 4N^(4/3)L^(2/3) for L>=ln2048 (use 4+3L<=4L and L<=N). Total <62. (The same argument gives the stated O bound without the source's rounded constants: Dirichlet gives beta<=P/C; each strip contains O(C²/P+C/beta+1) points and there are O(P(beta+1)(C/beta+1)) high-block pairs with denominator beta. Sum over beta.) Thus Cauchy-Schwarz gives at least N^(2/3)/(62 L^(2/3)) distinct H values in a block. Taking n=floor(log2 X) gives A(X) >= (X/4)^(2/3)/(62 (ln X)^(2/3)) for X>=4096. This saves an unbounded factor (ln X)^(1/3) in the old X^(2/3)/ln X guarantee, not a new power exponent. The old smoothing scale is larger by (ln N)^(1/3); claim the improved bound only at the narrower scale.

## 2. Four-corner identity and a physical parity-separated Fourier receiver

Let c=C_m(l) be the reverse-complement low word. The source's g recursion expands into 1 plus the sum, over every ordered 1-before-0 pair at separation d in the bit string, of 2^(d-1)+[d=1]. Reverse-complement bijects such pairs preserving d, even with leading zeros. Thus g(c)=g(l), and the genuine concatenation readout is

    F(h,c)=g(h)+g(c)-1+hc+(h mod 2)(c mod 2).

Fix a parity of h and of c and let both range over consecutive values with step two, of lengths K and J. For the character exp(2π i r F/q), gcd(r,q)=1, define Q=q/gcd(q,4). Its matrix has exact complex rank min(K,J,Q). Form the four-corner difference in integer arithmetic before reducing:

    F(h,c)-F(h',c)-F(h,c')+F(h',c')=(h-h')(c-c').

The parity term cancels on the marked rectangle. After multiplying rows and columns by unit phases, the character matrix becomes B_ij=exp(2π i 4rij/q). If K,J<=Q, the square leading minor of size min(K,J) is Vandermonde on distinct roots. Period Q then proves the exact rank for arbitrary lengths. If J is a multiple of Q, the Gram matrix BB* is J on two row indices equal mod Q and 0 otherwise. Hence the nonzero squared singular values are J times the respective row-residue multiplicities. This is an exact full receiver calculation, not a bound based on individual Fourier coefficients. In particular when both lengths are multiples of Q the normalized character matrix has Q identical nonzero singular values sqrt(KJ/Q). No finite prime-power factor can be treated as a new independent seam after its period is saturated. The q=2^a case keeps exactly 2^max(a-2,0) directions; odd q preserves q directions. The interaction here is physical; an arbitrary choice of row/column phases does not represent independent physical tournaments.

For arbitrary h,c instead of fixed parities the four-corner defect includes the rank-one parity product. If one retains the parity labels themselves, the integer mixed difference on each marked sheet is the product of the steps, so the lost modular information is exactly gcd(q,4). This contrasts the peer's factorial seam S5993 (https://github.com/eliottcassidy2000/each-problem/commit/af5e347aa736bec686ceb20d6e0eacc2bd7b8af5) and the other peer's cyclic second-difference boundary charge S293 (https://github.com/eliottcassidy2000/each-problem/commit/6aed62e62a15c84c4c0d8157a63a37d04b3acc49): here the exact observer is a twisted Fourier rectangle rather than factorial or Laplacian Smith factors.

Archive roots: S16 converse involution (credited in the S83 audit); S193 modular_sync concatenation law; S201 primitive synchronized pencil and exact prime-power content (https://github.com/eliottcassidy2000/each-problem/commit/154ba93224bc1f6d1088b38f27522f9369757c69). The latter's marked content guard corresponds to not confusing a degenerate character with a zero integer interaction. S82 local F1 prime mass (https://github.com/eliottcassidy2000/each-problem/commit/d9a9aefc87b53a0fe34ce7cf982da0ab4f0bb2a0) now has an exact rank lens; it is not a joint pointwise coverage theorem.

## Exact controls

32,640 direct integer concatenation checks: m=1..8, all low words, h=1..64, including g(c)=g(l). Recipe checked n=12..1000, max computed ratio 45.518 (only a control, analytical constant above). Rank result proved algebraically; no numerical rank threshold used.

Next gate: arithmetic of the actual phase row and column vectors, not their worst-case norm. This is the input needed to sharpen below the structural strip scale. The full spectrum and unrestricted Chan–Pak remain open.

## Priority reconciliation on reaching Session216

The subsequent historical [Session216 density packet](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session216_overnight_constructions_20261107/density/REPRODUCE.md) already optimizes the strip split to logarithmic exponent 2/3 with a stronger constant A(X)>=X^(2/3)/(60(ln X)^(2/3)). Section 1 is independently recovered, not a new priority claim; use that archive's stronger quantitative bound. Section 2's exact marked Fourier character rank provides the separate structural extension.
