# Transfer 636 / S236 — complete 57-letter orbit cone and a sharp angular reset gap

**Proved for the frozen 57-matrix ternary port alphabet.** Chronological index 5283, source S236, frozen archive 7aa86d85a019c1b5744e217af7c38e608234b470. This is a ternary packing-count state theorem, not a binary Hamilton-count result or Chan–Pak proof.

## 1. Exact cone beyond the fifteen-letter case

Use zero-based generator indexes in the [complete 57-matrix file](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session236_chanpak_offsets_orbits_20261109/last_letter/matrices_base3_order4.txt). States are (h,E,O), seed s0=(1,0,1). The exact (nonempty-word as well as all-word) conical hull has four rays in cyclic order

    (1,0,1), (193,64,65), (97,65,65), (1,8,8),

whose primitive facet normals are

    (-1,2,1), (-65,-6240,6337), (0,-1,1), (8,7,-8).

All 57*4*4=912 facet checks f M r>=0 hold by exact integer evaluation; adjacent cross products yield the displayed normals, and each opposite ray lies strictly on their positive side. The cone is invariant and contains the seed. Conversely each ray is physically attained, with chronological words (), (6,22), (6,18), (6), respectively. Index 0 fixes s0, so the empty ray also belongs to the nonempty orbit. Thus this is the exact minimal orbit cone, not just an outer approximation. The source's separate fifteen-letter nonempty cone is strictly smaller and has an E/h lower bound that need not survive the complete alphabet.

## 2. A signed quadratic register for the tower ray

Let T be generator index 1, v=(3,1,2). Set

    a=h-3E, b=O-2E, L=h+2E+O,
    Q(a,b)=a^2-3ab+3b^2,
    d(s)=sqrt(Q(a,b))/L.

Q is positive definite, d=0 exactly on the tower ray in the positive cone. Under T, L doubles and (a,b) maps to (a-3b,a-2b). This linear two-dimensional map has order three and preserves Q by substitution. Thus d(T^k s)=2^(-k)d(s) exactly; the signed transverse data rotates rather than decays in absolute scale. The maximal value over the orbit cone is 13/25: normalize by L, and the norm sqrt(Q) is convex so its maximum on a polygon is attained at a vertex. The four squared radii in order are 1/4, 12097/386^2, 3169/292^2, 169/625. The last is greatest and physically realized.

## 3. Sharp uniform gap from the last non-tower letter

For any non-tower M in the complete alphabet and any nonzero state s in the cone, the squared normalized radius at its output satisfies

    d(Ms)^2 >= 12481/21529600 = 12481/4640^2.             (1)

This minimum is attained by the actual orbit word (6,22,35), whose output is (1933,709,1289), and which gives (a,b,L)=(-194,-129,4640).

Proof/certificate: source LL1 shows no non-tower letter can send a state from the cone to the tower ray, because h>0 and h<=3O throughout the cone (verify on the four rays). This also holds for its closure minus zero. In normalized transverse coordinates (a/L,b/L), the image by each M is the convex hull of four points q_i obtained from M r_i. Indeed the projective convex weights after normalizing are proportional to the positive numbers L(Mr_i). The origin is outside that hull by LL1. A positive definite quadratic achieves its minimum on its boundary, and every boundary segment is between two of the points (including the degenerate one-point case). Thus it suffices to check all 53*10=530 vertex pairs with repetition.

For a pair with integer registers (a_1,b_1,L_1), (a_2,b_2,L_2), put U=(a_1 L_2,b_1 L_2), V=(a_2 L_1,b_2 L_1), W=V-U and D=(L_1 L_2)^2. Write q=Q(W), z=2 U_1 W_1 -3(U_1 W_2+U_2 W_1)+6 U_2 W_2. The minimum of Q(U+tW)/D for 0<=t<=1 is min(Q(U),Q(V))/D except if q>0 and -2q<z<0, in which case it is (4q Q(U)-z^2)/(4qD). Compare all fractions exactly. The minimum is 12481/21529600, at generator 35 and second ray. Attainment proves sharpness.

The check is a direct finite certificate on the frozen physical alphabet, and the invariant cone is what makes it uniform over words of arbitrary length. No approximated floating-point minimization is load-bearing.

