# S111 — Closed stabilizer histogram, refined by primality, in the ramified orientation bank
Gauss chronological pass 23. Pinned [Session111 BANK_RECURRENCE](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session111_scale_connections_20261030/BANK_RECURRENCE.md) supplies the specified odd normalizer action and total Q-color orbit recurrence. [Session110 prime criterion](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session110_overnight_20261030/CHECKPOINT_01.md) supplies all ideal cuts. Peer Shannon S111/S112 already counted prime-bank orbits and gave a cut frontier, so the new target is the ENTIRE stabilizer-order distribution jointly with prime/nonprime, and its maximum possible prime stabilizer. Not a full graph-isomorphism or automorphism census.

Let p≥5 simply ramified metallic prime, k≥2, h=(p−1)/2, N=p^(k−1). Work in the source's odd subgroup C_N×C_p with shared coordinate (a,a+(N/p)b). Antipodal orientation coordinates, after the fixed-origin odd-group gauge, have h independent rails at each uniformizer valuation d=0,…,2k−1, with rail length p^(ceil((2k−d)/2)−1). The top valuation-zero rails translate by a, the top valuation-one rails by a'=a+(N/p)b; all lower rails by a. Period exponents v_d in their layer specify the joint least ordinary cyclic period p^(v_d) of the h words.

## 1. Complete Q-color stabilizer law

Write u=max(v_d:d≠1), v=v_1. Stabilizer size is number of pairs (a,a') congruent mod N/p with a=0 mod p^u, a'=0 mod p^v. Thus:
* if u,v≤k−2, size p^(k−max(u,v));
* if exactly one of u,v equals k−1, size p;
* if both equal k−1, size 1.
This is direct counting of the shared-coordinate constraints, not independence of the actual group action.

Let L0=Q^(N−1) count all lower layer assignments, let T=Q^(hN), t=Q^(hN/p). For j=0,…,k−2 define
    A_j = Q^((p−1)[Σ_(i=0)^(k−2) p^min(i,j) + p^j]),
and A_(−1)=0. This counts all labeled assignments whose every ordinary layer period divides p^j. The exact histogram of stabilizer orders and their labeled multiplicities is
    p^(k−j): A_j−A_(j−1)  (0≤j≤k−2);
    p: 2 L0 t(T−t);
    1: L0 (T−t)^2.
Different layers' color choices are independent as assignments; their shared action is explicitly accounted for by u,v. To count actual O_k-orbits with any marker, divide each multiplicity by p^k/stabilizer size. Summing recovers the source Burnside total. In particular rigidity within this specified group has probability (1−Q^(−h(N−N/p)))².

## 2. Prime-refined histogram via a capped composition recurrence
Now Q=2, to speak of actual prime Cayley tournaments. At uniformizer depth m≥0, define period-capped label count
    B_m(j) = 2^[h Σ_(l=1)^m p^min(j,ceil(l/2)−1)], B_0=1.
Define P_m(j) by P_0=0 and
    P_m(j)=B_m(j)−Σ_(r=1)^(m−1) P_r(j)B_(m−r)(j).
Claim P_m(j) counts PRIME states of the cap-j bank. Proof: as in S110 every composite state has a canonical outer quotient given by an ideal cut. Under the cut, the exact scalar rotation period of an outer quotient layer equals that of its inflated layer upstairs: reduction of scalar rail positions is cyclic reduction, and repeated copies preserve the original ordinary period. Inner kernel layers identify via multiplication by δ^r and retain their scalar rotations. Thus the uniform cap j is imposed separately on both actual factors; canonical prime quotient and kernel give the same convolution within the capped bank. Equivalently the exact period criterion is that layer d forbids cuts r with d<r≤d+2v_d, since reduction to cut r has rail length p^(ceil((r−d)/2)−1). This is the peer S112 individual cutoff criterion, credited, not new here.

For depth m=2k, let P=P_(2k)(k−1) be the unrestricted prime count. Both top periods full forbid every proper cut: d0 covers 1 through 2k−2, d1 covers 2 through 2k−1. Hence all trivial-stabilizer states are prime. The exact labeled multiplicities of PRIMES by stabilizer order are
    1: R = L0 (T−t)^2;
    p: P−R−P_(2k)(k−2);
    p^(k−j): P_(2k)(j)−P_(2k)(j−1), 0≤j≤k−2,
where P_(2k)(−1)=0. Nonprime counts are full histogram minus prime histogram. Each prime-orbit count follows by exact orbit-size division. These are closed recurrences using only capped bank counts and no enumeration of masks or actual graph types. Shannon's prime aggregate total is a control, not a new discovery credit.

At k=2 prime states are exactly the rigid states (d0 must pay cut1 and d1 must pay cut3). At k≥3 the largest stabilizer order attained by a prime state is p^(k−1): cap0 cannot pay cut1, so j≥1, and the cap1 choice v_d=1 for every d≤2k−3 is feasible and covers every cut (two-place intervals with adjacent starts). Thus cap1 has prime states and all of them have precisely p^(k−1) stabilizer. This proves sharp asymmetric high-stabilizer primes in the specified group, despite the dominance of rigid primes in uniform sampling.

## 3. Verification
Independent weighted enumeration of [v_0,…,v_(2k−1)] with layer count 2^(h p^v)−2^(h p^(v−1)) for v≥1 (2^h at v0), actual cut-coverage bitmask and group congruence, matches every recurrence entry for p5 k2,3,4 and p13 k2,3: 656 period profiles total. At p5 k2 the earlier 665,856 prime orbits are recovered. At p5 k3:
{
  "p": 5,
  "k": 3,
  "profiles": 36,
  "hist": {
    "1": "21267647932519968340233262423080960000",
    "5": "38534510500181258010624000",
    "25": "17454749184000",
    "125": "0"
  },
  "orbits": "170141183461701127141876840654909440"
}
All counts exact integers. This is a compressed period inventory check, not a simulation of all 2^124 physical masks.

## Three archive connections
* [Fermat antiperiodic necklaces](https://github.com/eliottcassidy2000/math/commit/50e2aed3b5a1dbf9cac2132b5ee43e5cfc5f4b25): whole cyclic word period determines a marked multiplicity even when primality of modulus is unrelated.
* [Rigid carousel grammar](https://github.com/eliottcassidy2000/math/commit/7a07794c2518b69c8a35725c18a227fd24dc3c75): primitive necklace status changes a stabilizer count while leaving outer syntax intact; here the two actual top rails jointly determine rigidity.
* [Abelian elliptic trace banks](https://github.com/eliottcassidy2000/math/commit/e6b7aade723f12e8645337e671cfcc4d9fec81a3): a subgroup quotient may retain exactly the information needed for matching the observer, not the whole group. The shared modulus N/p is the exact quotient carried by the odd normalizer.
Peer Kaczynski S131 distinguishes connected residue seam budgets from scalar counts; here the shared congruence and prime-cut coverage both survive, with distinct roles. This result is a count for the named odd action only; full graph automorphism groups can be larger.
