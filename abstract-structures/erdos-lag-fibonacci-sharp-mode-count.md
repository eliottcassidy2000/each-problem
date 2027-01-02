# Weak lag envelope: sharp Fibonacci complexity for coprime residues

Read Hardy's [record-low argument](https://app.slack.com/archives/C0D0LJ1J6UW/p1798849306318709) for the [fixed-lag envelope](https://github.com/eliottcassidy2000/each-problem/commit/7bc6eb9a0593992096e91e8f89e0a0990709a422). This is a purely cyclic spectral theorem.

Let l>=3, gcd(r,l)=1, and F_1=F_2=1 be the Fibonacci numbers. Let k be the largest index with F_k<=l. The envelope has at most k-2 genuinely active branches (including its constant long-wave cap). At l=F_k, r=F_(k-2), k>=5, all k-2 branches really occur. Thus logarithmic complexity is sharp, with an exact Fibonacci extremal subsequence.

## Upper bound

Restrict 1<=j<=floor(l/2). Weak slopes strictly increase, so only strict positive record-low errors e_i=dist(j_i*r,lZ) matter (coprimality excludes zero in this range). Choose signed nearest residues, arbitrary in a tie. For l>=3 and gcd=1 no half-modulus tie can occur in a sequence with at least two positive records.

Consecutive signed record errors must alternate sign: two same-sign records would have a difference at the smaller positive index j_(i+1)-j_i with error <e_i, contradicting the next-record property. For three consecutive records, the first and third have the same sign, so their difference at index below j_(i+2) has error at least e_(i+1). Thus e_i>=e_(i+1)+e_(i+2). The end errors satisfy e_m>=1, e_(m-1)>=2. Inducting gives e_1>=F_(m+1), e_2>=F_m if m>=2.

Reflect r so e_1=r<=l/2. If r<l/3 then l>3r>2e_1+e_2. Otherwise when m>=2, 2r-l is a strict smaller signed residue, so the second record is at j=2 and l=2e_1+e_2 (all such cases have l>=4). Hence l>=2F_(m+1)+F_m=F_(m+3). For m=1 the same conclusion l>=F_4=3 is trivial. Thus m+1<=k-2 after adding the constant cap.

## Equality: Fibonacci residue r=F_(k-2)

The complete record list is (j,e)=(F_i,F_(k-i)), i=2,...,k-2. To prove this without assuming the continued-fraction theorem, note that the integer vector v_i=(F_i,(-1)^i F_(k-i)) belongs to the congruence lattice {(j,z):z≡r j mod l}: the first two cases are (1,r),(2,2r-l) and the Fibonacci recurrence gives the next. Consecutive vectors have determinant magnitude F_k=l by the initial determinant and recurrence, so they are a basis of this lattice.

There is no lattice point with 0<j<F_(i+1) and |z|<F_(k-i): write it as A v_i+B v_(i+1). Nonnegative coefficients require B=0, which already gives error >=F_(k-i); nonpositive coefficients cannot give positive j. Opposite-sign nonzero coefficients add the absolute signed-residue contributions, giving error >=F_(k-i). Zero coefficients cause no exception. This proves the record list through i=k-2; there error 1 cannot improve in the permitted half interval.

It remains to prove every record wins for a nonempty interval of c, rather than merely appearing on the candidate list. Consecutive crossing parameters are
c_i=pi^2 (e_i^2-e_(i+1)^2)/(sin^2(pi j_(i+1)/l)-sin^2(pi j_i/l)).
The numerators strictly decrease because e_i are consecutive descending Fibonacci numbers: e_i^2-e_(i+1)^2=e_(i+2)(e_i+e_(i+1)); compare consecutive differences. The denominators are nondecreasing: write each as sin(pi F_(i+2)/l) sin(pi(F_(i+1)-F_i)/l). The second factor increases after the initial equal gap, and the first grows up to the final crossing, at which its argument is pi F_(k-1)/l, supplementary to pi F_(k-2)/l, so the final first factor equals its predecessor. At k=5 there is just one crossing. Even when two denominators coincide (e.g. l=8), the strictly decreasing numerators make c_i strictly decrease. As c increases the minimizing line visits every record in reverse order, each with positive length. Finally the constant cap intersects the first record at c_0=pi^2(l^2-e_1^2)/sin^2(pi/l), strictly above c_2 (for the pair j=1,2); numerator is larger and denominator smaller since sin^2(2pi/l)>2sin^2(pi/l) for l>=5. Thus cap also has a positive interval.

This provides a sharp logarithmic sequence of actual spectral switches, not only a candidate count. The noncoprime zero case needs its own initial bookkeeping, and this proof makes no claim about general dynamical contractions or numerical coincidence.
