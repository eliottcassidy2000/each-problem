# Exact second moment of the blue half-Hamilton path count

Transfer 1498: the pinned [Oracle May 12 S1](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L61660-L61664) records the still-open order-eight GS disagreement. [Gauss's actual replay](https://github.com/eliottcassidy2000/each-problem/commit/449640fd66a01f85bc9ba7aeb2e4a58cc0575094) already settles it (37,37,37,39,39); we pursue the next all-order quantitative question using his [half-path centralizer formula](https://github.com/eliottcassidy2000/each-problem/commit/c8231eaca9667844869e418b53da37cfcd20f257). The result is an exact second moment under the fixed anti-involution chart, not an unweighted ordinary isomorphism-class census.

Fix n=2m or 2m+1, m≥2, and an involution α pairing 2m vertices (and fixing c in odd order). Choose uniformly a tournament reversed by α (one independent fair orientation bit per unordered-edge orbit). Let X be the number of directed Hamilton paths fixed by α followed by word reversal. Equivalently choose a signed ordering of the m named pairs in the first half, require its m−1 arcs directed forward, and require the terminal arc x→α(x) at even n or x→c at odd n. Reflect and reverse this half to finish the path.

**Theorem, common to both parities.** With (m)_j=m(m−1)...(m−j+1), 
  E X=m!,
and
  Var(X)/(m!)² =
  Σ_{l=1}^{floor(m/2)} [Σ_{c=1}^l 2^c binom(l−1,c−1) binom(m−2l+1,c)] / [4^l (m)_(2l)].
Thus relative variance is
  1/(2m)+1/(8m²)+1/(48m³)−95/(384m⁴)+O(m^−5).
In particular X/m!→1 in probability in this chart. This gives an explanation of typical *marked* blue multiplicity on both parities; in the class quotient one must still divide by the appropriate anti-involution centralizer.

## Proof, keeping the shared path marks

There are 2^m m! candidate halves, each prescribing m independent bits; hence E X=m!. Symmetry under pair relabeling and choice of representatives makes every candidate equally likely. Fix the first half to be the pair order 1,...,m, all positive representatives. For a uniform independent second candidate (pair order π and signs s_i∈{±1}), the ratio of joint success probability to 2^(−2m) depends only on shared physical orientation constraints.

Two candidates share a nonterminal edge-orbit only for a pair {i,i+1} consecutive in π and equal signs at its two endpoints. When signs are both +, matching direction is needed; when both −, opposite direction is needed because α reverses the tournament. If signs differ the second edge uses the other orbit and the two constraints are independent. Therefore for each common undirected adjacency e=(i,i+1), the ratio factor is exactly 1+ε_e(s_i+s_(i+1))/2, where ε_e=+1 if π traverses it increasing and −1 otherwise. A shared terminal constraint exists exactly if π ends at pair m, in which case its factor is 1+s_m (same for even terminal antipode and odd fixed center). No other input bits coincide. Averaging the product of all factors over signs and π gives E X²/(m!)².

Expand the product and average independent symmetric signs. Every surviving sign must occur twice: each chosen nonterminal edge contributes one endpoint sign; a vertex touches at most two such choices. Thus the selected edge positions pair into disjoint adjacent-edge dimers, sharing their middle vertex, except for the possible final edge paired with the terminal sign. Adjacent shared edges must be consecutive in π and traverse in the same relative direction (either both ascending or both descending), so their ε product is +1. Each ordinary dimer has weight 1/4. A terminal pair has weight 1/2, since the shared final edge necessarily goes in the same direction when π ends at m. There are no negative surviving terms.

Group contributions with l ordinary dimers, or l−1 ordinary dimers plus the terminal pair. The ordinary case has 2l selected edge positions arranged in c contiguous runs of whole dimers along the reference path of m−1 edges. The number of ways is
   binom(l−1,c−1) binom(m−2l,c)
by compositions of l among runs, then distributing the unselected gaps with at least one zero between runs. Such selected runs must occur as c contiguous blocks in π; there are 2 orientations per block, so probability 2^c/(m)_(2l). Multiply by 4^−l.

For the terminal case there are 2l−1 selected edges with the last one ending at m; the final run may have zero ordinary dimers. Distribute the l−1 dimers among c runs with the first c−1 positive and last nonnegative; the unselected gaps now have no trailing gap. Thus the number is
   binom(l−1,c−1) binom(m−2l,c−1).
The terminal block is forced to end at m in ascending direction, while the other c−1 runs may have either orientation. Its probability is 2^(c−1)/(m)_(2l); note the extra fixed ending block gives the additional factorial compared with merely requiring its edges. The product of dimer and terminal weights is (1/2)4^(−l+1), yielding exactly the same combined factor 2^c/[4^l(m)_(2l)] as before. Pascal's identity adds the two binomial gap counts. The empty term equals one; subtract it to obtain the formula.

This argument works also when runs of two successive dimers meet at a vertex: the selected edges then form one contiguous run, so only one block orientation factor is charged. Treating those dimers as independent blocks would overcount.

## Asymptotic and exact replay

The summands l=1 and l=2 are respectively 1/(2m) and (m−3)/(8m(m−1)(m−2)), the latter equal to 1/(8m²)−1/(4m⁴)+O(m^−5). For l=3 the numerator after the 4^3 factor with b=m−5 is b³/48+b/96; dividing by (m)_6 gives 1/(48m³)+O(m^−5). The l=4 leading term is 1/(384m⁴). For a uniform tail bound use the original two contributions. For l ordinary dimers, number of placements at most binom(m−1−l,l), and 2^c≤2^l. Their sum at l is bounded by
  2^(−l)·(m−2l)(m−l−1)!/[l! m!] ≤ 2/(l!m^l),
since l≤m/2. For terminal pairs with r=l−1 ordinary dimers, the count is at most binom(m−2−r,r), and 2^(c−1)≤2^r. Their sum bounded by
  2^(−r−1)(m−r−2)!/[r!m!]=O(1/(r!m^(r+2)))
uniformly since r+2≤(m+2)/2. These bounds make the l≥5 tail O(m^−5) (terminal even smaller). The stated expansion follows.

Exact direct averaging over all signed second half-orderings for m=2,...,8 (11,017,400 choices) agrees in every case with the formula by integer equality after multiplication by 2^m m!. The raw weighted sums including the empty term are respectively
  10,56,434,4240,50066,692760,10986546,
with denominators 8,48,384,3840,46080,645120,10321920. Thus the sequence is not just an independent Bernoulli approximation. For m=1, X=1 deterministically, separate from the displayed m≥2 calculation.

Three archive lenses: [literal shared endpoints](https://github.com/eliottcassidy2000/math/commit/15fcf38e15836b9bcb7b661e0f108e28ec0ae943) explains why overlapping dimers carry one run orientation; [finite Fredholm logarithms](https://github.com/eliottcassidy2000/math/commit/58ef3967b451589ea4ab9e1d5140b5dbc6099114) keeps connected corrections separate from an iid estimate; [paired deletion fibers](https://github.com/eliottcassidy2000/math/commit/f86aaf2ec2a57e9a61c7c65bbcf9f5986a3392f9) retains the actual selected patient pair. The peer's [typical-sphere three-state bound](https://github.com/eliottcassidy2000/each-problem/commit/aa177baf1fe32427636c46dc1246b45c5275cc66) also uses exact local mark overlap rather than a product of marginal probabilities. No full-Hamilton extremum, SC∩SF classification, or arithmetic conjecture follows.
