# Conditional two-root P5 and its finite odd/even shadow (2026-12-31)

## Source and scope

Glazer's actual [Borel prognostics, Definition 1 and weak independence](https://github.com/elliotglazer/coin-flips/blob/4bc54d807bc8760a9c54e8f856afce2ad10ad044/borel-prognostics.tex) states a null-intersection implication for *disjoint* even/odd coordinate banks. It is not an axiom of conditional independence and is not an axiom for tournaments. Parmenides' [two-root result](https://github.com/eliottcassidy2000/each-problem/blob/7eefa69f2797a702bc82d3f083e805bc5cc105d5/tournaments/prognostic-p5-two-root-rigidity-20261231.md) is the related numerical theorem. We add conditioning on the shared orientation and an exact finite parity classification. Neither is a qualitative representation theorem.

## Conditional shared-edge version

Let T be a numerical vertex-exchangeable infinite tournament, A_ij its skew signs. Fix roots 1,2; partition the other vertices into two infinite banks U,V. Each bank sees every edge from either root to its leaves, but the bank observables do not use the root-root edge. Let H=A_12. The event H=+1 and H=-1 each has probability 1/2 by exchangeability.

For each bank form the empirical averages of A_1z A_2z. By exchangeability of this binary sequence (de Finetti/strong law), both converge almost surely to the same L. The distribution of L conditioned on H=+1 equals that conditioned on H=-1: interchange the two root labels, which negates H but fixes every product. This also holds for any finite uniform relabeling, with the full finite average in place of the limit.

Assume only the following restricted, conditional WI rule: for each rational q and a fixed sign h, if the events E={left limit<=q} and F={right limit>q} have conditional intersection probability zero given H=h, then one has conditional marginal probability zero given H=h. (Undefined limits may be treated as null.) Since their intersection always has probability zero, this forces the distribution of L|H=h to be a point mass. The symmetry just proved makes it a common point mass under both orientations.

Now use the elementary skew spectral bound. For the n-card, all nonzero singular values of its skew matrix A occur in pairs. Thus tr(A^4)>=2*(||A1||^2/n)^2: indeed ||A||op^2>=||A1||^2/n and the maximum squared occurs at least twice. Divide by n^4. As n tends to infinity, bounded expectations of the signed four-cycle trace and the row-Gram average converge to E[L^2] and E[L], respectively (repeated indices give O(1/n); Jensen on the second term). Consequently E[L^2]>=2(E[L])^2. The constant L must be 0. Finally the signed four-cycle moment E[L^2]=0 implies fair iid edges by Euler's [operator-norm telescoping proof](https://github.com/eliottcassidy2000/each-problem/commit/ecd52a41be0afc8e23958f5a09b9cd8d513f367a). Conversely fair independent edges pass the conditional rule. Thus even ONE fixed marked orientation suffices. For a nonempty family of numerical exchangeable laws, the same unanimous nullity criterion forces a common point mass: for each q, either all component masses of E vanish or all of F vanish. Root interchange applies to each component. Again the family is the singleton fair law. These are Borel, not finite-cylinder, tests.

## Finite exact parity classification

For a finite labeled tournament, n>=2, put G=AA^T and D_ij=G_ij for i!=j, the integer signed common-neighbor sum. Draw a uniformly ordered distinct pair (i,j); conditioning on its arc orientation leaves the distribution of D unchanged, because D_ij=D_ji. Thus both conditional distributions are point masses iff G=(n-1-c)I+cJ.

Here is the complete classification (classical matrix classes, not a new existence theorem).

* Odd n: a real skew matrix has even rank and a zero eigenvalue. The two possible eigenvalues of G are n-1-c with multiplicity n-1 and (n-1)(1+c) with multiplicity one. If c=n-1, G would have rank one, impossible. Therefore c=-1 and G=nI-J. In particular A1=0. This is the doubly regular tournament identity. If i beats j, their common out-neighbor count is (n-3)/4: each regular row has (n-1)/2 positive entries and their Gram entry is -1. Hence n=3 mod 4.
* Even n: mod 2, A=J-I is invertible (J^2=0 mod 2), so G is positive definite. A real skew matrix has even multiplicity at each nonzero squared singular value. If c!=0, the eigenvalues have odd multiplicities n-1 and 1, impossible. Thus c=0: A is a skew conference matrix. Switching by a diagonal sign matrix can normalize its first row to all +1 off the diagonal. Deleting that vertex leaves a skew B of order m=n-1 with B1=0 and BB^T=(n-1)I-J=mI-J, hence a doubly regular core. The converse bordering is exact: from such B form A=[[0,1^T],[-1,B]]. Direct multiplication gives AA^T=(n-1)I. For n>2 this forces n=0 mod 4; n=2 is the trivial exception.

No assumption about independence of finite leave-one-out samples was used: the finite theorem classifies the complete named pair Gram register, not literal independent sampling without replacement. Normalized pair correlations tend to zero for either exact class, while higher finite observables may differ.

## Reproducible exact census

Enumerated all 2^(n(n-1)/2) labeled boards n=2..7 in JS; counts flat=2,2,16,0,0,240. Corresponding c=0,-1,0,none,none,-1. Reproducible pseudocode:

    for n=2..7:
      for mask=0..2^(n*(n-1)/2)-1:
        set A_ij=+1 iff bit(i,j) is 1 for i<j; A_ji=-A_ij; A_ii=0
        ds=[sum_z A_iz*A_jz for all i<j]
        record iff all ds equal

## Three archive extensions / guardrails

1. [Six-vertex skew-conference switch detection](https://github.com/eliottcassidy2000/math/blob/7f04d85d9a8881722055cd72d0c50defb4569941/05-knowledge/results/pants_skew_conference_quartic_detection_20261127/README.md) supplies the next named register Q_S=sum_z product_{i in S} A_iz, |S|=4. Its squared mass n^2(n-1)(n-2)(n-4)/24 is positive at every conference order >=8: a flat pair register does not entail flat four-root data.
2. [Octahedron permanent coefficient](https://github.com/eliottcassidy2000/math/blob/7f04d85d9a8881722055cd72d0c50defb4569941/05-knowledge/results/wang_hadamard_permanent_orbit_compression_20261210/SKEW-CONFERENCE-OCTAHEDRAL-COEFFICIENT.md): the first non-universal conference permanent coefficient appears at degree 12, so finite pair flatness cannot settle even that scalar invariant.
3. [Degree-16 independence](https://github.com/eliottcassidy2000/math/blob/7f04d85d9a8881722055cd72d0c50defb4569941/05-knowledge/results/wang_hadamard_permanent_orbit_compression_20261210/SKEW-CONFERENCE-DEGREE-16-INDEPENDENCE.md): matching the octahedral invariant still leaves a degree-16 gap. Retain named multi-root products, not only pair marginals.

The distinction is finite vs infinite, numerical vs qualitative, shared-edge vs disjoint-bank. A Borel two-root P5 condition is meaningful after numerical representation; it is not a new proof of Glazer's theorem or Chan–Pak. Next question: what finite quantitative threshold tests yield robust Gram flatness, and what Borel qualitative section axiom forces a numerical tournament law without presupposing it?
