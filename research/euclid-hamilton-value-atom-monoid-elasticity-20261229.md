# Transfer 648: Hamilton-value arithmetic has an exact 3/7 factorization obstruction

Historical [S60](https://github.com/eliottcassidy2000/math/commit/9b273e2ef57c10d234d9ce08f466db944518062e), with [checkpoint](https://github.com/eliottcassidy2000/math/commit/d38f682503e0c75c42b4b779c3cebb503a9c88e5), called ordinal-sum indecomposable strong tournaments "primes". We distinguish the free noncommutative SCC word monoid from its numerical Hamilton-path image. The full-image assertion is not established merely by the finite census; we use the archived exclusions 7,21, not an assertion that Chan–Pak is solved.

## 1. Numerical atoms of the candidate value monoid

Let M be all positive odd integers except 7 and 21, with multiplication (closed, identity 1). Its exact atoms, i.e. nonunit elements not expressible as product of two nonunits, are

- every odd prime other than 7;
- 49, 343, 63;
- 7p for every odd prime p other than 3,7.

Proof: numbers with no factor 7 have ordinary prime factorization. If 7-adic valuation b=1, the remaining factor must either contain some p≠3,7, in which case separate 7p and other primes, or be 3^a with a≥2, in which case separate 63 and the remaining 3s. Thus the only atoms with b=1 are 7p and 63. If b≥2, write b=2r+3s (all b≥2 attainable), and split out the other ordinary primes. Irreducibility of 49 and 343 is immediate from missing 7; 63 cannot split because 7 and 21 are absent. No other atom occurs.

## 2. Exact length compiler

Write N=7^b 3^a ∏_{p≠3,7}p^{e_p}, E=Σ e_p. Let w count 63 atoms, t count 7p atoms (any t of the E available other prime factors can be used), z count 343 atoms. Then 0≤w≤floor(a/2), 0≤t≤E, r=b−w−t≥0, 0≤z≤floor(r/3), z≡r mod2. The 49 count is (r−3z)/2, the 3 count a−2w, remaining ordinary prime count E−t. The factorization lengths are precisely

  L=a+E−w+(b−w−t−z)/2.

This follows by accounting for all atomic primes and conversely assigning t other primes arbitrarily. Assign additive weight 1/2 to each factor 7 and 1 to all other primes. Every atom has weight between 1 and 5/2; 63 has weight 5/2 and 49 has weight 1. Hence for fixed N all lengths lie between W(N)/(5/2) and W(N), giving elasticity max L/min L≤5/2. Equality: 63²=49·3⁴ has lengths 2 and 5. Indeed every 63^(2j) attains the same ratio. No ordinary unique-factorization correspondence follows from SCC uniqueness.

## 3. Unconditional 3/7 sector of actual tournament values

The Hamilton path values 3,49,63,343 are realized: 3 by C3; for the rest row bitmasks (bit j=1 iff i→j, vertices 0 through n−1) are

49: [8,69,121,66,11,91,17] (n=7)
63: [160,237,233,241,135,16,177,32] (n=8)
343: [202,36,57,226,107,65,6,118] (n=8).

Independent exact Held–Karp counts at the full subset gave the specified values; all three are strong by forward and reverse reachability from vertex zero. Replay: dp[1<<v,v]=1; for each set S and v∈S, add dp[S,v] to dp[S∪{w},w] for every unused outneighbor w; sum full-set endpoints. The masks are literal certificates, not an assertion of minimum realization sizes.

Ordinal sum multiplies H, so these generate the *entire* 3/7 sector of M. Assuming the previously proved general exclusions 7,21, no other 3/7 values are possible. Also any factor in a numerical factorization of N=3^a7^b must itself have prime support in {3,7}; hence the actual Hamilton image's restricted factorization problem has exactly these four atoms and elasticity 5/2. The unrestricted candidate M has that elasticity; we do not infer that the unrestricted actual H image equals M.

In this sector put t=E=0. For each feasible w, all z of the specified parity form one consecutive interval of lengths in decreasing order. As w increases by 1, the maximum length decreases by 1 or 2 (unless r=1, infeasible), and the only skipped w is r=1, where the jump from r=2 to 0 gives maximum length gap 3. Thus consecutive actual lengths differ by at most 3. All gaps occur: 7^6 allows 49³ or 343² (gap1); 3²7⁴ allows length4 (3²·49²) or length2 (63·343), gap2; 63² has lengths2 and5 only (gap3). This gives exact delta set {1,2,3} for the supported sector.

## 4. Structural caution and crosslinks

Ordinal-sum factorization is by the uniquely ordered SCCs, with the empty tournament the composition identity. The singleton has H=1, but is not a unit of the tournament monoid. A strong tournament can have composite numerical H (e.g. the strong 63-board above is a numerical M-atom; use a regular five-carousel with H=15=3·5 for an actual composite strong value). Binary digits also arise by carries in the weighted odd-cycle expansion, not direct equality to raw coefficients.

- [S60 two arithmetics](https://github.com/eliottcassidy2000/math/commit/9b273e2ef57c10d234d9ce08f466db944518062e).
- [S59w trisection pair and OCF gaps](https://github.com/eliottcassidy2000/math/commit/9a8b0026f190c0d42b693c3be431ce769d467554): a missing prime and its one missing multiple change the atom structure.
- [Archive S59x/S152 record](https://github.com/eliottcassidy2000/math/commit/dfef346e4edd5a2042977abf5d0b9c7020976792) preserves the later general 7/21 exclusion claim; the positive sector certificates above are independent.
- [Peer private-prime bank](https://github.com/eliottcassidy2000/each-problem/commit/bc57fbba6d167033bee87a4a36ae5bdbbc6dfca8) seeks literal faithful multiplicative encoding on a selected generator bank. Here atom-values themselves collide, illustrating why unconstrained faithful encoding fails.

No unrestricted Chan–Pak or Fermat-prime claim; the source's analogy between strong and primes cannot be literal.
