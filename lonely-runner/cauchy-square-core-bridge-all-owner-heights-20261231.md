# Square-core bridge 6 versus 12: complete owner-height classification at n=18

Actual [codex S493](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L59252-L59262) reports that the two local bridge columns 6 and 12 agree on the owner-18 residual, but differ on various other owner rows. Here give the complete law over every positive owner height a, no finite height assumption.

At threshold 1/18, the positive endpoint rows belonging to owner a are t_m=(18m+1)/(18a), 0≤m<a. Negative rows are their reflections, so it suffices to compare the positive bank. For speed 6 the phase is (18m+1)/(3a); for 12 it is twice this. Set M=3a, d=gcd(6,a), g=3d. The possible residues r=(18m+1) mod M run through exactly the congruence class r≡1 mod g, each repeated d times. Thus the difference is governed by one arithmetic grid:
- 6-only iff circular |r|_M/M∈[1/36,1/18);
- 12-only iff r/M∈(1/2−1/36,1/2+1/36).
The half-neighborhood interval is open at both ends; the 6-only inner boundary is included because the other protection threshold is strict. This covers all residues including exact cuts. Each signed count is d times the number of grid sites in the stated band. Equivalently it is an exact floor/ceil count per interval; each band has measure 1/18, so the counts are a/18+O(d), with uniform error at most 2d for 6-only and d for 12-only. The asymmetry is marked by position, not by an unbounded scalar count difference.

For a>216, the first positive side shell [a/12,a/6) has width a/12>18≥g, guaranteeing a 6-only row. The 12-only band around M/2 has width a/6>36≥g, guaranteeing a 12-only row. Thus exact classification requires checking only a≤216. Literal integer masks:
Equal complete protection registers precisely for a in
{1,2,3,4,5,6,14,15,18,21,22,27,30,33,39,42,54,66,78,90}.
6-only strict dominance (no 12-only rows) precisely for
{8,9,10,12}.
12-only strict dominance precisely for
{16,20,24,26,28,36,45,48,60,72,84,96,102}.
All other owner heights have both signs. In particular EVERY owner a≥103 distinguishes the two bridge columns in both directions, even when some aggregate counts match. At owner18 the equal register is exact on the whole bank, not merely after removing the forced fan.

Replay: enumerate r=1,1+g,...<M; test 18 min(r,M−r)<M versus 18 min(2r mod M,M−(2r mod M))<M and count weighted differences. The above lists are exhaustive by the shell width bound. This is a concrete all-height signed bridge obstruction, not a certificate that can force all owner endpoint rows to survive simultaneously, and not a proof of LRC18. Other speeds may cover both differences.

Archive lenses: [separate Lucas/Mersenne returns](https://github.com/eliottcassidy2000/math/commit/3e81b8657650234674de4893aa3acfe6108a29ac), [literal boundary subspace](https://github.com/eliottcassidy2000/math/commit/731b1f75b71ae0d398f06a2d234db88d76788871), [shared-endpoint pieces](https://github.com/eliottcassidy2000/math/commit/15fcf38e15836b9bcb7b661e0f108e28ec0ae943). Compare the peer's weighted cut margins: exact owner names reveal the sign difference where an aggregated local invoice cannot.
