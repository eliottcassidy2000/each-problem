# Hamilton switching covariance and sharp Hadamard averaging register

**Status:** all-order theorem under uniform labeled tournament law, plus deterministic score-mode erasure criterion. Does not prove unrestricted Chan–Pak, Collatz or global Hamilton extremality.

## Read receipt C109

Read full UTF-16 range [1090714,1102364), length 11650, from the owner-supplied 1,147,554-code-unit corpus, FNV-1a d581282c. The chunk completes the signed four-ray model, (a,u)*(b,v) relational cocycle with mixed term ab, quotient relational phase torus/winding and switching lattice, tree-normalized coordinates, ordered/periodic/historical/informational clocks, exact conditional entropy identity, and calibrated Dottie fixed point. The philosophical interpretations are modeling choices. The extension tests what the actual Hamilton observer does on the complete switching lattice and how many selected perspectives eliminate its leading variation.

## Exact pair covariance

Let T be a uniformly random labeled n-site tournament and e_{ij} its independent skew arc signs. For a switch vector t∈{±1}^n, let T^t have e'_{ij}=t_i t_j e_{ij}. Negating all t does not change the switch. Put Z=H/EH−1, EH=n!/2^(n−1). For relative switch of a negative sites define

    K_j(a;n)=sum_{i=0}^j (-1)^i binom(a,i)binom(n-a,j-i),
    R_j(a;n)=K_j(a;n)/binom(n,j).

Then for any n>=3,

    Cov(Z(T),Z(T^t)) =
    sum_{1<=2k<n} sum_{1<=c<=min(k,n-2k)}
      [2^c binom(k-1,c-1) binom(n-2k,c)/(n)_(2k)] R_(2c)(a;n).

Here (n)_j is the falling factorial. **The covariance depends on switch distance but not on which labels are switched.** In particular the uniform average over all switch vectors annihilates every nonconstant Walsh term. Indeed, for every fixed base T and every named ordering of vertices, exactly one switch class (mod global sign) makes that ordering a Hamilton path: solve the consecutive pair sign equations along its spine. Thus H averaged over all switches equals n!/2^(n−1) for every T, not just in expectation.

