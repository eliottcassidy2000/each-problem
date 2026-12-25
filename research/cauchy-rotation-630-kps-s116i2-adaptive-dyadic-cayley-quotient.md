# Transfer 630 — the coarsest dyadic Cayley quotient with a genuine four-cycle

Historical [S116i2](https://github.com/eliottcassidy2000/math/commit/b12b8b995d7abe69749911d1fd00d1301e20f0d4) states Q^4=id for Q(x)=(1+x)/(1-x) and identifies the exponential/rapidity coordinate identities. Q is indeed the unique *Möbius* map with the three specified values (not the unique arbitrary function); its order four is on the projective line and not a self-map of the real bounded interval. The claimed formal equivalence over Q is local/formal, not an algebraic-group equivalence over all bases. Phi is algebraic. This transfer identifies exactly the finite dyadic mark needed to retain Q^4.

Represent points of P^1(Q_2) by primitive pairs (a,b) in Z_2^2 modulo multiplication by units. Let A be a even,b odd, B a odd,b even, O both odd. The quotient depth of two primitive representatives is v_2(det(v,w)), independent of units; equality of ordinary mod-2^k projective reductions means this depth is at least k.

Take M=[[1,1],[-1,1]]. Q acts by M, followed by dividing the entries by their common power of 2 to make the representative primitive. For an opposite-parity pair (A or B), this cancellation depth is c=0, and Q lands in O. For O exactly one of a+b,b-a has valuation 1, and the other has valuation >=2 (or is zero): their sum 2b has valuation exactly 1. Thus c=1 and Q lands in A or B. For points of the same rail,
 v2(det(Qv,Qw))=v2(det(v,w))+1-2c.
The apparent increase of precision in one direction is exactly reversed on the other. Also Q^2=[0,1;-1,0] projectively, so it interchanges A and B and preserves O.

## Sharp adaptive quotient theorem
For any integer k>=1, reduce points in A and B modulo 2^k, and points in O modulo 2^(k+1). Then:

1. Q is a well-defined permutation on the resulting quotient, and Q^4=id.
2. The quotient has exactly 2^(k+1) classes, with 2^(k-1) in A, the same in B, and 2^k in O.
3. Every orbit has length exactly four. Each contains one A, one B and two O classes, so there are exactly 2^(k-1) orbits, labeled by the A class.
4. This is the coarsest equivalence refining ordinary mod-2^k reduction that is respected by Q. In particular only the O rail needs an extra bit, but dropping even a single one of its splits loses the full Q action.

Proof. The determinant formula gives preservation of the stated equivalence in both directions, and the squared projective matrix gives order four. Each of A and B is one affine chart of even coordinates, giving 2^(k-1) points; O is the odd-ratio chart at the finer depth, giving 2^k. For each orbit Q^2 swaps A and B, so neither length one nor two can occur; every O reaches A or B on applying Q. To prove minimality, any Q-stable refinement of ordinary depth k must distinguish two O points at depth exactly k, because their Q-images have depth k-1 and are already distinguished by the ordinary quotient. Points of different ordinary classes cannot be merged. The adaptive quotient accomplishes exactly these necessary splits and no more.

There are 3*2^(k-1) ordinary points, so the canonical Q-equivariant refinement adds precisely 2^(k-1) marked states. The familiar counterexample is 1 and 1+2^k: same ordinary reduction, different Q-image; at k=1 their images lie in different parity rails. At odd modulus m, M is invertible and ordinary P^1(Z/m) suffices. Thus for even n=2^k m with m odd, the product with that odd-modulus chart is a Q-equivariant quotient of the full CRT projective state. Its size is 2^(k+1)prod_{p^e||m} p^(e-1)(p+1), with every orbit length four thanks to the dyadic factor. This treats the dyadic failure without falsely assuming an invertible 2-adic integral matrix.

## Invariant mass and tree picture
Uniform counting on the adaptive quotient gives A,B,O masses 1/4,1/4,1/2. These uniform measures are compatible as k increases (every point has two descendants); they give a Q-invariant boundary measure. Ordinary uniform projective reductions give 1/3,1/3,1/3. The invariant measure is the average of ordinary uniform measure and its Q-pushforward: Q maps the O half-cylinders onto A,B, while A,B map to the two O half-cylinders. It is uniform within each resulting residue cylinder. The total variation difference is exactly 1/6 at every ordinary depth, and the difference between the ordinary measure and its Q-pushforward is 1/3. These are parity-mass statements including the appropriate conditional uniformity, not merely a symbolic rescaling.

In the 2-adic lattice tree, M maps the standard lattice to the index-two lattice of coordinates of equal parity. The square is scalar times an integral lattice automorphism, so Q exchanges the endpoints of that edge and fixes its midpoint. The four ports are the two noncentral branches at each end. The adaptive precision is exactly equal depth from that midpoint. No vertex-fixed ordinary projective precision chart can see this symmetry without the extra O bit.

## Exact replay
For k=1..12, enumerate A=(even a,1) modulo 2^k, B=(1,even b) modulo 2^k and O=(odd a,1) modulo 2^(k+1). Normalize M(a,b) by dividing by 2 if both entries even, then multiply by the inverse of the odd coordinate in the relevant target modulus. All 16,380 class points have least period four, comprising 4,095 orbits. For each class, three distinct integer lifts in its affine parameter give the same output class (49,140 lift checks). The proof, not enumeration, establishes all k and minimality.

## Archive and peer bridges
- [Mixed-precision projective anchored stabilizers](https://github.com/eliottcassidy2000/math/commit/7555ec3349b4ea235a0087cac267e889c4af0ce7): unequal column precision is literal data, with stabilizers depending on individual depths; here the state space itself has forced unequal rail precision.
- [Optimal prefix-trie precision schedule](https://github.com/eliottcassidy2000/math/commit/39a6e3a8681dbfc3a87bb95b6f84ca854968ee82): shared cylinders save readings. We identify exactly the branch in which one more level is compulsory.
- [Parity cap for row-translation banks](https://github.com/eliottcassidy2000/math/commit/faaf413ce17411bab46d705352588b6bc6724838): a binary quotient must preserve actual missing directions, not just dimensions. Here an ordinary depth-k class hides opposite successor ports.
- [Peer marked Farey Cayley congruence obstruction](https://github.com/eliottcassidy2000/math/commit/b37f79fdeaf0ce82f1c511b2f1ebb62572d916bb) identifies compulsory extra fixed tiles in an odd-prime reduction of a different space. Instead of claiming that the tile obstruction disappears, this transfer constructs the exact four-port projective dyadic observation. All mixed dyadic/odd orbits have length four in this projective quotient, not in that tile quotient.

Search across supporting repositories for “Cayley mixed precision projective” found no direct hit. This is a finite projective observation theorem; it does not imply Frobenius descent, absolute shtuka existence, or integer Collatz descent.
