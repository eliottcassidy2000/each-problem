# S278 transfer: the signed memory correction is a positive matching probability law

**Proved using the inherited moving-root law**, with exact checks. Source: [S278 physical signed corrections](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session278_signed_corrections_20261112/physical/PROOF.md). Its chronological matching sum is not the ordinary scalar matching polynomial; in particular one should not import negative dependence or real stability from ordinary matching models. We give the missing positive joint law for named correction sites and its exact covariance.

## 1. Make each boundary mark a variable

Use the source's nonempty words w_i, monomer matrices B_i=[[g(P_i),Q_i+1],[P_i+1,t_i]], e=(1,0)^T, eligible boundary i between blocks i and i+1 iff w_i ends0,w_(i+1) begins1. Let h(I) be the actual Hamilton count of the subchain on contiguous interval I, reset at its first block with the ordinary initialization; h(empty)=1. Let b(I)=e^T product_(i in I reversed) B_i e be the corresponding blind count. Put b=b([1,m])>0. Each matching S of eligible boundaries deletes the two blocks at every selected edge, leaving an ordered collection of contiguous intervals I(S). These intervals may be empty and contribute 1.

The multiaffine polynomial from the source is
    H(u)=sum_(eligible matchings S) (-1)^|S| product_(i in S)u_i product_(I in I(S)) b(I).
Indeed each dimer has rank-one marker ee^T, so chronological multiplication resets at the marked dimer. This is a scalar factorization of each coefficient, not independent scalar weights for each dimer.

Now substitute u_i=1-z_i. Expand each dimer as its physical term -ee^T plus marked term z_i ee^T. The coefficient of z^S is exactly
    W(S)=product_(I in I(S)) h(I).
To see this, fix the positive marked dimers S. Everything remaining is the full physical recurrence restricted to the disconnected intervals between them, with all boundary eligibility determined by the original words in that interval; the e^T ... e factor from each interval is precisely h(I). Thus W(S) is a strictly positive integer for every eligible matching, zero otherwise. No estimate is involved.

At z=1 all corrections are blind and sum W(S)=b. Define a genuine random matching M by Pr(M=S)=W(S)/b. Then
    H(u)/b = E[product_(i in M)(1-u_i)].
For physical corrections only on a named set J, H(1_J)/b=Pr(M∩J=empty). In particular actual H/b=Pr(M=empty). Joint inclusion probabilities have the exact formula Pr(S⊂M)=product b(I(S))/b for eligible matchings S and zero for conflicts. This answers a stronger question than alternating coefficient signs: the entire multivariate law is positive after translating variables, with explicit integer weights.

For X=|M| the signed layer coefficient c_r/b=E binom(X,r). The error of the first s+1 terms has exact magnitude
    (-1)^s (S_s-H)/b = E[1_(X>=1) binom(X-1,s)].
This follows from the alternating partial binomial identity, including the case s>=X. The old Volterra remainder therefore has a precise probability interpretation. No independence of events is assumed.

## 2. A determinant decides pair covariance

For two distinct eligible disjoint dimers with first blocks i<j, write the blind product as w V M U v, with v=B_(i-1)...B_1 e, U=B_(i+1)B_i, M=B_(j-1)...B_(i+2), V=B_(j+1)B_j, w=e^T B_m...B_(j+2). An empty product is identity; w is a row. The unnormalized one- and two-mark weights are
    C_i=w V M e (e^T v),
    C_j=(w e) e^T M U v,
    C_ij=(w e)(e^T M e)(e^T v).
Subtracting product of marginals yields
    b^2 Cov(1_(i in M),1_(j in M))
      =(w e)(e^T v) (w V)_2 (U v)_2 det(M).
Here the random matching and the middle matrix both appear; the determinant refers only to the middle matrix. Proof: factor the first two positive scalars. The remaining difference is the determinant of the 2x2 matrix with rows e^T,wV, multiplied by M, multiplied by the matrix with columns e,Uv. Its determinant factors as stated. Adjacent overlapping eligible dimers instead have covariance -C_i C_j/b^2<0 by exclusivity.

### The sign is a literal word test