Proof of covariance. Expand the path indicator in edge variables, sum all orders and divide by EH. As in the [corrected even-block formula and exact energy tail](https://github.com/eliottcassidy2000/each-problem/commit/9f0a68ce37f30c084df1978ad75c44dbb35dec38), only unions of c disjoint nonempty even-edge paths survive: an odd-edge component cancels under reversal. For a forest with 2k edges, the signed coefficient magnitude is 2^c/(n)_(2k), since contracting each path leaves n−2k objects and each even path has two equal-sign orientations. The count of these forests is (n)_(2k+c) binom(k−1,c−1)/(2^c c!). A switch multiplies this monomial by the product of its 2c named endpoints, not its internal vertices. By label symmetry the endpoint set is uniform among all 2c-subsets, with mean switch character R_(2c). Orthogonality gives the formula.

## Transition near the balanced cut

Write d=n−2a. The first nonconstant energy is E2=2(n−2)/[n(n−1)], and R2=(d²−n)/(n(n−1)). The total level 2k energy is at most (4/n)^k/k!, proved in the linked archive theorem. In particular for d/√n→λ,

    n² Cov(Z,Z^t) → 2(λ²−1).

There is a sharper eventual sign rule: for all sufficiently large n, simultaneously for every a, the covariance is positive iff d²>n, and negative if d²<=n. At a square n with d²=n,

    Cov(Z,Z^t) = −4/n⁴ + O(n⁻⁵).

To prove it, first split |d|<=√(3n) from the rest. For any fixed j, R_j=O_j(n^(−j/2)) uniformly in the first region: coefficients of (1+x)^(n−a)(1−x)^a=(1−x²)^min(a,n−a)(1±x)^|d| have magnitude O_j(n^(j/2)), while binom(n,j) is Θ_j(n^j). Extract every c=1 term as the positive sum A_n R2, where A_n=2/n+O(n⁻²). For c>=2, k=2 gives O(n⁻⁴), k=3 gives O(n⁻⁵), k=4 gives O(n⁻⁶), and k>=5 is O(n⁻⁵) by the uniform tail. Thus the remainder is O(n⁻⁴). For d²≠n the absolute leading term is at least a constant times n⁻³, since d²−n is a nonzero integer. For d²=n, R2=0 exactly and

    R4=[d⁴−(6n−8)d²+3n(n−2)]/(n)_4
       =−2/[(n−2)(n−3)].

The k=2,c=2 energy is 4 binom(n−4,2)/(n)_4=2/n²+O(n⁻³), giving the displayed −4/n⁴. In the remaining region d²>3n, the positive k=1 term is at least (4+o(1))/n², and the absolute tail is at most (2+o(1))/n² because level four energy is 2(n−4)^2/(n)_4, |R_j|<=1, and higher levels have smaller total. Thus eventual positivity is uniform in every remaining a. This is an asymptotic sign theorem, not an asserted explicit first threshold order.

## Minimal switch register and exact variance saving

Fix K switch vectors t^(h) with strictly positive weights w_h summing to one. Form the deterministic averaged observer Zbar(T)=sum_h w_h Z(T^{t^(h)}). Its degree-two Walsh part vanishes identically as a function of all base T iff

    sum_h w_h t_i^(h)t_j^(h)=0 for every distinct i,j.

Necessity: any two-edge path with endpoints i,j and any third site as middle has nonzero Walsh coefficient, and the average coefficient acquires precisely that pair's displayed inner product. Sufficiency follows for every two-edge wedge. Thus the n weighted columns of the K-by-n sign matrix are orthonormal in R^K, requiring K>=n. At equality K=n the square matrix with entries sqrt(w_h)t_i^(h) is orthogonal, so each row norm gives n w_h=1: equality is exactly a (real ±1) Hadamard matrix with uniform weights. In particular there is an explicit minimal register of n switches at every n=2^d by the Sylvester character table. The argument also proves necessity with arbitrary positive weights; a scalar score moment in one base board is not enough to certify universal cancellation.

For any order-n Hadamard matrix, distinct rows differ in n/2 sites. Its average has

    Var(Zbar) = [Cov(a=0)+(n−1)Cov(a=n/2)]/n
              = 2/n³ + O(n⁻⁴),

as n grows over Hadamard orders. This exact identity is independent of which Hadamard matrix is chosen. For the detailed expansion, on a balanced cut R_(2c)=(-1)^c binom(n/2,c)/binom(n,2c). For 1<=c<=n/3 the absolute value is <=1/(n−1) (use the product of odd factors, whose ratio decreases to its midpoint then increases symmetrically; c<=n/2−1). The averaging multiplier [1+(n−1)R_(2c)]/n kills c=1 exactly, equals 1/(n−3) for c=2, and is at most 2/n on all feasible c. Therefore level four contributes (4 binom(n−4,2)/(n)_4)/(n−3)=2/n³+O(n⁻⁴), and the k>=3 tail is O(n⁻⁴). At n=4 every forest has c=1, so averaging the four orthogonal switches gives the EXACT mean for every board. This is a reduction in random-board variance from ~2/n to ~2/n³ with only n switch reads; it is not a deterministic coverage or prime-H construction.

## Replay

Enumerate all labeled n=3,4,5,6 tournaments, using integer subset Hamilton DP. For each a=0,...,n flip the fixed first-a cut, read both H values, and sum H(T)H(T^t). Cross-multiply integers against the finite forest formula; all 235,872 board/cut comparisons agree. In particular at n=4 balanced-covariance is −1/9 while the variance is 1/3; at n=6 balanced-covariance is −4/75. The proof above works without enumeration.

## Three fresh source lenses and independent peer contact

- [Native blue/farey repair](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/chanpak_machin_blue_farey_20261118/README.md): a literal marked blue operation distinguishes H=69 and71 and a parity-marked Farey interval; it is not the full cut action.
- [Pépin–Collatz marked Fermat line](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/fermat_five_pepin_collatz_20261025/README.md): the valuation clock fixes the physical rail, and modular cycle type is not ordinary convergence. Here endpoints determine the switch character independently of internal path length.
- [L-shell vs diagonal growth](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session222_tiling_recursions_20261107/README.md): equal Boolean dimensions fail to identify physical Hamilton counts. Our orthogonal register is explicitly certified on actual path words, not by chart size.
- [Parmenides forest/even-cycle Walsh orthogonality](https://github.com/eliottcassidy2000/each-problem/commit/57105c72783d0261b70983afabd54066d5ee4f63) supplies a complementary loss: Pfaffian-square even cycles have no endpoint switch marks, while Hamilton forests always have nonempty endpoint marks. Thus Pfaffian square itself is invariant under switching and its covariance with the entire averaged Hamilton observer is zero, even though higher mixed moments can differ.
