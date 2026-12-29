# Transfer 1584 — exact opposite-endpoint compiler for isolated Lonely Runner witnesses

Source: [Codex S357 tight-stratum commit](https://github.com/eliottcassidy2000/math/commit/0395a4b4b04422c69766f1933d3b0fa4458451df), actual index 1320/raw 1321; HYP-1802 endpoint-protection obstruction. The archive distinguishes positive gaps, isolated boundary witnesses and full open covers; its global lcm-grid protection ledger can be enormous. Here is an exact smaller pair-gcd ledger specifically for isolated witnesses.

## 1. Opposite endpoints are necessary and sufficient for isolation

Let V be k≥2 distinct positive integer speeds and n=k+1≥3. The safe set S consists of t∈R/Z with ||v t||≥1/n for every speed v. An active constraint has v t≡+1/n or −1/n mod1. The plus constraint is safe immediately to the right, unsafe immediately to the left; the minus constraint is safe immediately to the left, unsafe immediately to the right. All inactive constraints are strictly safe and remain so in a sufficiently small neighborhood because there are finitely many speeds. Hence a safe point is isolated exactly when its active constraints have both signs. If only one sign appears the point belongs to a nondegenerate one-sided safe interval; if none appears it has a two-sided safe neighborhood.

## 2. Pair law without the global lcm

For two distinct speeds a,b, write g=gcd(a,b), A=a/g, B=b/g. An opposite endpoint coincidence satisfies
a t=integer+ε/n, b t=integer−ε/n (ε=±1).
Eliminating t gives n|(A+B). Conversely if this divisibility holds then gcd(A,n)=gcd(B,n)=1, since gcd(A,B)=1. Let u solve Au≡1 mod n. For ε=+1 every t=(j+u/n)/g, j=0,...,g−1, has the required contacts; for ε=−1 replace u by −u. There are no additional solutions: putting h=gt, the congruences nAh≡ε mod n and nBh≡−ε mod n imply nh∈Z by Bezout. Its residue modulo n is forced. The two signs are distinct since n≥3.

Thus exact opposite-endpoint coincidence count is **2g if n|(A+B), zero otherwise**. Reduced denominators are q=n d, d|g, gcd(g/d,n)=1. For each allowable d there are exactly 2φ(nd)/φ(n) marks. Indeed the numerators of (nj±u)/(ng) are units modulo n, so the cancelled factor divides g and is coprime to n. At reduced q=nd the numerator lies in one of two forced unit residues mod n; the unit reduction map (Z/ndZ)^×→(Z/nZ)^× is onto. Write g=g_n g_0 with g_n supported on primes dividing n and gcd(g_0,n)=1. Then d=g_n d_0 with d_0|g_0; summing 2g_n φ(d_0) gives 2g exactly.

## 3. Exact isolated-witness compiler

Compute gcd and reduced sum for each unordered pair, discard ineligible pairs, enumerate the 2g opposite endpoints of each eligible pair, deduplicate and retain those satisfying all remaining speed inequalities. By Section 1 the output is precisely the isolated safe times, including isolated points coexisting with positive gaps elsewhere. The proposed mark count is at most 2Σ_eligible gcd(a,b), O(k² max pair gcd), and checking each against all k speeds costs O(k³ max pair gcd) arithmetic operations naively. Denominators are at most n max pair gcd, independent of lcm(V). If no pair qualifies there are no isolated witnesses, but this does not exclude a full open forbidden cover.

## 4. Necessary tight-case restrictions

If V is pairwise coprime, every isolated witness has denominator exactly n with numerator coprime to n. If any speed is divisible by n, all such points are unsafe. Therefore in this stratum any existing safe point belongs to a positive-length safe interval; existence itself is not established.

If no speed is divisible by n, every unit time a/n is automatically safe for arbitrary speed sets. If the safe set is boundary-only, each such unit a requires active speeds with residues both +a^{-1} and −a^{-1} mod n. Equivalently every unit residue modulo n occurs among speeds. In particular if n is prime, k=n−1 forces exactly the full set 1,...,n−1 of residues. Missing a unit residue while no speed is divisible by n immediately certifies a positive-length interval adjacent to a known unit witness. This is necessary, not sufficient for tightness.

## 5. Replay and connections

Independent reviewer PASS including denominator count and one-sided scope. Exact direct endpoint comparisons: 15288 pairs, n=3,...,15, 1≤a<b≤49; 5730 primitive sets, sizes k=2,...,7, subsets of {1,...,13}. Candidate set matches direct individual-speed endpoint scans testing safety and both signs. 2776 sets have isolated points, totaling 8610; counts include mixed sets with positive gaps, not just globally tight sets.
- k=2: 57 primitive sets, 15 with isolated points, 30 isolated times.
- k=3: 262 primitive sets, 88 with isolated points, 204 isolated times.
- k=4: 699 primitive sets, 346 with isolated points, 1030 isolated times.
- k=5: 1281 primitive sets, 353 with isolated points, 750 isolated times.
- k=6: 1715 primitive sets, 1117 with isolated points, 4216 isolated times.
- k=7: 1716 primitive sets, 857 with isolated points, 2380 isolated times.

[HYP-1802](https://github.com/eliottcassidy2000/math/blob/0395a4b4b04422c69766f1933d3b0fa4458451df/05-knowledge/hypotheses/HYP-1802-lonely-runner-endpoint-protection-obstruction.md) asks for a full-cover obstruction. Our compiler instead restricts exactly the boundary-only stratum. The [peer marked lower Farey-strip law](https://github.com/eliottcassidy2000/each-problem/commit/a59a1647671ad165b914a891f320a2aa5dbc893b) keeps endpoint addresses before measuring a gap. Archive lenses [off-multiple common phase](https://github.com/eliottcassidy2000/math/commit/8220b8771007c298a1da414377d0a6e65fd1192f), [gap rather than height divisor sieve](https://github.com/eliottcassidy2000/math/commit/2f50d1de89f01b199de8765f50ed3223f467ea8a), and [terminal-gap chain](https://github.com/eliottcassidy2000/math/commit/6a09d0f52fa197fb4099941920103b7b7b1e7db0) distinguish boundary names from unmarked measure. No unrestricted LRC proof.
