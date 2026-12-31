# From shifted gap laws to a uniform exponent: expanding ancestors and the alternating Grundy fiber

**Research proof for independent review, 31 Dec 2026.** We use results and proof mechanisms from [Plasma's prescribed-histories chapter](https://github.com/plasma-ai/collatz/blob/356812b5f350b4c518d42897b2b8d17495ff7754/paper/parts/p04_backward_tree/prescribed_histories.tex), including its rational finite-place Subspace Theorem input. The new work is extending the fixed-composition smoothing step to two variable-length alphabets, then using a positive density at the critical tilt to lower-bound the worst root. This is not an effective error estimate or a formal verification. In particular the claimed exponents are not asymptotic constants.

## Conclusions

1. In the [expanding-only tree](https://github.com/eliottcassidy2000/each-problem/commit/c519dd181aa251b83e31a59ae5685497180a7bbe) from any odd positive 3-unit u≥5 keep exactly the integral 3-unit children (2^k u−1)/3 with k≥2. As R→∞ the number of distinct descendants ≤Ru including the root is
   **R^(s₀+o(1)) uniformly in u**, where (3/4)^s₀ = 3(1−2^(−s₀)), s₀=0.4926579801… . In particular the min-over-lifts and max-over-lifts pressure thresholds both converge to s₀. This goes beyond [the explicit 0.490 lower comparison](https://github.com/eliottcassidy2000/each-problem/commit/89adb3f1bcd7acbb4564172c75b48e7e82d53f2a), which does not require the imported asymptotic estimates.
2. Among ordinary Collatz paths of p steps ending for the first time at 1, the number whose reversed Grundy labels have zeros exactly at the even positions, starting at 0, is **(4/3)^(p/2+o(p))**. This also gives the maximum zero-indicator fiber exponent by the [all-mask upper bound](https://github.com/eliottcassidy2000/each-problem/commit/46d456c5dfac7663d05d5be5c99cf333804001dd). It concerns a fixed physical root, not merely the [Haar average and stationary law](https://github.com/eliottcassidy2000/each-problem/commit/f71e273f389eedab624bb1293a68dd4a34463bef).

No assertion here implies convergence from arbitrary forward starts. All information quantities below use bits. Set θ=log₂3.

## 1. The two sources and their offsets

Let g=c+aH where Pr(H=h)=p(1−p)^h, h≥0. We use:

| case | (c,a) | p | state space U |
| --- | --- | --- | --- |
| expanding | (2,1) | 1−2^(−s₀) | both unit trits |
| alternating | (1,2) | 1/4 | 2 mod 3 |

Write π for the law of g, m for normalized Haar on U. In both cases the gap entropy H₂(p)/p exceeds θ, and its mean d₀=c+a(1−p)/p exceeds θ. These strict inequalities follow already from 1/4≤p≤1/3 (substitute .49 and .50 to bracket s₀). For independent gaps g_i put s_i=Σ_{b≤i}g_b and

    Y_j = Σ_{i≤j} 3^(i−1) 2^(−s_i),   Y=lim Y_j in ℤ₃.

The law ν of Y is supported on U. We first prove that ν and m have the same null sets. Merely knowing the full entropy rate at depth j would not give this.

## 2. Binary smoothing with renewal tokens

Condition on j gaps and fixed s_j=s with s/j→d₀. Then the list of h_i=(g_i−c)/a is a uniform weak composition of (s−cj)/a. Put P=2^s Y_j. In increasing binary positions its formal word has tokens

    A = 1 followed by c−1 zeros,     B = a zeros.

It starts with A and contains j A's and (s−cj)/a B's in uniformly random order subject to this initial token. Indeed take the gap list in reverse order and write AB^(h_i) for each gap. If the 1 positions are i₁<…<i_j, then P=Σ 2^(i_r)3^(j−r). The raw-bit density of ones is v=1/d₀ and the entropy per raw bit is α=H₂(p)/(pc+(1−p)a)>θv.

Here is the replacement for [Plasma's binary smoothing lemma](https://github.com/plasma-ai/collatz/blob/356812b5f350b4c518d42897b2b8d17495ff7754/paper/parts/p04_backward_tree/prescribed_histories.tex#L3691-L3815). For a block of d raw bits formed by a fixed number of each token with A proportion tending to p, uniform order, first token free or fixed to A, and any independent residue D mod 2^d,

    H([D±P] mod 2^d) ≥ α d + (1−α)H(D) − o(d).                         (1)

The error is uniform over the law of D. We give the details because silently treating the raw bits as exchangeable here would be false.

Scale by ±3^(−j), absorbing this permutation in D. In the low b bits of a fresh iid token tape let V=Σ2^(i_r)3^(−r) mod 2^b. We also allow one initial pending zero completing a length-two token. For a random residue X write I_X(i) for the negative log probability of its realized low i bits. The low bits of V determine and are determined by the low word bits, since the first different letter changes its own bit by a unit. The first bit of each token determines its type. Thus I_V(i) is the sum of the information costs of all tokens started by that cut. Subtract α times token length from each cost. The iid differences are centered with bounded variance, and at most one pending letter is overcounted or initially prescribed. The L² maximal inequality on the first b tokens gives

    E max_{i≤b} |I_V(i)−αi| = O(√b+1).

For independent V,U' and a multiplier C uniform on any coset of the powers of 3^a modulo 2^b, we obtain

    H(V+C U' mod 2^b | C) ≥ αb + (1−α)H(U') − O(√b+log(b+2)).          (2)

Indeed the projection of C at k bits has at least 2^k/8 values, by successive squaring of 3 or 9. Compare a sampled pair with an independent copy using the same C. At valuation i<b of the U' difference a collision requires equal low i bits in both variables and fixes C modulo 2^(b−i). Including i=b, the mass of the sampled sum averaged over C is at most 8 Σ_{i=0}^b 2^(−b+i−I_V(i)−I_{U'}(i)). Jensen and the displayed maximal bound yield (2): use b−i+αi+I_{U'}(i)≥αb+(1−α)(b−i+I_{U'}(i)) and E max_i[I_{U'}(b)−I_{U'}(i)−(b−i)]≤O(log(b+2)), by counting conditional continuations and a union bound. No law of U' was fixed in this argument.

Now group the low bits of the actual sum in blocks of b, with b fixed first. At a bulk cut t∈[δd,(1−δ)d] give the raw word prefix and the low t bits of D. They determine the previous sum and the carry. Multiplying the next block by 3^J, J the number of A starts in the prefix, leaves, up to translation, the next word contribution V_t plus 3^J times the next D-block U'. Two points justify (2) on averaging:

* Given the prefix, the next b raw bits approach iid tokens with the indicated pending flag, in mean total variation. For a random ordering of fixed token counts the cumulative counts at all token cuts differ from their proportional values by o(d) with probability tending to one (hypergeometric variance on a fixed mesh followed by mesh refinement). Hence also at raw cuts, since lengths are 1 or 2. The remaining token fraction tends to p in the bulk and sampling b tokens without replacement costs o(1).
* Conditional on the pending flag, the exponent J is asymptotically uniform modulo any fixed period on its allowed coset of step a, in probability mass averaged over flags. To see this let ε=0 at a token boundary, ε=1 inside a double token. If I B tokens have started, then cJ+aI=t+ε. With ε fixed the counts vary by (a,−c). The number of words realizing each choice is a product of two binomials: freely permute the started tokens after removing the prescribed first token if present and the unfinished last one if ε=1, then freely permute the remaining tokens. In the typical bulk both pools have proportions p+o(1),1−p+o(1). The ratio at the next count pair is 1+o(1): the first binomial contributes p^(−a)(1−p)^c and the second the reciprocal, by fixed factorial shifts. Atypical counts have o(1) mass. Thus the joint masses for each flag have total variation o(1) under a step-a translation, giving the asserted coset uniformity. Importantly a=2 can restrict the multiplier to powers of nine times a fixed unit, not all powers of three.

At fixed previous D bits the law of U' is independent of the prefix. First replace V_t by the fresh tape for its flag and then average its multiplier as just proved. The cost in conditional entropy is o(1) for fixed b,δ by continuity on a finite alphabet. Sum (2) over interior cuts via the chain rule, paying at most 2δd+2b omitted bits, and take d→∞, b→∞, δ↓0. This proves (1).

## 3. Entropy beyond the number of gaps

We spell out the application of [Plasma's extended-precision replacement and separation argument](https://github.com/plasma-ai/collatz/blob/356812b5f350b4c518d42897b2b8d17495ff7754/paper/parts/p04_backward_tree/prescribed_histories.tex#L3816-L3995). For any fixed R>1 sufficiently near 1 with θRv<α, we claim

    H(Y_j mod 3^h | s_j=s) = θh − o(s),     h=⌊Rj⌋, s/j→d₀.              (3)

Partition into K nearly equal blocks **by token count** and give their A counts. At fixed K, with probability tending to one their raw lengths are s/K+o(s) and the proportions tend to p. They are now independent uniform blocks of the type of (1). For a block of length d the raw prefix counts are vt+o(d) uniformly in t with high probability. Its local numerator P_d is ≤2^(d+o(d)) there since θv<1; always it has O(d) bits. Consequently H(⌊P_d/2^d⌋)=o(d).

Take one block contribution T+C P_d, with T independent. Introduce independent uniform d-bit U₀ and write G=[T+C U₀] mod 3^h, D=[U₀−P_d] mod 2^d. Given D and the original residue, the numerator quotient above and a wrap bit suffice to compute G. Thus the original entropy is ≥H(G|D)−o(d). Apply (1) conditionally on G to U₀−P_d, since P_d is independent of (G,U₀). Using H(D)=H(U₀)=d gives

    H(G|D) ≥ αH(G)+(1−α)H(G|U₀)−o(d).

Here H(G|U₀)=H([T] mod 3^h). Decrease α to any q with 0<q<θRv. Iterating gives a lower bound up to o_K(s) by the mean entropy, conditional on marks and counts, of the sum in which each block is independently replaced with probability q by a uniform d-bit integer and otherwise by zero.

For clarity, the finite-place step still applies with these token cuts. Put ω=1−θv, A=θ(R−1)v∈(0,ω). At cuts l_i,r_i of block i, the number n_i of ones up to r_i is vr_i+o(s). The new sum has terms 2^(l_i)3^(j−n_i)U_i. For small fixed η, apart from O(1/(Kη²)) of the marks, the total length of zeroed blocks completed by t is ≥(1−q)t−2ηs simultaneously for every t. This follows from the maximal inequality on the centered Bernoulli marks with the fixed block lengths, taking K large.

If two lists give the same residue, the difference divided by 3^h is a nonzero integer D₀: the first differing summand has strictly least two-adic valuation. Put b=(log₂|D₀|)/s, so 0≤b≤ω−A+o(1). Take maximal runs [x,y] of agreeing blocks starting at x≤(b+A−η)s/ω, including the initial possibly empty run at zero. Subtract the summands through x from D₀ and call the result Z_x. It is nonzero because |Z_x−D₀|≤2^(ωx−As+o(s))=o(|D₀|). Its three-adic absolute value is at most 3^(h−j+n(x)), where n(x) counts the ones through x. The next differing block exists and puts its two-adic valuation in [y,r_next). These valuations are pairwise separated by ≥s/K−o(s): a subsequent retained run begins at or after r_next and has at least a full block of agreement.

Pass to a subsequence of fixed run indices. Apply the rational finite-place Subspace Theorem as in the cited proof: coordinate forms at 2 and 3, and at infinity D₀ and the differences Z_x−D₀ for x>0. Clear denominators by 3^h, which does not change the product across these places, with integral vector of height ≤2^O(s). No fixed nonzero linear relation can recur by the separated two-adic valuations. Hence the product is ≥2^(−o(s)); in dimension one this is the product formula. In log₂ the initial contribution is ≤bs−y, and each other contribution is ≤ωx−As−y+θ(h−j+n(x))+o(s)=x−y+o(s). The total length of the runs is therefore ≤bs+o(s). But they contain all the zeroed blocks completed by (b+A−η)s/ω. The resulting lower proportion (1−q)(b+A−η)/ω−2η exceeds b for small η: at η=0 the differences at b=0 and ω−A are (1−q)A/ω and θv+A−q, both positive. Contradiction.

The marked lists are thus recoverable on the good event. Their entropy before reduction averages qs, with loss at most s times the bad probability. Send s→∞, K→∞, q↑θRv to prove (3). The only sizes needed of the K raw blocks are s/K+o(s), not exact equality.

## 4. A positive critical density

For m gaps let I_l(m) be the expected squared modulus of the first Fourier coefficient on ℤ/3 of digit l of Y_m conditional on its lower l−1 trits and the duration s_m. The argument of [the digit contraction](https://github.com/plasma-ai/collatz/blob/356812b5f350b4c518d42897b2b8d17495ff7754/paper/parts/p04_backward_tree/prescribed_histories.tex#L4160-L4252) needs only iid gaps and (3). Indeed conditioning on both subdurations and both lower residues in the split Y_m=Y_r+3^r 2^(−s_r)Y'_{m−r} determines the carry and gives independent digits up to affine permutations. Convexity on forgetting gives

    I_l(m) ≤ I_l(r) I_(l−r)(m−r)   for 0<r<min(l,m).

In particular F_n=I_n(n) is nonincreasing. By concentration of s_m and (3), Σ_{l≤Rm} I_l(m)=o(m), since chain-rule entropy deficits bound the squared biases by Pinsker. Choose m=⌊n/R⌋ and l between m+(n−m)/2 and Rm with I_l(m)=o(1). Then F_n≤F_l≤o(1) F_(l−m), with l−m≥bn for a fixed b>0. Induction gives F_n=O_D(n^(−D)) for every D.

Spreading ν uniformly in depth-n cylinders gives densities relative to Haar on ℤ₃. Their consecutive L¹ differences are O(√F_n) by Fourier inversion on one trit and forgetting duration. Here the first n trits depend only on the first n gaps. Summability gives absolute continuity. If E is the positivity set of the resulting density then, modulo null sets,

    E = union over g in support of π of 2^(−g)(1+3E).

Consequently E/2^a⊆E and equality holds in measure. Multiplication by 2^a permutes each finite projection of U in a single cycle: 2 generates the units for a=1, and 4 the subgroup 1 mod 3 for a=2. Invariance forces equal relative density in every cylinder, thus full measure in U by differentiation. Write f=dν/dm, so 0<f<∞ almost everywhere.

## 5. A bounded block good on average

For y∈U write T_g(y)=(2^g y−1)/3. Set

    Lφ(y)=Σ_g 3π(g) 1[T_g(y)∈U] φ(T_g(y)).

Each inverse branch maps U to a subcylinder of relative measure 1/3. Thus L preserves m-integrals and Lf=f. The function L^n1 need not converge pointwise to one. Nevertheless for each ε>0, L^n1≥2^(−εn) except on a set of m-mass o(1): split f at 2^(εn/2). The high part sent through L^n has L¹ norm o(1), the low part is ≤2^(εn/2)L^n1, and f is positive almost everywhere.

Restrict every gap to g≤n, writing Z_n for that n-step sum. The omitted terms have m-integral at most n Pr(g>n), exponentially small, by branch integration. Thus for every sufficiently small fixed ε the same lower bound, with an immaterial factor 1/2, holds in probability. At each state there is always a legal gap in a bounded set: for expanding use 2,…,7 and for alternating use 1,3,5 (one sends a given 2 mod 3 site back to 2 mod 3). Hence Z_n≥2^(−Cn) everywhere for large n. Jensen and the good set now give

    ∫ log₂ Z_n dm = o(n).                                               (4)

This is the needed mean **log**, not the log of the Haar mean. It holds also on either separately specified low trit in the expanding case, by the same lower argument and the bounded conditional mean of Z_n.

## 6. From (4) to every target

We use [Plasma's worst-target proposition and one-step corollary](https://github.com/plasma-ai/collatz/blob/356812b5f350b4c518d42897b2b8d17495ff7754/paper/parts/p04_backward_tree/prescribed_histories.tex#L1029-L1305). Freeze a large n and use one rule of n gaps, all ≤n, with legal states in U. Give a word the score log₂ of its product of 3π(g) and take entropy coefficient one. The optimal score plus entropy on paths is exactly log₂ of the partition sum by the finite Gibbs identity. The rule reads only the starting class modulo 3^(n+1), since every gap uses one additional trit. In the expanding case both terminal trits are reachable (at the last gap use 2,…,7). Equation (4) gives a lower mean per rule of −εn for n fixed sufficiently large. The one-step corollary gives a uniform lower bound −εnN−o_n(N) after N repetitions, even if the current target depends on the entire prefix.

The alternating case uses the **single low trit variant**, not the literal two-trit hypothesis of the source. Here is the verification of this change. Each rule has two distinct choices: at the last gap the eligible exponent among 1,3,5 and its translate by six both work, for n≥11. All choices end at the same required trit. The source proof uses reachability of both trits to get a positive entropy option, and to choose the better initial trit on uniform input. The former is provided by these two choices; the latter is unnecessary. We detail the argument to avoid assuming an unavailable state transition.

* For a fixed finite rule with fixed gap count n and bounded duration, let L_N(y,a) denote optimal expected score plus a times path entropy, and G(a) the limiting minimum divided by N. It exists by superadditivity, is continuous by bounded path entropy per rule, and is ≥a−F where F bounds absolute scores per rule. Assume the limiting upper mean per rule exceeds G at some a₀≥0. One can choose a≥a₀, with the mean gap still positive, and β>0 so that G(a+h)≥G(a)+βh for small h>0: choose a₁ with G(a₀)<G(a₁) below the old upper mean and minimize G(t)−βt on [a₀,a₁] for β less than its secant slope.
* At this a, if B denotes the free digits (n trits per rule) of a random target, some ε,C>0 give
  E L_b ≥ (G+2ε)b−C(1+bnθ−H(B))
  for every b. Indeed choose a fixed block length with mean above G+3ε per rule under uniform input. Compactness gives the deficit bound for this block. Optimize successive such blocks with fresh randomness, revealing only needed digits. Previously consumed digits and choices act on remaining digits by affine permutations after the fixed low trit. Thus the chain rule sums the entropy deficits, and the short remainder costs a constant.
* Let d be the supremal asymptotic input entropy per rule among near-minimizers (the limit as u↓0 of the limsup over N of maximal H(Y)/N when E L_N≤(G+u)N). Choose near-minimizing laws with H(Y)=dN+o(N). Take j=⌊α₀N⌋ small enough that every j-rule prefix has duration <Q=N−j. Write Y=B₀+3^(nj+1)B in least residue coordinates. Optimizing the prefix and bounding the continuation below by its minimum gives E L_j(B₀)=Gj+o(N), so H(B|B₀)≥dQ−o(N). Choose an optimal prefix Π at a+h using just B₀, h↓0 sufficiently slowly. Comparing at a gives H(Π|B₀)≥βj/2; its value at a is still ≥Gj−o(N). The current site Y' then satisfies E L_Q(Y')≤GQ+o(N), so H(Y')≤dQ+o(N).
* Give D=(B₀,l), l the total prefix duration. With M the prefix numerator 2^lY_(nj) formed from the gaps, write Z=(2^l B₀−M)/3^(nj), z=2 the fixed low trit. Then Y'=z+3[A+W] modulo 3^(nQ+1), where A=[2^l B] and W=[(Z−z)/3] are taken modulo 3^(nQ). They are independent given D. We have H(A|D)=H(B|B₀), and H(W|D)≥βj/2−O(log N): given D,W the numerator is determined modulo 3^(nN+1), hence literally since 0<M<3^l (by induction on positive gaps), and successive two-adic valuations recover the word. Thus the conditional entropy gain from adding W is o(Q).
* Apply [addition in consecutive blocks](https://github.com/plasma-ai/collatz/blob/356812b5f350b4c518d42897b2b8d17495ff7754/paper/parts/p04_backward_tree/prescribed_histories.tex#L333-L420) to the Q digits each made of n trits. To check its deficit condition, continue Y' in b-rule blocks. At fixed D, the deficiency of a block of A conditional on its own past is the deficiency of the next target block when the past and W are given: the known carry and previous histories induce permutations, and W is independent of A. The controller chooses using the current site, not D or W. If the deficit is <ξb for ξ sufficiently small, the mean estimate gives expected gain ≥εb above the block minimum for large fixed b. All other blocks attain at least the minimum. Since E L_Q(Y')≤GQ+o(Q), the average fraction of such low-deficit blocks is ≤(G−min L_b/b)/ε+o(1), tending to zero as b grows. The addition lemma gives H(W|D)=o(Q), a contradiction.
* Thus the minimum rate equals the limiting mean rate. On uniform trits the latter is ≥the one-rule mean, by optimizing one rule at a time and leaving unread trits uniform. This proves exactly the variant needed at a=1.

All N→∞ limits here follow the choice of one fixed finite rule. In either case we have proved that for any ε>0 there is a finite cutoff K and arbitrarily large r with

    inf_{y∈U} Σ_{legal words of r gaps ≤K} Π 3π(g_i) ≥ 2^(−εr).         (5)

Use a smaller intermediate error in (4) to absorb the o_n(N). No quantitative bound on the cutoff follows.

## 7. Converting the two pressures

**Expanding.** Here 3π(k)=(3/2^k)^s₀. For any fixed 0<s<s₀ change to exponent s. Each factor increases by at least (4/3)^(s₀−s). Taking ε smaller than its binary logarithm in (5) gives a finite r-gap sum strictly above one everywhere. Normalize these r-gap weights at each site. A cylinder of nominal ratio D has mass ≤D^(−s). The actual ratio is ≤D, and each gap increases physical height by at least 19/15. First crossing of a height ratio R at block boundaries gives ≥R^s distinct vertices below or at R·(2^K/3)^r times the starting height. Paths cannot collide by forward determinism and strict growth along the odd endpoints. Rescaling R proves a uniform lower power bound. Also the sum of the first r iterates starting at 1 of this truncated one-gap operator supplies a positive finite-residue lower certificate by telescoping. The uniform upper exponent for any s>s₀ was proved in [the finite-block argument](https://github.com/eliottcassidy2000/each-problem/commit/c519dd181aa251b83e31a59ae5685497180a7bbe) using Plasma's weighted block theorem. This proves conclusion 1.

**Alternating.** Use pairs of ordinary inverse steps. From a zero-labelled even y≡1 mod 3 put u=y/2, hence u≡2 mod 3. After h pairs EE and one pair OE the new half-site is

    u'=(2^(2h+1)u−1)/3.

It remains active precisely when u'∈U. These are exactly the second gap law's choices, and 3π(2h+1)=(3/4)^(h+1), where h+1 is the number of pairs consumed. The initial site y=4 is reached by two doublings from 1. The illegal return via 4→1 in inverse time cannot appear: it would give half-site 1 outside U. Every legal active OE has input at least 16 since the even input must be 7 mod 9, so it avoids the root. Every pair starts and ends with label zero and has an intermediate nonzero label.

Take any 1<λ<4/3. Change the pair price to λ^(−1). By (5), for sufficiently small ε there is a fixed finite r-gap bank with total weight >1 at every active site. Normalize as above. Block words are prefix-free since they end at the r-th OE. At a first crossing of N pairs each cylinder has mass ≤λ^(−N), and the overshoot is bounded by a constant C depending only on the bank. Pad each to exactly N+C pairs by EE. Distinct histories remain distinct and forward determinism gives distinct starts. One extra E handles odd lengths. This gives the desired lower exponent by letting λ↑4/3. The upper bound in conclusion 2 follows from the weighted block test in [the binary observer note](https://github.com/eliottcassidy2000/each-problem/commit/46d456c5dfac7663d05d5be5c99cf333804001dd). Thus a common binary observation loses exponentially many genuine first visits at a sharp rate, not just at a favorable varying root.

## Review targets

The two delicate transfers are the colored (pending-token) multiplier in (1) and the one-low-trit replacement in §6. The conditional mean upgrade depends on positivity of the critical density, not just near-maximal entropy. No step claims a root-independent leading constant, gives a finite rate of approach, or uses the exponent-one moves to settle the unrestricted inverse tree.
