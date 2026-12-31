# Erratum: the double-triple centralizer has a coupled Fourier complement

This corrects F33, and only F33, in [the second-support Pfaffian note](https://github.com/eliottcassidy2000/each-problem/commit/a8af9b595862fe6412db5fec256cbafa0c911195). Credit to the collaborator who identified the cross-offset obstruction. The three-cycle and five-cycle formulas, both new weights, the remainder estimate and the main marked-to-unmarked asymptotic are unchanged.

For the simultaneous automorphism (123)(456), there are three contact orbits between the two triples. On the two nonconstant modes the contact block need not vanish; the determinant Delta of the joint four-dimensional complement is NOT a product of the two isolated complements. In the constant sector write the two collapsed vertices' block as C=[[h1,a],[b,h2]]. It is independent of external contacts, but its four entries are correlated with Delta.

Put n=m-6. In the ordinary random signed chart on n+2 sites, let J_n be the determinant-square monomial weight of permutations using one specified directed adjacency between the designated sites. A cycle using that adjacency and r>=1 further vertices contributes binom(n,r) r! 2^(r+2) mu_(n-r). Comparing with permutations moving a designated site of n+1 gives J_n=2(mu_(n+1)-mu_n)+8 n mu_(n-1), with the last term zero for n=0.

There are four relevant conditional families:
- Neither special site touches the exterior: the two possible internal permutations combine into det(C)^2, times mu_n.
- Exactly one special site is fixed and the other moved: the two incident squared-entry scalings contribute 9, leaving h1^2+h2^2 times 9(mu_(n+1)-mu_n).
- Both move with no direct adjacency between them: the scaling is 81 times the ordinary weight mu_(n+2)-2mu_(n+1)+mu_n-2J_n.
- A directed adjacency occurs with a cycle through other sites: ordinary directed squared-entry expectation 2 is replaced by a^2 or b^2, and the two remaining special-exterior entries contribute a scaling of 9. This gives (9/2)(a^2+b^2) J_n.

External independent signs eliminate cross terms except the internal determinant already grouped in the first family. Multiply the four families by Delta^2 before averaging.

Independent direct permutation determinant enumeration of all 4096 full six-site compatible charts yields:
```
E Delta^2                                = 4177
E[Delta^2 det(C)^2]                       = 111169
E[9 Delta^2 (h1^2+h2^2)]                   = 261594
E[Delta^2 ((9/2)(a^2+b^2)-162)]           = -520236
```
The replay chooses each internal triple circulant from its 8 signed charts, and picks a direction/sign pair for each of the 3 cross offsets (4 choices each). Delta can be obtained exactly by dividing the full determinant by det(C), which never vanishes here because h1,h2 are odd and a,b are even. The correct coefficient in the old ledger is

    F33 = 338337 mu_(n+2) - 415080 mu_(n+1) + 187912 mu_n - 520236 J_n.

In particular F33=111169 at m=6 and F33=1362673 at m=7. One may factor the nonconstant sector into conjugate simultaneous-frequency blocks, but within each block it is a two-by-two coupled operator, not a pair of separate isolated-triple eigenvalues.
