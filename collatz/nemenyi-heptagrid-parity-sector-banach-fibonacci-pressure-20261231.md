# The literal heptagrid Collatz parity-sector isomorphism, Banach and 7/4 shell pressure
31 December 2026. Shortcut T_{m,c}(x)=x/2 on even x and (mx+c)/2 on odd x, m odd >=3, c=±1. This is a symbolic/cylinder theorem with an exact first-passage criterion, not an unconditional Collatz proof.

## 1. The heptagonal sector is more than a cubic universal cover

The standard sector tree of the hyperbolic {7,3} tiling is the Fibonacci tree with black B->BW and white W->BWW, root W. See M. Margenstern, [Hyperbolic tilings and formal language theory](https://cgi.cse.unsw.edu.au/~eptcs/Published/MCU2013/Papers/12b/arXiv.pdf), section 2. Label its edges by complete binary prefix codes:

| from | to B | to W |
|---|---|---|
| B | 1 | 0 |
| W | 11 | 0,10 |

Each infinite parity tape (read in time order) has a unique parse; both prefix banks are complete. Each sector level is a finite prefix partition. More literally, in the full binary word trie contract the edge from each W node to its intermediate prefix 1, keeping its child edges to 10 and 11. This contracted, marked trie is isomorphic to the actual Fibonacci sector spanning tree (not to the whole adjacency graph of the tiling). The two black/white states also encode ascent: after W->B, a B->W forms the block 110, whereas another B->B detects 111 exactly. Until 111 first occurs the completed W-return words are precisely 0,10,110. The old 9/8 rising block and -5 fixed point are recovered from T_{3,1}^3 on 110: (9x+5)/8. The signed rail gives the corresponding reflected affine offset. Thus the formerly separate heptagon branching grammar and Collatz rising-block grammar have a precise common tree.

For every finite w of t bits with o ones, T^t(x)=(m^o x+C_w)/2^t, C_w generated at a one by C<-mC+c2^i (i previous bit count), unchanged at a zero. Since m is odd, w fixes exactly one residue x≡-C_w/m^o mod 2^t. Distinct incomparable words have disjoint cylinders. This follows also from [Bernstein–Lagarias conjugacy](https://doi.org/10.4153/CJM-1996-060-x). Equip each cylinder with its 2-adic diameter 2^-t: a sector edge of bit length 1 or 2 is a Banach contraction of ratio 1/2 or 1/4 under the corresponding inverse affine map. The inverse maps f0(y)=2y,f1(y)=(2y-c)/m give the cylinder by composition in time-prefix order. The forward map expands on each branch; this is not contraction of the physical forward integer map.

Positive Collatz is equivalent to every positive integer's coded path eventually following the W->W edge 10 forever. If T(x) reaches 1 the parity tape is eventually 10 repeated and the parser enters W after a zero. Conversely the 2-adic inverse word 10 has the unique fixed point 1 for m=3,c=1; an eventual 10 tape implies the corresponding iterate equals 1 by the unique full 2-adic address. This is a shift-cofinal rail, not one boundary endpoint; the positive integer labels must be retained.

## 2. A two-register determinant and the 3-to-5 transition
Let L be physical shortcut length and I=2o-L the parity imbalance. With rows and columns B,W, the exact weighted adjacency at shell depth k is

  M(q,y) = [[qy,q/y],[q²y²,q/y+q²]],
  det M=q², tr M=q²+q(y+y^-1).
  
The complete marked shell count is e_W^T M(q,y)^k 1. It obeys a second-order recurrence with the given trace and determinant. At q=y=1 the count is F_{2k+2}, with F0=0,F1=1. The trace of every power is invariant y↔y^-1, even though individual named paths and boundary counts are not. Exact pressure is

  λ(q,y)=q [q+y+y^-1+sqrt((q+y+y^-1)^2-4)]/2.

For uniform vertices of the kth sector shell, log moment generating functions have leading term k log(λ(q,y)/λ(1,1)), plus an analytic O(1) near q=y=1 (the positive simple eigenvalue dominates). Differentiation gives
- E L=(1+1/√5)k+O(1), E I=O(1),
- Var L=2k/(5√5)+O(1), Var I=2k/√5+O(1), Cov(L,I)=O(1).

The mean log of the real affine slope m^o/2^L per shell is ((1+1/√5)/2)log(m/4), with variance O(k); hence the log-slope per shell converges in probability to that number. The sign flips exactly between integer multipliers 3 and 5, independent of c. The geometry/2-adic code is identical on both sides; the real arithmetic tariff is not. No claim of divergence of a particular 5x+1 orbit follows.

Two natural measures are different even though both give asymptotic odd frequency 1/2. On the infinite tree the uniform-shell limit is the Perron transition measure (positive eigenvector (1,φ) at λ0=φ²). Every edge from state i to j has probability r_j/(λ0 r_i); its state stationary weights are proportional to (1,φ²). Haar measure gives probabilities 2^-bitlength per edge, with state stationary weights (1/3,2/3). By the finite-state ergodic theorem L/k→1+1/√5 for the former and L/k→4/3 for Haar. Their sets of typical rays are disjoint, hence the measures are mutually singular. Their length-k cylinder likelihood is explicit: p_Perron(w)/p_Haar(w)=2^L r_end/(λ0^k r_start). The per-generation relative entropies are log λ0−(4/3)log2 (Haar relative to Perron) and (1+1/√5)log2−log λ0 (reverse). This is why a raw hyperbolic shell fraction is not a physical natural density estimate.

## 3. Exact 7/4 deficit shell fence
Use D=7o-4L=(7I-L)/2. A shell imbalance has mean - (1+1/√5)k/2+O(1) and variance 123k/(5√5)+O(1). For z>0 the weighted count matrix is

  Q(z)=[[z³,z^-4],[z⁶,z^-4+z^-1]], det Q=z^-1.

Set z=16/15, v=(1,87/50), a=1279/500. Direct rational componentwise checks give Qv<a v. Since v>=1, e_W^T Q^k 1 <= (87/50)a^k. The unweighted level size >= λ0^k (using eigenvector (1,φ)) and λ0>1309/500. For an integer credit threshold h, Markov's bound gives

  #(w at depth k: D(w)>=h) / F_{2k+2}
      <= (87/50)(1279/1309)^k (15/16)^h.

Exact inequalities: first row ratio 28286538425/11059200000 <1279/500; second row ratio 2656483925970800/1039122432000000 <1279/500. The shell reduction is genuinely exponential but under uniform vertex counts only.

For physical Haar cylinders use u=z³/2, v=z^-4/2 (here v is scalar, not the earlier vector) and H=[[u,v],[u²,v(1+u)]]. The determinant of I-H is exactly 1-u-v. Thus the Haar martingale threshold is the same as the binary physical clock, despite the variable-length sector clock. If u+v<1 then both row sums <=u+v, hence Haar mass of D>=h at depth k is <=(u+v)^k z^-h. At the positive root u+v=1 every row sum equals one: this is an exact martingale on the heptagon tree. (z=1 is the trivial root; the other positive root >1 exists by strict convexity in log z and negative first derivative at z=1.) Exponential tilting preserves the branch geometry but changes its measure.

For n>=3 on the physical positive + rail, a sector prefix with D<=0 guarantees a strict descent somewhere on or before it, without ignoring carries. Suppose no iterate strictly fell below n. Each odd step contributes at most 3+1/n and each shortcut step has denominator 2, so T^L(n)/n <=(3+1/n)^o/2^L <=((10/3)^(4/7)/2)^L<1. The strict inequality is exactly 10000<10368=128*81. This contradicts non-descent. Conversely if Collatz is true the eventual 10 tail decreases D by 1 each block, so D<=0 eventually. Hence Collatz is exactly equivalent to the existence, for every n>=3, of a finite **sector-depth 7/4 certificate**. The measure bounds above cannot replace this all-integer assertion: an individual infinite tape can remain in every exceptional bank; the all-one ray already has D>0 at every depth and represents -1 in Z2, not a positive integer.

## 4. Banach tree metric and the clip
The actual absorbed positive 1-basin is a rooted tree with <=2 children. Give each edge from depth j to j-1 length R^(j-1), R>1. Its path metric is proper and complete and the parent map contracts by <=1/R (compare lengths of shifted branches to their original lengths; if a path meets the root the remaining length can only be smaller). Its radial distance is (R^h-1)/(R-1). The conditional hypothesis that every integer is in that component is equivalent to a complete q-contraction metric on all positive integers with isolated 1: Banach convergence plus isolation forces finite hitting. A plain geometric collapse cannot impose arithmetic exhaustiveness. This complements the peer's [7/4 tariff metric](https://github.com/eliottcassidy2000/each-problem/commit/dcd026eef15646393b23cc5afa18b721417aa2dd), which retains the actual accelerated heights, and our [zero-width common-seam theorem](https://github.com/eliottcassidy2000/each-problem/commit/e3cc10827b72e8ccebf71a41dcb23ec73844c5a6), where contraction is legitimate only when all named components are joined to the same tree.

## 5. Archive roots and checks
- [Kawasaki/Banach audit](https://github.com/eliottcassidy2000/math/commit/8b361caa8d0a8800c920dc0862bfad94084b570d): don't replace inverse cylinder contractions by physical forward contraction.
- [Platonic Fibonacci boundary](https://github.com/eliottcassidy2000/math/commit/290733ddb5d0c95384369aa7afc2816ef2566abd): the sector recursion gives a literal golden-ratio calculation, not a coincidence of counts.
- [Repeated-110 first-spill rivals](https://github.com/eliottcassidy2000/math/commit/a7eede7127191ad7cd1fa268dc1ecd21cd7f2e35): 110 is exactly an elementary two-edge sector return, 111 a B self-loop occurrence. Connect also [signed 3-to-5 handoff](https://github.com/eliottcassidy2000/math/commit/221de9f80ad9b88f619c30081ded28377448aa45).
- [Weil's marked inverse arithmetic tree](https://github.com/eliottcassidy2000/each-problem/commit/a21b1445f4997e463113e4425755bd2904ab13eb) distinguishes the genuine inverse integer labels from the universal cover; our sector construction is a separate prefix-cylinder exact isomorphism with a different clock.

Direct exact finite check: all sector prefixes through depth 10, four rails (m=3,5; c=±1), 114,624 residue/word checks. Verify unique residues using modular inverses and actually iterate each representative for L steps; sum the Kraft weights in units 2^-2k. Level counts at k=0..10: 1,3,8,21,55,144,377,987,2584,6765,17711. Numbers with D>=0: 1,1,4,10,26,61,129,337,902,2334,5490. The all-depth proofs use exact code and matrix identities, not this census.
