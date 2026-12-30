# Moving CM pencil: two-stage avoidance of every new Eckardt prime

2026-12-30. Upgrade Euler's [fixed bad-prime moving Aronhold lemma](https://github.com/eliottcassidy2000/each-problem/commit/0f16e316394a44d46b5c0a53ba6148d127d4d8dd) and Hadamard's [bounded local algebraic lift](https://app.slack.com/archives/C0CR5PHT4LR/p1798622929278209). The Eckardt-free characteristic-zero hypothesis can be eliminated from their local compiler. The remaining global Sha[3] class is still not neutralized; this is not a global seed-height theorem.

Let X/Q be a smooth everywhere locally soluble cubic. Suppose its moving Aronhold hypersurface Y⊂(P³)* is geometrically integral of degree four, and the bad locus of singular plane sections in Y is proper of dimension at most one (as in the earlier generic pentahedral theorem). No condition is placed on actual Eckardt points of X.

**Theorem.** There is a Q-rational line in dual space intersecting Y transversely in four smooth CM planes (counting residue degrees), such that every resulting plane curve is everywhere locally soluble over its residue field. Once the finite local neighborhoods have been prepared by the prior bounded local lift, the new avoidance step is primitive recursive, including its extra prime bound. In particular choose a residue degree prime to three. This theorem only supplies an everywhere-locally-soluble plane, not a rational point.

## 1. Why actual Eckardt planes need to be addressed

The good-reduction lemma in Euler's note holds more generally for a *particular* plane whenever its reduction is not a geometric Eckardt plane. For a smooth cubic reduction in characteristic >3, every plane section is geometrically reduced (a repeated line forces all in-plane derivatives to vanish there and the remaining homogeneous quadratic normal derivative has a geometric zero). A geometrically integral cubic has a smooth rational point by genus-one Hasse or genus-zero normalization; a rational line component always has a smooth rational point away from its ≤2 intersections. The only other factor type is three conjugate geometric lines. If nonconcurrent their Aronhold invariant is nonzero (triangle xyz), contradiction to j=0. If concurrent, their plane is an Eckardt plane. Thus avoiding those planes suffices even if the surface itself has Eckardt points.

The latter exception really occurs. Consider the smooth cubic
    X0: 7 x³+y³−2z³+w x²+w³=0.
It contains (0,1,1,1) and has good reduction at 7: reduced gradient equations for x,w are 2wx=0, x²+3w²=0 forcing x=w=0; the other two force y=z=0. The plane w=0 is a smooth j=0 cubic over Q but is insoluble over Q7: the valuation of y³−2z³, when the pair is nonzero, is 3 min(v(y),v(z)) because 2 is a noncube unit. It cannot cancel 7x³. Its reduced plane section consists of three concurrent conjugate lines. So a blanket assertion that every good-surface-prime is automatically good for every moving CM section is false without the new avoidance or an Eckardt-free assumption.

## 2. Fixed finite bank preserving the actual Eckardt planes

Over a finite Galois splitting field K, find the 27 line equations by fixed-degree Grassmannian elimination. Choose two independent linear equations for each line and a nonzero Plücker coordinate chart. Record the finitely many triple coincidences/concurrences by stacking the line equations. Concurrent triples give their actual tangent plane h_i=[h_{i0}:…:h_{i3}] in dual space. There are at most N=binom(27,3)=2925 such planes (using the rough bound suffices; duplicates can be removed).

Choose a fixed finite set S containing:
* primes ≤N+2 (in particular 2,3), model discriminant, field ramification and all coefficient denominators;
* norms of chosen nonzero coordinate representatives, two-line nonproportional Plücker minors and rank pivots ensuring their 27 reductions stay distinct lines;
* a nonzero four-row minor of the stacked equations for every nonconcurrent triple of geometric lines (so a triple that has no common point cannot acquire one);
* rank pivots for the plane equation h_i to keep it a nonzero reduction of the actual tangent plane of each concurrent triple. For instance preserve two distinct intersecting lines spanning the plane; the marked identity that both lines lie in h_i holds coefficientwise.

A smooth cubic surface in these characteristics has exactly 27 geometric lines; the 27 distinct reductions already exhaust them. Thus at every rational prime outside S, over an algebraic closure of its residue field the entire Eckardt-plane set of the reduction is contained in the reductions of this very same finite Galois-stable bank. We do not assume that the bank is empty. All S data are norms or fixed-dimension algebraic pivots. This costs only bounded elimination, arithmetic, factoring and the usual finite presentation bounds.

## 3. Choose the two hyperplanes sequentially, not together

Use the old local selection theorem at the fixed S and infinity: for each p∈S pick a local line ℓ_p of dual space meeting Y in a reduced length-four scheme, all sections smooth and locally soluble in their respective fields, by taking ℓ_p in the planes through a sufficiently generic local point of X. Fix two independent equations u_p·h=v_p·h=0 for each such local line. The desired conditions are open in the equation-pair coordinates. The previous local algebraic lift supplies a bounded finite precision for them; at real place any smooth plane cubic has a real point.

(A) Choose the first rational equation u·h=0 in its prescribed finite neighborhoods, with u·h_i≠0 for EVERY actual Eckardt plane. Also require u general enough that a generic second equation v yields a transverse intersection with Y avoiding its bad locus. These are nonempty polynomial open conditions: a nonzero two-equation discriminant/avoidance polynomial P(u,v) has some nonzero coefficient as a polynomial in v; avoid the vanishing of that coefficient in u. Exclude zero linear evaluations u·h_i by norms. Integer CRT plus a bounded grid in the resulting coset realizes the conditions. Normalize u to a primitive integral vector; this does not change the rational hyperplane or the open local conditions on that hyperplane (its scalar may change, so keep neighborhoods projective or re-normalize).

(B) Now let T be the rational primes outside S dividing the norms of the nonzero elements u·h_i (clear any denominators in S first). This is finite and *depends only on u*, not on the eventual second equation. For p∈T choose a residue vector v_p∈F_p^4 so that v_p·bar h_i≠0 for every offending reduction bar h_i with bar u·bar h_i=0. Conditions are evaluated over F_pbar, but each failure is a proper F_p-linear subspace of F_p^4 of size at most p³. There are at most N such reductions: choose one prime of K above p and use all Galois-stable h_i, since reductions at other primes only permute those points. If desired exclude also the line spanned by bar u, to retain independence on reduction there. Since p>N+2, at least one of the p^4 residue vectors succeeds. Enumerate vectors over F_p to find v_p; no prime search. The chosen vector satisfies the same condition over all primes above p.

(C) Select v by CRT with these new residue constraints and its former local-neighborhood constraints at S. On the resulting coset avoid P(u,v)=0 using a bounded coefficient grid, since P(u,·) is nonzero. Set ℓ={u·h=v·h=0}.

At p∉S∪T the first equation excludes every reduced Eckardt plane. At p∈T the second excludes every one not already excluded by the first. Even if the two equations become dependent modulo some other prime, every point of ℓ over any finite extension has a primitive reduction satisfying both integral equations (and in particular the nonvanishing exclusion still works). Therefore no resulting CM plane reduces to an Eckardt plane at ANY prime outside S. No new dynamic local solubility tests arise. This is not an assertion that the discriminant of ℓ∩Y has no new prime divisors.

At S use the neighborhoods chosen at the outset (all four embeddings remain locally soluble), and outside S use §1. This proves the theorem as stated.

## 4. Resource price and what survives

For fixed model and first-vector u, the new prime product is bounded by the product of |Norm_K/Q(u·h_i)| after clearing denominators. The residue choice costs at most p^4 trials per prime, and the total second-vector CRT modulus is bounded by that product times the prepared local modulus. The bounded grids have degrees determined by fixed-size elimination. Hence once the old local lift is bounded, the extra step has a literal PR bound; it does not rely on computing an unspecified minimum of infinitely many local constraints. It also works for arbitrary finite residue extensions of the selected number-field factors since exclusion is geometric over F_pbar.

This removes the need for characteristic-zero Eckardt-freeness in the preceding local moving CM compiler, but not the generic moving-Aronhold geometry hypotheses. It does not make a locally soluble CM torsor globally soluble. For a potential counterexample X with local points and no rational point, all prime-to-three outputs necessarily retain nonzero Sha[3] by CSD. The new prime avoidance isolates exactly that arithmetic obstruction.

## Archive transfers

* [Linear height loss for a common short pivot bank](https://github.com/eliottcassidy2000/math/commit/301a6c3ad5e1f2d067169e978838d26b31e349b9): preserve simultaneous nonzero reads with named local conditions on one lattice. Here the second vector's finite-field avoidances are exactly such reads.
* [Two-endpoint dominance of CRT branches](https://github.com/eliottcassidy2000/math/commit/a908978edce69ea34efd24d3e81dd1315131a6fa): first fix a common cutoff before comparing all shared tails. Here the first hyperplane creates the entire extra-prime bank before the second hyperplane is chosen.
* [Exact q-ary line/Hamming-ball incidence](https://github.com/eliottcassidy2000/math/commit/62ad2dbe40d9d89a9585bbf539dc40be7d490d5f): a named line/point incidence budget gives an exact finite coverage threshold. Our p³ versus p⁴ union bound uses the literal geometric point reductions, not the number of possible abstract equation pairs.
