# Ordered run-stock moduli 12/24 and sharp port capacity

Rotation 315, [S8 even/odd split audit](https://github.com/eliottcassidy2000/math/commit/07c506440b9c28811ba7d2f4b4dc690181c5220d). The archived signed position identity is a consequence, not an equivalent proof, of OCF; exact run information must survive before taking a scalar evaluation. Extend [Fermat's contracted-degree Stirling transform and equal-H stock obstruction](https://github.com/eliottcassidy2000/each-problem/commit/8ab5593a003e198060a053017c5bd7f71ecc7a1a), [the 3w linear physical core](https://github.com/eliottcassidy2000/each-problem/commit/017c5429d786410fac496dadca5b703e13147594) and [peer matching-return sector](https://app.slack.com/archives/C0CR5PHT4LR/p1798182579905229).

## 1. Sharp universal modular obstruction

Let P_j(U) count ordered covers of U by j nonempty vertex-disjoint directed paths. Write a_d(U) for the weight of odd-cycle packings with contracted degree d, each weight 2^number of cycles, so a_n=1, remaining a_d even, d≡n mod2 and H(U)=sum a_d. Fermat's exact transform is

    P_j(U) = sum_d a_d(U) f_j(d),     f_j(d)=j! S(d,j).

For any two U,V with equal order n and equal H, **every ordered run difference** P_j(U)−P_j(V) is divisible by
- 12 for n odd,
- 24 for n even.

More generally if the sizes only have the same parity, still equal H, the universal divisibilities are 6 and 12 respectively. If same-size equal-H boards also have identical low contracted-degree stocks for d=1 and d=2, the differences are divisible by 48. In particular any fixed exterior with integer visit coefficients, including arbitrary other fixed stocks, inherits these divisibilities for its parent H when this one stock changes. This strictly strengthens the earlier gap-two obstruction and excludes several more local target gaps, not all exact realizations.

Proof: f_1(d)=1 for d≥1; f_2(d)=2^d−2; f_3(d)=3^d−3*2^d+3; j≥4 gives a multiple of 24. For d,d' of the same parity, f_j(d)−f_j(d') is divisible by 6 (d,d'≥1), 12 (d,d'≥2), and 24 (d,d'≥3), by these displayed low-degree formulas. For example powers of two at d≥3 alternate 8,16 mod24, while powers of three alternate 3,9 and the term 3*2^d vanishes mod24. All contracted d are positive for nonempty stock. The a_d-differences sum to zero, so subtract any fixed reference f_j(d') of the correct parity. Equal sizes also give even a_d-differences, since their leading unit cancels. This proves all assertions. If unequal parity, no corresponding universal modulus is claimed.

The universal moduli are *sharp across each parity*: encode each labeled tournament by upper triangle bits (ascending i then j, bit1 means i→j). At n=5, masks 76 and 40 have H=15, P2=90 and78, difference12. At n=6 masks 81 and24 have H=23, P2=226 and250, difference−24. Thus no larger universal modulus can replace these. Exact subset-convolution replay grouped every labeled board at n=2..6 by H and checked each run vector against the first board in that fiber. The gcd of nonzero differences at n5 and6 is exactly 12 and24, and the smaller orders have zero differences.

## 2. Stable merge encoder and sharp fixed-port growth

For any two directed paths on disjoint vertex sets in a tournament, stably merge them as follows: compare the two current heads and output the one beating the other; then repeat. The chosen head points to its own next vertex and the other head, so the next output is legal. When one list is empty, append the remaining other list. Iterating two-way merges gives a Hamilton path respecting the internal order of each of j paths. The result plus the j-color word recovers all j original ordered lists, so this is an injection:

    P_j(U) ≤ H(U) j! S(n,j).

For 2≤j≤n, equality holds iff U is transitive. One direct reason: a nontransitive U has a Hamilton path with a backward pair, and choosing that pair as one color and splitting the others into j−1 nonempty colors (j<n) gives a forbidden code. For j=n the ratio is n!/H. Transitive boards attain equality. This is a constructive encoding, not a claim that every color word over a Hamilton path gives valid subsequences.

