# The staggered source conjecture only needs atom lanes and rigid reduced cores

Transfer 403/5415, S203. Source [staggered profile criterion F(J,B0)](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/session203/staggered-profile-criterion/PROOF.md), [divisor-sensitive order bound](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/session203/rooted-profile-divisor-bound/README.md), [S193 exact atom reduction](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session193_triangulated_proof_20261105/prime_induction/PROOF.md). We condition on no unproved target existence. The archive's F(8,137) is a sufficient hypothesis; we reduce its required query domain exactly.

For rooted U with positive start count s and L counting ordered two-path covers ending at its root in the first path, B=H(U)+L-s. The actual four-core compiler has H(C(U))=3B+2s. The staggered target n=3X+2r with X odd and r=1,2 has candidate profiles B=X-2j,s=r+3j, 0<=j<=8.

## Only atoms above the verified interval require occupancy

The desired monoid M consists of positive odds except7,21. Its atoms are odd primes other than7, 7p for a prime p>=5 other than7, and 49,63,343. The supplied literal seed bank covers all admissible small targets and specifically those finite exceptional atoms. Therefore it is enough to prove the staggered query for n=3X+2r only when n is prime or 7p prime and exceeds the verified finite seed interval; arbitrary other targets factor into smaller atoms and literal ordered joins multiply H. This is a strict weakening of the infinite profile obligation, not an equivalent theorem or a reduction in the numerical width J.

Indeed the source's sharp width-eight counterexample at X=153,r=1 gives n=461, a prime (trial division through21 suffices). Hence J=7 already fails even in this smaller atom lane. This pins the physical width obstruction while removing most large composite requests.

## Atom targets force reduced strong sources and a smaller order cutoff

Let C be the root's strong component of U; since s>0 it must be the first SCC. Let q be the product of the Hamilton counts of all later components. For every H path starting at the root, or reserved cover ending at it, every later SCC lies in the second path (which may be nonempty); for the unrestricted H path all SCCs occur in order. Hence the three source reads factor:

    h(U)=q h(C), s(U)=q s(C), L(U)=q L(C),
    B(U)=q B(C), H(C(U))=q(3B(C)+2s(C)).

The L equality follows by splitting the first and second path within C; the second path then traverses every later SCC in order, including the case where its C portion is empty. Every product factor is an actual tournament count by the established compiler. If n is an irreducible atom of M and q>1, it gives a genuine factorization into two >1 members of M, a contradiction (3B(C)+2s(C)>1). So q=1. All later SCCs are singleton, by the positive odd-cycle collection formula. Deleting all of them changes neither B nor s, so a strong rooted representative exists whenever an atom-target staggered query is feasible. No choice of q>1 in the archived divisor-sensitive cap is needed, even at n=7p and even if an arithmetic gcd permits later weak factors.

For the candidates X>=137 and j<=8, B-s=X-r-5j>0. The archive's strong edge extension of the root component has count B; Busch's strong order bound S(B) applies to that extension. Thus U may be tested within |U|<=S(B)-1 after removing all neutral singleton tails. The proof does not show a candidate exists.

## Rooted rigidity filter

Every root-preserving automorphism acts freely on the s rooted-start Hamilton paths, and on unrestricted Hamilton paths and the ordered reserved covers (a fixed full word or ordered cover fixes every physical vertex). Consequently |Aut(C,v)| divides each of h,s,L, hence divides gcd(B,s), which divides the compiled n. If n is prime in the staggered range then s<=26<n, so every actual rooted witness is rigid. If n=7p with p>26, the rooted automorphism order is 1 or7. For the latter to be possible s must be divisible by7: within 0<=j<=8 this occurs only at (r,j)=(1,2),(2,4). Every other branch is rigorously rooted-rigid. Even in those two exceptional branches, a nontrivial 7-cycle orbit forces h>=175 by the independently checked cyclic orbit bound in S196; hence B=h+L-s>=h (because L>=h>=s), so candidates B<175 are rigid. The separate inherited stronger global 7p rigidity threshold is compatible. This is a group filter, not a claim that an unrooted graph or all admissible profiles are rigid.

In particular if n is prime/7p in the relevant range, searches can restrict to actual strong rooted cores, with a single physical order cutoff and the symmetry filter instead of enumerating arbitrary weak padded representatives. The only q freedom was a spectator divisor. Nothing in this reduction proves the remaining infinite occupancy.

Archive lenses: S193 atom grammar, S194 SCC deletion ledger, S196 prime rigidity. Peer [prime-divisor-aware source seams](https://github.com/eliottcassidy2000/each-problem/commit/6fcc504ba486ca6dafa6f92a2e201f4d607d6ef5) likewise removes an impossible physical factor before inverse search, rather than approximating a composite target modulo primes. The 32-bit finite coverage is not an eventual proof.
