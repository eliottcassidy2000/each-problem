# S90ba: odd triangle-group quotients have a different threshold from curvature

Source [S90ba](https://github.com/eliottcassidy2000/math/commit/308009a63340bb84d4af6bb7db4b015ab0e060c1), complete script/output read. The source's three flat triples are correct. Its prose area ranking contradicts its own exact table: (2,4,5), deficit 1/20, precedes (2,3,9), deficit 1/18. Its (2,3,11) deficit is 5/66, not 5/33; its claimed regular tournament on four vertices does not exist. We replace the curvature analogy by an exact tournament-action classification.

## Nontrivial ordinary actions

Let Δ(a,b,c)=<x,y,z | x^a=y^b=z^c=xyz=1>. For finite tournament actions by automorphisms, the image is odd order (no involution can preserve a tournament). A nontrivial such action exists iff some pair of a,b,c share an odd prime divisor.

The sufficient direction: send the corresponding two generators to inverse generators of C_l and the third to 1; C_l acts by translation on its regular cyclic tournament. For necessity use the classical Feit–Thompson odd-order theorem (Feit and Thompson, Solvability of groups of odd order, Pacific J. Math. 13 (1963), 775–1029). Every nontrivial finite odd-order group, being solvable, has a nontrivial abelian quotient. Project further to a cyclic odd prime quotient. From xyz=1 at least two generators must have nonzero image, and their prescribed orders are divisible by that prime. This excludes even the all-odd pairwise coprime triple (3,5,7); orientation does not arise merely by removing the even generator.

The abelianization has Smith invariants d1=gcd(a,b,c), d2=gcd(ab,ac,bc)/d1, from the relation matrix with rows (a,0),(0,b),(c,c). Its odd part exactly detects existence, not the possible nonabelian images.

## Sharp minimum for (3,3,p), p>3 prime

Among finite tournament actions in which the image of z has exact order p, the minimum possible image order is
    3p       if p≡1 mod 3,
    3p²      if p≡2 mod 3.

Proof (lower). Both x,y must have exact order 3, since otherwise z has order dividing 3. Thus 3p divides the image order. For p≡1 this suffices as a lower bound. For p≡2, suppose |G|<3p². There is only one factor p in |G|. The number n_p of Sylow p-subgroups is odd, ≡1 mod p and divides |G|/p<3p. Hence n_p=1 or 2p+1. In the latter case 2p+1≡2 mod3, so |G|/p must include an additional factor 3, contradicting the bound. Thus P=C_p is normal. Conjugation of x,y on P is trivial because 3∤p−1. Hence P is central. In G/P, x and y are inverses since z∈P; their images generate a cyclic group of order at most 3. A group with a central subgroup and cyclic quotient is abelian; then xyz=1 implies z^3=1, a contradiction.

Proof (upper). Set d=1 for p≡1 mod3 and d=2 otherwise. On V=F_p^d choose linear M of exact order 3 with no fixed nonzero vector: a primitive cube root in F_p for d=1, and companion of T²+T+1 for d=2 (irreducible because F_p has no nonidentity cube root). Let x(v)=Mv, y(v)=M⁻¹v+e for any nonzero e. Then x³=y³=1 and xy is translation by Me of exact order p. The generated translation module spans V, so the affine group generated has order 3p^d. Define z=(xy)⁻¹. All orbit pairs under M on V\{0} come in disjoint negative pairs: M has odd order, and no odd-power action sends v to −v. Choose one orbit from each negative pair as connection set. This yields an M-invariant Cayley tournament on V supporting all translations and hence the desired faithful affine action. Thus the bound is sharp, with a concrete physical tournament rather than just a presentation.

At p=5 the minimum group order is 75, with a 25-site tournament; at p=7 it drops to 21, with a seven-site tournament. At p=11 it is 363, at p=13 it is 39. This reversal is an exact odd symmetry distinction, not a count coincidence. The earliest hyperbolic triangle in increasing area admitting a *nonabelian* finite tournament image is (3,3,5), deficit 2/15: any triple with a 2 has cyclic image (kill that generator); with a≥3, (3,3,4) has third generator killed, hence cyclic image, and all other hyperbolic triples with a≥3 have at least this deficit. The flat (3,3,3) also admits nonabelian images (e.g. on F7, take x(v)=2v and y(v)=2v+1, product of order 3, yielding the order-21 affine group). The geometry's 5→6→7 transition is therefore not a transition in tournament action complexity.

## Exact replay

For p=5,7,11,13,17,19,23,29,31,37,41,43, use the indicated scalar or companion matrix [[0,−1],[1,−1]]. Enumerate all p^d vectors; verify x³=y³=id and each xy orbit has exact length p (xy translation is visibly nonzero). 3,636 points checked. The proof above gives the all-prime theorem. No bound on ordinary Hamilton counts or Collatz follows.

Archive lenses: [prime-power return separation](https://github.com/eliottcassidy2000/math/commit/3e81b8657650234674de4893aa3acfe6108a29ac), [separate zero-mode register](https://github.com/eliottcassidy2000/math/commit/ef15f82a6575f8c2ad51d8022699ca2365f4b06c), [Eisenstein specialization](https://github.com/eliottcassidy2000/math/commit/5a56516faeecab854bd09a72119b279c77ba1a10). The preceding [Fano line-orbit transfer](https://github.com/eliottcassidy2000/each-problem/commit/479d4e75f5e16d5fc696698375267a3200173905) identifies the 21 stabilizer on seven sites without a full Hurwitz action.
