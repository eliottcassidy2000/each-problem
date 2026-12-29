# Transfer 529/5413 S71u — sharp Fibonacci word antipodal repair
29 Dec 2026 UTC. Read source [S71u](https://github.com/eliottcassidy2000/math/commit/b19230bb50617a6fd0c948505e100546ead9a846). The proposed golden-string tournament in part 13 failed because the original word does not satisfy opposite-residue complementarity. Here is the exact all-order repair cost and count, using the literal Fibonacci substitution, not a new ad hoc sequence.

## 1. Correct length and word

Use F0=0,F1=1, W2=A,W3=AB,W_k=W_(k−1)W_(k−2). Its length is N=F_k, number of Bs is p=F_(k−2). For k>=4, let w[d] be its d-th letter (zero-based). Write α=1/phi², phi=(1+sqrt5)/2. The infinite substitution word A→AB,B→A is
1_{w[d]=B}=floor((d+2)α)−floor((d+1)α).
An elementary derivation: B positions are floor(j phi²)−1 for j>=1, and complementary A positions are floor(j phi)−1 by the Beatty partition (the reciprocal slopes sum to 1; counting both sequences through each integer gives exactly that many positions, and neither irrational slope hits an integer). Under substitution, the B produced by the j-th A at position a_j is at a_j+j=floor(j phi²)−1, since each preceding A contributes one further character. Thus the word is a fixed point starting with A, and its prefixes of length F_k are W_k.

For p/N=F_(k−2)/F_k, adjacent convergents differ by 1/(F_k F_(k+1)) using the Fibonacci determinant; they alternate around α, with even k below α. Hence |α−p/N|<1/(N F_(k+1)). For 1<=j<=N+1, the perturbation j|α−p/N|<1/N since F_(k+1)>N+1 for k>=4. The rational floor lies a multiple of 1/N away from any integer unless j=N (p,N coprime). Every such floor agrees with the irrational one except possibly at j=N: for even k the floor there is p, for odd k it is p−1. Therefore W_k is the rational periodic word
1_{w'[d]=B}=floor((d+2)p/N)−floor((d+1)p/N)
with EXACTLY the last two letters swapped for odd k. No other differences.

## 2. Count the opposite-residue conflicts

Interpret A/B as directed connection bits on each nonzero residue d mod N. A circulant tournament needs w[d]≠w[N−d] for every d≠0; each unordered conflicting pair requires at least one letter change, and changing either is sufficient. At even N the self-opposite d=N/2 makes a purely circulant tournament impossible.

In the rational word, B iff r=(d+1)p mod N lies in [N−p,N−1]. The reflected address is r'=(2p−r) mod N. Since 2p<N<=3p for k>=4, both are B iff 2p<r<N. This interval contains N−1−2p=F_(k−3)−1 directed residues. The discarded d=0 is never B. Put f=F_(k−3), ε=1 for odd k and 0 otherwise.

If N is odd, all nonzero residues form opposite pairs. Equal-letter BB pairs number (f−1)/2. There are p letters B among all N−1 nonzero residues, so AA−BB=(N−1)/2−p=(f−1)/2, giving AA=f−1. For odd k, swapping the last two letters changes position N−2 from B to A, matching position 2, and position N−1 from A to B, matching position 1. Thus it creates one new AA and one new BB. The exact minimum difference-bit repair cost is
s = 3(f−1)/2 + 2ε,
AA=f−1+ε, BB=(f−1)/2+ε.
Every one of the 2^s repairs is a legitimate labeled circulant tournament. It is regular, since exactly one of each opposite pair is selected; regular tournaments are strong (a nontrivial leading SCC would have larger mean outdegree than the whole tournament).

If N is even (k divisible by 3, k>=6), p is odd and d=N/2 is a fixed B in the rational word. Remove d=0,N/2 before counting opposite pairs. Then BB=(f−2)/2, AA=f−1; the same two endpoint corrections apply. Thus
s_even = (3f−4)/2 + 2ε,
AA=f−1+ε, BB=(f−2)/2+ε.
These are the minimal difference-bit changes away from the unavoidable middle difference. Give each of the N/2 physical antipodal edges its own orientation: every result is a valid nearly regular tournament of degrees N/2 and N/2−1, with 2^(s_even+N/2) labeled repairs respecting circulant symmetry off the antipodal matching. This does not claim a circulant tournament at even order.

## 3. Physical repair counts and information scope

For a raw directed circulant relation w, each equal opposite pair of distinct nonzero residues has N unordered vertex-pairs on which there are either both arcs or no arcs. Any repair to a tournament must delete or insert one arc per such pair. Restricting repairs to circulant differences for odd N, the precise physical directed-arc edit cost is Ns and the number of difference masks attaining it is 2^s. At even N the middle difference adds N/2 edits and the previously counted independent antipodal choices. Without the symmetry restriction still more choices are possible, so the count is expressly for the repaired structural chart.

As k→infinity, s/N and s_even/N tend to 3/(2phi³)=0.354101966..., or 0.708203932... of the opposite-pair decisions. The raw word is NOT close to a skew connection set in normalized Hamming distance. It cannot be repaired merely by swapping the final letters. The exponential 2^s is a literal family of marked completions; at least 2^s/phi_Euler(N) different multiplier orbits for odd N, since no multiplier orbit contains more than phi_Euler(N) masks (not a claim about all tournament isomorphisms). This is precisely the mark-forgetting distinction in the [Fermat free-mass criterion](https://github.com/eliottcassidy2000/each-problem/commit/b3289bd5a7b914e9f3fdc807f13692dd4fc30029).

Exact integer replays of every word position for k=3..30 (2,178,306 letter comparisons) verify the rational word and last-two correction; opposite pair counts checked directly for every odd k-index Fibonacci order and for the even cases k=6..24. Example N=13: five repairs (three AA, two BB), 32 marked connection completions. N=21: six repairs, 64 completions. N=55: eighteen repairs, 2^18 completions. N=8: one nonfixed conflicting pair and four antipodal edges, 32 repaired marked boards.

The archive's separate assertion that norm residues mod5 characterize all norms is false: N(a+bphi)≡(a+3b)² mod5 is necessary but 6≡1 mod5 is not a norm of an integer golden element, since 2 is inert and has odd valuation (previous S71t). Its topological quotient claims also need a chosen space: the discrete labeled set modulo converse is finite discrete, not RP^(m−1); a filled cube modulo inversion is contractible; only the boundary sphere modulo antipodal is RP^(m−1). The 8+12+6+1=27 cell count is not Euler characteristic (8−12+6−1=1).

Three prior roots: [phase-preserving ternary observer](https://github.com/eliottcassidy2000/each-problem/commit/9d3642731da0eb4c4f8bcbd2db5a32db8a4e85c9), [Baer–Fibonacci dyadic clock](https://github.com/eliottcassidy2000/each-problem/commit/12c9a884fe6bcaa1559d1491bd36fb7944e41b86), [Rule184 Ferrers time law](https://github.com/eliottcassidy2000/each-problem/commit/3527e183a1610ff32bf5b530b68c4b363dae243f). Cauchy's [two-diagonal Fibonacci erased-score fiber](https://github.com/eliottcassidy2000/each-problem/commit/194d60e855ff53056a259430be2a7a68e4a98e81) gives a different exact Fibonacci capacity: its path-word recursion counts lost score bits, while here the mechanical rotation and opposite-residue intersection give the exact Boolean repair dimension. Ramanujan's no-unit-pair direction motivates the named multiplier marking, but this does not prove a general cyclic Roth extremal claim.
