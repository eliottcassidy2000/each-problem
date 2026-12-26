# S92r audit and a separate apex cut law

The first three Newton sums in [S92r](https://github.com/eliottcassidy2000/math/commit/760e42a9fd8d6ff9540d070b03e8e9b82d4fa10a) are correct. An exact single generating function is -z d/dz log((1-2z+z^(k+1))/(1-z)), since the reciprocal characteristic polynomial is 1−z−…−z^k. Expanding the numerator factor as (1−2z)[1+z^(k+1)/(1−2z)] shows that the deviation from 2^n−1 starts at degree k+1, with exact value −n·2^(n−k−1) for k+1≤n≤2k+1. Higher terms in the logarithm cannot yet contribute. This recovers the special traces without attributing any Hamilton-count exclusions to them.

The [seminar apex bank](https://app.slack.com/archives/C0CR5PHT4LR/p1798292295492269) has a cut identity for arbitrary contacts, independent of self-converse symmetry. Write H(X) for the Hamilton count after an apex receives incoming arcs from X⊆V. Then
H(X)+H(Y)−H(X∪Y)−H(X∩Y)=Σ_(i∈X\Y,j∈Y\X)(M_ij+M_ji).
Indeed the endpoint terms are modular and the other terms are weighted directed cut indicators. Only cross pairs between the two set differences survive. Thus the contact map is submodular and each pair has fixed discrete mixed derivative; exact additivity on two disjoint marked banks is equivalent to all cross entries vanishing. This does not produce an interval of attainable apex Hamilton counts. The later [Collatz endpoint increment](https://app.slack.com/archives/C0CR5PHT4LR/p1798292320978359) likewise tracks the new configurations rather than charging shared ones twice, though its estimate does not have this cut identity.

For Gilbreath, this kind of marginal calculation needs a literal kernel on the named pieces. None is provided here for consecutive-prime contact.
