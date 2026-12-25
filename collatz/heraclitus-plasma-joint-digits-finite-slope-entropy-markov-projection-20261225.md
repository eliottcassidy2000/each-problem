# Plasma joint digits: bounded slope-information loss and finite Markov projection estimate

Dec 25. Actual source read [joint_digits.tex L1–430](https://github.com/plasma-ai/collatz/blob/356812b5f350b4c518d42897b2b8d17495ff7754/paper/parts/p03_long_parity_words/joint_digits.tex#L1-L430): affine state at a cut, slope entropy lemma, unit cycles modulo powers of 2, intercept collision lemma and Shannon–McMillan component bound, uniform-cut stationarity and entropy conclusion. The source gives asymptotic per-letter projection bound for general stationary processes. This is an effective conditional refinement for stationary finite-state Markov pair laws; no uniform finite-N rate for arbitrary nonstationary prefixes or positive-integer convergence is claimed.

## 1. A finite entropy cost for the slope at arbitrary times

Let a stationary digit/parity pair B=(A,E) with affine state satisfy the source's update M_(i+1)=3^E_i M_i. Assume p=Pr(E_0=1)>0 and almost surely an odd step occurs eventually. Let R be the first time ≥0 with E_R=1. At precision r≥3, the odd-step mass of each U_r=[M_0]_(2^r) is at most p/2^(r−2): stationarity cancels the zero-step contributions and multiplication by 3 has the two unit cycles of size 2^(r−2). Since M_R=M_0 on {R=j}, stationarity gives
    Pr(U_r=t,R=j)≤Pr([M_j]_(2^r)=t,E_j=1)≤4p·2^(−r).
Thus, if H(R)<∞, conditional min entropy yields
    H(U_r)≥H(U_r|R)≥r−log₂(4p)−H(R).
The source's exact mutual information inequality I(U_r;B^r)≤H(B^r)−rh(B) then gives
    r−H(U_r|B^r)≤log₂(4p)+H(R)+H(B^r)−rh(B).
This separates the residual waiting-time entropy and the finite-block entropy excess, avoiding a slowly growing truncation of the wait. In an irreducible finite-state Markov pair chain with positive odd frequency, the wait has geometric tail by a fixed finite path to an odd state, so H(R) is finite; block entropy excess is bounded (for order d, ≤d log₂ alphabet size). Consequently the slope conditional entropy deficiency is **O(1)**, uniform in r, rather than merely o(r). For infinite-entropy waits the source's asymptotic statement still applies; no finite bound is asserted there.

## 2. Retain the whole prefix sum, not just its largest term

Set I_j(B^j)=−log₂ μ(B^j), I_0=0, S_j=I_j−j. The source has 2^(−r)Σ_t Q_t(P_t(w))≤Σ_(j=0)^r 2^(j−r)μ_j(w^j). Its conditional Jensen comparison therefore gives the exact stronger inequality
    H(B^r|U_r,V_r) ≤ E log₂ [ Σ_(j=0)^r 2^(S_r−S_j) ] + δ_r,
where δ_r=r−H(U_r|B^r). No extra log(r+1) is necessary when the terms themselves have controlled tails. This uses the mass bound for all slope residues as in the source, not an independence assumption on U_r and B^r.

For a stationary irreducible finite-order Markov chain B, let h its entropy rate and suppose H(R)<∞. At h>1 the centered information walk S_j has strictly positive drift. There exist q∈(0,1], ρ<1 and C<∞ with E 2^(−q S_j)≤Cρ^j. To see this, use the positive transition matrix weighted by 2^(−q(f−1)), where f(x,y)=−log₂ P_xy on allowed transitions. Its Perron eigenvalue at 0 is 1 and derivative −ln2(h−1)<0. Irreducibility gives a positive eigenvector, bounding powers by the corresponding eigenvalue powers even for periodic chains. Bounded initial information contributes a constant. Therefore
    E log₂ Σ_j 2^(−S_j)
      ≤ q^(−1) log₂ E(Σ_j 2^(−S_j))^q
      ≤ q^(−1) log₂ Σ_j E 2^(−q S_j) = O(1).
Since E S_r=r(h−1)+O(1), the block conditional entropy is ≤r(h−1)+O(1).

For h<1, use the same tilted matrix with opposite sign, E 2^(q(S_r−S_j))≤Cρ^(r−j) by stationarity of the transition increments (bounded initial contribution). The suffix sum directly gives H(B^r|U_r,V_r)=O(1).

At h=1 the centered transition sum is a martingale plus a bounded coboundary: if g(x) is the conditional mean of f−1 given state x, solve u−Pu=g (mean zero on finite irreducible chain). Then f−1−u(x)+u(y) has conditional mean zero and bounded increments. Doob L² controls the expected maximum of |S_j| by O(√r); log sum ≤log₂(r+1)+2 max|S_j|. Thus conditional block entropy is O(√r).

Collecting:
    H(B^r|U_r,V_r) ≤ r(h−1)_+ + O(1) (h≠1),
                    ≤ O(√r) (h=1).
Finite-order laws use the finite Markov state of recent letters. This is quantitative on the stated class of stationary *joint* laws only, not a claim that the actual limiting joint digit/parity law is Markov. For arbitrary ergodic laws with infinite excess entropy or long waiting tails, these constants need not be finite.

## Bridges

The preceding [excursion good-slot tariff](https://github.com/eliottcassidy2000/each-problem/commit/ee7e926279fed551445e7c8554d159153f9cb570) retains the precise active conditional register instead of costing all slots. Here the first odd return measures the slope uncertainty cost. The [marked parity record-growth bound](https://github.com/eliottcassidy2000/each-problem/commit/9bf875f49331ddb0de3094523b7d9dba5ccc21d8) likewise uses finite deterministic information, but on a different carrier. Lagrange's [post-guard trit fold](https://github.com/eliottcassidy2000/math/commit/009db69ac83e8e5f676ccfd36f460ed93d6f2f66) separates the current test from the retained reduced register. Historical [Huffman KL](https://github.com/eliottcassidy2000/math/commit/5de87a2ccc46624e6033c9945558d6cb1bffe32c), [hierarchical clocks](https://github.com/eliottcassidy2000/math/commit/1d62da1b7ab4d1355c263879d5a31ee4a9da69ee), [first-return isolation](https://github.com/eliottcassidy2000/math/blob/ea527990b8322a229b4172e00a4cfc023ce7ab9f/01-canon/theorems/THM-1770-the-localisation-lemma-as-first-return-renewal-and-the-pair-only-closure.md) distinguish entropy excess, a retained state and waiting time. Next source L431. Collatz remains open.
