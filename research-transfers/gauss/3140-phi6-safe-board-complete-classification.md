# Transfer 3140 — exact safe-board coordinates at the Phi6 patch

Source [mac-mini S77](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L32762-L32785). The archive's skip-and-patch is a structural necessary condition, not the existence of a witness for all covering sets.

For integer n>=3 write Q=n²-n+1. At t=n/Q the full safe speed bank modulo Q, at clearance >=n/Q, is
 {1,n(n-1)} union {a(n-1)+b : 0<=a<=n-1, 2<=b<=n-2}.
The second set is empty for n=3. Proof: representatives 1<=v<=Q-1 split uniquely v=a(n-1)+b, 0<=b<=n-2, 0<=a<=n, with a=n allowing b=0 only. Multiplication by n sends v to -a+n b modulo Q. If b=0 the distance is a (the extremal a=n gives patch; all others fail). If b=1, safe exactly a=0, which is the speed1. If b>=2 then 2n-(n-1)<=nb-a<=n(n-2)<=Q-n, so all are safe. Counts n(n-3)+2=(n-1)(n-2)=Q-2n+1. The inverse of n modulo Q is 1-n. This is a literal rectangular residue board with one missing column and two marked additions; no further hidden safe residues.

Consequently a set that is safe at the given chart and contains a multiple of n-1 below Q must contain exactly the patch n(n-1). On an arbitrary larger period the safe list simply translates by multiples of Q. For n=14 the board is 156 residues, patch182, and speed13 forbidden. This does not say every covering bank must have that witness, nor that all safe banks have this as their actual maximum.

For a fixed safe board the number of k-element speed banks no larger than Q-1 that contain a multiple of n-1 is exactly binom((n-1)(n-2)-1,k-1), by compulsory patch. More coverage constraints can then be intersected on this finite board rather than on all speed sets. In particular one cannot infer uniqueness from the forced patch alone.