# S6079 — exact mixed-flip response for every linear forest and matching deficit

Source: [matching parity faces](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/chanpak_matching_parity_faces_20261122/README.md). It classifies universally vanishing mixed differences and gives the exact mean square of a matching with one unmatched vertex. We extend the mean square to **every** arc set in closed coefficient form. The response depends on parity and isolated/nonisolated component types, not lengths.

Let D be a set of tested edges in K_n. The unnormalized mixed difference Δ_D H(y) sums the Hamilton-count potential over the Boolean face with its full alternating sign. Average its square over independent uniform exterior orientations. By the source Walsh formula this is
2^(2|D|−2(n−1)) Σ_(even linear forests F ⊇ D) 4^c(F) (t(F)!)²,
where c(F) counts nontrivial components and t(F) counts all components, including isolated vertices. Any D with a cycle or degree≥3 has zero. For linear forests D on all n names, write
- a = number of even-order (necessarily nontrivial) path components;
- b = number of odd-order nontrivial path components;
- c = number of isolated vertices.

**Exact formula:**
```
G(x,y,z)=2(2y+z)/((1−2x)^2−(2y+z)^2)−z
E(Δ_D H)^2 = 2^(2−2(a+b+c)) a! b! c!
              · [x^a y^b z^c] Σ_(t=1..b+c) t! G(x,y,z)^t .
```
This yields zero when there are no odd-order components, as the source's spanning perfect matching classification predicts. In particular lengthening any nontrivial tested path by two vertices, without changing its component parity or the other components, does not change this unnormalized exterior mean-square response. The same formula covers empty D (the ordinary second moment of H).

## Combinatorial proof

Contract each prescribed component of D to a distinct labelled block. A containing path of F must traverse each original path consecutively, and each nontrivial block has two possible internal orientations. Each F-component joins an ordered list of blocks with ODD total number of odd-order blocks, ensuring odd total vertex order. A nontrivial joined path has reversal duplication exactly two, and its squared Walsh orientation weight is four. Thus its weighted coefficient is twice the count of ordered block lists with orientation choices. The exception is an isolated original vertex that remains isolated in F: it has weight one, not two.

An even-order nontrivial block contributes 2x, an odd-order nontrivial block 2y, and an isolated vertex z. With U=2y+z, the ordered lists with odd number of odd blocks have ordinary rational generating series
Σ_(j≥1 odd) U^j/(1−2x)^(j+1) = U/[(1−2x)^2−U²].
Twice this series minus z corrects exactly the isolated singleton exception. This is the labelled exponential series G, since each list's multinomial coefficient orders the chosen labelled blocks after multiplying their type factorials. A collection of t unordered nonoverlapping components uses G^t/t!, and the squared factorial in the Walsh coefficient multiplies it by (t!)². Each component consumes at least one odd block, so t≤b+c. Finally |D|=n−(a+b+c), giving the length-independent prefactor. This proves the formula, including all degeneracies.

## Matching deficit as an explicit one-parameter law

A matching of m edges with r extra unmatched vertices has (a,b,c)=(m,0,r). For r=0 the response vanishes; for r=1 the formula reduces exactly to the archive's 2^(1−m)(m+1)!. At r=2 the two odd blocks must be separate; coefficient extraction gives
**E(Δ_M H)^2=2^(2−m)m![C(m+3,3)−(m+1)]** for m≥1.
For arbitrary fixed r≥1, the dominant term t=r has all its components with one unmatched vertex and G's coefficient of z is 2/(1−2x)²−1. All smaller allowed t have t≡r mod2, and pole order at most r+t≤2r−2 (expand the rational series in z). Thus as m→∞,
**E(Δ_M H)^2 ~ [2^(2−m−r)(r!)²/(2r−1)!] m! m^(2r−1).**
Indeed the leading x-pole at t=r has coefficient 2^r times (1−2x)^(-2r), and all other terms are lower-degree polynomials times 2^m. So each extra unsupported vertex raises the degree of the response envelope by exactly two. This is an exterior random-sign energy, not a guarantee of a nonzero mixed difference on every actual face.

## Independent finite certificate

At n=2..6 enumerate all 33,866 tested edge sets. For each possible containing F compute its squared coefficient weight if it is an even linear forest (zero otherwise), and use superset zeta transform to get exact total weights at every D. Independently evaluate the block formula by set-partition DP: for each prospective component containing an odd number of odd blocks, weight an isolated singleton by1, otherwise weight 2·k!·2^j for k blocks of which j nontrivial. Multiply each t-component total by (t!)². Every tested D agrees, including all forbidden sets and 21 parity/type profiles.

Three archive roots: the spanning perfect-matching obstruction, the exact one-unmatched response, and the order-four hostile disjoint count-support parity sectors. Heraclitus's current all-order additive-cube recursion likewise weights mixed accessibility by actual marked faces, not just aggregate scalar capacities. Shannon's sharp joint uniform-hole observer tariff uses a different block matching carrier. This gives a complete mean-square test for Hamilton-count flip faces, not an all-target realization theorem or a Gilbreath proof.
