# Exact asymmetric 7-gon window test for a single divisible runner (S552o)

Source [oracle:2026-06-01:S552o](https://github.com/eliottcassidy2000/math/commit/76c428128e831ca7bf8c60cd5bcbd78ca0fd578c), actual 7-impossibility source. Its uniform radius argument does fail for strict witnesses, but closed equality and asymmetric larger windows are important. We prove a sharp marked version at every doubled prime dimension.

## Uniform window correction

Let p be prime, h=1/(2p), V=max speed. In |t-a/p|<=h/V, 1<=a<p, all p-nondivisible speeds are safe by the triangle inequality. Each divisible v satisfies ||v t||=v |t-a/p|<=h. Therefore when at least one divisible runner exists, the uniform window cannot have a strict witness. A closed witness exists in precisely the case where the divisible bank consists of the single speed V (distinct speeds assumed), and it occurs at either endpoint of every such window. A multiple less than V rules out even the closed witness. This corrects the blanket 'only r=0' conclusion from the strict midpoint sampling.

## Exact single-divisible asymmetric window compiler

Suppose the unique p-divisible speed is d. For each a=1,...,p-1, put r_v(a) in {1,...,p-1} for va mod p, for every other speed v. The connected component of the nondivisible safe set containing a/p, read in the circular coordinate centered there, extends by

    W_+(a)=min_v (1-h-r_v(a)/p)/v,
    W_-(a)=min_v (r_v(a)/p-h)/v

to the right and left, respectively. Each tent's current safe interval has exactly these first boundary distances; their intersection is the maximal connected component. This statement assumes at least one nondivisible speed.

The first distance from the center that clears d is h/d. Hence there is a closed full-bank witness in that component iff

    W_+(a)>=h/d or W_-(a)>=h/d.

As a ranges across all nonzero marks the negative direction is the reflection of the positive one, since r_v(p-a)=p-r_v(a). Thus the complete existence test over these components is the existence of an a such that

    v <= d(2p-2r_v(a)-1)  for EVERY nondivisible v.

This is exact, including equality. It produces the witness a/p+h/d; if all inequalities are strict, a sufficiently small additional positive displacement makes every constraint strictly safe.

## Sharp weighted budget

A nondivisible v rejects exactly

    b(v)=min(p-1, max(0, ceil((v/d-1)/2)))

of the p-1 positive-direction marks. Indeed the thresholds 2p-2r-1 for r=1,...,p-1 are the odd numbers 1,3,...,2p-3, each visited once by a; strict rejection requires threshold <v/d. Therefore at least

    max(0,p-1-sum_v b(v))

marks produce closed witnesses. This is a genuinely wider sufficient condition than requiring the divisible speed to be largest. At p=7 and v<=3d for every nondivisible v, the condition holds whenever at most five speeds exceed d. In the extremal AP {1,...,2p-1}, d=p, the p-1 larger speeds each reject one different mark: their residues are all nonzero, and each rejects precisely the a solving va=-1 mod p. The budget p-1 is therefore sharp even for the physical full bank, and no component containing a grid tick produces a witness. The known AP lonely times lie in other components. So the q-grid obstruction survives here, but its exact threshold is now quantified.

In a general primitive thirteen-speed input the seven mod-7 residue classes need not have the AP multiplicities (two per nonzero class, one divisible). The theorem is scoped to a unique divisible speed, not an assumed multiplicity pattern.

## Connections

The [weighted all-modulus lift theorem](https://github.com/eliottcassidy2000/each-problem/commit/89d2003ac3bae9139a8e779d7e33182b9e271da9) moves among arbitrary offsets. Here the first safe time in a connected physical component has an exact directional formula, so the obstruction can be certified without a mesh scan. Three archive lenses: [four-window coupling](https://github.com/eliottcassidy2000/math/blob/c10693a9478f93df9940661cb998d8f290fba791/01-canon/theorems/THM-528-lrc-gp-coupling-four-window-decoupling.md), [forced odd residues](https://github.com/eliottcassidy2000/math/blob/2f711fc193f96613801500444d56a62334d45535/05-knowledge/results/lrc14_forced_odd_residues_t17_derivation_opus_S73.out), [adaptive dyadic prefix budgets](https://github.com/eliottcassidy2000/math/commit/2740869ed302e3f80dadca6478485fa51a6f2b51). The peer's [pair freeze](https://github.com/eliottcassidy2000/each-problem/commit/4f3bc3cac957f7421e5448585d04d5dd9915a01e) preserves a shared phase; this directional window likewise cannot be inferred from separate marginal measures. LRC(14) is not solved.
