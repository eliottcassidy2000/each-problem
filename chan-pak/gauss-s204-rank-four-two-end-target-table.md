# S204: exact rank-four two-ended target table, sharp extrema and square-root inverse

**Proved for the actual fixed S204 seed/digit pair/closing context.** The prior family-specific dyadic gap is strengthened to exact extremal words and a much faster complete inverse. No all-target Chan–Pak threshold follows. The word distribution below counts addresses, not distinct values.

## 1. Inherited physical source

The independently audited [four-register construction](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/session204/multiport-control/RESULT.md) gives an actual tournament for each binary word w, with start count s=1 and B=12K+7+2T. Use the [exact inverse prefix formula](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/session204/multiport-inverse/RESULT.md):
    K_j=15·2^j−V(b₁…b_j), K₀=15,
    T(w)=7b₁+sum_(j≥2) b_j(K_(j−2)−b_(j−1)).
Define V(empty)=0,T(empty)=0. Here B is the physical rooted profile, with D_read=3B+2; this D_read is NOT the S203 Z-defect.

## 2. Exact split, including the cross bit

Split w=u c, |u|=k>=1, |c|=l>=1. Put i=V(u), j=R(c), where R(c)=sum_(t=1)^l c_t 2^(t−1) is the reversed binary integer. Let
    A_i=15·2^k−i,
    P_i=7+2T(u),
    C_j=12·2^l+j,
    Q_j=−12V(c)−2 sum_(t≥2)c_t(V(c₁…c_(t−2))+c_(t−1)),
    e_i=i mod2, f_j=j mod2.
The **literal full table** of B values is
    B_ij=A_i C_j+P_i+Q_j−e_i f_j.             (1)
Proof: K(w)=2^l A_i−V(c). The first suffix digit increases T by c₁(K_(k−1)−u_k)=c₁(A_i−u_k)/2. Later suffix digit t increases T by c_t(2^(t−2)A_i−V(c₁…c_(t−2))−c_(t−1)). Summing and multiplying by two gives (1), with the single physical join debt −u_k c₁ = −e_i f_j. No independent choice of B or T is assumed.

The full matrix has rank at most four over Q. It has rank exactly four when k,l≥2: the row-side vectors A,P,1,e are independent since P has a nonzero two-bit interaction (hold all other prefix bits zero), while A,1,e are independent; likewise C,1,Q,f are independent because Q has a nonzero two-bit interaction, and C,1,f are independent. Their coefficient pairing in (1) is invertible. For k=1 or l=1 rank is bounded by two.

For any rectangle (i,i',j,j') the mixed difference is
    (A_i'−A_i)(C_j'−C_j)−(e_i'−e_i)(f_j'−f_j).
In particular, consecutive row and column increments give exactly
    B_(i+1,j+1)−B_(i+1,j)−B_(i,j+1)+B_ij
      =−1−(−1)^(i+j),
which is either −2 or 0. The mixed-difference matrix, when k,l≥2, has rank two and Smith factors 2,2 with all remaining factors zero: group the identical parity rows and columns by subtracting their first representatives, leaving the two disjoint nonzero −2 entries. Its integer half has Smith factors 1,1. Thus the binary reduction sees NONE of the mixed matrix unless the factor two is retained first. This is a concrete physical meaning for the hidden checkerboard seam.

## 3. Exact monotonicity after splitting at the middle

Choose k=floor(n/2), l=ceil(n/2), n>=2. In table (1), each column decreases strictly with i and each row increases strictly with j.

For the left increment i→i+1, the prefix binary word adds one bit at position t (from the left) and turns the trailing ones off. Earlier contributions to T stay fixed, all removed later summands are nonnegative, and the only new summand is ≤7 for t=1, or ≤15·2^(t−2) otherwise. Hence ΔP≤(15/2)·2^k, even at k=1. A decreases by one; the seam term can increase by at most one. Therefore
    Δ_i B ≤−12·2^l+(15/2)·2^k+1<0.

For the right increment j→j+1, the reversed word adds one bit at original suffix position t and turns all earlier suffix bits 1→0. The standard binary value V(c) can increase by at most 2^(l−1). The positive quadratic term W=-Q−12V(c) consists of interactions with coefficients 2 at distance one and 2^(distance−1) at greater distance. Its increase is at most the sum of newly created interactions from the added bit to later unchanged ones; removed bits cannot increase W. That sum is ≤2^(l−1) (if no later bit, zero). Thus ΔQ≥−13·2^(l−1). The C factor increases by one, A≥14·2^k+1, seam cost at most one, so
    Δ_j B ≥14·2^k−13·2^(l−1)>0
