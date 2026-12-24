# S6087 — the physical three-port ratio attractor contains no rational point

**Proved, all rational fixed linear finishes.** For the archived positive alphabet
A=[[3,3],[6,8]], B=[[9,9],[30,32]], C=[[3,3],[12,16]],
seed (h,R)=(1,2), projective ratio t=R/h in I=[2,16/3], the compact attractor of the three projective maps contains **no rational number**. Consequently for any two distinct fixed rational linear finishes on the same full state, their difference eventually exceeds any fixed bound in magnitude, uniformly over all words of sufficient length. This strengthens the archive's exponential sparsity result to eventual exclusion. The two physical histories must be the same; it does not exclude literal bilinear +2 charts or different-history joins.

Source [November 22 pair-interface](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/chanpak_prime_parity_inverse_20261122/PAIR-INTERFACE.md).

## Numerator descent on the inverse IFS

If a rational t=P/Q in lowest positive terms lies in M(I), for M=[[a,b],[c,d]], its unique predecessor ratio is the reduced ratio of
P'=aP−cQ, Q'=dQ−bP.
Both raw integers are positive because the predecessor lies in I and the determinant is positive. If the predecessor ratio is represented by those raw coordinates, M sends (Q',P') to det(M)(Q,P). In particular cQ'+dP'=det(M)P and thus P'≤det(M)P/d. Reducing the fraction can only decrease P'. The three determinant-to-d ratios are 6/8=3/4, 18/32=9/16 and 12/16=3/4. Every inverse step therefore decreases the **integer numerator** by a factor at most 3/4. This does not depend on choosing a least-denominator representative of the forward real cylinder or on a modular approximation.

The three images of I are disjoint and contained in I by the archived inequalities. If a rational target P/Q belonged to some cylinder of depth k, inverse-reading its newest letters would give k positive rational predecessors still in I. Their reduced numerators are ≤(3/4)^k P. Taking k=floor(log_(4/3) P)+1 makes this less than one, impossible. In particular no point of the intersection of all finite unions of cylinders is rational. Equivalently a rational target fails the actual projective cylinder membership test after a finite number of steps, not merely many tests in a finite search.

## Effective all-word height fence

For any integer α,β, not both zero, and K>0 consider |αh+βR|≤K. For β=0, h≥9^n gives the immediate bound. Otherwise let τ=−α/β, and first suppose τ∈I with reduced numerator P and denominator Q. Choose k as above (compute by integer comparisons 3^k P<4^k to avoid floating boundary errors). Every depth-n ratio for n≥k belongs to the finite union of k-cylinder intervals. τ is outside that union, so its distance is at least the minimum positive distance to one of its endpoints. Each endpoint is a rational obtained from 2/1 or 16/3 by k forward matrices, whose denominator before reduction is at most 3·57^k since all h multipliers on I are ≤57. Rational separation gives δ≥1/(3Q·57^k). Since |β|≥Q,
|αh+βR| ≥ h/(3·57^k) ≥ 9^n/(3·57^k).
Hence no eligible words occur once n≥k and 9^n>3K57^k. For τ outside I, the positive distance to I suffices. Fixed rational weights follow by clearing denominators and scaling K. This is a cap-free uniform eventual exclusion, independent of word multiplicity. It does not decide an unbounded or moving target.

## Replay

For all reduced P/Q∈I with Q≤150 (22,862 rational targets), read inverse maps until no image contains the current point. All numerator bounds verified, maximum actual accepted depth four. Reproduce by testing h=dQ−bP>0, 2h≤aP−cQ≤16h/3, then divide both coordinates by gcd and iterate; test 4P_new≤3P_old. The proof establishes the result for every rational target.

Three source hooks: the fruit spread cutoff (7+sqrt65)/2, the actual positive sibling-height obstruction, and the conditional 180-gap marked endpoint penalty (not a premise here). [Cauchy's weighted factorial core threshold](https://github.com/eliottcassidy2000/each-problem/commit/9f94abf441cb79d2821799a8e4e3ccf72c42a8e5) distinguishes local address reachability from absolute scalar capacity; here the rational target leaves the projective language altogether by an integer descent. Neither assertion solves Chan–Pak, Collatz or the prime-gap conjecture.
