# GLN Involutions.lean: exact two-round swap inventory, balance and cycle-pairing price

Complete pinned source read [Involutions.lean](https://github.com/constantterm/gln/blob/9924a353b78b2920c20fdf585ae0e302d6206451/AbcConjecture/Foundations/DiagonalArgument/Boxes/Transfer/Involutions.lean). Its Cy record marks cycle labels and two reversing involutions σ_0,σ_1 with σ_1σ_0=π, preserves cycle leaders, and forces the literal pair tags. The following is an independent exact finite group-theoretic inventory for that interface, not a new Lean build.

Let π have m_l cycles of length l on N named vertices, total c=Σ m_l. Involutions with σ_1σ_0=π satisfy σ_0πσ_0=π^{-1}. Consequently σ_0 permutes equal-length cycles, by an involution on their cycle index set. If a cycle is fixed as a set, on numbered residues i mod l it is σ_0(i)=a−i and σ_1(i)=a+1−i for some a mod l. Thus each fixed cycle has l possible phase choices. For odd l each has exactly one fixed point, giving (l−1)/2 transpositions per round. For even l exactly one involution has two fixed points and the other none, giving l/2 and l/2−1 transpositions, in either order, each sign permitted by l/2 choices of a.

If two cycles of equal length are exchanged by σ_0, choose a phase offset a mod l between them; the reverse map is then determined by the involution law. σ_1=πσ_0 also exchanges them. There are l choices and both rounds require l transpositions. Compared to keeping both cycles separate, the total cost rises by two, independent of l. This also covers two fixed points of π when l=1, though the source Cy.fix forbids that extra operation.

The exact bivariate generating polynomial of **all** decompositions is the product over l of
 Σ_{0≤r≤floor(m_l/2)} [m_l!/(2^r r!(m_l−2r)!)] · l^r · (xy)^{lr} · F_l(x,y)^{m_l−2r},
where r counts pairs of exchanged cycles and
 F_l(x,y)=l(xy)^((l−1)/2) for odd l,
 F_l(x,y)=(l/2)(xy)^{l/2−1}(x+y) for even l.
x,y price named transpositions in each round. The combinatorial coefficient counts the disjoint cycle pairs. This is exact even if the two rounds are unordered? Here they are ordered, as in the source, and π is fixed.

Restricting to source-compatible leader-preserving decompositions removes every r>0 term. Total swap count is then exactly N−c, matching the elementary transposition-length lower bound; all minimum-total decompositions preserve every cycle, since exchanging any pair adds two. The optimal maximum per-round load is ceil((N−c)/2): choose the signs of even-length cycles as evenly as possible. Let E be the number of even cycles. Among the leader-preserving decompositions there are exactly (∏_l l^{m_l}) times [binom(E,E/2)/2^E] optimal balanced phase choices when E is even, and (∏ l^{m_l}) times [2 binom(E,(E−1)/2)/2^E] when E is odd. This counts all minimum-total AND minimum-peak schedules. In fact every extra exchanged pair raises the total by two and hence raises the lower bound on peak by one, so none shares the global optimal peak. At E=0 the binomial factor is 1.

The count concerns admissible phase assignments, not how many remain after the source's deterministic Cy.lab forces one unique marked tuple. A possible improved implementation can choose phase parities to balance the two rounds before encoding their named pair tags, if the chosen labeling convention is adjusted accordingly. The source's fixed label may not have this balance; the theorem shows a feasible alternative, not a guarantee for its current code. This exact cost parallels a two-sheet cycle/clock seam, rather than giving an absolute-shtuka construction.