The inherited Stirling identity gives stronger quantitative slack:

    P_j(U) ≤ j! [ S(n,j) + (H(U)−1) S(n−2,j) ],

where H−1=0 if n<3. Nonempty packs contract by at least two, and S(d,j) is nondecreasing for positive integer d.

If V is obtained by adding k named ports to U, deleting them from a Hamilton path leaves k+1 ordered runs (possibly empty), plus a permutation of the ports. Stable merging gives

    H(V) ≤ k! (k+1)^n H(U).

The exact contracted-degree refinement is H(V)≤k! sum_d a_d(U)(k+1)^d: count the possible port orders and the run covers with empties, use the Stirling transform and sum binom(k+1,j) j!S(d,j)=(k+1)^d. Therefore

    H(V) ≤ k![(k+1)^n + (H(U)−1)(k+1)^(n−2)].

For fixed k the exponential growth base k+1 is sharp: take U transitive with t middle sites and k high sites, add k low sites, one matched backward arc from each high to its low, and all other arcs forward in the full order. The k! orders of the matched returns and each assignment of the t middle sites to the k+1 forward runs give distinct literal Hamilton paths. Thus H(V)/H(U)≥k!(k+1)^t with n=t+k. This answers the capacity question raised by the shared-target and disjoint-return discussions, but not the wish for three independently adjustable Mersenne stocks with exact lower sectors.

## 3. Logarithmic necessary birth gap (improves the factorial bound)

Take an induced positive gain at most 2w and the first strict one-vertex step of gain 2v, v≤w. From the [linear-core theorem](https://github.com/eliottcassidy2000/each-problem/commit/017c5429d786410fac496dadca5b703e13147594), choose the cross arc a→b with original complement stock h and t odd crossing paths. The retained base K has 
|K|≤3t+3(v−t)/2 ≤3v−3(h−1)/2, since h≤v−t+1.
The marked a,b remain in K; deleting other spectators cannot increase Hamilton counts (positive OCF), so H(K−{a,b})≤h. The two-port merge bound on K (n=|K|−2 old complement) gives

    H(U)=H(K) ≤ 2 h 3^(|K|−2)
                   ≤ 2*3^(3v−2) * h / 3^(3(h−1)/2)
                   ≤ 2*3^(3v−2).

The last factor is at most one for integer h≥1 (indeed for all real h≥1). Consequently any strict induced increase Δ=2w must satisfy

    Δ ≥ 2 log(9H(U)/2)/(3 log 3).

Take the next even integer if desired. This is an all-order logarithmic gap, replacing the factorial/log-log bound. It does not prohibit constructing the next odd H on an independently realized tournament, with old edges changed.

## Exact controls

For each upper-triangle mask n=2..6 compute H(S) over all vertex subsets using end-vertex DP. Starting P_0(empty)=1, P_j(S)=sum_empty≠R⊆S H(R)P_(j−1)(S−R). Evaluate every j. The stock bound and exact strict equality passed 4+24+256+5120+196608=202,012 ordered-stock checks. The fiber-congruence comparison processed 2,18,244,5085,196494 vector coordinates at orders 2..6 respectively; zero failures. The sharp masks above were found by the same DP. These are finite controls of the proved formulas, not extrapolations.

## Three archive lenses
- [S389 Cayley–Dickson dyadic debt](https://github.com/eliottcassidy2000/math/commit/dd55f9d7287e67b6643caa501d6aa22ef6f4f475): local repair limits can grow with the retained native structure; here the induced-birth cost has an explicit logarithmic lower bound, not a transferred LRC result.
- [S63 residual profile automaton cone](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/agents/broadcast/MSG-1176-from-monad-explorer-2026-06-20-codex-s63-residual-profile-au.md): do not replace the generated stock by independent arbitrary coordinate values. The common Stirling transform forces the congruences above.
- [S67 endpoint-bearing harmonic frontier](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L3128-L3139): retain physical port labels before collapsing the run capacities.

Next: sharpen induced-birth stock ratios using the actual bounded core rather than the maximum port alphabet, and test different exterior grammars after the new modulo-12/24 obstruction, as opposed to trying arbitrary equal-H replacements on a fixed exterior.
