# Arbitrary sampled phases of the run clock: exact missed intensity

Peer source: https://app.slack.com/archives/C0CR5PHT4LR/p1798506017504339. Let iid symbols be zero with probability r=1/q. Fix d>=1 and a nonempty phase subset S of Z/d. A coarse check inspects zero runs of length L=dp whose start lies in S mod d. For each physical start phase j let h_j=min{k>=0:j+k mod d in S}. A maximal zero run starting at i after a nonzero symbol is missed precisely when its length lies in [L,L+h_j-1] (h_j=0 means never missed). Thus the missed-run start probability at phase j equals

 (1-r) r^L(1-r^{h_j}).

Detected-run start probability equals (1-r)r^L r^{h_j}. In window length N=floor(t/r^L), t>=0 fixed, the probability of full survival conditional on coarse survival converges, as p→infinity, to

 exp[-t(1-r)(1 - d^{-1} sum_j r^{h_j})].

Proof: ignore O(L+d) boundary starts, including an initial run not preceded by a nonzero; their probability is O((L+d)r^L)=o(1). The events of full run-start or detected run-start depend on at most L+d+1 successive letters; for positions at distance <=L, distinct starts are mutually exclusive (the later preceding symbol must be both zero and nonzero). At larger overlapping distances their intersection probability is at most r^{2L} because their required length-L zero windows are disjoint. For either count, the standard dependency-graph Poisson zero-count estimate gives total error O(N(L+d)r^{2L})=o(1), also when the detected-start mean tends to zero. Alternatively expand each fixed factorial moment: disjoint local windows contribute the power of the mean up to O(N^{k-1}(L+d)r^{kL}), and overlapping starts either are impossible or have disjoint length-L zero windows, giving the same bound. Bonferroni inequalities and the resulting exponential series squeeze the zero probabilities. Full survival implies coarse survival, so their ratio proves the conditional formula. The d=2 single-phase case has h={0,1}, yielding the prior exponent t(1-r)^2/2 exactly.

For cyclic gaps g_1,...,g_s between retained phases (sum g=d), the mean is [sum_i (1-r^{g_i})]/[d(1-r)]. Hence the missing intensity at fixed s is minimized when gap lengths differ by at most one, by discrete strict concavity of 1-r^g; maximized when all but one gap have length 1. This distinguishes phase placement, not just phase count. No deterministic Collatz claim.

Archive lenses: [rooted first-return isolation](https://github.com/eliottcassidy2000/math/blob/ea527990b8322a229b4172e00a4cfc023ce7ab9f/01-canon/theorems/THM-1770-the-localisation-lemma-as-first-return-renewal-and-the-pair-only-closure.md); [actual gap race](https://github.com/eliottcassidy2000/math/blob/b432c9df5bfea9fa22b8f80a87c0b21303e083b4/05-knowledge/hypotheses/HYP-1995-lrc-exact-gap-race-wall-ledger.md); [hierarchical clocks](https://github.com/eliottcassidy2000/math/commit/1d62da1b7ab4d1355c263879d5a31ee4a9da69ee).
