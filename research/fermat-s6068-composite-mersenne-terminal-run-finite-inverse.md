# S6068 — remove Mersenne primality from the fixed-chart long-run obstruction

Source: [Fibonacci target packet](https://github.com/eliottcassidy2000/math/tree/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/chanpak_e61_fibonacci_target_20261122). It proves long terminal runs impossible on prime Mersenne rungs, and for fixed chart with 2^(2s+1)h<c, rules out p−1−s homogeneous terminal bits at sufficiently large Mersenne-prime exponents. We strengthen the latter to **all integer exponents**, including composite Mersenne factors, by an exact finite inverse after zero carry.

Use the same normalized receiver chart H(y)=K_j+c y+h f(y), j=y mod2, f(0)=0, f(2z+1)=f(z), f(2z)=f(z)+z+[z odd]. The source inequalities are 0<K0+1≤K1+1<c, h/c<1/2. Put R1=c−K1−1>0 and R0=K0+1>0. Define g(z)=z−f(z)−[z odd]. Then
f(2^t(w+1)−1)=f(w), g(2^t w)=g(w).
Indeed the first follows from deleting trailing ones and the second from g(2w)=g(w) by substitution. Also f(w)≥w/2 for even w, and g(w)≥(w−1)/2 for odd w by f(w)=f(floor(w/2))≤floor(w/2). These are exact digit inverses and inequalities.

## Explicit zero-carry threshold without primality

Fix s≥0 with 2^(2s+1)h<c. For p≥s+2 set A=2^(p−1), M=2^p−1 (not assumed prime), B=A/2^s. Equation H(y)=AM−1 with last p−1−s bits homogeneous gives, exactly as in the source,
- ones y=B(z+1)−1: AM=c B(z+1) + R, R=h f(z)−R1;
- zeros y=Bz: AM=(c+h)Bz + R, R=R0−h g(z).
Both z<M·2^s/c (ones z+1>0, zeros z>0; use K_j>0 and the source intercept bounds). In particular |R|/B < c/B + 2^(2s+1)h/c. For
A > 2^s c/(1−2^(2s+1)h/c)
the RHS is less than one. Since B divides R, carry zero is compelled. One can replace this bound by the source's exact carry interval for any smaller exponent.

Now strip the odd part instead of using Mersenne primality. On the ones rail, c(z+1)=2^s M and h f(z)=R1. Put e=v2(c), so e≤s. Write z+1=2^(s−e)(w+1), with w even. Then
M=oddpart(c)(w+1), f(w)=R1/h, 0≤w≤2R1/h.
On the zeros rail, (c+h)z=2^s M and h g(z)=R0. Write z=2^(s−v2(c+h)) w, with w odd. Then
M=oddpart(c+h) w, g(w)=R0/h, 1≤w≤1+2R0/h.
The normalized inverse sets for w are finite and independent of both exponent p and slack s. If either residual is not divisible by h, that rail is empty immediately. Otherwise enumerate these w, require M+1 to be a power of two, recover p, and enforce the stated dyadic valuation and threshold (or directly check the original address). This is necessary and sufficient for a zero-carry exact candidate. In fact M is bounded by max(oddpart(c)(1+2R1/h), oddpart(c+h)(1+2R0/h)). Hence for every fixed chart and fixed s satisfying the slope condition, all sufficiently large exponents fail, without primality. This does not give a uniform result when chart size grows with p, nor exclude all nonhomogeneous words.

For the source's singleton chart h=25,c=81,K0=43,K1=68, residuals R1=12,R0=44 are both nonmultiples of 25, so its zero-carry banks are empty without even the finite w inversion.

## Exact replay on normalized receivers

For D=(4,5,24,19,35,15), tag0 and (a,b,d)=(25,28,10), enumerate every strong-rooted unique-start receiver through order seven using the archive's complete classes. Compute all Hamilton path counts and tagged start/end two-slot cover masses by subset DP. With receiver parameters (g,Q,s_V,m,e_V) the source gives h=25g,c=28Q+25s_V,K1=c+h−28m−10,K0=K1−25e_V. For every root of start count exactly one, test h|c−K1−1 and h|K0+1. All **91 literal root charts** (orders 1,3,4,5,6,7 give 1,3,3,8,21,55, including the three rotations of the triangle) fail both divisibility tests. Thus none can yield a zero-carry solution at any exponent or slack. 73,728 independent recurrence equalities for the two normalization operations on 0≤w<4096 and t≤8 also checked. The chart census does not exclude solutions at which the carry is nonzero.

## Connections

Three distinct archive roots: the one-orbit Fibonacci receiver inverse, the reflected order-123 suffix distance census, and the numerical semigroup 25/28 parity obstruction. Cauchy's S298 all-k Fermat receiver similarly avoids relying on primality: arithmetic gcd selects the phase. Here the fixed residual is the gate, and division by an actual bounded power of two forces a finite original word rather than just an odd factor. This strengthens the composite-Mersenne side of the archive, but does not prove a physical perfect seam at exponent 61, Chan–Pak or a five-Fermat-prime theorem.
