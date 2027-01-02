# Simultaneous Goddyn–Wong acceleration by protected odd ports

2027-01-02, transfer 2457 (codex June 22 S106, actual index 2193). Source: [archived script](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/04-computation/lrc_goddyn_wong_sporadic_tilers_codex_s106.py), [output](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/lrc_goddyn_wong_sporadic_tilers_codex_s106.out). The source uses the Goddyn–Wong single doubling criterion and checks the simultaneous 70,72 example at n=73; here is a common proof for arbitrary eligible subsets and unequal accelerations.

## Theorem

Put q=n+1. Select any set E of distinct v in (n/2,n] and assign each an integer k_v>=2 satisfying gcd(v,j)>1 for every integer d_v<=j<k_v d_v, where d_v=q-v. Replace each v in E by k_v v. The resulting n distinct positive speeds have exact lonely constant 1/q.

Proof. The interval [d,2d-1] contains a power of two, so all eligible v are even (d=1 is impossible). Since v>n/2, d<=v; d=v is excluded by the coprime j=v+1 (v>=2). Thus d<=v-1; v-1 cannot lie inside the tested interval, so k d<=v-1. In particular k v=k q-k d lies strictly between (k-1)q and kq, and is above n. Different multipliers give disjoint bands, and equal multipliers preserve distinctness. Every new speed has nonzero residue mod q. Hence t=1/q is safe at threshold 1/q.

For the upper bound, suppose every new speed has distance strictly greater than 1/q from an integer at some t. The ordinary AP has a speed with distance <=1/q by pigeonholing 0,t,...,nt on the circle (two points at distance <=1/q). That speed must be a removed v. Write t=a/v+h, |h|<=1/(qv). Since ||k v t||<=k v|h|, strict safety forces |h|>1/(kqv). If gcd(a,v)>1, the reduced denominator v/gcd(a,v)<=n/2 is retained and has distance <=1/q, contradiction. Otherwise choose w in 1..n maximal with a w congruent to -sign(h) mod v. Such w is odd because v is even and a is a unit. Also w>=d: if w<d, w+v<=n. Its gcd with v is 1, so the interval hypothesis implies w>=k d. It is retained, being odd. At t its distance to an integer is at most 1/v-w|h| (the expression is positive because w<=n<q). This is strictly below 1/v-w/(kqv)<=1/v-d/(qv)=1/q, again contradiction. This argument simultaneously protects every removed interval, without assuming independence of local repairs.

For k=2 this supplies the all-subset simultaneous extension of the archived criterion. The theorem is sufficient, not a characterization of all possible accelerated sets or of all exact tilers. The general lonely runner conjecture is not asserted.

## Integer replay

For n=2..500 enumerate v>n/2, k>=2 with k(q-v)<=q; stop increasing k at the first failed gcd interval. For each eligible pair and each a=0..v-1, if gcd(a,v)>1, check the reduced denominator is not in the eligible removal bank. Otherwise compute inverse of a mod v by a direct search and take maximal representatives of both signs <=n; check they are odd, retained and >=k(q-v). Also check v even, 2v>q, 0<k(q-v)<q. The results: 131 eligible pairs, 19556 signed unit ports, 24240 reduced centers, 3 orders with multiple eligible v, maximum eligible multiplier 5. First multi orders [[73,[[70,2],[72,2]]],[283,[[280,2],[282,2]]],[493,[[490,2],[492,2]]]]. These checks audit the local integer witnesses, not the analytic proof by discretization.

## Connections

The protected odd port is a physical retained witness, analogous to [literal boundary subspace](https://github.com/eliottcassidy2000/math/commit/731b1f75b71ae0d398f06a2d234db88d76788871), [anchored spread residual](https://github.com/eliottcassidy2000/math/commit/ada4b759a38c2f4422550dbb3e6e66c523cf67c4) and [finite value gaps beyond residues](https://github.com/eliottcassidy2000/math/commit/0d181b43d51f4d5f9031045961a41beca6bf8151). Unlike pairwise covering counts, this proves each repair has a guard which cannot itself be removed by any other certified repair.
