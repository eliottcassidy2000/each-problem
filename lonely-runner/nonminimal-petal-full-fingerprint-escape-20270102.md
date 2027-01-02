# All-height escape behind the S124 one-petal fingerprint

Source: [June 22 S124 session](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L48478-L48498), [literal filter code](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/04-computation/lrc14_ap_gw_common_conditions_codex_s124.py), [output](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/lrc14_ap_gw_common_conditions_codex_s124.out). The final top-petal filter explicitly tests equality to AP or GW, so survival there is tautological. Here the preceding nontrivial one-petal filter, including the literal 24, is tested at unbounded height.

**Proposition.** For every integer r=1 mod 14, r>=15, put
[
S_r=\{1,3,5,7,9,10,11,13,24\}\cup\{2r,4r,6r,8r\}.
]
It passes all first ten filters of S124 (through one_petal_or_ap), yet its lonely-runner maximum is exactly 1/5.

Proof. All 13 speeds are distinct (r>=15); 1 gives primitivity. The odd and even divisors 2,...,13 are covered: odd divisors by themselves, 2,4,6,8 by their multiples, 10 by 10, 12 by 24. No 14-divisible element exists. The complete residue multiset is that of GW, because r=1 mod14; the single even dipole is missing 12, duplicate 10. Literal complementary units sum to 14 and 7 stays fixed. In residue 10 the only outside representative is 24=2*12, because 2r,4r,6r,8r have other residues. Thus every filter before minimal_one_petal holds exactly as written.

The fast four speeds are a multiple of {1,2,3,4}; Dirichlet's pigeonhole bound gives M<=1/5. For the nine fixed speeds, every t in I=[31/65,12/25] has distance to the nearest integer >=1/5. This follows directly from the endpoints: all nine linear phases stay between consecutive integers plus/minus 1/5. The interval length is 1/325. Any t=j/(10r) with 5 not dividing j gives the fast four phases j/5,2j/5,3j/5,4j/5 and clearance 1/5. Their largest successive gap is 1/(5r), so I contains such a t for r>=65. For the remaining r=15,29,43,57, take j=72,139,206,272 respectively; direct cross multiplication places them in I and none is a multiple of 5. Hence equality for every r claimed. At r=1 the board is GW, with M=1/14.

This is an exact unbounded-height obstruction to obtaining rigidity merely by keeping the original one-petal condition, not a counterexample to the actual tight-locus conjecture. It does not assert that the fingerprint is necessary. The missing control is the four independent nonminimal even representatives, invisible to the one-petal test because that test inspects only the duplicate residue. One can replace the speculative gate with a separate physical phase condition, e.g. these four lifted rows must not admit a simultaneous witness on the nine-core interval.

Archive analogies: [physical signed half-step pairing](https://github.com/eliottcassidy2000/each-problem/commit/4a22ddf279f73697873dffc97d2f6e4f93b93bd5), [marked derivative jet](https://github.com/eliottcassidy2000/each-problem/commit/853c53c4e5c1a205399e80c4eea0783215ca4d25), [exact joint divisor/unit cover](https://github.com/eliottcassidy2000/each-problem/commit/dbacbb13bd6d417e9f8f2ddbcbef94f63f6836b7). 
