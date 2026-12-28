# Transfer 951 — path/cycle mixed gcd and periodic-fugacity transfer

Source [KPS S19e](https://github.com/eliottcassidy2000/math/commit/17694aa9d25a8a46bd1b876ee71f10785677c3e8), following the [cycle-fugacity law](https://github.com/eliottcassidy2000/each-problem/commit/820ba7b6d2edd37fc5925ce16f5b18f0424c161e). The ideal carbon path is a graph model, not a thermodynamic prediction.

Let t be a positive integer, U0=0,U1=1 and U_(j+2)=U_(j+1)+t U_j; V0=2,V1=1 with the same recurrence. Then I(P_n,t)=U_(n+2), I(C_n,t)=V_n for n≥3. The formula at t=2 is U_m=(2^m−(-1)^m)/3. Integer characteristic roots are **not unique to t=2**: X²−X−t has integer roots exactly when t=a(a+1), a≥1, with roots a+1 and −a. Thus the entire pronic fugacity family has U_m=((a+1)^m−(-a)^m)/(2a+1) and V_m=(a+1)^m+(-a)^m. Fugacity two is the first positive member.

## A single exact projective clock supplies both path and cycle arithmetic

For m,n≥1 and g=gcd(m,n),
`gcd(U_m,U_n)=U_g,`
and
`
gcd(U_m,V_n)=
 V_g                 if m/g is even,
 2                   if m/g is odd, t odd, and 3|g,
 1                   otherwise.
`
This joins the earlier trace/trace gcd formula rather than treating the Fibonacci and Lucas occurrences separately.

Proof: M=[[1,t],[1,0]] satisfies M^m=U_m M+t U_(m−1)I for m≥1. Thus modulo an integer divisor D coprime to t, U_m≡0 iff M^m is scalar. Also V_n=tr M^n; trace zero implies M^(2n) scalar unit by Cayley–Hamilton. For D dividing a positive-index U or V, t is invertible mod D because U_j≡V_j≡1 mod t. If D divides U_m and U_n, Bézout gives M^g scalar, so D|U_g. Conversely U_g divides both by taking multiples of a scalar power.

For D dividing U_m and V_n, M^m and M^(2n) are scalar, so M^gcd(m,2n) is scalar. If m/g is odd, gcd(m,2n)=g, and M^n is scalar unit, forcing D|2 by trace zero. Modulo 2 the recurrences show both U_m and V_n are even precisely when t is odd and 3 divides both indices. If m/g is even, gcd(m,2n)=2g and n/g is odd; hence M^n is a scalar unit times M^g, giving D|V_g. Conversely mod V_g, M^g has trace zero, M^(2g) scalar, and therefore V_g divides U_m and V_n. No field assumption is needed. The cases modulus 1 are trivial.

In particular at t=2, U_m is divisible by 7 exactly when 6|m, by the order of −2 modulo 7. Then 3 also divides U_m: the order of −2 modulo 9 is 3. Exact valuations are v3(U_m)=v3(m) and v7(U_m)=1+v7(m) for 6|m, otherwise v7(U_m)=0, by integer LTE. Thus the path sequence never equals 7, and 21 occurs first at m=6, with all subsequent multiples of 7 carrying a factor 21. This is an exact retention and divisibility result, not proof that every other Jacobsthal value is a realized Hamilton count.

## Variable fugacity: arbitrary periodic words

Assign positive integer weights t_1,…,t_l to a ring and repeat the same marked period n times. Its independent-set sum is tr(B^n), where B=Π_i [[1,t_i],[1,0]], by the two-state cyclic transfer (the destination or source convention merely cyclically shifts the list). Put s=tr B, δ=det B, and assume gcd(s,δ)=1. Define U,V by recurrence X_(j+2)=s X_(j+1)−δ X_j with initial U=(0,1), V=(2,s). Then the very same three projective gcd arguments hold with the companion [[s,−δ],[1,0]]: gcd(t,·)=1 is replaced by gcd(δ,·)=1, since U_j≡s^(j−1) and V_j≡s^j modulo δ. Consequently:

* gcd(U_m,U_n)=U_g;
* gcd(U_m,V_n)=V_g when m/g even, and otherwise precisely gcd(2,U_m,V_n);
* gcd(V_m,V_n)=V_g when both ratios odd, otherwise gcd(2,V_m,V_n).

These positive sequence claims apply in the stated positive-period transfer regime (nonnegative transfer with positive off-diagonal and positive trace); they also hold up to signs for more general primitive Lucas recurrences when terms are nonzero. If s is odd, D=s²−2δ is positive and odd, coprime to s and δ. The identity B⁴=s(s²−2δ)B+(δ²−s²δ)I≡−δ²I mod D shows gcd(V_n,D)=D precisely for n≡2 mod4, 1 otherwise. The initial trace residues are 2,s,0,−δs and all nonzero cases are units. Hence the four-phase register survives a nonconstant periodic fugacity when the block trace/determinant is primitive; arbitrary aperiodic lists do not share the single transfer clock. This answers the periodic version of the previous variable-weight question, without assuming chemistry is determined by graph partition values.

Exact checks for constant t=1…20 and m,n=1…64: 163,840 path/path and path/cycle gcd tests, zero failures. Proofs are independent of those finite checks. The arithmetic uses the literal [cycle transfer](https://github.com/eliottcassidy2000/math/commit/1e9ddd9d69d408570f70cb350a41615e231bf5f3), [Jacobsthal alignment](https://github.com/eliottcassidy2000/math/commit/2a5fa818bbf58c5a596ab6a2ccfcd1f09f341d0e), and [projective Frobenius return](https://github.com/eliottcassidy2000/math/commit/3991bfbf9733a92d2af4116e5702d47cbd22647f) themes.
