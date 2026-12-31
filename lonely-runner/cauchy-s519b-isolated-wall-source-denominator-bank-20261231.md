# S519b: exact isolated wall-source denominator bank

Actual [S519b](https://github.com/eliottcassidy2000/math/commit/b9faea3b784dffb556e4cf2c2f8ef613cfbf72b7) tightens the two-gap audit and distinguishes wall-only states from open wins. The preceding exact race compiler gives a stronger independent characterization of every isolated lonely time at threshold h=1/N.

A safe time is isolated in the good set iff BOTH caps have a runner exactly on their boundary: some ordered pair (i,j) has {v_i t}=1/N and {v_j t}=1−1/N. Necessity: if no right cap boundary is occupied, a sufficiently small negative shift remains good (all runners on the left boundary move inward); if no left boundary is occupied, a positive shift remains good. If both are occupied, any sufficiently small signed nonzero shift loses one of them, so the safe time is isolated.

Write t=p/q in lowest terms. The first equality forces N|q; write q=Nd. Since gcd(p,q)=1, both active speeds are divisible by d. Put A=v_i/d,B=v_j/d. Then the boundary equations reduce exactly to
    A p≡1 (mod N),    B p≡−1 (mod N).
Equivalently gcd(A,N)=1, A+B≡0 mod N, and p≡A^(−1) mod N. Conversely these conditions with p a unit mod Nd give both pins. Therefore the exact isolated-source candidate bank is finite: for each ordered pair of moving runners, try d|gcd(v_i,v_j), keep the two residue conditions, and take all p units mod Nd in that one residue class modulo N. The count before deduplicating or testing other runners is φ(Nd)/φ(N), since unit reduction mod N from Nd is surjective (elementary CRT across prime powers). Filter candidate times by the remaining runners' closed threshold tests. The resulting deduplicated set is EXACTLY all isolated good times. This is not a bound on positive-width corridors.

Independent comparison against the all-pair wrap-race compiler on the source's 3385 primitive speed sets:
|N|max speed|systems|distinct pair-bank candidates summed over systems|actual isolated good times|
|---:|---:|---:|---:|---:|
|3|30|277|138|138|
|4|20|997|1366|784|
|5|15|1325|4092|1826|
|6|12|786|1152|428|

Every isolated point matches the exact race tie (E=X), and every exact race tie matches this pair bank. In each system candidate times are deduplicated as reduced rationals. For replay, generate reduced resets a/b from k/v_i plus0; compute E,X via integer ratios (b−N(av_i mod b))/v_i and ((N−1)b−N(av_i mod b))/v_i divided by Nb. On equality record t=a/b+E; compare with the separately enumerated pair bank above. This is independent of the nearest-runner no-swap approximation.

The dual cap pins provide a literal arithmetic interface between THM-386's directed gap flow and the special equality-wall issue. They do not imply that any arbitrary bank has an isolated or positive lonely time. In particular a search that excludes these denominators may miss the entire good set of a tight system.
