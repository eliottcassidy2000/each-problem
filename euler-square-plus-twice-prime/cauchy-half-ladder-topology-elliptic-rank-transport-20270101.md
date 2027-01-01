# The half-ladder as an actual SCC topology chain, and the rank-weighted obstruction

2027-01-01. In response to the geometric-ladder question in the seminar. Actual inputs: [Heraclitus's explicit sunflower ladder](https://app.slack.com/archives/C0CR5PHT4LR/p1798823516725459), [Lagrange's all-rates expansion above one half](https://github.com/eliottcassidy2000/each-problem/blob/653e078e25447296ac8c81758eed4c64b8cd0ee8/euler-square-plus-twice-prime/norm-cube-all-orders-above-half-and-dense-subbanks.md), and the earlier [tournament refinement topology](https://github.com/eliottcassidy2000/math/blob/main/05-knowledge/results/tournament-reachability-topology-complement-star-and-refinement-lifts.md) / [literal discrete-to-indiscrete SCC partition](https://github.com/eliottcassidy2000/math/blob/main/research/chan-pak-sevenfold-topology.md). The arithmetic source is the October 6 OpenAI preprint [introduction and statements](https://github.com/openai/math/blob/a2bbc6fd79ca59f967fa6599169d1e688ca75185/preprints/The-mean-analytic-rank-of-quadratic-twists-of-elliptic-curves-October-6-2026/build/sections/introduction.tex) and [rank-tail section](https://github.com/openai/math/blob/a2bbc6fd79ca59f967fa6599169d1e688ca75185/preprints/The-mean-analytic-rank-of-quadratic-twists-of-elliptic-curves-October-6-2026/build/sections/tail.tex). We use their stated theorems as inputs, not an independent proof of those analytic estimates.

## 1. Exact topology of the half-ladder

Let x1,x2 and the infinite sequence y1,y2,... be independent fair bits. Accept step i iff yi+x1-x2 is binary. Put A_m=event that the first m steps accept (A_0 is the whole space). If core bits agree, every step accepts automatically; if different, each petal must equal its uniquely forced bit. Thus

    P(A_m)=1/2+2^(-m-1),
    P(A_m minus A_(m+1))=2^(-m-2).

Let T be the number of initial accepted petals before the first failure, taking value infinity if no failure occurs. Then P(T=j)=2^(-j-2) for j=0,1,... and P(T=infinity)=1/2. The exceptional unequal-core infinite rays are two specific deterministic sequences, of measure zero, although they remain actual points of the acceptance set. This is continuity from above, not a finite-rate truncation of the geometric correction expansion at 1/2.

The finite quotient Q_m records T truncated at m; it has isolated failure levels 0,...,m-1 and one terminal atom [T>=m]. Map Q_(m+1) -> Q_m by identifying the last two atoms. The finite spaces have the discrete topology, and Q_0 has one point (indiscrete). The inverse limit is the one-point compactification of the countable discrete set of nonnegative failure levels: finite levels are isolated, but infinity is NOT isolated; its basic neighborhoods are the surviving tails. Their measures approach 1/2. There is a genuine non-isolated *atom* of mass 1/2. The inverse-limit topology is neither discrete nor indiscrete.

On the fixed original bit space the pulled-back partition topologies refine as m increases and coarsen in the opposite order. A different operation, forgetting arbitrary finite prefixes while keeping only the core equality bit and the petal tails, yields decreasing topologies whose intersection is precisely the two-atom core-equality topology: any nonempty open set on a tail fiber invariant under all finite petal edits must contain the entire fiber. If the equality bit is dropped as well, the intersection is indiscrete. This distinguishes the order of the limiting operations.

## 2. Literal finite tournament realization, with one-arc topology changes

Fix any N>=1 and take all 2^(N+2) binary words of length N+2 with an independent duplicate label (two copies of each word). Then each shell F_j=A_j minus A_(j+1), j<N, has cardinality 2^(N+1-j), and the terminal shell A_N has cardinality 2^(N+2)+4. The total is 2^(N+3); all shells have sizes at least four. Therefore the ratio of sizes of the final block union of F_m,...,F_(N-1),A_N to the whole board is exactly 1/2+2^(-m-1).

Order the physical labelled vertices consecutively by F_0,...,F_(N-1),A_N. Start from their forward transitive tournament with a fixed descending/ascending spine convention. In each shell reverse the arc from its first to last vertex, forming a directed Hamilton cycle in that shell while preserving every spine edge. The shells are now the strongly connected components, with all between-shell edges forward.

Next merge the last two consecutive SCCs by reversing the arc from the first vertex of the left component to the last vertex of the right component. The fixed spine and this backward arc give a Hamilton cycle on their union, hence exactly that union is strongly connected; no other cut changes. Repeat from right to left. The flips are distinct and never touch the spine. Stage m has SCCs F_0,...,F_(m-1),A_m, with each successive step changing the topology by merging two consecutive SCCs. At m=0 the board is strong.

The topology generated jointly by forward AND backward reachability opens is exactly the union-of-SCC partition topology. It starts discrete on the original physical vertices, passes through the shell quotients, and finishes indiscrete. The finer-to-coarser ladder retains an exact geometric terminal-block mass at every named level; on the corresponding directed-reachability upper-set topology alone, the transitive start is a suffix-chain topology, not discrete. This distinction is the same one made in the archived topology proof. This is a literal realization by tournament flips, not a claim that the original norm-owner experiment IS a tournament or that Hamilton counts compute these rates.

## 3. Rank one half as a transport statement, and what topology misses

Functional-equation sign gives the analytic rank parity: a nonnegative integer analytic rank R has R=Z+2K, where Z=1 if sign is negative, zero otherwise, and K>=0 is integral. For any finite sampled family, the exact identity is

    E R - 1/2 = (P(Z=1)-1/2) + 2 E K.

Thus the half-limit is a fair parity quotient PLUS control of the even excess K. In the geometric ladder, the core-equality bit itself has mass 1/2 and the finite residual survival event has mass 2^(-m-1). A parity-preserving rank model with a positive-rank excess on a set of that mass must contribute at least twice that mass to the mean (if the new positive rank is even). Hence one cannot identify the observed geometric *acceptance probability* with a rank average without charging the rank of residual survivors.

A second exact formulation uses 1-Wasserstein distance on the nonnegative integers, for any integrable rank distribution nu:

    W1(nu, Bernoulli(1/2))
      = |Pr(R>=1)-1/2| + sum_(j>=2) Pr(R>=j)
      = |Pr(R>=1)-1/2| + E[(R-1)_+].

Proof: on the line the optimal coupling is the monotone quantile coupling, and the cost |r-s| is the number of integer thresholds separating r,s; integrating the quantile coupling yields the sum of absolute differences of survival probabilities. For the binary acceptance law at depth m, this distance is exactly 2^(-m-1). For elliptic-curve ranks the extra tail sum is a second register that is not read by weak convergence of topology or parity balance.

As a precise counterexample let an artificial ranked population have law

    (1/2-1/(2n)) delta_0 + (1/2) delta_1 + (1/(2n)) delta_(2n).

Its parity is exactly balanced; it converges weakly, even in total variation, to fair Bernoulli, but every mean is 3/2. This is the failure mode of an unweighted topological limit: rare shells carrying high rank can keep positive weighted mass.

## 4. Transfer from the actual analytic mean paper (conditional on its proved inputs)

The October 6 preprint is directly about this distinction. It states density 1/2 at analytic ranks zero and one for signed squarefree twists of every fixed E/Q, and a separate tail bound for rank weighted by its size: for R0 sufficiently large the height-limsup of the sum of analytic ranks >R0 divided by Y is <=C_E/R0. Since the number of signed squarefree twist parameters is asymptotic to 12Y/pi^2, the normalized rank-weighted tail is O_E(1/R0).

Consequently, writing q_Y=Pr(R>=1) and p_Y=Pr(R>=2), for any fixed sufficiently large R0,

    W1(nu_Y,Bernoulli(1/2))
        <= |q_Y-1/2| + (R0-1) p_Y
              + E[R 1_{R>R0}].

First let Y->infinity, using density and the stated tail, then R0->infinity. This proves convergence in W1 from the manuscript's inputs, not merely convergence of the mean. For the same signed-squarefree twist counting convention the manuscript also states all fixed algebraic rank moments converge to those of Bernoulli(1/2), using different inputs. No geometric error rate in height Y is inferred, and this is not a claim about averaging all elliptic curves by height, nor a new proof of BSD.

Mechanism: a fair binary quotient gives the limiting mass; an independent weighted-tail theorem prevents exceptional states from hiding finite mass in a divergent observable. The original norm-owner all-rates theorem itself explicitly requires a fixed cutoff strictly above 1/2. The topology of the infinite ladder explains why passing to the floor is nontrivial, but it supplies neither uniform estimates of all geometric coefficients nor a torsion expansion at the floor.
