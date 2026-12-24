# Weighted Collatz transfer operators: exact norm, essential radius, and ordinary-clock phase transition

Read entire Plasma [prescribed_histories.tex](https://github.com/plasma-ai/collatz/blob/356812b5f350b4c518d42897b2b8d17495ff7754/paper/parts/p04_backward_tree/prescribed_histories.tex) L1–4557 (earlier receipts 1–1000; this pass 1001–1350, 1351–1700, 1701–2250, 2251–2550, 2551–2900, 2901–3400, 3401–3900, 3901–4500, 4501–4557; 4560+ empty). Pinned blob a6b211a056b6bc1b74798a86d3e2f599fbf75a6f. Read actual weighted-level proof, Bergman quotient, first visits, bounded-route Fourier, ternary precision entropy, density and parameter regularity. We extend the weighted-level theorem's operator consequence. The source's deepest entropy/weighted-block theorem is used as a stated and read premise, not independently re-proved. This does not assert Collatz convergence.

## Setup

For 1<=p<=infinity, beta>=0, coefficient sequences indexed x>=3 with ||c||_{p,beta}=||c_x/(x+1)^beta||_p. Let shortcut operator P send basis monomial indexed x to a_e times the monomial Tx, e=x mod2, with all coordinates <3 killed (standard shortcut T). Here a_0,a_1 are any complex constants. Let Q be the analogous ordinary Col operator with weights a_0 on even halvings and a_1 on odd 3x+1, also killing immediately below 3. One may define on finitely supported sequences first; for p=infinity use the actual finite-row formula on the full space. Let q be Hölder conjugate of p.

Source premise: W_H(y,t)=sum_j t^j #P_{H,j}(y), M_H(t)=max_y W_H(y,t), and M_H(t)^(1/H) -> max(1+t/3,t). Source proves periodicity mod3^H and exact mean (1+t/3)^H. Its usual Bergman result is beta=1/2,p=2,a_0=a_1=1.

## Shortcut exact norm and essential norm at each H

For finite q, a_0 nonzero, put A=2^(beta*q)|a_0|^q, t=3^(-beta*q)|a_1/a_0|^q. Then

    ||P^H||^q = ||P^H||_ess^q = A^H M_H(t).
    r(P)=r_ess(P)= ( A max(1+t/3,t) )^(1/q).

Equivalently radius^q is max(2^(beta*q)(|a_0|^q+3^(-beta*q-1)|a_1|^q), (2/3)^(beta*q)|a_1|^q). This latter formula remains valid for a_0=0 by the single all-odd word, and zero weights have the conventional zero-power case.

In normalized coefficient coordinates, the column of P^H corresponding to x has one nonzero entry, in row y=T^H x if y>=3, equal to a_0^(H-j)a_1^j ((x+1)/(y+1))^beta. Different rows have disjoint supports. Hölder row norm gives exact operator norm (including q=1 and q=infinity). For shortcut Tu+1>=3^e(u+1)/2, so the ratio is <=2^H 3^(-j); beta>=0 preserves inequality. For fixed word and arbitrarily large targets in its congruence class, the affine formula makes the ratio approach this bound. A maximizing class modulo 3^H can be taken arbitrarily large and all its words are then in the quotient, which proves exact equality. If a_0=0, only the all-odd word survives; if a_1=0 only all-even.

Essential norm: for each fixed H choose infinitely many distinct large y in a maximizing residue class, so row norms approach the operator norm. Choose norm-one input vectors supported on their respective finite row supports attaining their row norms. Their supports and output rows are disjoint. For any compact operator K the images under K admit a Cauchy subsequence. Differences of two such input vectors have norm 2^(1/p) (one for p=infinity); the ratio of norms of their P^H outputs is at least their smaller row norm. Let K difference tend to zero and then let the row norms approach the supremum. Hence ||P^H-K||>=||P^H||, including p=1 (no weak-null assertion needed) and p=infinity. Gelfand in the operator and Calkin algebras gives the displayed radii.

For p=1 the explicit result is r(P)=r_ess(P)=max(2^beta|a_0|,(2/3)^beta|a_1|), with exact norm the Hth power: any parity word contributes a product of the two factors, and both constant words are available at large suitable positive inputs.

## The ordinary-clock radius is a different algebraic surface

For Q and finite q put now A=2^(beta*q)|a_0|^q and B=3^(-beta*q)|a_1|^q, with no division by a_0. Define

    L_1=(A+sqrt(A^2+4AB/3))/2,
    L_2=sqrt(AB).
    r(Q)=r_ess(Q)=max(L_1,L_2)^(1/q).

If A=0 then Q^2=0, so both sides zero; if B=0 pure halving gives A^(1/q). Otherwise derive as follows.

An ordinary word of length d splits uniquely into complete shortcut steps together with *possibly one final unmatched odd step*. For a complete path with H shortcut steps and j odd departures, d=H+j, coefficient weight in the qth row power is at most A^H B^j, by the same shortcut norm bound. Denote the supremum of the corresponding whole-row sum restricted to complete words by C_d. Again equality in the bound per fixed d holds in the large-y limit in maximizing residue classes. For any L>max(L1,L2), we have A max(1+B/(3L),B/L)<L, and for every split H+j=d
    A^H B^j #P_(H,j)(y) <= L^j A^H M_H(B/L).
Source rate and H>=d/2 show C_d<=L^(d+o(d)) after summing d+1 possible splits. Hence limsup C_d^(1/d)<=max(L1,L2).

For lower bound, averaging across a common residue period 3^d gives exact mean
    F_d=sum_{j<=d/2} C(d-j,j) A^(d-j) (B/3)^j;
    F_0=1,F_1=A,F_d=A F_(d-1)+(AB/3)F_(d-2).
Thus lim F_d^(1/d)=L1 for A,B>0. Also all-odd shortcut words at even ordinary d=2H give C_d>=(AB)^H. At odd d insert an initial halving before such a word (or append a halving at a high compatible target) to give C_d>=A(AB)^((d-1)/2). This yields L2 on all d. The same lower bounds hold for essential norm since finite rows from complete words attain their weights in arbitrarily large residue representatives with distinct output rows, using the preceding compact-difference argument even when other path columns are available.

A path ending with an unmatched odd move has previous site z>=3 odd and y=3z+1. Its final factor is bounded by a finite constant depending only on beta,q,a_1 (the exact ratio (z+1)/(3z+2) is bounded). The complete prefix length d-1 contributes at most C_(d-1); for a given y the unmatched predecessor z is unique. Therefore ||Q^d||^q <= C_d+C' C_(d-1). This proves both radii. Killed low sites cannot reenter the complete shortcut trajectories with y>=3 because T keeps {1,2}; inserted intermediate even sites on paths from odd x>=3 are at least10.

At p=1 take max over individual complete paths, not sum. This gives radius max(2^beta|a_0|, sqrt((2/3)^beta |a_0 a_1|)); unmatched last move again bounded, and the same essential lower bound by disjoint columns. If a_0=0 the square is zero.

## Concrete numerical/structural checks

- p=2,beta=1/2,a_0=a_1=1: shortcut radius sqrt(20/9), source value; ordinary radius sqrt(1+sqrt(11)/3), different because odd move now has its own time cost.
- p=infinity,beta=0,a_0=a_1=1: shortcut 4/3; ordinary (3+sqrt21)/6, exactly source Grundy-word rate.
- General finite q, phase switches when B/A=9/4 (if A,B>0): L1=L2 iff sqrt(AB)=A+(AB/3)/sqrt(AB)=A+sqrt(AB)/3. Above the ratio, all-odd complete blocks dominate; below, mean recurrence dominates. Shortcut phase switch in its direct notation is t=3/2, equivalently B/|a_0|^q=3/2. These ratios differ because the ordinary clock adds a physical time slot per odd departure. For ordinary, dimensionless ratio is B/A as defined; the displayed recurrence uses A B, so this is the correct switch.

The result works for arbitrary complex phases because the forward map sends each input index to exactly one output, so row operator norms depend on absolute values. This says nothing about the full spectrum or convergence of individual integer orbits.

Historical links: [finite spectral cycle budget](https://github.com/eliottcassidy2000/each-problem/commit/f1eee454e1b9e462bda3e38f3f9348b36561d244) (Littlewood's actual joint period cover); [first deep Smith clock](https://github.com/eliottcassidy2000/each-problem/commit/fef4dc5067672d338aa0b7269bb863b6ace75fa0) (actual marked rows, not scalar count); [strict prefix trit clock](https://github.com/eliottcassidy2000/each-problem/commit/efbaa82c4e6d79d61b7f70844b636cec63d4ccb1) (ordinary versus shortcut time cannot be silently interchanged). Essential radius requires the actual infinity of compatible residues; it is not a finite graph simulation.
