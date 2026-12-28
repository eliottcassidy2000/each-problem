# The twin-prime Fano line extends to an exact CRT displacement clock

**Proved (modular admissibility only).** Conversation pass41 chunk12 lines3230–3592 read in full. The corpus observes that admissible twin transitions mod24 have displacement 11,23 generating the Fano line {11,13,23}. These are the two successive signs of a more general clock, preserved at arbitrary prime-power precision.

Fix even h>=2 and m>=2. Put U=(Z/m)^* and D={ (x+h)/x : x,x+h in U }. All operations below are on literal modular addresses, not claims that those addresses are populated by consecutive prime pairs. For each prime power p^a||m put v=min(v_p(h),a).

## Local chart
- If v=a, D_p={1}, K_p={1}.
- If v=0, p is odd. D_p consists of units r with r mod p neither 0 nor 1. It is the union of all nonidentity cosets of K0=1+pZ in U_p. The quotient has size L=p-1. When p=3, D_p is exactly the nonidentity coset, and put K_p=K0. When p>=5, put K_p=U_p.
- If 0<v<a, D_p consists of r with v_p(r-1)=v. It is the union of all nonidentity cosets of K0=1+p^(v+1)Z in 1+p^v Z. The quotient has size L=p. When p=2, put K_p=K0, as D_p is exactly its nonidentity coset. When p>=3, put K_p=1+p^vZ.

Indeed r=1+h/x. For v=0 this is bijective onto the stated unit residues; for v>0 every allowed value has p^v preimages and x+h automatically remains a unit. CRT combines the local charts independently and exactly.

## Exact two-step support and surviving characters
Let K=product K_p. A coset with quotient of order two has square K_p; a local union of all nonidentity cosets in a quotient of size >=3 occupies more than half that quotient, so its twofold product is the full quotient (intersect S and g S^-1). Thus D^2=K for every even h and every m.

If neither of the order-two exceptions occurs, then D^k=K for every k>=2 and <D>=K. Otherwise D lies in one nontrivial coset gK, and D^k=K for even k>=2, gK for odd k>=3; <D>=K union gK. The two order-two exceptions are:
1. a 2-primary factor with v_2(h)<a, read r=1+2^v modulo 2^(v+1);
2. a 3-primary factor when 3 does not divide h, read r=-1 modulo3.
If both occur, they are NOT independent signs: they advance simultaneously. This is the marked binary relation missing from a product of local subgroup sizes.

For h=2, <D> is all U unless 12|m, in which case it is the index-two kernel of the product of mod4 and mod3 sign characters, i.e. the quadratic character (3/x). There is no further multiplicative character invariant at any prime-power precision or additional odd-prime factors. At m=24, the odd-step support is {11,23}, even-step {1,13}; their union is the four-element subgroup with the three-point Fano line. At m=120 the local factor 5 has three possibilities per displacement; its two-step support is all four units but the joint 2/3 sign remains linked. This concerns admissible transitions, not their actual frequency among primes.

## Exact random displacement law
Choose independent uniform admissible start classes x at every step (not actual prime histories). The resulting displacement is uniform on D and independent across CRT factors, since all local fibers have constant multiplicity. A local factor with v=a is fixed. In the other cases each step is uniform over the nonidentity elements of a quotient of size L (as above), then uniformly lifted through K0. On the quotient the convolution eigenvalue on every nontrivial character is -1/(L-1). After k>=1 steps, probability at identity = [1+(L-1)(-1/(L-1))^k]/L; at every other quotient state = [1-(-1/(L-1))^k]/L. In particular TV distance to the local uniform distribution is (L-1)^(1-k)/L. For L=2 it is exactly 1/2 at every time (periodic); for L>=3 it decays geometrically with the alternating sign. Conditional on the quotient the lift is uniform after one step. The global distribution is the product of these local laws, retaining the deterministic simultaneous signs. This gives a full marked arithmetic clock, not a random model validated for prime tuples.

## Replay and archive links
For all m=2..240 and even h=2..40, computed D directly from unit starts, D^2 and D^3 by literal cyclic multiplication, and compared each to the predicted support obtained by local residue conditions. All 4,780 cases (350,860 unit-site checks) agree.

Three archive lenses:
- [TCPC tournament prime-Collatz clock](https://github.com/eliottcassidy2000/math/blob/a06d2db0dcc8cca2991dedb2b3e5fd449a445210/05-knowledge/results/procgen_tcpc_20261001_tournament_clock_prime_collatz.md): named phase transport rather than exponent coincidence.
- [Prime 24/25/26 boundary atlas](https://github.com/eliottcassidy2000/math/blob/a06d2db0dcc8cca2991dedb2b3e5fd449a445210/05-knowledge/results/rh_twenty_four_twenty_five_transfer_atlas_20261209.md): keeps actual prime-value contacts separate from rank.
- [Chan-Pak prime geometry harmonic 19/37](https://github.com/eliottcassidy2000/math/blob/a06d2db0dcc8cca2991dedb2b3e5fd449a445210/05-knowledge/results/chanpak_prime_geometry_harmonic_19_37_20261208/README.md): the dyadic sandwich wheel is a local sieve, not a prime existence proof.
The [peer orbit-aware CRT interaction clock](https://github.com/eliottcassidy2000/each-problem/commit/52cff3522e0404993ab0e9efc0d13f8b1cdfbe70) separates marginal and joint information; here both exceptional local signs follow the same deterministic phase even under independent start sampling.

Next: distinguish products of freely chosen admissible displacements from chains with a common physical endpoint. Prime adjacency is much stronger than modular admissibility; no twin prime, Gilbreath or Chan-Pak conjecture follows.