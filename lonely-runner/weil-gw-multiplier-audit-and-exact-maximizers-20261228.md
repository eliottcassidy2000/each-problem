# Independent GW all-multiplier audit and exact maximizer set

The [all-multiplier Farey proof by Gauss](https://github.com/eliottcassidy2000/proven-conjectures/commit/b792cd7f529ba8c692d4cd4703e1a9957ab1b24e) passes independent mathematical review; here is a slightly strengthened direct derivation that also classifies all maximizing times. Credits: the original restricted equality theorem and least-missing-prime criterion are the linked work; the exact maximizer set and independent replay are the extension here. Not arbitrary Lonely Runner.

Let N=2q>=6, s=N-2, k>=2. Replace s in the speed tuple 1,...,N-1 by ks. Let ell be the least prime not dividing s. It is odd and lies in [3,s-1]. The maximum clearance is

    max(1/N, k/(ks+ell)).

Moreover on t mod 1 the complete set of maximizers is:

* if ell<2k, exactly two complementary times, t=a/s−1/[s(ks+ell)] and 1−t, where 1<=a<s is the unique inverse of ell mod s;
* if ell>2k, exactly the phi(N) unit fractions a/N mod 1.

The equality ell=2k is impossible by parity.

Proof. The consecutive core 1,...,s-1 has clearance min(b t−a,c−d t) on each gap a/b<c/d of the Farey sequence of order s-1. For clarity, the two endpoint denominators attain this expression; at the mediant every core velocity clears at least 1/(b+d), since its denominator is at most s-1<b+d, and on each half between endpoint and mediant its distance to the nearest integer is concave (no such zero in the open gap). Linear interpolation yields the matching lower bound. Thus a point with clearance >=1/N lies in a tent of sum D=b+d in {s,s+1,N}, with D=N requiring the mediant itself.

For D=s+1, let u be distance to its mediant and b the active side denominator. The core imposes u<=1/(b D N), but the retained speed s+1 is zero at the mediant and can clear 1/N only if u>=1/(DN). Hence b=1 and u=1/(DN), giving t=1/N or 1−1/N. No strict candidate is possible. For D=N the mediant itself is a unit fraction with value at most 1/N.

For D=s, reflect the right side to a left side. The center is a/s with ab=1 mod s, b a unit in [1,s-1]. The core height is 1/s−bu and the new tail height is <=ksu. Their min is <=k/(ks+b), attained only at u=1/[s(ks+b)] (if the other speed constraints permit). A weak candidate with clearance >=1/N has u<=2/(bsN), and the tail requires u>=1/(ksN), hence b<=2k.

If b=1 then a=1, and the retained speed s+1 has signed phase 1/s−(s+1)u, ranging between −1/N and 1/s throughout the weak tent. Its negative branch cannot give a strict improvement: on the positive branch the corresponding ceiling is k/(ks+s+1), smaller than that for b=ell. Even a weak clearance at b=1 requires k>=(s+1)/2 unless the signed phase is −1/N at the outside endpoint, which corresponds to t=1/N. The latter endpoint also requires ks to clear 1/N, already covered by unit times. (Here the outside endpoint is precisely t=1/N, not a new strict witness.)

For b>1, the least eligible unit is ell: its least prime factor is also coprime to s, so the smallest unit greater than one is prime. Then the maximum strict value must come from b=ell. When ell<2k the prescribed u is inside the strict core tent, and the tail argument ksu=k/(ks+ell)<1/2 is direct. It remains to check the retained s+1 speed at the target height itself, not only at 1/N:

* If 2<=b<=s-2, the center a is neither ±1, so the starting clearance of s+1 is >=2/s. Lipschitz gives clearance >=2/s−(s+1)/[s(ks+b)]. This is >= k/(ks+b) because ks+2b>=s+1.
* If b=s-1, then a=s-1, and the retained phase begins 1−1/s and decreases to 1−1/s−(s+1)/[s(ks+s-1)], which stays above 1/2 for s>=4,k>=2. Its clearance is therefore at least 1/s>k/(ks+b).

Thus the precise ceiling is attained, and b>ell, b=1, higher denominator tents, or a different u cannot give equality. Reflection yields exactly the two distinct maximizers; they cannot coincide at t=1/2, where the fixed speed 2 is zero.

When ell>2k no b>1 can even weakly reach 1/N in the sum-s tent. For b=1 the positive signed branch is excluded since k<(s+1)/2, and the negative branch can only reach 1/N at t=1/N. All other cases above gave unit times. Conversely every unit fraction a/N has core and s+1 clearance >=1/N, and ks is nonzero modulo N since ks≡−2k and 0<2k<ell<=s-1<N. Hence every unit time is attained and no other maximizer exists.

## Independent exact replay

For N even 6..40 and k=2..16, enumerate every rational candidate a/d with d in {speed_i+speed_j, |speed_i−speed_j|: nonzero}. This includes every break of an individual tent (i=j) and every intersection of linear branches: no nontrivial flat segment can maximize the min of finitely many piecewise-linear functions of nonzero slopes. Compare minima by exact integer fractions. All 270 cases match both value and full set of maximizers (263 strict, seven tight).

The original doubling criterion and density then follow: ell>2k iff every odd prime less than 2k divides q−1, of density reciprocal to their product. Its all-multiplier proof is sound with the explicit retained-speed check at the maximizing height above. AI-assisted independent audit and extension.