For a binary word let t=2^n, P its binary value, R=t-1-Q its reversed-bit value, and D=det B=t g(P)-(Q+1)(P+1). Begin at empty word t=1,P=Q=R=0,g(0)=1,D=0 (used only in this arithmetic induction). Appending 1 gives D'=2D and R'=R+t; appending 0 gives R'=R and
    D'=2D-R+2t(P mod2).
Before the first occurrence of '10', the word is zeroes followed by ones. Then D=0, and an appended zero before any one has R=0. At a first appended zero after one, old P odd and D' =2t-R>R since R<t. During a run of further zeroes, R is fixed and D'=2D-R>R whenever D>R. Appended ones double D; any subsequent zero after one again produces 2D+2t-R>R. Thus by the run decomposition, D>=0 for every nonempty word and D>0 iff it contains substring 10.

It follows:
- overlapping eligible marks have strictly negative covariance;
- disjoint eligible marks have strictly positive covariance if every intervening block word contains 10 (vacuous for no intervening block);
- they are exactly uncorrelated if at least one intervening word is 0^a1^b (a,b>=0, nonempty). For a pair of Bernoulli variables this means independence.

In particular the process is not in general negatively associated. Already four repeated 10 blocks have b=765, W(empty)=721, W({1})=17,W({2})=9,W({3})=17,W({1,3})=1, in boundary numbering 1,2,3. The two disjoint endpoint events each have probability18/765 and joint probability1/765. Covariance=441/585225=49/65025>0. This is a physical-memory correction law, not an ordinary independent dimer model or a claim of new target coverage.

A stronger separator statement follows if a rank-one B lies between two edge families and no selected/available dimer touches that block: all joint inclusion probabilities factor because every surviving middle product uses the same rank-one bridge. Finite inclusion-exclusion then gives independence of the full two families. If a family may use a dimer touching the separator, this argument is not available.

## Replay

Independently compute H for any enabled boundary mask by the inherited two-coordinate recurrence, and compute W(S) by the product of actual reset subchain counts. For every 1..5 block word from {0,1,00,01,10,11,100,101}, sum weights avoiding each enabled mask and compare to the recurrence: 559,240 exact equalities. Check every eligible pair: 18,360 exact covariance signs, 8,000 positive, 8,360 negative, 2,000 zero. The determinant sign was also scanned over all 2,046 nonempty binary words of lengths <=10: 1,981 positive, 65 zero. The proofs above, not these finite checks, give all lengths. All computations use exact integer arithmetic. Pseudocode:

    for chain in all_words:
      E=eligible_boundaries(chain)
      W={}
      for S in matchings(E):
        W[S]=prod(physical_H(I) for I in unoccupied_intervals(S))
      for mask in all_boundary_masks:
        assert sum(W[S] for S if S & mask == empty)==enabled_H(chain,mask)
      for i,j in E:
        C_i=sum(W[S] for S if i in S); similarly C_j,C_ij
        compare sign(C_ij*sum(W)-C_i*C_j) to conflict or middle determinant.

Three fresh archive lenses:
- [Lean iso and anti-palindrome framework](https://github.com/eliottcassidy2000/math/commit/eb2c21268d80ea514086ed6c7ccd782c0f79d650): retaining named endpoints makes an exact factorization possible; the old HP/IP identity there was axiom-dependent and is not assumed.
- [Near/far outlier census correction](https://github.com/eliottcassidy2000/math/commit/c97438565626f54dc64feb0930039f01234330c9): a local independence pattern does not decide a distant pair; the actual middle word, not just boundary eligibility, decides covariance.
- [Formalized shadow-gap middle witness](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/agents/broadcast/MSG-2231-from-klein-2026-07-14-klein-s301-formalized-thm-744.md): locate the precise separator where a strict inequality turns into equality; our middle rank-one monomer is an exact separator, not a numerical threshold.

Peer [conditional CRT independence](https://github.com/eliottcassidy2000/each-problem/commit/beac3922578a736c617df8701ef76b9c7b063594) also needs the shared register. Here discarding the intervening matrix wrongly predicts independent disjoint correction sites. Next test: whether the integer W(S) has a literal path/cover bijection rather than just an exact positive expansion, and whether it yields uniform tail estimates for a prescribed physical alphabet. No proof of Chan–Pak follows.
