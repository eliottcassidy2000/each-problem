# Endpoint droughts with duplicated colors: exact weighted subset-chain law, including singular supported tapes

2026-12-30. Extend the [full-support biased endpoint theorem](https://github.com/eliottcassidy2000/each-problem/commit/d82037d7558fb5f6382cefa09c821bb22d618f38) to an explicitly non-full-support class. This distinguishes physical number of slots from the number of genuinely different required bit registers.

## Model and result

There are k named slots, r=k+1 equiprobable choices at each iid tape row (the extra slot is neutral). Partition the k slots into g nonempty color types of sizes w_i. A random row has a bit vector on g types; every slot of a given type has exactly that bit. Rows are iid, types within a row may be dependent. Assume each pattern with exactly one type active has positive probability. The all-zero pattern may be absent. For g=1 assume also positive probability of zero to obtain a nontrivial lower tail.

For a fixed tape L_S is the probability that the first occurrence of each slot in the unresolved set S sees bit 1. Write s_i=|S∩type_i|, I={i:s_i>0}. For each nonempty A⊆I define
    W_S(A)=Σ_{i∈A}s_i,
    p_A=P(all bits on A zero),
    α_A= log(p_A)/log(1−W_S(A)/r),
with α_A=+∞ if p_A=0. Set β=min α_A and let ℓ be the maximal length of a strictly nested chain of nonempty type subsets attaining β. Then
    P(L_S≤x)=Θ(x^β (1+log(1/x))^(ℓ−1)).
For g≥2 β is finite and positive: every singleton type has both outcomes positive by the assumed singleton patterns.

Proof: by symmetry of uniformly chosen slot labels within a type, L_S depends only on the vector s, pointwise on the tape. At a row with active types J the recursion is
    L_s = (1−Σs_i/r)L_s(fresh) + Σ_{i∈J∩I} (s_i/r)L_(s−e_i)(fresh).
The remaining unresolved slot probabilities are those of the fresh tape; choosing a zero unresolved slot invalidates the event. All labels of a given type give identical child values. On a first row that is nonzero on I, the terminal value R_s is at least (1/r)L_(s−e_i) for any active type i in I. The event that the row has only type i active globally has positive probability, and on that event R_s≤(a_s+s_i/r)L_(s−e_i)≤L_(s−e_i), since L_s≤L_(s−e_i) pointwise. Therefore the terminal lower tail is comparable to the largest of the child tails, without independence or literal one-active-slot colors. The preliminary all-zero-on-I run has independent geometric length, ratio a_s=1−Σs_i/r and success parameter p_I. If p_I=0 this run has zero length; no new smallest exponent is introduced.

Induct on the count of unresolved physical slots, exactly as in the full-support theorem: geometric multiplication takes the smaller of its drought exponent and the worst child exponent, and adds one logarithmic factor precisely on equality. This gives a minimization over the nonempty physical subsets of S and the longest nested chain attaining that minimum. For a fixed nonempty set of represented types A with p_A>0, the numerator log p_A is fixed, and the exponent strictly decreases as the number of represented slots rises. Hence NO proper subset of the slots of a retained type can minimize. Every minimizing physical subset is the union of all s_i slots for its represented types. The minimization and its nested-chain length are therefore exactly the weighted type versions stated above. This is the important collapse: a singular support need not behave as independent labels, but the reduction preserves multiplicities through the base a, not merely the type count.

For two independent complementary endpoints the same product-tail theorem applies if the complemented law also satisfies the singleton-type-row hypothesis (e.g. every type pattern has positive probability, or both singleton and co-singleton patterns occur). Unequal exponents select the smaller and its log power; equal exponents add the two log powers plus one. Correlated bits *within* rows cause no required independence of the child values.

## Sharp examples and two-sided construction

1. Fair all-duplicated tape, g=1 and w_1=k. Then α=ln2/ln(k+1), ℓ=1. Both endpoints have the same exponent, hence the Hamilton limit has lower-tail order
    x^(ln2/ln(k+1)) log(1/x).
For independent fair bits the exponent is instead k ln2/ln(k+1). This is an exact factor-k discrepancy at the same physical core size, not a change in the list of possible slot choices.

2. For arbitrary positive weights w_1,...,w_g summing to k, let M_j=Σ_{i≤j}w_i, M_0=0, and choose independent type bits with zero probabilities
    ρ_j=((r−M_j)/(r−M_(j−1)))^α
for any α>0. Every type-prefix A_j={1,...,j} has p_Aj=(1−M_j/r)^α. For an arbitrary ordered selected subset, each chosen ratio is 1−w_j/(r−M_(j−1)), which is at most 1−w_j/(r−earlier selected weight). Products telescope to at most 1−total selected weight/r, strictly unless the selected subset is a prefix. Thus β=α and ℓ=g exactly. The law realizes the maximum possible g−1 one-endpoint logarithmic power despite literal singular support whenever some weight exceeds 1.

3. An independent, complementary double-chain example already exists without duplication: let 1≤m≤floor(k/2), r=k+1, and 0<α≤1. Assign m zero probabilities ((r−j)/(r−j+1))^α for j=1..m, another m their complements, and any residual coordinates unbiased. Both endpoints then have the same unordered marginal probabilities. For each endpoint the m largest zero probabilities are the prescribed ones, and their products tie successively at sizes 1,...,m. All additional probabilities are ≤1/2, while the further target ratios ((r−j)/(r−j+1))^α are ≥1/2, strictly above the extra probabilities at the first additional step (also when α=1). Thus no larger subset ties. Each endpoint has β=α and ℓ=m, so the common Hamilton limit has tail Θ(x^α log^(2m−1)(1/x)). This achieves arbitrarily deep logarithmic powers on BOTH complementary endpoints, not only one.

## Archive roots

- [Marked adjacency wheel coupon clock](https://github.com/eliottcassidy2000/math/commit/04bbde21c37d6e10c38125c4feef5eeee085b0c5): keep physical coupon multiplicity while collapsing repeated observations.
- [Exact tiling polynomial](https://github.com/eliottcassidy2000/math/commit/7d0a1633a38f18ff8c3e1933cf94fc9ac472fcad): a physical arc label and a genuinely independent bit are different quantities; the present proof gives an exact tail effect of identifying bits.
- [First-termination current ledger](https://github.com/eliottcassidy2000/math/commit/6f078dca77fb7e012b245b808b124f9daf7b419e): the first useful row produces a fresh state, and weighted nested termination thresholds determine logarithmic depth.

Scope: fixed-core limiting distribution on correlated row tapes; the proof does not assume bitwise independence except for the explicit realizers. Arbitrary non-full-support laws without the single-type terminal rows require a further joint-child tail estimate; no universal finite-size extension or Chan–Pak integer coverage is asserted.
