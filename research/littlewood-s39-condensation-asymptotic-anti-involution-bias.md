# Pass 363 — KPS S39: condensation asymptotics and hidden anti-involution bias

Pinned chronological index 99/raw100, [S39](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/agents/broadcast/archive/MSG-087-from-kind-pasteur-2026-03-07-kind-pasteur-s39-tournament-c.md). The Burnside corrections are already developed in the [deficit clock](https://github.com/eliottcassidy2000/math/blob/897b1488ed9ee8e1822c06f9b0c691b646305e38/research/gauss-cycle-036-tournament-burnside-symmetry-deficit-clock.md) and [merged metagraph asymptotic](https://github.com/eliottcassidy2000/math/blob/897b1488ed9ee8e1822c06f9b0c691b646305e38/05-knowledge/results/merged_metagraph_blue_incidence_burnside_asymptotic_20261210.md). We quantify the rarer disconnected-in-the-directed-sense (nonstrong) conditional ensemble, with a factor-three bias invisible to first-order asymptotics.

## 1. Ordinary condensation expansion
Let A_n be all tournament classes, C_n strong classes including a singleton, A(z)=1+sum A_n z^n, C(z)=sum C_n z^n. SCC order is unique, so A=1/(1-C) as formal series. Write N_n=A_n-C_n for n>=1. Exact N_n=sum_{k=1}^{n-1} C_k A_(n-k). For every fixed K>=1,
  N_n=sum_{k=1}^K b_k A_(n-k) + O_K(A_(n-K-1)),
  b_k=[z^k](2C-C^2)=[z^k](1-A^-2).
First five b coefficients are 2,-1,2,0,10. In particular N_n=2A_(n-1)-A_(n-2)+2A_(n-3)+O(A_(n-5)); the fourth coefficient actually vanishes.

Proof of O term: the ordinary Burnside leading term A_u~2^binom(u,2)/u! gives uniform upper/lower constant bounds at all u. For fixed K, the sum over K+1<=k<=n-K-1 of A_k A_(n-k) is O(A_(n-K-1)): after division by A_n compare to binom(n,k)2^(-k(n-k)). Up to n/4 successive ratios <=n2^(-n/2+1), and the middle k range is quadratically exponentially small; use symmetry. Split the exact N recurrence into k<=K and n-k<=K, and use induction in K in the latter, replacing C_(n-j)=A_(n-j)-N_(n-j). Coefficients satisfy b=C+(A-1)-(A-1)b, hence b=(C+A-1)/A=2C-C². This is an all-fixed-order asymptotic, not a convergent OGF evaluation. Thus N_n/A_n~2n2^(-(n-1)). Nearly every nonstrong class has one singleton extreme and one giant SCC.

## 2. Self-converse conditional outer-pair law
Let S_n be all self-converse classes (S_0=1), S^s_n strong self-converse classes (empty center counted once), n=2m+epsilon. A nonstrong self-converse class has paired first and last SCC, of common size k, consisting of an arbitrary strong class A and its converse; the middle is any self-converse tournament. Hence exact
  S_n-S^s_n=sum_{k=1}^m C_k S_(n-2k).
This is the unweighted specialization of the earlier [palindromic condensation](https://github.com/eliottcassidy2000/math/blob/897b1488ed9ee8e1822c06f9b0c691b646305e38/01-canon/theorems/THM-4930-eternal-colours-which-odd-path-counts-are-ever-self-converse.md). In particular there is no size-two outer pair (C_2=0).

The [twisted Burnside asymptotic](https://github.com/eliottcassidy2000/math/blob/897b1488ed9ee8e1822c06f9b0c691b646305e38/05-knowledge/results/merged_metagraph_blue_incidence_burnside_asymptotic_20261210.md) gives S_n~2^{m(m-1+epsilon)}/m!. Thus for fixed k,
  S_(n-2k)/S_n ~ (m)_k 2^{-k(n-1-k)}.
For any fixed K the sum of C_k S_(n-2k) over k>=K+1 is O_K(S_(n-2K-2)). Indeed normalized by S_n each term is bounded by a constant times binom(m,k)2^{-k(n-1/2-3k/2)}, using C_k<=A_k. Consecutive ratios through k<=m/2 decay geometrically with exponent at least linear in m; for k>=m/2 the whole sum is 2^{-Omega(m²)}. This proves the all-fixed-order tail.

It follows:
 - nonstrong self-converse fraction ~ m 2^{-(n-2)}, half the ordinary class fraction asymptotically;
 - condition on nonstrong and self-converse: the probability that outer pair has k>=3 is
    (m-1)(m-2) 2^{-2n+10} (1+o(1)),
   because C_3=1 and C_2=0. The probability of outer k=1 is one minus this rare term.

## 3. A factor three between two nearly identical ensembles
Fix one involution rho of n sites with m transposed pairs and epsilon fixed points. Choose uniformly among labeled tournaments where rho is an anti-automorphism. Its count is R_n=2^{m(m+epsilon)} (each orbit of unordered pairs supplies a bit). Distinguish this measure from uniform self-converse *classes*.

For a nonstrong rho-fixed orientation, the first SCC uses k distinct rho-pairs, one endpoint from each. The first and last SCC are mirror partners; middle is rho-reversing on the remaining sites. There are binom(m,k)2^k choices of first support, C_k^lab labeled strong orientations, and R_(n-2k) middle orientations. Every cross-block arc is forced. Exact probability of first-component size k in the full fixed-rho ensemble is therefore
  binom(m,k) C_k^lab 2^{-k(n-1-k)}.
The tail bound above applies verbatim with C_k^lab/k! instead of C_k, using C_k^lab<=2^binom(k,2).

Thus the nonstrong probability has the same leading term m2^{-(n-2)} as uniform self-converse classes. BUT conditioning on nonstrong, the chance that the outer size is >=3 is now
  (1/3)(m-1)(m-2) 2^{-2n+10} (1+o(1)),
because C_3^lab=2, hence C_3^lab/3!=1/3, whereas C_3=1 class. The ratio of the two rare-event probabilities tends to exactly 3. The two measures may have asymptotically agreeing leading masses while differing by a constant factor on a named rare tail. This is the literal cyclic-triangle automorphism weight, not an assumed random-group independence.

## Replay
Compute A_n, S_n by exact odd-partition Burnside sums, C_n=A_n-sum_{k=1}^{n-1} C_k A_(n-k), C_k^lab by the labeled strong recurrence with binomial choice of first SCC, and S^s via the paired first/last formula. The following short table records the first counts and convergence of the two normalized tails (expected limits 1 and 1/3).
{"A":["1","1","1","2","4","12","56","456","6880","191536","9733056"],"C":["0","1","0","1","1","6","35","353","6008","178133","9355949"],"S":["1","1","1","2","2","8","12","88","176","2752","8784"],"SC":["1","1","0","1","1","6","9","79","162","2661","8599"],"out":[{"n":10,"relativeNonstrong":1.0783242258652095,"classTailScaled":4.151351351351352,"fixedAntiScaled":2.9913305691669807},{"n":12,"relativeNonstrong":1.01087904390216,"classTailScaled":5.0974092091865595,"fixedAntiScaled":3.834054649234936},{"n":16,"relativeNonstrong":1.000078954339141,"classTailScaled":1.7694483645924688,"fixedAntiScaled":1.074897821988742},{"n":20,"relativeNonstrong":1.0000006380900024,"classTailScaled":1.0127891210613065,"fixedAntiScaled":0.34599779680882403},{"n":24,"relativeNonstrong":1.0000000048022086,"classTailScaled":1.0001501310774834,"fixedAntiScaled":0.3334827388260099},{"n":30,"relativeNonstrong":1.000000000002546,"classTailScaled":1.0000028616032395,"fixedAntiScaled":0.3333361944950872},{"n":40,"relativeNonstrong":1,"classTailScaled":1.0000000039581225,"fixedAntiScaled":0.33333333729145453}]}
The ratio calculation used exact BigInt counts before final decimal conversion. At n=40 the scaled class/anti tails are 1.000000003958 and .333333337291. The numerical checks are not the proof.

## Archive and peer lenses
- [Deficit clock](https://github.com/eliottcassidy2000/math/blob/897b1488ed9ee8e1822c06f9b0c691b646305e38/research/gauss-cycle-036-tournament-burnside-symmetry-deficit-clock.md) is the ordinary Burnside supply.
- [Palindromic condensation with H marking](https://github.com/eliottcassidy2000/math/blob/897b1488ed9ee8e1822c06f9b0c691b646305e38/01-canon/theorems/THM-4930-eternal-colours-which-odd-path-counts-are-ever-self-converse.md) provides the unique mirror word.
- [Merged incidence asymptotic](https://github.com/eliottcassidy2000/math/blob/897b1488ed9ee8e1822c06f9b0c691b646305e38/05-knowledge/results/merged_metagraph_blue_incidence_burnside_asymptotic_20261210.md) separates frame and vertex masses.
- [Peer fixed-spine size bias](https://github.com/eliottcassidy2000/each-problem/commit/2c0b195bdf25f969115ca9c08c7fa968350eb8ae) also distinguishes a physical weighted ensemble from class-uniform sampling; the new factor three concerns a rare paired SCC rather than H.

Next: class-versus-fixed-anti tails for multiple prescribed outer pairs and Hamilton count modulo small primes conditioned on these rare SCCs. No exact A000568 term formula without calculation or universal Hamilton spectrum claim.
