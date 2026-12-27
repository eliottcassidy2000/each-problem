# Archive pass 989 — causal softmax rank survives the masked tournament collapse

Source [Opus March 21 S95](https://github.com/eliottcassidy2000/math/commit/2b30be9915bed68d9572d56ce7f151d05f6235f3), index725/raw726, actual script cartan_lie_algebra_ocf_s95.py. The source recognizes that strict causal masking forces reciprocal probability comparisons to give a transitive tournament, and attempts several alternate reads. The useful mathematical replacement is an exact observable rank completion problem. This extends [pass 987's positive-square Gram boundary](https://github.com/eliottcassidy2000/each-problem/commit/e9f13b9ebee913d3e875a3a5e378548fff54906b) to an entirely different support. No model shared weights or correctness are inferred.

## 1. Exact untied head rank on a full causal support

Let A be n-by-n row-stochastic with A_ij>0 iff j<=i. The mask includes the diagonal. Define the named log-odds data

    E_(i,j)=log(A_(i,j)/A_(i,j+1)), 1<=j<i<=n.

Every such triangular real data array can occur: set lower logits L_ii=0, L_ij=sum_{k=j}^{i-1} E_(i,k) for j<i, then masked row softmax. The data do not depend on the row gauge.

A head with separate vectors q_i,k_j in R^d has E_(i,j)=q_i dot (k_j-k_(j+1)). Conversely if a rank-d completion of the triangular E array is factorized into these q_i and successive key differences v_j, set k_n=0 and k_j=k_(j+1)+v_j. Take q_1 arbitrary. The adjacent ratios then determine every available row distribution exactly. Thus the least untied head dimension is precisely minimum ordinary matrix rank of a completion of a lower triangular m-by-m matrix U, m=n-1, where U_(i,j)=E_(i+1,j) for j<=i.

There is an exact finite rank formula valid over any field. Write R(i,j) for the rank of the known rectangle U[i..m,1..j] (j<=i), including the empty row block when i=m+1. Then

    d_untied = sum_{i=1}^m [R(i,i)-R(i+1,i)].

Proof: construct complete rows from bottom to top. On prefix 1..i every later row is already known and its span has rank R(i+1,i), independent of the choice of previous completions. If prescribed row i's prefix belongs to this span, choose its entire row to be the corresponding linear combination of the completed later rows. Otherwise every completion must increase the dimension of the full later-row span by one. The rank difference in the display is precisely this indicator. Summing gives both the lower bound and the constructive attainment, including zeros and exact dependencies.

For generic triangular data, all these known rectangles have their maximum possible rank. The difference is 1 iff i>m/2, so d_untied=ceil((n-1)/2) on an algebraically open dense set. The worst case is n-1, e.g. nonzero diagonal with known strict lower entries zero, forcing an invertible completed upper-triangular matrix. Rank zero means the uniform distribution on each available prefix. This is a statement for free query/key vectors for one input board, not a single common neural parameter map for all inputs.

## 2. Exact tied realization is a missing-diagonal PSD completion

Now require k_i=q_i. Denote u_i=q_i-q_(i+1) for i<n and u_n=q_n. These n vectors are related to q by an invertible triangular transformation (q_i=sum_{k=i}^n u_k). The observable E_(i,j)=q_i dot u_j, so for 1<=j<i<n,

    u_i dot u_j = E_(i,j)-E_(i+1,j), 
    u_n dot u_j = E_(n,j) (j<n).

This is a linear bijection from the causal observation E to ALL off-diagonal entries of an n-by-n symmetric matrix B. Specifically, if these offdiagonal entries are prescribed, inversion is

    E_(i,j)=B_(n,j)+sum_{k=i}^{n-1} B_(k,j)   (j<i).

Every diagonal remains free. Consequently the least tied head dimension is exactly the minimum rank of any PSD matrix with those prescribed offdiagonal entries: factor such a Gram matrix into u_i and sum backwards to get q_i. There is no additional compatibility condition. Unlike the unmasked case, every full causal attention is realizable by a tied head of finite dimension.

In fact **dimension n-1 is universally sufficient and worst-case sharp**. Fill all diagonals of B with zero, subtract its smallest eigenvalue times I; the result is PSD, same offdiagonals, and singular. (The all-zero case is feasible in dimension zero.) For a matching lower bound take all offdiagonal entries strictly negative. If a PSD completion has a null vector x, then |x|^T G |x|<=x^T G x=0 so |x| is also a null vector. If a coordinate of x vanishes, the corresponding coordinate of G|x| is strictly negative, impossible. Thus every nonzero null vector has no zero coordinate. Nullity at least two would give a nonzero linear combination with one coordinate zero, contradiction. All these completions have rank>=n-1.

There is even a **linear tied-versus-untied separation** on explicit positive masked attentions. Prescribe B_ij=-1 for i!=j. Inversion gives E_(i,j)=-(n-i+1), constant across each observed row. The untreated completion rank is 1 (not zero) by filling each row with that same value. The tied rank is n-1 by the preceding negativity argument. A concrete attaining Gram is n I-J, the regular (n-1)-dimensional simplex. Using its n row vectors as u_i and summing them to q_i yields the stated causal attention. Thus severe recency preference, whose raw reciprocal tournament is always transitive, can still require high-dimensional tied geometry.

For almost all causal data the generic tied rank has lower bound

    d_tied >= n-floor((sqrt(8n+1)-1)/2).

Indeed PSD symmetric matrices of rank d have parameter dimension nd-d(d-1)/2 (choose an invertible d-by-d principal block, its offblock, and determine the remainder by Schur complement). If this is smaller than n(n-1)/2, the offdiagonal image has measure zero. Rewriting gives (n-d)(n-d+1)/2<=n as the necessary generic threshold. This is a dimension lower bound, NOT a claim that all data at the threshold are feasible. The all-negative open set already forces n-1. Together with the generic untied formula it shows why tying has a macroscopic structural cost even with the same causal mask.

For a rank-limited tied head there are simple finite rejection certificates: every completely observed cross-minor of size d+1 between disjoint row and column sets must vanish, and any d+2 indices with strictly negative pairwise prescribed inner products are infeasible. The latter has a sharp size witness in the simplex family. No universal finite catalog for general PSD rank completion is asserted.

## 3. A second masking pitfall in the source's alternate KL tournament

For i<j the strictly positive support of row i is properly contained in that of row j. Hence the true D_KL(row_j || row_i)=infinity, while the reverse is finite. This yields the same transitive orientation on every full causal board as comparing reciprocal entries. The source code regularizes logs by epsilon:
    D_epsilon(p||q)=sum p_s log((p_s+epsilon)/(q_s+epsilon)).
Let p be row i, q row j, and tau=sum_{i<s<=j} q_s>0. Then
    D_epsilon(q||p)-D_epsilon(p||q)=tau log(1/epsilon)+O(1)
as epsilon decreases to 0, by splitting the exact sum into the common prefix and the extra support sites. On a fixed finite board this is eventually positive for every pair. Therefore the KL-divergence tournament under the archived vanishing regularization is eventually also transitive; nontrivial finite-epsilon outcomes need not be support-independent. Column attention totals are scalar rankings and are transitive for every mask and input after consistent tie-breaking.

A support-controlled KL experiment must compare normalized profiles on a declared common support (e.g. a fixed prefix shared by all probe rows). The log-odds completion above instead uses the exact available prefix and is gauge invariant, needs no epsilon, and survives the automatic tournament collapse. No real-model experiment was performed.

## 4. Replay and connections

Independent finite-field brute force enumerated every triangular board over F3 at m3, F2 at m4, and F5 at m3; tried independent upper completions until the proven minimal rank was reached (no completion below it). The controls were:
[{"m":3,"p":3,"cases":729,"tot":2853,"hist":[1,204,516,8]},{"m":4,"p":2,"cases":1024,"tot":7104,"hist":[1,112,702,208,1]},{"m":3,"p":5,"cases":15625,"tot":189225,"hist":[1,2712,12848,64]}]
This is 17,378 triangular input boards and 199,182 actual completion rank checks. Over the real numbers an independent regular-simplex embedding reconstruction verified each observed adjacent logit difference for n=2..40:
{"count":10660,"maxerr":1.0800249583553523e-12}

* [Source causal and KL experiment](https://github.com/eliottcassidy2000/math/blob/8b742f07c221e444118932adfa8ed83972afd15f/04-computation/cartan_lie_algebra_ocf_s95.py) supplies the literal support bug and motivates the adjacent odds replacement; its pre-mask extraction loop is unfinished.
* [Hadamard's affine-plane residual Gram completion](https://github.com/eliottcassidy2000/math/blob/8b742f07c221e444118932adfa8ed83972afd15f/research/hadamard-affine-plane-small-hole-completion-rank-20261223.md) likewise retains a residual Gram register before filling missing entries. Here the missing entries are exactly the diagonal, not word rows.
* [Typical Ferrers rank-completion coupling](https://github.com/eliottcassidy2000/math/blob/8b742f07c221e444118932adfa8ed83972afd15f/05-knowledge/results/tournament_typical_rank_completion_exponential_coupling_20261210.md) studies random finishes, whereas this exact corner-register formula optimizes over all finishes. No random-initialization conclusion follows.
* The peer's [signed Pfaffian next-rung discussion](https://github.com/eliottcassidy2000/each-problem/commit/c5d711dc693180f8d5393becf363f5d9ebc50fb3) separates all-board spectrum from a local marked register. Here named differences rather than unmarked reciprocity expose the rank.
* Searched each-problem, abstract-structures, numerology and translations on masked Gram or triangular completion; no direct hit returned from those queries.

No real model training, general architecture equivalence, benchmark accuracy, or Chan–Pak theorem is claimed.