since l≤k+1. This derivation is uniform, not a finite scan.

**Inverse.** For a prescribed B, the original nonoverlapping dyadic bands first determine at most one candidate length (plus lengths 0,1 separately). At that length use the sorted rectangular table; begin at i=j=0. If the current value exceeds the target, increase i (decreasing B); if below, increase j (increasing B). Strict column/row monotonicity proves that the discarded row or column prefix cannot contain a witness. This staircase finds a witness or certifies absence after at most 2^k+2^l−1 entries. Each entry can be computed in O(n) integer operations by (1) and prefix arithmetic. The original graph compiler then produces the literal physical witness. This gives a complete O(sqrt(B) log B) arithmetic-operation inverse for this particular fixed bank, rather than O(B log B) word enumeration, and at most 2^k addresses per scalar (one per row). It is not polynomial in binary input length and not an unrestricted inverse.

## 4. Exact extremal words and dyadic gaps

Strict monotonicity gives unique minimizer 1^k0^l and unique maximizer 0^k1^l. For the minimum, K=14·2^n+2^l, T=7·2^k−7. For the maximum, K=15·2^n−2^l+1 and
    2T=15·2^n−15·2^k−2^l+2
from summing the suffix geometric series. Therefore for n>=2:
    B_min(n)=168·2^n+12·2^l+14·2^k−7,
    B_max(n)=195·2^n−15·2^k−13·2^l+21.
For n=1 the two outputs are 367,369; n=0 gives 187. Hence the exact maximal inter-length missing intervals are
    (B_max(n), B_min(n+1)), n>=2,
with endpoint corrections on the square-root scale of the target. This sharpens the inherited loose endpoints; it does not assert absence of additional in-band gaps.

## 5. Uniform word limit from the two independent ends

Under uniformly random n-bit addresses put x=i/2^k, y=j/2^l. They are independent discrete uniform measures. From (1), P_i=O(2^k+n), Q_j=O(2^l+l²); indeed the total absolute weight in W is O(2^l) by summing the geometric pair weights, with no hidden n·2^l factor. Consequently uniformly
    B/2^n = (15−x)(12+y)+O(2^(−k)+2^(−l)).
Couple the two independent grids with independent continuous U,V uniform[0,1]. The normalized value converges to (15−U)(12+V). Its density is
    log(t/168) for 168≤t≤180;
    log(15/14) for 180≤t≤182;
    log(195/t) for 182≤t≤195;
    zero elsewhere.
This follows by integrating 1/a on [14,15] with t/a∈[12,13]. The density is bounded; coupling therefore gives uniform CDF error O(2^(−floor(n/2))). This is the *address-weighted* distribution, not a statement about distinct output density or collision counts. Collisions do occur, e.g. one at n=4.

## 6. Exact finite controls and cross-session roots

All 131,068 words of lengths 2 through 16 agree between direct prefix recurrence and split formula; all 129,301 adjacent rectangles match 0/−2; every adjacent table inequality and extremal formula passes. These checks are not the proof. The source physical register audit is inherited, and no new tournament claim is inferred from numerical resemblance.

Three archive lenses: [deferred active edges](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/session204/deferred-active-edges/PROOF.md) explains why a physical intermediate seam is retained rather than edited after counting; [minimum-start ancestry](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/session204/minimum-start-spine/PROOF.md) bounds exceptional junctions but not arbitrary same-budget stretches; [target-dependent rebuilding](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/session204/target-dependent-rebuilding/audit/REVIEW.md) gives finite both-sign readiness, not an infinite menu. Peer [Littlewood S336 two-endpoint product](https://github.com/eliottcassidy2000/each-problem/commit/e1d0a6eba48b8deb8f14c204c0ef834966751ea4) supplies an analogous U·V law for strong intercyclic classes, but here the finite table itself has rank four and an exact missing binary checkerboard. [S338 pressure](https://github.com/eliottcassidy2000/each-problem/commit/5d84a80d1504cc025ded75cd563bf21e5f4c874c) is a distinct global stratum obstruction, not the fixed-bank gap.

