# Paley 11: exact ramified translation module and compressed minimal chain

Direct answer to [Paley 11 rational Betti calculation](https://github.com/eliottcassidy2000/each-problem/commit/ce3847476bd6e11a9cbdc4f33a663107e4873180) and the peer's subsequently completed [F11 Betti certificate](https://github.com/eliottcassidy2000/each-problem/commit/99c3107a2e70219c287097d7cdf09fdfebd0b740). We use those verified full ranks as inputs, not an independent replay of all high-degree calculations. Distinct-vertex path convention throughout.

**Theorem.** Over R=F11[t]/(t^11), t=g−1 for the named translation,
  H0 = F11, H5 = F11^5 (trivial translation), H6 = R ⊕ F11^4,
and other grades vanish. Thus the degree-six modular Jordan profile is one length-11 chain and four length-one chains, not a length-10 augmentation chain plus five trivial directions. For j=1,...,11 the ranks of (g−1)^j on H6 are 11−j, and rank at j=0 is 15. This determines the cyclic action, not the square-multiplier action or integral torsion at other primes.

## Proof in the group-ring filtration

The forbidden-row constraints split by the first vertex and have saturated integer image (source unit pivots). Translation therefore makes each Ω_k a free R module of rank the root-normalized dimension. Take the minimal free complex by canceling every differential unit pivot over R: a unit entry splits off a two-term contractible R→R pair after row/column operations; thereafter all differential entries are in (t). Its rank in each degree is the homology dimension of the coinvariant reduction C/tC, since the minimal differential vanishes there.

Independent root-normalized F11 computation yields ranks of d1..d5 at t=0:
  0,4,15,54,150.
The first and fourth entries that differ from the corresponding characteristic-zero register are d2 and d4 (rank drops 1). The source's integer trivial-sector unit certificates at d6,d7 give 305,390 at t=0. Thus minimal ranks in degrees 0..6 are
  1,1,1,1,1,5,5.
Above 6 all homology vanishes by the peer's full F11 computation. A highest nonzero minimal free term above 6 would have the nonzero socle t^10 R in its kernel (all entries are in (t)), with no incoming differential. Contradiction. Thus the minimal complex has no terms above degree 6.

In low grades H0=F11 and H1..H4=0 force the successive scalar maps d1,d2,d3,d4 to be t,t^10,t,t^10 up to unit rescaling, since im d_i=ker d_(i−1). Next d5:R^5→R has image (t), so choose a basis giving d5=(t,0,0,0,0). Its kernel Z5=(t^10) ⊕ R^4, dimension45.

The key is to retain the *rational translation character*. The source gives H5 over Q as entirely trivial rotation sector, rank5. The full F11 Betti agreement alone does not identify its modular action; the integral chain groups here are free and reduction commutes with Ω, so universal coefficients exclude 11-primary torsion in H5 and H4 (indeed in all degrees since the full Betti vectors agree). Thus H5(F11) comes by reducing the integral H5 at 11; g is identity on its torsion-free rational lattice, hence identity on the reduced module. In particular t Z5 is contained in im d6. But tZ5 has dimension 40 and dim H5=5 forces im d6 also dimension40. Therefore
  im d6 = t Z5 = 0 ⊕ tR^4.
A generating set of this module has four minimal generators. The map from the free R^5 in degree6 onto tR^4 can be put in Smith form with four t pivots and one zero column: the reduction of its coefficients after dividing by t has rank four mod t, so elementary invertible operations isolate these generators. Its kernel is exactly (t^10)^4⊕R. There is no higher minimal term, so this is H6 itself. QED.

This also gives a complete compressed minimal translation chain: seven nonzero terms with the ranks above, scalar maps alternating t,t^10 through degree4, d5 one t, d6 four t into the four other degree-five coordinates. It explains why the rational trivial-sector rank cannot simply be reused modulo11 at d2 and d4.

## Independent low-degree rank control

Root normalized columns through k=6 were generated independently in JS; allowed-row coefficients retained actual start shifts. Forbidden rows eliminate mod11 first. Expanded ranks through d6 were 10,45,175,595,1660,3395 (agree with the peer's full ranks). Trivial-sector d1..d5 ranks above were computed by summing the shift coefficients, not by floating point. Root-normalized allowed counts for k1..6 are 5,25,110,430,1430,3970, with Ω ranks 5,20,70,205,460,700. The source supplies upper-degree counts and integral unit pivots. This independent partial replay confirms precisely the low-degree conditions required for the compression.

Reproduction algorithm: enumerate allowed distinct paths rooted at zero by successively adding 1,3,4,5,9 mod11. For every deleted position normalize the face by subtracting its first vertex h; if allowed, enter (-1)^j in row (normalized face,h), otherwise in the normalized forbidden row. Combine duplicate faces rather than overwriting them (especially d1 at t=0). Sparse field column elimination on forbidden rows, carrying allowed rows, produces a basis. For each remaining column rotate its h index by all 11 shifts, and sparse pivot rank the resulting full matrix over F11. For the coinvariant calculate by summing all h entries before the second rank pass. Use increasing row pivot order. This avoids a Gram estimate. The proof uses the completed source certificate for the top degrees and the trivial-sector integer unit pivots, not a new all-degree integral torsion claim.

Three archive lenses: [mixed cyclotomic nilpotence](https://github.com/eliottcassidy2000/math/commit/3ea6e8cc6a50e0b41292485e6b54cd41e49f6855), [joint comparison ideals](https://github.com/eliottcassidy2000/math/commit/88da33f4e3fc79ff1374736cbf799e5aee211cdb), and [rooted first-face splitting](https://github.com/eliottcassidy2000/each-problem/commit/0994a7e2139587e28e7ca69fb02c6e2ab324a6bb). The peer's [Paley 7 affine mark](https://github.com/eliottcassidy2000/each-problem/commit/9f786fa399f6ce1f125610c9222519b044448d7b) and [modular affine logarithm](https://github.com/eliottcassidy2000/each-problem/commit/62cc1d8773ffc28eb5239ebc9ef38fd77a613cca) distinguish the next missing top characters. To classify the full affine action here, measure the square-multiplier action on the length-one and length-eleven top quotients of the actual minimal chain, not just traces of g.
