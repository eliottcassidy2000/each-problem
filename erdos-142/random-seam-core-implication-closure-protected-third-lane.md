# Safe implication closures improve the protected third-lane certificate

Under the three-lane colored local-limit assumptions, use the notation and the two-lane complete-warning regime of [the fixed-color pair certificate](https://github.com/eliottcassidy2000/each-problem/commit/8f5170e5e156391a18e39361317a714ac4687b94): u=c(y−a), core density k, outside contribution B, f=1/2, and p=G₁(1−fp). Let I₂ and b₃ be its conditional two-lane retained density and third-lane blockage probability. We improve the resulting lower bound at c=3 from .51825726 to **.52332227…**, at c=4 from .44475757 to **.45407079…**, and at c=5 from .40127058 to **.40908114…**. The previously proved upper bound is unaffected. This is a certificate in the random-seam model, not an exact core optimum or either signed mean.

## Deterministic closure

Start by retaining all Z vertices (all-B vertices) and the lane-1 endpoint of every mutual-A pair in lanes 1–2. The opposite choices are called flips. An edge from the lane-1 end of pair P to the lane-2 end of pair Q (in the undirected collision graph) imposes the implication Q flipped ⇒ P flipped. These are the only constraints on flipping pairs, since Z never touches a pair endpoint. Thus feasible flips are closed under their predecessor implications.

Call a lane-3 vertex protected if it touches a fixed Z. A mutual pair is eligible to flip only if every lane-3 neighbor of its prospective lane-2 endpoint is protected. Starting with no flips, repeatedly insert an eligible pair whose implied predecessors have already been inserted. Each finite stage preserves independence, keeps the two-lane total unchanged, and cannot introduce a blocker for any unprotected third-lane vertex. It may remove its existing blockers. We count this least closure; no whole directed-SCC optimization is assumed.

## Cavity recursion

Put E=exp(−u), D=1−E, and abbreviate
    r=[1−exp(−ufp)(1+ufp)]/D,
    η=uf exp(−ufp)/D,
    w=1−G₁(1−p).

Let V be the cavity probability that a lane-2 endpoint sends A to its designated lane-1 partner and becomes flippable by the safe closure. Start V₀=0 and iterate

    V_(n+1)=[exp(−u(1−f(r+η V_n)−(1−f)w))−E]/D.

For the child of a prospective lane-2 flip, there are two classes:

* A lane-1 child in the induced graph must send B. The prospective endpoint sends B to that child (it receives A from its own partner). With at least two other incoming As the child is not a paired endpoint and gives no constraint. The probability is r. With exactly one other incoming A the child is paired, and its corresponding lane-2 endpoint must already be flippable. The probability is η V_n, from Poisson marking exactly one A with the safe label and no other As.
* A lane-3 child must be protected by a Z other than the prospective endpoint (which is itself paired, not Z). All its excess children are in the selected two lanes and each independently lies in Z with probability p. Thus the conditional protection probability is w.

Every excess child must be in one of these two allowed categories, independently on the tree. The excess count is Poisson(u) conditioned on ≥1; removing the zero term gives the recursion. V increases to its least fixed point, which is all the formula needs.

## Reading the third lane

For a lane-3 root, any adjacent Z is permanently blocking. If the root has no adjacent Z, it is unprotected; therefore no new lane-2 endpoint touching it can be selected. A lane-1 paired neighbor that flips is an old blocker removed; the probability per generic neighbor is δ=η V/2. The factor 1/2 is the color choice; the lane-1 neighbor has exactly one H-child supplying A and tagged safe, with other H children all B. Its partner's safe closure runs away from the root in the tree. In particular it does not inspect the root's protection status via another branch. Each branch can be independently tested for either Z or an old paired blocker that has not flipped. Therefore the third-lane acceptance probability is G₀(1−b₃+δ).

The new bound is

    liminf α/R ≥ B + (k/3)[2 I₂ + G₀(1−b₃+η V/2)].

Finite-round certificates transfer just as in the [ordered-lane and matching proof](https://github.com/eliottcassidy2000/each-problem/commit/def8c752b8148474dd1fde0b4a4199b5bc64f0ec): first fix the number of closure waves, approximate the outer and induced warning labels at finite radii, discard local conflicts, and then take the convergent iterated limits. This does not assume convergence of the entire finite terminal core.

At c=3, V≈.32827048 and δ≈.10553227. The calculation exploits permanent third-lane blockers, rather than requiring the flipped endpoint to have zero third-lane degree. A larger closure using jointly protected third-lane sets may yield a stronger certificate.
