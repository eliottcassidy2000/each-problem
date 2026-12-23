# S6002: factorial and residue-root tariffs for synchronized power-sum repair

Source [power-sum synchronized changes](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/chanpak_passive_pubsub_20261117/power_sum/PROOF.md) makes a physical receiver read (2^l−1)(P₂−H)+2H. Ordinal products of k same-d generators, d=P₂−H, can preserve the high topic exactly by matching first k−1 power sums of their H values; the fixed receiver gap is twice the difference of the products. We give a universal growing arithmetic tariff on this mechanism, including a sharper exact small-k consequence. It does not require the abstract ideal power-sum solutions all to be physically attainable.

## The universal tariff

Let x_1,...,x_k and y_1,...,y_k be integer multisets with equal power sums of orders1,...,k−1; let C=∏x_i−∏y_i. Then

    (k−1)! divides C;

and for every prime p<=k−1,

    v_p(C) >= ceil(k/p).

Therefore L_k divides C, where

    L_k = lcm((k−1)!, ∏_{p<=k−1} p^ceil(k/p)).

Take L_2=1. These are simultaneous necessary conditions, not a claim that the lcm is attained for every k.

Proof of factorial: Σ binom(x_i,k)−Σ binom(y_i,k) is an integer even for negative integer x_i,y_i. By equality of the lower power sums and monic leading term of k!binom(X,k), the difference equals Δp_k/k!. Newton's identity gives Δp_k=(-1)^(k−1)k C when all elementary symmetric polynomials through k−1 agree. Thus (k−1)! divides C.

For the extra local tariff, write f(X)=∏(X−x_i), g(X)=∏(X−y_i). They differ by the constant (−1)^k C. For p<=k−1 the factorial condition makes f≡g mod p. Unique factorization into linear factors over F_p gives exactly the same multiplicity of roots in each residue class, not merely equality of their counts mod p. Choose the most populated residue b, with at least ceil(k/p) roots in each multiset. Then both f(b),g(b) are multiples of p^ceil(k/p). Their difference is the same constant C. This proves the simultaneous extra divisibilities. QED.

More generally for *every* prime dividing C, the two residue histograms are exactly identical; and its valuation is at least their maximum bin occupancy. In particular a mismatched residue histogram at p proves the high-topic-matched product gap is a p-unit. This is an independent local diagnostic for candidate ideal power-sum pairs.

## Actual physical same-d bank

If a generator is a nonempty tournament with at least two vertices, P₂ is divisible by4, so all same-d H values satisfy H≡−d mod4. A nontrivial varying bank cannot include a singleton: d=1 would force H=1 by P₂>=2H, P₂=2, hence order1 only. Thus in the physical mechanism all H values share one odd residue h0 mod4. Write h_i=h0+4x_i. The equal moments of h translate to equal lower moments of x, and their product difference equals 4^k C because all lower symmetric polynomials cancel. Therefore every nonzero synchronized receiver gap is a multiple of

    2·4^k L_k.

If all generator orders are odd, the parity polynomial P₂≡−H mod3 implies d≡H mod3, so the common residue strengthens to mod12; the gap is then a multiple of 2·12^k L_k. The same conclusion with any larger common residue modulus follows by translation and rescaling. This explains why preserving exact lower topics makes very fine switches expensive even with arbitrarily large exterior height.

## Small cases

For k=2, abstract gap multiple32 at common mod4, sharp arithmetically by (0,2) versus(1,1). For k=3 the extra parity-root criterion upgrades factorial2 to L_3=4: the matching residue class of greatest occupancy contains at least two entries, so C divisible by4. The pattern (0,3,3) versus(1,1,4) has equal sum and squares and product difference4, so the abstract mod4 lower gap512 is sharp. The source's physical k3 template uses h=293,301,317,325, a scale8 rather than4, so its realized gap4096 is exactly 2·8³·4. This clarifies why the concrete 4096 is a property of its scale, not an arbitrary universal minimum. At k4 the extra local tariff gives L_4=lcm(6,4·3²)=36; it is a necessary condition only, not a claimed ideal size-four construction with difference36.

## Marked interpretation

The new local conservation of root multiplicities results from equality of the entire polynomial except its constant, not merely from matching pointwise moments in a field where factorials may vanish. It applies across all exterior heights l without observing them one by one. Three source roots: physical same-d 4287 bank H241/257/273; cubic d4803 bank H293/301/317/325; exact hidden-port pair H9,R11,S1/3 erased by fresh odd migration but exposed by growing its own subscriber. Cauchy KPS S15's three-sheet CRT correlation and Shannon S137's disjoint packing tariff similarly retain the correct named register. No prescribed absolute count or universal Chan–Pak proof follows.
