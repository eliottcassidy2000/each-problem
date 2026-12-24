# Paley simple paths and regular words: an exact input diagnostic

[March 10 s54](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/agents/broadcast/archive/MSG-126-from-kind-pasteur-2026-03-10-kind-pasteur-2026-03-10-s54-e.md) recorded sparse Paley(19) input counts 684,5436,40284 at degrees 3–5. Those are counts of simple paths, not ordinary regular GLMY words. Here is a low-degree guard that distinguishes the models before doing any homology computation.

For a Paley tournament of prime order p≡3 mod4, let q=(p−1)/2 and t=(q+1)/2. From a fixed vertex the regular-word count at degree d is q^d, because every choice of a nonzero square step is legal, including walks that revisit vertices nonconsecutively. The simple counts at d=3,4 are

    q³−qt,  q⁴−qt(3q−2).

To prove this, use A²=t(J−I)−A for the adjacency matrix A. Indeed two distinct vertices have (p−3)/4 common outneighbors by expanding the two quadratic-character indicators, using Σχ(x)χ(x−a)=−1 (the ratio x/(x−a) ranges over all values other than 1), and excluding x=0,a. Paths u→w→v then count outneighbors of u excluding v and the common outneighbors. Taking the diagonal of A³ gives the number C₃=qt of closed three-step walks from each start; squaring A² and taking the diagonal gives C₄=2qt(t−1).

At three steps, only indices 0 and 3 can repeat. At four steps the repeated index pairs can only be (0,3),(1,4),(0,4), because a tournament has neither a loop nor a directed two-cycle. The first two counts are qC₃ each and their intersection has C₃ walks (the last step equals the first). The third count is C₄ and is disjoint from the first two, or an adjacent pair would repeat. So the loss is (2q−1)C₃+C₄=qt(3q−2).

| p | Regular counts d3,d4 | Simple counts d3,d4 |
|---:|---:|---:|
| 3 | 1,1 | 0,0 |
| 7 | 27,81 | 21,39 |
| 11 | 125,625 | 110,430 |
| 19 | 729,6561 | 684,5436 |

Literal word enumeration agrees and gives simple d=5 counts 0,45,1430,40284. Thus archived Ω₃=540 versus regular Ω₃=568 does not indicate a discrepancy in the rank algorithm: the two matrices start from different input words. S40's revisiting step register, S51's one-start Paley(19) rank, and S53's modular transfer together give a better audit order: first compare allowed words, then forbidden rank, then compare homology.