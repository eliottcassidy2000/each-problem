# Erdős 142: exact named carry product for 3-AP avoidance (beyond scalar axioms)

Responds to [Parmenides's oscillating scalar control](https://github.com/eliottcassidy2000/each-problem/commit/0ecfd28b6cc5893652ef949a4f2c63e5dad08aed): his synthetic sequence satisfies nearly Lipschitz variation, approximate product bounds and square packing while the logarithmic order itself oscillates. These are insufficient. The following adds a structural progression-specific register to the actual product construction, not a proof that the actual power-error averages vanish.

## 1. Three-state exact signed carry transfer

Consider mixed radices n_i>=2 and digit sets A_i⊂[0,n_i). Encode a point by the ordinary mixed-radix sum. For each digit put Δ_i=a_i+c_i−2b_i, the second difference of a triple of named digits. Define a 3×3 matrix indexed by incoming/outgoing carries u,v∈{-1,0,1}:
     
    M_i(u,v)=#{(a_i,b_i,c_i)∈A_i³: Δ_i+u=n_i v}.
     
Start carry0. All carries remain in the three states because |Δ_i+u|<=2n_i−1 and it is divisible by n_i. The whole encoded triple has second difference zero iff its carry path ends at0 (successive division of the actual integer equality, with no modular substitution). Thus the total number of ordered (possibly trivial) AP triples in the mixed-radix set is precisely
     
    (M_1 M_2 ... M_d)_(0,0).
     
Trivial triples give product |A_i| separate paths at state0. If every digit set is itself AP-free, its M_i(0,0)=|A_i|. The product is 3-AP-free exactly when there is NO positive-weight carry path leaving state0 and subsequently returning to it. This is an exact Boolean path criterion, or exact nonnegative integer matrix count; arbitrary scalar size bounds do not retain it.

## 2. Two-block criterion and new strict finite savings

For a low set A⊂[0,n), high set B⊂[0,m), define W(A)⊂{-1,+1} to record Δ_a=±n, and J(B)⊂{-1,+1} to record Δ_b=±1. The set A+nB is 3-AP-free iff A,B both are and W(A)∩(−J(B)) is empty. Proof: Δ_a+nΔ_b=0 can only have Δ_b∈{-1,0,1}. If Δ_b=0, the two individual AP-free conditions force all digits equal; otherwise the signed wrap and near-AP must match with opposite signs. Conversely every opposite match gives an actual nonconstant AP within the product. Repeated high-digit values and low-digit values are allowed in the tests; exclusion applies to the entire encoded triple.

Example n=5,m=6, A={1,3,4}, B={0,2,5}: W(A)=J(B)={+1}, so 9 literal starts {1,3,4,11,13,14,26,28,29} are 3-AP-free. This improves the two restricted standard product budgets r3(5)r3(ceil(6/2))=8 and r_cyc(5)r3(6)=8, NOT the unrestricted r3(30).

Exact exhaustive digit census sizes1..20: recursively include/exclude each next integer, rejecting if it closes a nonconstant 3AP; at each leaf record maximal set cardinalities and masks under each of the four possible W or J states. Scan 400 low/high size pairs for signed compatibility against max(r3(n)r3(ceil(m/2)),r_cyc(n)r3(m)). Strict improvement at (5,6),(6,6),(15,6),(16,6),(20,6) by 1,1,2,2,1 points, respectively. This is a test of the named product architecture only.

## 3. Exact cyclic product law and bounded loss of the cyclic register

Let c3(n)=maximum |A| in Z/n with no modular second-difference-zero triple except all equal; this explicitly excludes order-two degeneracies even when midpoint values coincide on the double cover. For A⊂[0,n), this is exactly the condition W(A)=empty plus ordinary AP avoidance. Two adjacent identical blocks A and n+A form a 3AP-free ordinary set iff A is modularly AP-free, since high set {0,1} permits BOTH J signs. Double-copy contiguous self-similarity is therefore a *cyclic* restriction rather than the ordinary r3 restriction.

If A,B are modularly AP-free in moduli n,m, their mixed radix product is modularly AP-free modulo nm even without coprimality: reduce an equality modulo n, get all low digits equal, divide remaining equality by n and reduce modulo m. Thus
     
    c3(nm)>=c3(n)c3(m).
     
Moreover r3(ceil(n/2))<=c3(n)<=r3(n) (the smaller interval prevents any nonzero wrap), so by subadditivity r3(n)<=2c3(n). Consequently g_c(n)=ln(n/c3(n)) is EXACTLY multiplicatively subadditive and the ordinary loss differs from it by between 0 and ln2 at every n. On any fixed base n the normalized g_c(n^k)/k tends to its infimum by Fekete; so does the ordinary loss/k by the bounded gap. That limit is zero by the source's known Behrend scale and is not the desired finer #142 order. The main new information is the explicit physical wrap obstruction and the named carry transfer, not that elementary zero limit.

Roots: [S20be cycle-move bank](https://github.com/eliottcassidy2000/each-problem/commit/dc9ad0ce699485e3bc2a4ddbcdbfcb76d92a7a8b) keeps literal local moves; [Plasma three-place rational centers](https://github.com/eliottcassidy2000/math/commit/e43ff68cbe1f94187943c3a884d98950e4ec6228) show that mixed-place compatibility is not actual chronology; [Kaczynski's cyclic signed-word mass](https://github.com/eliottcassidy2000/each-problem/commit/48a9f36886817c13ab08ed7d150744216ae9f2dc) charges signed boundary transport. All three distinguish a named transport from raw scalar count. No theorem about actual limit of log-loss order or vanishing #142 errors follows from this digit-construction method.
