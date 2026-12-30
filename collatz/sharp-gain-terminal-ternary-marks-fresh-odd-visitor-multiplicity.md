# Sharp gain witnesses with any terminal ternary mark, and many fresh odd visitors

Extends the [sharp quadratic inverse-gain tail](https://github.com/eliottcassidy2000/proven-conjectures/commit/5a499fecd0cd26936d8f0b6843ecf57239b1973d) and [Euler's fresh first merger on odd multiples of three](https://github.com/eliottcassidy2000/each-problem/commit/80aa031fb2d55aebf33b1ab886a3692c35c2e3e5). It removes a potential obstacle: the good word can be required to land its smaller source in **any prescribed terminal ternary shell** with exactly the corresponding Haar tariff. Then one witnessed unit source can be expanded into polynomially many distinct odd fresh visitors.

## 1. Terminal marks preserve the sharp cross-clock order
Fix any b≥0 and any nonempty S⊂Z/3^b. For the good diffusive bank W_k in the sharp-tail theorem, impose on each word that its terminal inverse endpoint lies in S mod3^b. On its legal ball y=y0+3^k z, that endpoint is x=x0+2^A z. Multiplication by 2^A is a ternary unit, so this restricts the root to exactly |S| disjoint lifts mod3^(k+b), of total mass |S|3^(-b) times the original. Put p_S=|S|/3^b.

The sharp proof's first moment is multiplied by p_S. At the same k its original fixed-cost multiplicity bound is still valid for the filtered events. For k<ℓ, after fixing a shorter word's *unmarked* cylinder, count possible long words using the identical suffix carry bound and prefix composition charge. For each overlapping long word its **marked** root-cylinder union has measure p_S·3^-ℓ, no more than this even after intersection with the shorter marked set. Hence the original overlap estimate
    E X_k X_ℓ ≤ C η^(ℓ−k) E X_k
still holds for the marked counts: the shorter word's marked first moment is p_S·3^-k, so the factors cancel. Constants are independent of b and S. The second-moment conclusion is therefore
    π{v: some legal word of gain∈[2t,4t) has endpoint in S mod3^b}
        ≥ c p_S t^-2.
All words may be taken from the same compact-carry diffusive bank with odd depth ≤ln t/δ+O(sqrt(log(2t))), δ=ln3−(4/3)ln2. This is a lower bound for a named finite witness bank, not assumed independence between maximum gain and endpoint class. It is uniform in t,b,S and requires no all-time transfer.

Physical targets can be counted exactly on modulus 3^(K+b); with arbitrary additional dyadic cuts, the common period is 2^r3^(K+b) and the relative counting bound requires that period to be o(X).

## 2. Fresh polynomial multiplicity for novel odd multiples of three
Let x=6m+3. It is novel under either clock, since its only earlier inverse branches are doublings (a multiple of three cannot be the image of an odd shortcut or ordinary step). Let y=T(x). In the shortcut inverse sequence EEOEO from y take the side entry
    z=(16x+3)/3=32m+17
rather than the direct odd inverse y→x. Its first incoming edge is different; as m varies z runs bijectively through every fixed ternary modulus. This is Euler's named side-entry receipt.

Apply Section1 to the root z with threshold 8t, t≥2, and S={1,2} mod3. Its good words have gains between 16t and32t and end at a unit odd positive source x' (odd because the reverse word ends with an odd inverse). Then
    x'≤ z/(16t)<x/t
for x≥3, since z=(16x+3)/3<16x. The exact root congruence gives the real path x'→z→y. This cannot have passed through x, because x is novel and x'<x. Hence the first smaller-orbit meeting of x occurs at shortcut time1.

Now expand the inverse tree of this **unit odd source** x'. At every odd unit u, examine the three possible exponents a0,a0+2,a0+4 where a0∈{1,2} is chosen by parity to make (2^a u−1)/3 integral. The three resulting residues mod3 run through 0,1,2, because increasing a by2 sends w to 4w+1≡w+1. Retain the two unit choices, both with a≤6. They are distinct positive odd integers, each <(64/3)u. At a fixed odd inverse depth L the 2^L resulting starts are distinct: the forward accelerated odd map is deterministic, so a common odd source cannot carry two different valuation words of the same number of odd steps to the target x'. This remains true even in a component with a cycle.

Choose L=floor(log_{64/3} t), including L=0 when t is small. Every retained source is <(64/3)^L x'<x and visits y via x'. Thus y admits at least
    2^L ≥ (1/2) t^σ, σ=ln2/ln(64/3)=0.2264…
distinct positive odd smaller sources, none passing through x. Their paths have O(log(2t)) odd steps through y. Unlike simply using doublings of a single visitor, this counts actual odd ancestors of the marked first meeting. 
For t≤X^(γ0−η), γ0=δ/ln3 and any fixed η>0, complete-period CRT on m (terminal b=1, fixed modulus 2 and3 at x) gives ≥c_η X/t² such roots x in [X,2X] uniformly. Thus a definite physical novel population supports polynomially many smaller odd visitors at its first successor, at the full previous shell-gain range.

This is not a theorem that every initially novel unit has a fresh side entry, nor that a first meeting occurs for every positive integer. The positive-density first-merger bank is now quantitatively rich in distinct incoming labels, rather than merely an existence receipt. 
