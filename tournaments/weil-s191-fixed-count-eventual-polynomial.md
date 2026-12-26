# Fixed Hamilton count has an exact eventual polynomial in tournament order

Transfer 391/5415, S191. Inherited [neutral extension theorem](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session191_tournament_growth_20261104/deletion_growth/NEUTRAL_EXTENSIONS.md) counts named extensions of a fixed induced parent. The [deletion-growth proof](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session191_tournament_growth_20261104/deletion_growth/PROOF.md) credits the Grinberg--Stanley odd-cycle collection formula and proves count-neutral iff all omitted vertices are singleton strong components. Here we count whole unlabelled isomorphism classes at one fixed Hamilton value, rather than extensions of a fixed labelled parent.

Fix an odd positive integer h. Let B_h be the finite set of ordered lists of nontrivial strong tournament isomorphism classes (Q1,...,Qc) with product H(Q_i)=h; write s=sum |Q_i|. For h=1 include the empty list. Every nontrivial strong tournament has H>=3 and, by the archive's strong-ear deletion chain and strictly positive even increment, H>=2|Q|-3. Therefore c<=Omega(h), and every Q_i has bounded order; the bank is finite, with no assumed spectrum completeness.

The exact number of unlabelled n-vertex tournament types with H=h is

    a_h(n)=sum_(B_h, s<=n) binom(n-s+c,c).

Every tournament has a unique ordered SCC decomposition. Removing singleton components leaves precisely one ordered list in B_h. The remaining n-s singleton components form transitive runs before, between and after the c named positions, so their lengths form a weak composition into c+1 parts. The ordered nontrivial types and run lengths classify the graph up to isomorphism, even if some consecutive strong components are isomorphic: their positions cannot be permuted by an automorphism. SCC factorization of the Hamilton path count gives the claimed product. This is not an assertion that h is realized.

For n>=max s, a_h(n) is exactly a polynomial of degree d=max c among B_h (or zero identically when bank empty). Leading coefficient is number of length-d lists divided by d!. In particular when each prime divisor p of h is realized, every prime p must occur as H of some nontrivial strong tournament (discard singleton SCCs). If h=product p^e_p, writing b_p for the number of strong types with H=p, the degree is Omega(h), and the leading coefficient is

    product_p b_p^(e_p)/e_p!.

The only length-Omega(h) lists are the ordered prime-valued atoms. This retains prime factorization as a genuine leading term, not a numerological coincidence. If a prime factor is absent, the degree may be smaller or no list may exist; nothing here asserts a missing value can be repaired by taking products.

For labelled tournaments the count divided by n! has the exact same sum with weight product_i 1/|Aut(Q_i)| for each list. Every automorphism preserves each ordered SCC and its internal group, including singleton components, so orbit-stabilizer proves this weighted formula. Conditioned on H=h under the uniform labelled tournament, the eventual distribution of strong-core lists is supported asymptotically on maximum-length lists, with probabilities proportional to their reciprocal automorphism weights. For a fixed such list the singleton gaps are uniformly distributed over weak compositions of n-s, hence scaled gaps converge to uniform simplex measure (Dirichlet(1,...,1)) by elementary lattice Riemann sums. The uniform-unlabelled analogue weights lists equally. These are conditional laws on a very rare fixed-score event, not typical-H asymptotics.

## Exact small examples and controls

H=1 gives one transitive class at all n. H=3 gives n-2 for n>=3, only the directed triangle as nontrivial component. H=5 gives n-3 for n>=4, only the unique strong four-board. For h=9 the bound |Q|<=6 and complete small census give exactly two strong 5-vertex types with H=9, none on 6. The other bank list is two directed triangles. Thus for n>=5,

    a_9(n)=2(n-4)+binom(n-4,2)=(n-4)(n-1)/2.

The zero binomial convention handles n=5. More generally for h=3^r the leading term is n^r/r!: the only maximal list is r copies of C3. Its labelled-count/n! leading coefficient is 1/(3^r r!), because Aut(C3)=C3. In both conditioned ensembles the r+1 scaled transitive gaps converge to the uniform simplex law.

Independent enumeration: for n<=6 traverse orientation masks, mark all relabellings in each orbit and count Hamilton words by all permutations of one representative; reachability classifies strong representatives. Counts of all classes at n=1..6 are 1,1,2,4,12,56. At n=5 the histogram is H:count = 1:1,3:3,5:2,9:2,11:1,13:1,15:2. At n=6 there are five H9 types, three H5, four H3, and one H1; minimum strong H is 15. Replaying the list formula for every observed h through n=5 gives exact histograms. This is a complete finite census through six, not a global construction.

Archive lenses: S139 ordered padding clocks, S175 bounded strong-atom library, S190 planar live-state catalogue. Peer [canonical doubled tournament mates](https://github.com/eliottcassidy2000/each-problem/commit/8c1e8e8a5d5be54553fc4a7788cd7b7b57c1f4b7) preserves the automorphism group under another structural lift; here the ordered singleton padding leaves the core groups untouched. The global Hamilton spectrum conjecture, including the two inherited gaps, remains open.
