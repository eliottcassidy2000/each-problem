# S198 continuation: exact JOZ replacement fiber, primitive ray compiler and octal split

**Proved:** complete word-level reduction of successful JOZ-suffix C2 binary replacements to a single precursor functional, automatic primitivity, and an exact mod-eight direction restriction. An additional unit-deletion ray and unbounded two-parameter family are explicit. No universal scalar coverage.

Sources: [S198 target43 replacement, equations (1)-(3) and rays (5)-(8)](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/session198/target43-replacement/PROOF.md); [S198 positive three-move grammar](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/session198/bilinear-descent/PROOF.md); [THM-4883 signed clock](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/signed_response_2adic_structure_20261105/PROOF.md). The physical moves, C2 gate identities, and two original rays are inherited.

## 1. Reduction to one precursor functional

For actual nontrivial sources (D,E,U,d) from t=(1,0,2,1) use the archived physical maps O,Z,J. For a prefix v and q=v.JOZ, direct composition gives

    q=(3D-E+3U, D, 3D+4U, D).
    3D_q-4E_q-2U_q=U-D-3E=:L(v).
    n=N(t,Oq)=43D-3E+57U.

The replacement M(b,q) gives 2n+epsilon iff L(v)=epsilon in {-1,+1}.

**Exact word restriction:** either v=t (empty word), giving q=(9,1,11,1), n=157, epsilon=+1; or every word for v whose L is ±1 ends in O Z^k with k>=1. For any nontrivial physical w the cone D-E>=d>=E and U>=D implies

    L(Ow)=2U-D>=U>=2,
    L(Jw)=4E-3D<=-D.

The latter is at most -3 if D>=3; when D=1 the source is transitive with E=0, so equals -3. Strip the entire terminal Z-run. On Z the positive-coordinate f=U-D+E-d is preserved and E becomes d, which stays unchanged; hence L=f−3d after the first and every subsequent Z. If the preceding letter was J, its f=0 so L=-3d<=-3. If there was no preceding letter, the seed has f=0,d=1 and produces -3. Only O remains.

Writing v=w.O Z^k, with w=(D,E,U,d), the profiles are

    E_v=d, U_v=(2U-d)2^k+d,
    D_v=(2U-d)2^k+D+2d-2U,
    L(v)=G(w)=2U-D-4d.

Thus every successful nonempty prefix is exactly reduced to G(w)=epsilon followed by k>=1, and

    n=100(2U-d)2^k -32d -43epsilon,
    child=2n+epsilon.

The new q is always primitive. Indeed E_q=d_q=D_v, and U_v−D_v=3d+epsilon, so a common divisor divides D_q−6E_q=8d+3epsilon and U_q−7E_q=12d+4epsilon. Three times the first minus twice the second is epsilon. The seed exception is visibly primitive too.

**Octal obstruction:** n≡−43epsilon≡5epsilon mod8 for k>=1, and seed157≡5. Lower-child replacements use only parents 3 mod8, upper only parents 5 mod8. This suffix family cannot supply both literal children of the same scalar parent, even after arbitrary rebasing within the family. Other gates remain possible.

## 2. Exhaustive strong unit-deletion precursor rays

If w is a strong unit-deletion source (E=d=1), U is odd, D=g(U), and G=2U−g(U)−4>=U−4. For epsilon=-1, U<=3, giving U=3 (g=3). For epsilon=+1, U<=5; U=3 gives -1, U=5 gives +1. The weak transitive seed t gives G=-1 as well. Thus the three rays from these heads are, for k>=1,

    t:          n=300·2^k+11, lower     (archived)
    triangle b: n=500·2^k+11, lower     (additional)
    strong U=5: n=900·2^k−75, upper     (archived).

In the archive's r=2^(k-1) convention the additional parent is n=1000r+11. Equivalently, v restricted to strong unit-deletion sources has L=U−g(U)−3=±1. The earlier [boundary witness cutoff](https://github.com/eliottcassidy2000/each-problem/commit/1220134ea9c42c115c6772624bd495bfd7d97fcb) and Z-stripping argument yield canonical odd U seeds 7 and11 for difference2, and19 for difference4; suffix Z repeats double U−1. This recovers exactly the three rays.

## 3. Two-parameter families from the signed clock

For any actual source u, composition JZ gives w=(D+2U,D,D+2U,D). Hence G(w)=2U−3D. The inherited slope-2/3 signed response theorem produces both epsilon values on strong unit heads. An explicit unbounded family suffices:

Take u_0=t.O^j Z with j>=2. Its signed value 2U−3D is 2^(j+1)−5. OZ decreases this signed response by exactly two on a strong unit source (direct application of the maps). Append (OZ)^ell, ell=(2^(j+1)−5−epsilon)/2, a nonnegative integer. The resulting u is physical, with 2U−3D=epsilon. Let d=D(u). Then w=JZ(u) has D_w=U_w=4d+epsilon and E_w=d_w=d. For any k>=1 the successful subsequent O Z^k JOZ replacement has

    n=(700d+200epsilon)2^k−32d−43epsilon,
    child=2n+epsilon.

Both signs give infinitely many parameter values d and all k supply primitive q. They retain the octal split. No target membership follows merely from its congruence; the clock word itself may be long. This is not a logarithmic scalar inverse.

## 4. Exact controls and interpretation

Replayed the O/Z/J arithmetic on every prefix word of length <=9 (29,524 words including the seed). Exactly 59 successful JOZ replacements occur; every nonseed one obeys the terminal-OZ-run condition, precursor G test and ray formula. This is a word census, with duplicates permitted, not an isomorphism-class count. The proof is all-order.

Three source splices: the S198 target43 physical gate, S198 positive cone and exact source grammar, and THM-4883 signed slope clock. Peer S5981's seven-adic gate and S173's six-state symmetry distinction are complementary examples where exact phase information restricts a physical construction more than a scalar outcome. Here the mod-eight restriction concerns the chosen replacement gate and suffix, not the entire spectrum.