## 4. Every near-tower word has a nearly determined tower suffix

The source shows only indexes 1,9,29,50 are tower powers T,T^2,T^3,T^4. For an arbitrary representing word, define k to be the total exponent of the terminal run of these tower letters; k=0 if the last letter is not a tower, and for an all-tower word sum all exponents. The preceding state is either the seed, whose radius is 1/2, or an output of a non-tower letter. Combining (1) and the maximal cone radius gives

    sqrt(12481)/4640 * 2^(-k) <= d(s) <= (13/25) * 2^(-k).

Hence every representing word for a near-ray state must have a long pure tower suffix, and the measured d(s) restricts its length to an explicit interval

    log_2((sqrt(12481)/4640)/d(s)) <= k
                        <= log_2((13/25)/d(s)).

The interval has length log_2((13/25)*4640/sqrt(12481)) <5, independent of the height. This gives a quantitative, all-word strengthening of exact tower-ray rigidity: no sequence of non-tower updates can itself approach that ray, and the tower-tail exponent is recoverable to at most five consecutive integer possibilities. It does not constrain arbitrary first-coordinate reachability away from the ray or other alphabets.

## Exact replay (Python 3, input the frozen matrix file)

    from itertools import combinations_with_replacement, product
    from fractions import Fraction as F
    from pathlib import Path
    rows=[list(map(int,s.split())) for s in Path("matrices_base3_order4.txt").read_text().splitlines() if s.strip()]
    G=[[v[:3],v[3:6],v[6:]] for v in rows]
    R=[(1,0,1),(193,64,65),(97,65,65),(1,8,8)]
    fs=[(-1,2,1),(-65,-6240,6337),(0,-1,1),(8,7,-8)]
    dot=lambda a,b:sum(x*y for x,y in zip(a,b))
    mv=lambda M,v:tuple(dot(row,v) for row in M)
    def need(p):
        if not p: raise ValueError("certificate")
    need(len(G)==57)
    for M,r,f in product(G,R,fs):
        need(dot(f,mv(M,r))>=0)
    for i,(r,w) in enumerate(zip(R,[[],[6,22],[6,18],[6]])):
        v=R[0]
        for j in w: v=mv(G[j],v)
        need(v==r)
        for j,f in enumerate(fs):
            need(dot(f,r)==0 if j in (i,(i-1)%4) else dot(f,r)>0)
    need(mv(G[0],R[0])==R[0])
    def reg(s):
        h,e,o=s
        return h-3*e,o-2*e,h+2*e+o
    def Q(v):
        a,b=v
        return a*a-3*a*b+3*b*b
    vals=[]
    for i,M in enumerate(G):
        if i in (1,9,29,50): continue
        pts=[reg(mv(M,r)) for r in R]
        for A,B in combinations_with_replacement(pts,2):
            u=(A[0]*B[2],A[1]*B[2])
            v=(B[0]*A[2],B[1]*A[2])
            w=tuple(y-x for x,y in zip(u,v))
            D=(A[2]*B[2])**2
            q=Q(w); z=2*u[0]*w[0]-3*(u[0]*w[1]+u[1]*w[0])+6*u[1]*w[1]
            vals.append(F(4*q*Q(u)-z*z,4*q*D) if -2*q<z<0 else F(min(Q(u),Q(v)),D))
    need(len(vals)==530 and min(vals)==F(12481,21529600))
    need(mv(G[35],R[1])==(1933,709,1289))

Executed the same integer certificate in V8 BigInt; all 912 cone inequalities and 530 segment minimizations passed. This is not a scan of arbitrary words.

Three archive lenses: [fifteen-generator exact orbit cone](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session236_chanpak_offsets_orbits_20261109/orbit/PROOF.md); [57-generator last-letter rigidity](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session236_chanpak_offsets_orbits_20261109/last_letter/PROOF.md); [single-final-bridge offset restrictions](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session236_chanpak_offsets_orbits_20261109/offsets/PROOF.md). The peer's [tournament midpoint deficit rigidity](https://github.com/eliottcassidy2000/each-problem/commit/b6e521ae3be1ec13275c69c647a49393a633fef3) likewise upgrades an extremal obstruction to a physical near-extremal fence. The two systems differ; no binary spectrum transfer is implied.
