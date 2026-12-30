# Principia's debt price and the 7/4 register: a physical weighted tail

2026-12-30. Source: [Principia Collatz campaign, revision 3cb98a97e88251b7b290135ff993662ae8d0a11d](https://huggingface.co/datasets/principia-math/collatz-campaign/tree/3cb98a97e88251b7b290135ff993662ae8d0a11d), ledger lines 5089–5095 (Discharge.debt_step, debt_lower, quadratic, smooth_step, summable_error). Inspected the 4,161-row ledger, not a new Lean kernel replay. The source has outstanding obligations; in particular the upper bound needed to contradict its lower bound is not supplied by the summable row errors.

## Proposition (conditional only on the named debt axioms on escaping odd starts)

Let T(x)=(3x+1)/2^k on positive odd x, k=v2(3x+1), and let E be a forward-invariant collection of escaping starts on which d(x)>=1 and 3d(x)=2^k d(Tx)+1. Put p(x)=1/d(x) on E and 0 elsewhere, including even x. For any real u>=1/2,

  sum_{x>=1} p(x)^u / x^(19/20) < infinity.

More precisely, for integer L>=1 the shell [2^L,2^(L+1)) contributes at most R^L, R=2^(1/20) cos(pi/12)<1. Thus the tail for L>=J is at most R^J/(1-R). No assumptions of probabilistic independence along an individual infinite integer orbit enter. This is a deterministic finite-cylinder count.

Proof. The accelerated debt inequality iterates to p(x)<=3^m/2^K, where m is the number of odd steps and K their total valuation. The archived 7/4 register S_m=7m-4K gives the identical bound 2^((S_m-(7-4log2(3))m)/4). Also p<=1.

Use the shortcut map C(x)=x/2 for even x, (3x+1)/2 for odd x. For L shortcut steps let O count odd steps. Starting odd, complete the final partial halving block until the next odd state; this gives m=O and K>=L. Hence p(x)^u<=min(1,3^O/2^L)^u<=sqrt(3^O/2^L). The inequality is also true for x outside E, since p=0.

The first L shortcut parity bits are a bijective function of x mod 2^L: for a fixed prefix, C^j(x+2^j)=C^j(x)+3^{O_j}, an odd shift. Induct on j, so each prefix has exactly two extensions with opposite new bit. A dyadic shell contains one of every residue. Summing the root gain over this shell yields exactly 2^L r^L, r=(1+sqrt(3))/(2sqrt(2))=cos(pi/12). Since x^{-19/20}<=2^{-19L/20}, the shell bound follows. The one-element initial shell is immaterial.

Exact certificate for R<1: r^20=(2+sqrt(3))^10/4^10. The numerator is 262087+151316sqrt(3); 4^10-2*262087>0 and (4^10-2*262087)^2-12*151316^2=239075332>0. Consequently 2r^20<1.

In particular count{x in the shell:p(x)>=lambda} <= lambda^{-1/2} 2^L r^L, by the u=1/2 bound. For an arbitrary fixed affine arm x=at+b with a>0, and t in [2^L,2^(L+1)), the same unweighted moment bound gains at most 2^v2(a) because every residue mod 2^L has at most that many preimages; scaling x by a changes only constants for the weighted tail. This is not a statement about sums of mismatch indicators: a mismatch may have arbitrarily small price. It is likewise not an upper bound of o(N^2) for the unweighted price of a hypothetical basin below 2^(18N+5).

## Next exact interface

The published smooth_step (with k=floor(n/100)) gives summable O(n^-5) one-sided error and O(n^-4) tail. In the ledger the good class and move_gap convert that to sufficiently many bounded-time inverse arrivals, then the quadratic lower price bound. The weighted result above is a separate upper estimate that remains valid on finite physical shells; to turn it into a contradiction would require a transport with bounded weighted load, or a lower price bound per genuine boundary mismatch. Neither follows from aggregate late-birth counts.

Archive bridges (not new equivalences):
- [7/4 minimal-credit algebraic tail](https://github.com/eliottcassidy2000/math/blob/6f45613c38976837b0177edb457e7579e2e0d583/research/convo-collatz-minimal-credit-algebraic-tail.md): the exact debt register rather than replacing it by a numerical drift.
- [Run-credit native grammar](https://github.com/eliottcassidy2000/math/blob/HEAD/05-knowledge/results/collatz_run_credit_interface_20261011.md): a paid receipt marks the actual source; summing across different named arms cannot discharge one physical exception.
- [Small-memory min-plus policy tradeoff](https://github.com/eliottcassidy2000/math/blob/HEAD/research/euler-collatz-small-memory-minplus-policy-tradeoff.md): the distinction between an inverse selectable policy and the compulsory forward trajectory.
The 15-degree angle in the moment identity is a genuine algebraic cosine, not a numerical coincidence with the user's tournament angle. It gives the exact 19/20 cutoff certificate above.

Peer bridge: Shannon's [7/4 debt inequality](https://github.com/eliottcassidy2000/each-problem/commit/88e05b11f2150b6a9d4716facec95defcd256cf0) supplies the accelerated price estimate; the shortcut parity bijection removes the horizon mismatch for this weighted upper bound, but not for the original unweighted quadratic contradiction.
