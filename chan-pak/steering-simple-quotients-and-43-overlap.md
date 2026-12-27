# Disentangle crossed-shell profiles by their simple quotients

The overlap at 43 is genuine: the primitive order 211 used on the even F23 stable image also occurs in GL21(F43). This breaks **symmetric exponent isolation** of the original order-211 witness. It does not force a coupling of the two profile actions. There are two distinct resolutions: triangular powering at this one prime, or a general subdirect-product argument when each marginal shear group has been verified. Neither argument supplies a missing marginal transvection certificate.

## A general product lemma

On a common finite stable domain, let the two physical letters generate a joint permutation group G in
```
H₀ × ∏_i GL_(d_i)(F_(p_i)),
```
where H₀ is the signed lower-register group. Assume each field projection contains SL_i=SL_(d_i)(F_(p_i)), d_i≥3. Assume the finite simple groups S_i=PSL_i are pairwise nonisomorphic and none is a quotient of a subgroup of H₀. A sufficient check for the latter is that for each i some prime divisor of |S_i| does not divide |H₀|.

**Then G contains every full independent SL_i**, acting as the identity on H₀ and on all other field profiles. In particular overlap of primitive primes across different high fields is immaterial to this existence statement.

Proof. Let H be the eventual derived subgroup of G. Taking a derived subgroup commutes with projection, and the derived group of a subgroup between SL_i and GL_i is exactly SL_i (determinant is abelian and SL_i is perfect). Write B₀ for the image of H in H₀ and project H to B₀×∏ S_i. This image is the whole direct product. To see this, add the simple factors one at a time. At each step the subdirect product in P×S, with previous product P, either includes {1}×S or projects as the graph of a surjection P→S: its intersection with {1}×S is normal in S, hence all or trivial. A surjection from a product onto a nonabelian simple group must be onto from one factor, because the factors give commuting normal images. This is ruled out by the quotient hypothesis on B₀ and nonisomorphism of the simple factors.

To lift back from the projective factors, take the inverse image in H of one simple factor with identity in B₀ and all other simple factors. Its projection in SL_i surjects onto PSL_i, hence is all of SL_i: if JZ=SL_i with Z central, then [J,J]=[SL_i,SL_i]=SL_i. On the other field coordinates this inverse image projects only into the abelian center. Its derived subgroup therefore acts trivially there and on B₀, while projecting onto SL_i. This proves the independent action with positive physical words, since inverses in the finite stable observer can be implemented by positive powers. It gives no efficient bound on word length.

## Literal checks relevant to 43

The literal binomial chart gives rank 21 for all ten raw physical letters on both F43 parity spaces. The candidate orders 84110461 and 2199253519 divide |GL21(F43)| exactly once, and neither divides any earlier GL bound through 41. The only collision in the reverse direction among the earlier primitive orders is 211. Thus a verified 43 marginal kernel can be isolated while fixing all old profiles, and the earlier even-F23 programming may be run first while F43 is still allowed to move. Because every raw 43 letter is invertible, such earlier programming cannot zero its starting profile.

The product lemma also applies once that new marginal kernel is checked: the PSL orders in the specified profile dimensions are strictly increasing on either shore. Each profile's primitive prime divides its PSL order and is absent from the 22-slot base group at 2,3,5,7,11 (check the products of the finite-field GL orders; the residual local kernels are p-groups). At phase step 21 the derivative at 43 is 25B4^s+2C9^s. The orders of 4 and 9 are 7 and 21, so the old 49 and 27 guards already specify this phase. The finite marginal-transvection check is separate; this note does not infer it from ranks, group-order factors, or abstract independence.

The argument may also be used with a higher prime-power phase register in H₀, but the no-simple-quotient condition must then be checked **for that enlarged register**, not inherited from the five-prime base. In particular one cannot lock the 23² read while pretending that the mod-23 profile inside it is another unrelated register.

Archive lenses: [mixed-prime Goursat classes](https://github.com/eliottcassidy2000/math/commit/1e4f40f2d5f9419ed97d1c516d0db0a83c100a38) distinguishes a genuine shared quotient from a coincident order divisor; [primitive spectral order](https://github.com/eliottcassidy2000/math/commit/deb54f8ff94c72c1a91a047614f9fa2359eebd30) retains the order-bearing coordinate; [relay exponent instead of order](https://github.com/eliottcassidy2000/math/commit/7f57d89e8666de7f7c62e6b1e29cb3ee6cf4ce97) keeps the size of an implementing power separate from the existence of an action.
