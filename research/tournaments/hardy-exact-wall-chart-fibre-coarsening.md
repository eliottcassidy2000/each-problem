# Exact recovery of the wall-chart fibre by SCC coarsening

References: [Hardy marked boundary-chart polynomial](https://github.com/eliottcassidy2000/each-problem/commit/aa45e0f707d8c19d9fdb42449f5cfe678d2f84b2), [Lagrange's all-order diamond recognition](https://github.com/eliottcassidy2000/each-problem/commit/0254dba7977f2a5be0357da4ce0c772b2c1d86cb), [Hadamard switch multiplicity](https://app.slack.com/archives/C0CR5PHT4LR/p1798698959829269) and [diamond-free branch](https://app.slack.com/archives/C0CR5PHT4LR/p1798699007004429), [Nemenyi joint marking](https://github.com/eliottcassidy2000/each-problem/commit/cad2aa3f75e6afd83e1450f5e635f4da6d622d07), [Ramanujan unique partition for a feasible pair](https://app.slack.com/archives/C0CR5PHT4LR/p1798699161266469).

Fix a labelled tournament T. A discrete wall chart means an ordered list of folded tie blocks, each with its original transitive order, together with hemisphere bits modulo common complement, reproducing T by the half-turn rule. No continuous phase values are counted. Vertices retain their names. Let C(T) count these discrete charts, with the option of restricting to charts whose witness satisfies a specified bank of simultaneous endpoint marks.

**Exact fibre theorem.** For every successful switch s modulo complement, order its SCCs C_1,...,C_k by the (necessarily transitive) condensation of T^s. The possible folded block lists for that switch are EXACTLY the consecutive coarsenings of this list in which each merged interval is transitive in the original T. Thus the total chart multiplicity is

    C(T) = sum_{successful s} f_s(k),

where f_s(j) counts transitive consecutive coarsenings of the first j components. For a marked bank, sum only over successful switches satisfying those marks in their actual switched SCCs. This counts the chart witness criterion, not the existence of some other compatible chart.

Proof: the switched cross-block arcs are all forward, so every SCC lies completely within one tied block, and the block list is a consecutive coarsening of the SCC order. The original restriction to each block must be transitive, and hence its original tie order is unique. Conversely for any such coarsening all switched arcs between merged blocks are already forward, and each original merged block has the required linear original order. Using the hemisphere bits of s reconstructs the board exactly. Two distinct pairs of switch and coarsening are distinct named discrete charts by definition.

**Exact interval tariff and DP.** Assign each vertex its SCC index b(v). For each original directed triangle P record a=min b(P), d=max b(P). Define L_j=1+max{a: some triangle has d<=j}, with maximum of the empty set zero. Then interval [i,j] of SCCs is original-transitive iff i>=L_j. Consequently f_s(0)=1 and

    f_s(j)=sum_{i=L_j}^j f_s(i-1).

All triangle prices are obtained by one O(n^3) enumeration, accumulated by the maximum d. Prefix sums evaluate the DP in O(k). One may add a block fugacity q by multiplying the recurrence by q; the coefficients then give the exact count for each number of folded blocks. This keeps the physical interval mark rather than treating all coarsenings as freely allowed.

**Closed form and global maximum.** If T is transitive, every switch is successful. A signature with <=2 runs in the original transitive order yields a transitive switched board; there are n such signatures modulo complement. Each has n singleton SCCs and every coarsening passes, giving 2^(n-1) choices. Every other signature yields a single SCC (overlapping consecutive alternating triples of runs), giving one chart. Hence

    C(T)=(n+1)2^(n-1)-n.

For any bank of prescribed distinct marked endpoints on transitive T, the first n signatures always pass. The other signatures pass if and only if the bank is empty or a single mark at its correct original end.

Transitive T is the UNIQUE maximizing isomorphism type at every n. For nontransitive diamond-free T, Hadamard's run theorem gives exactly n successful switches, so C(T)<=n 2^(n-1)<(n+1)2^(n-1)-n for n>=3 (strict inequality 2^(n-1)>n). For a diamond-containing board, each valid switch has a nonsingleton SCC on at least three vertices, since the switched diamond remains a diamond and contains a directed triangle. Therefore k<=n-2 and f_s(k)<=2^(n-3). Hadamard's sharp witness count bound n+2 now gives C(T)<=(n+2)2^(n-3)<(n+1)2^(n-1)-n for n>=4. The n=1,2 cases have only transitive types. This max is for the labelled chart fibre of an individual labelled board, not number of boards up to isomorphism.

Combined with the polynomial switch enumerator this is a polynomial-time exact count for nontransitive T: at most n+2 switches and one triangle pass per switch, O(n^4) elementary arithmetic operations (integer bit lengths polynomial). The transitive case has the closed form. For arbitrary mark banks, use the same DP after witness-level eligibility filtering. Multiplicity of actual mark banks and chart-weighted mark banks must remain distinct.

## Independent replay

Generate, for each n=1..6, every permutation of n labels, every composition into consecutive blocks, and every normalized n-bit signature. Inside each block the given permutation is the original tie order; cross arcs reverse iff opposite bits. Each generated chart is unique as a named tuple. Group actual outputs by labelled tournament. Independently enumerate all switches of each labelled tournament; build SCCs by integer bitset reachability, test original transitivity, compute the triangle-tariff DP, and check against literal enumeration of every contiguous SCC coarsening. Summed count agrees with the direct generated chart table for all boards. Data:

| n | direct charts | valid-switch/coarsening DP checks | max fibre |
|---|---:|---:|---:|
|1|1|1|1|
|2|8|4|4|
|3|96|30|13|
|4|1536|384|36|
|5|30720|6600|91|
|6|737280|132480|218|

Total 769,641 direct charts and 139,499 switch DP comparisons. The maximal fibre always occurred on the transitive board, in agreement with the proof. Counts include all named permutations and physical composition choices, not automorphism-quotient counts. No claim about a fixed-speed orbit or unrestricted LRC.

Three archive lenses: [source padding](https://github.com/eliottcassidy2000/math/commit/f222bb745fc93a3a421032c3a88b43aeed984e76) keeps actual seams; [localization by first return](https://github.com/eliottcassidy2000/math/blob/ea527990b8322a229b4172e00a4cfc023ce7ab9f/01-canon/theorems/THM-1770-the-localisation-lemma-as-first-return-renewal-and-the-pair-only-closure.md) supplies a distinct renewal-style recurrence; [literal physical face counts](https://github.com/eliottcassidy2000/math/commit/011ddbff5f470213469a5727a759eb7c7680b391) distinguishes named triangles from score totals. Here only the recorded interval endpoints of triangles, not their total number, price the coarsening.
