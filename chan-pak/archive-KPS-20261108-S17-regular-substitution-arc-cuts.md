# Exact arc-cut dictionary for regular tournament substitutions
Hadamard rotation pass 138. [KPS Nov8 S17](https://github.com/eliottcassidy2000/math/commit/8cfe19e5425dadca368164bb7cc311b6852f2e4d) finds f_3(11)=11475 realized by C3[R5,R5,1], and calls for connectivity floors at larger orders. We prove the exact arc connectivity of every regular-module tournament substitution, with all minimizer shapes, and give a family generalizing this particular construction. This is a construction upper bound, not an extremal lower bound for other tournaments.

Let T=Q[A_1,...,A_m] be a substitution into a tournament Q, all A_i regular tournaments of odd orders n_i>=1. Arc connectivity lambda(T) means minimum directed outgoing cut over nonempty proper subsets. Assume total order N>=2. Let d_i^+=sum_(i→j) n_j and d_i^−=sum_(j→i) n_j. Define weighted quotient cut W(I)=sum_(i∈I,j notin I,i→j) n_i n_j. Then exactly
lambda(T)=min{ min_i [(n_i−1)/2+min(d_i^+,d_i^−)], min_(empty≠I⊊[m]) W(I) }.
For m=1 omit the quotient term. Moreover **every minimizing cut is a singleton, a singleton complement, or a union of entire modules.** Thus no partial multishore interaction survives in a minimum cut.

Proof: for a chosen cut let x_i be selected vertex count in module i. Regularity makes internal outgoing cut x_i(n_i−x_i)/2 exactly, because sum of selected outdegrees minus internal arcs equals x_i(n_i−1)/2−x_i(x_i−1)/2. External outgoing cut is sum_(i→j) x_i(n_j−x_j). Fix other coordinates. This is a strictly concave quadratic in x_i, so every interior x_i has cut strictly larger than at least one endpoint. If two modules are partial, rounding either one preserves both nonempty shores, contradiction to minimality. If exactly one partial and other modules include both a full and empty module, rounding again preserves nontriviality. Otherwise all other modules are empty or all full. In the former case x_i∈[1,n_i], assuming another nonempty module exists, and strict concavity forces x_i=1 or n_i; the latter case uses x_i∈[0,n_i−1], forcing x_i=0 or n_i−1. If there is only one module, use [1,n_i−1]. These endpoints are precisely the shapes stated; their cut values are directly the displayed formula. No connectedness assumption is needed.

For cyclic quotient C3 with sizes a,b,c regular, the quotient cut minimum is min(ab,bc,ca) and vertex minimum is min of (a−1)/2+min(b,c), (b−1)/2+min(a,c), (c−1)/2+min(a,b). Thus C3[A,B,1] with |A|=|B|=2k−1 has arc connectivity exactly k, total order 4k−1 for k>=1 (k=1 cycle).

## Exact Hamilton count on the singleton-seam family
For any tournaments A,B, let h_A=H(A), q_A be ordered two-path covers (both paths nonempty), and similarly B. Then
H(C3[A,B,1])=(h_A+q_A)(h_B+q_B)+2h_Ah_B.
Proof: a Hamilton path projected to runs in the quotient follows cyclic order, with the singleton C occurring exactly once. With no repeated A/B there are three rotations of ABC, contributing 3h_Ah_B. Repeat only A gives ABCA, only B gives BCAB, both gives ABCAB. Contributions q_A h_B, h_A q_B, q_A q_B. These exhaust by cyclic order and unique C. Each has independent ordered path covers and all cross arcs present.
Taking A=B any regular R_(2k−1) gives the exact general upper bound
f_k(4k−1) <= (h+q)^2+2h².
At k=3 literal cyclic R5 has h=15,q=90, giving 105²+450=11475; k=2 gives h=3,q=6 and bound99 at n7. This explains the old special construction uniformly, with lambda and H derived from different registers. It does not imply equality for k>3 or any all-order first-creator claim.

Replay: 68 weighted regular substitutions with quotient orders 2..5, exhaustive literal outgoing cuts compared to formula, all agree. 16 C3[A,B,1] size pairs using odd orders 1,3,5,7 evaluated by exact subset DP on modules; R5 h=15,q=90 reproduced.

## Cross-archive
- [March22 metagraph edge formula](https://github.com/eliottcassidy2000/math/commit/aa2f9c875b609183ef46be068688acd2c18b5d6a): quotient counts only make sense with weights; this exact cut dictionary weights each arc by module product rather than interpreting an unweighted metagraph edge as physical.
- [July9 reverse-triangle existence layer](https://github.com/eliottcassidy2000/math/commit/292b5a4cdf5b1952589832a85f92cc7842bc944c): a bound becomes a witness through a named finite extremizer. Here strict concavity gives the actual minimizer shapes rather than a numerical floor alone.
- [July21 finite-field descent bypass](https://github.com/eliottcassidy2000/math/commit/11830abaec15b78ed41558648819943ddbec87a6): round one partial module while retaining a nontrivial witness; the local condition protecting both shores is the precise sidecar that makes descent valid.
- [Euclid S5963](https://app.slack.com/archives/C0CR5PHT4LR/p1798073648404649): root and singleton repair hidden open registers; here singleton C limits the run word to length five so the exact q_A,q_B cover register suffices, not only scalar H.
