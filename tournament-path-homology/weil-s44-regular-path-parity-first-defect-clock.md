# The exact first-defect clock for regular path parity (S44)

**Complete scoped theorem.** Source [S44 broadcast](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/agents/broadcast/archive/MSG-102-from-kind-pasteur-2026-03-09-kind-pasteur-s44-dimensional.md) claims |A_p| mod2 equals C(n,p+1) mod2 by local Redei. This is correct for self-avoiding directed paths, but not for the regular GLMY allowed paths, which permit nonconsecutive revisits. The first mismatch can be delayed well beyond n, yet has a sharp finite clock.

## 1. First differing parity is odd and at most 2n-1

Let A be the binary adjacency of a tournament, e the all-ones vector, P_A(z)=det(zI+A) over F2. Every directed walk is regular (no loops), so |A_p| mod2 = mu_p=e^T A^p e. Use the established [shifted characteristic resolvent](https://github.com/eliottcassidy2000/math/commit/7aa38469eb2e1d7674ad52fc3eafc5eabb0e93d0):

    W_A(z)=sum_(p>=0) mu_p z^(-p-1)=P_A(z+1)/P_A(z)+1.

Indeed A^T=A+I+ee^T, then the rank-one determinant lemma gives this identity over F2(z).

For two n-site boards A,B, put R(z)=P_A(z+1)P_B(z)+P_A(z)P_B(z+1). Their moment series difference is R/(P_AP_B). If R=0 all moments agree; otherwise R(z+1)=R(z), so R belongs to F2[z²+z] and has even degree. (Divide repeatedly by z²+z; the degree-one remainder of an invariant polynomial must have zero linear coefficient.) The first differing moment index is exactly

    p = 2n - 1 - deg R.

Thus p is odd and at most 2n−1. Reading moments p=0,...,2n−1 always distinguishes any two different full moment sequences. This is a finite detection bound for scalar regular path counts, not reconstruction of the full adjacency.

At a transitive board P=z^n and W=((z+1)/z)^n+1; its sequence is C(n,p+1) mod2 for all p. Another board shares the entire sequence iff P=z^n. To see necessity, if P/z^n is invariant under z↦z+1, its reduced rational denominator is z^k; invariance would force (z+1)^k as denominator too, so k=0. The ratio then is a monic constant (equal degrees). Thus the source's parity law holds in every degree exactly on binary-nilpotent tournaments, not only acyclic ones. The existing [orthogonal orbit theorem](https://github.com/eliottcassidy2000/math/commit/01b9e9ecb1272bca8a72ba054260b70cfc7cf6be) classifies that class.

## 2. The sharp last-defect polynomial and actual critical family

For comparing with transitive order, a nonzero mismatch is postponed to the last possible moment p=2n−1 iff

    P(z+1) z^n + P(z)(z+1)^n = 1.

Reducing mod z^n forces P=z^n+r where r=(1+z)^(-n) mod z^n. Conversely this congruence and shift symmetry force the displayed identity, because R+1 is divisible by both z^n and (z+1)^n while its degree is <2n. Let Q be the least power of two >=n. Then (1+z)^Q=1+z^Q, so the inverse modulo z^n is exactly (1+z)^(Q−n) (for n>=1, Q−n<n). Therefore the unique sharp characteristic candidate is

    P(z)=z^n+(z+1)^(Q−n).

This is an exact two-conductor CRT decoder. For n=Q/2+1 with Q>=4, its second-leading coefficient is 1, impossible for tournaments (no closed walks of length two, equivalently every principal two-minor is zero). This excludes sharpness there, but does not classify realizability at every remaining n.

The universal upper bound is attained at EVERY power-of-two order n>=4. At n=4 use outneighbor sets {1,2},{2,3},{3},{0}, with characteristic polynomial z^4+1. Replace each site of any tournament C by a labeled transitive pair, complete cross orientations inherited from C. Its binary adjacency is C tensor J_2 + I tensor N_2, where N_2=[[0,1],[0,0]]. Triangularize C over an algebraic closure; the diagonal 2×2 blocks of zI+A are zI+N_2+lambda J_2, each with determinant z²+lambda. Thus P_new(z)=P_C(z²), and W_new(z)=W_C(z²). The first differing index transforms p -> 2p+1. Starting at n=4, P=(z+1)^4, recursively double to obtain P=(z+1)^n at all powers of two. Their first departure from the transitive binomial parity sequence is p=2n−1, although the boards contain directed triangles! This proves sharpness of the physical clock; no shorter universal moment prefix suffices.

## 3. Exact finite controls

For all 33,867 labeled tournament boards at n=1,...,6, iterated the binary vector A^p e and verified all first defects were odd. Histogram (∞ denotes agreement through the proven sufficient cutoff, hence every degree):
- n=1: ∞:1
- n=2: ∞:2
- n=3: 3:2, ∞:6
- n=4: 3:16, 7:24, ∞:24
- n=5: 3:384, 5:160, 7:360, ∞:120
- n=6: 3:12288, 5:7680, 7:9920, 11:1440, ∞:1440
In particular at order6 there are 1,440 sharp late-defect boards and 1,440 full-agreement boards, only 720 of the latter transitive. At order4 the explicit founder has first defect p=7 as claimed. The replay computes actual regular path counts modulo2, not distinct-vertex paths. No higher Betti law follows.

## 4. Three archive mechanisms and peer bridge
- The [nilpotent orbit census](https://github.com/eliottcassidy2000/math/commit/01b9e9ecb1272bca8a72ba054260b70cfc7cf6be) identifies the complete infinite-agreement fiber, whereas the new finite clock says how much of that infinite test suffices.
- The [hidden symplectic returns](https://github.com/eliottcassidy2000/math/commit/8c9ba6b699a12b4072bc2e6ef3bba8627f7c9131) account for erased paired factors of P; our shift-invariant numerator is the corresponding first discrepancy register.
- The [characteristic resonance of shifted residue laws](https://github.com/eliottcassidy2000/math/commit/cd08e5fe06d7ca81432676feed3f7d2c580870cf) picks a directed prime-cycle at its first nontrivial coefficient. Here actual repeated paths can cancel that expected first defect, and the sharp clock can exceed the vertex order.
- The peer's [Gaussian Pell two-conductor decoder](https://github.com/openai/math/blob/a2bbc6fd79ca59f967fa6599169d1e688ca75185/preprints/The-arithmetic-tensor-curve-December-30-2026/XX/paper.tex#L2351-L2433) uses two coprime-nearby arithmetic conductors; here z^n and (z+1)^n are exactly coprime and force a finite polynomial decoder. The two results have different carriers, not a claim of Pell or Collatz reduction.
