# Ordered join refutes the unrestricted Boolean odd Betti and adjacent-odd seesaw

Transfer 418/5413, index 154, raw ordinal 155: [KPS March 9 s45](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/agents/broadcast/archive/MSG-103-from-kind-pasteur-2026-03-09-kind-pasteur-s45-seesaw-deep.md). The archived claims in question refer to the historical distinct-vertex allowed path complex: every odd Betti number is Boolean (THM-098), and adjacent odd Betti numbers cannot coexist. Both unrestricted versions fail, with arbitrarily large gaps from the Boolean cap. This is not a claim about standard regular path homology, the separate beta1/beta3 statement, or a strongly connected counterexample.

## Ordered-join chain argument

For tournaments U,V let J=U→V, all cross arcs from U to V. Every distinct allowed path in J uniquely consists of an allowed U run and an allowed V run, either possibly empty. Use augmented chains with the empty run in degree −1. For degrees a,b≥−1, concatenation places the corresponding tensor in degree a+b+1. Internal boundary deletions carry the usual signs: d(u v)=(du)v+(-1)^(a+1)u(dv). A forbidden face necessarily has its forbidden shortcut entirely within one run. No forbidden face with a bad U run can arise by deleting a vertex of V, since U would already have been forbidden in the original path. The analogous statement holds for V. Thus no cross-run cancellation between bidegrees can relax these two separate constraints. Over a field the intersection ker(F_U⊗1) ∩ ker(1⊗F_V) is exactly ker F_U ⊗ ker F_V, by choosing complements of the kernels. Over Z the kernels also split off from the raw free groups because each image is free; the same decomposition of allowed intersections works integrally. This proves the chain identification, with the augmented degree shift. Over Q the Künneth formula is therefore exact.

Define the shifted reduced Betti polynomial B_T(x)=Σ_{i≥0} dim_Q H̃_i(T) x^(i+1). Then B_{U→V}=B_U B_V. This is a true tensor formula, not a multiplication of unmarked score or Euler-characteristic statistics.

## A fourteen-vertex Boolean counterexample

Take Paley P on Z/7 with allowed differences {1,2,4}. Exact fraction-free sparse elimination supplies these ranks. A_p is the space of raw distinct allowed paths; F_p is the forbidden-face restriction, and M_p includes every boundary row.
```
p               1   2   3   4   5   6
dim A_p        21  63 147 273 315 189
rank F_p        0  21  84 210 273 168
rank M_p        6  36 111 246 294 189
dim Omega_p    21  42  63  63  42  21
rank d_p        6  15  27  36  21  21
```
There are no degree-7 distinct paths. Every F_p pivot is a unit, and M_p ranks below are rational, not an estimate by modular rank. The elimination rule combines pivot row coefficients with gcd cancellation and divides content by its gcd at each nonunit scaling step. It checks every integer product/difference remains within exact integer range; the largest intermediate coefficient is 92,255,504. The resulting Betti vector is (1,0,0,0,6,0,0), consistent with GF(2) replay. Hence B_P=6x^5. Two ordered copies produce B=36x^10, so beta9=36 at order 14. With any even number r of copies, beta_(5r−1)=6^r, an odd-dimensional hole of unbounded multiplicity. This resolves the *unrestricted all-odd* statement negatively, not the specific beta3≤1 subproblem.

## An eighteen-vertex adjacent-odd counterexample

Let W be the outer directed triangle with three cyclic three-site fibers from [transfer 416](https://github.com/eliottcassidy2000/each-problem/commit/8b22a12cea98fee481eacf8571949bd2213bfcb1). Its exact rational reduced homology is one copy each in degrees 1,5,6. Thus B_W=x²+x⁶+x⁷. Two ordered copies give
B_(W→W)=x⁴+2x⁸+2x⁹+x¹²+2x¹³+x¹⁴.
In particular beta7=2, and beta11=beta13=1 simultaneously. More generally r copies give B_W^r; choosing only x^6 and x^7 gives every exponent 6r through 7r, with coefficients at least binom(r,j) at 6r+j. Therefore an arbitrarily long consecutive run of odd positive Betti dimensions occurs. All examples are actual tournaments; their join introduces nontrivial dominance cuts.

## Reproduction and context

The P7 replay can be independently implemented by listing distinct paths of each length, forming columns with alternating face coefficients, ranking the full matrix and the rows not indexed by allowed paths. The difference of full and forbidden ranks gives the actual boundary rank by the rank-nullity identity. The W seed uses separately published exact ranks. No enumeration of 18-site raw paths is required for the joined examples.

Three lenses from the repository:
- [THM-095's conditional seesaw](https://github.com/eliottcassidy2000/math/blob/43762048c7a3708e5c2d5f4e8612721bdf0e9b82/01-canon/theorems/THM-095-beta1-beta3-seesaw.md) concerns low degrees and cannot be refuted by the new high-degree examples.
- [Old odd/even relative dichotomy](https://github.com/eliottcassidy2000/math/blob/43762048c7a3708e5c2d5f4e8612721bdf0e9b82/01-canon/theorems/THM-111-odd-even-relative-dichotomy.md): the degree marker moves under concatenation; oddness is not a stable rank transport invariant.
- [Paid-root Paley seven exception budget](https://github.com/eliottcassidy2000/math/blob/43762048c7a3708e5c2d5f4e8612721bdf0e9b82/05-knowledge/results/session73_paid_root_exception_budgets_20261027/session73-ports/REPORT.md): copies of a named exceptional block are again the correct building blocks, although the chain tensor here gives exponential rank rather than a linear count of independent cycle obstructions.

Compare the peer's [ordered shore H3 deletion construction](https://github.com/eliottcassidy2000/each-problem/commit/05e6dc82fb1581015c21eb52f5ca0b23fdcc93a6) and subsequent one-return strongification. The new target is whether a return seam can preserve the H9 rank 36 or the adjacent odd pair at H11,H13. A dominance-cut argument alone does not establish this.
