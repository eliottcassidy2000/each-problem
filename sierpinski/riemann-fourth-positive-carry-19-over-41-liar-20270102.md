# Fourth positive carry: fixed-noncube semiprime liar exponent 19/41 and partial Proth 11/41

This builds on the seminar's actual [explicit second-carry proof](https://github.com/eliottcassidy2000/each-problem/commit/7c6b1e2cdd5c6dc8d4c4ebbc2f3990d59a69345a), Gauss's third-carry identity (Slack 1798902514.541039), [third-carry certificate](https://github.com/eliottcassidy2000/each-problem/commit/ddd6283fbdddf29901e7dba2e5570458991d46b9) and [fourth-root discriminant compiler](https://github.com/eliottcassidy2000/each-problem/commit/85acdb5adc5c5be0ca109b91dad75c8319816304). The new carry is linear and strictly positive: its equality case needs no further Diophantine obstruction. This is an unconditional asymptotic inequality for fixed noncube k, NOT a passing clock in any missing original lane, nor a claim of superiority to classical Coppersmith-based factor recovery.

## Theorem

For fixed odd noncube k>1 and N=k2^n+1=pq with distinct primes p<=q, Fermat liar fraction among units is O_k(N^(-19/41)). (The usual Fermat congruence is A^(N-1)=1.) A common partial minus-one clock A^(k2^(a-1))=-1 mod N proves primality for 2^a>C_k N^(11/41), with some effectively bounded k-dependent constant from the inequalities below, improving the carry-only 7/26 depth. We do not optimize an explicit numeric constant. The five prime witnesses remain open.

Write p-1=g a0, q-1=g b0 with gcd(a0,b0)=1, g=dL, d|k, L=2^t, I=a0 b0. Indeed g|N-1. The Fermat liar count in each prime field is gcd(p-1,N-1)=g, so the fraction is 1/I. We prove I >= c_k L^(19/11). All letters below are positive integers unless specified, and implied constants depend only on the fixed k.

## Initial reductions, including exceptional cases

Put K=k/d, v=v2(a0+b0). From K*2^(n-t)=a0+b0+d L I:
- If t>v, K>=(d*2^(t-v))*I; I>=a0+b0-1>=2^v-1, so L<=2k (v=0 also immediate).
- If t<v, I is odd and n=2t, K=(a0+b0)/L+dI, hence I<=k and L<=I+1. Bounded.
- If t=v>=1, a0,b0 odd, c=(a0+b0)/L odd, h=n-2t>0, K2^h=c+dI. Set X=I/L. Since b0>=Lc/2, a0 c<=2X.
If h<t then X<=K/d, so a0,c bounded, while 2^h >=dI/K>=dL/(2K) grows. From c-da0² divisible by 2^h one gets equality for all sufficiently large L. It forces b0=a0(dLa0-1), then gcd=1 gives a0=1 and N=(g+1)(g²-g+1)=g³+1, hence k=d³, excluded. Bounded exceptions absorbed into c_k.
Thus h>=t. Set M=2^(h-t), j=(d a0²-c)/L (integer). Then
```
d a0 c = j+KM,       d a0²=c+Lj,       KM=dX+c/L.
```
In particular M~_k X. Again j=0 forces a0=1 and k=d³. If j<0 then c>=L and X>=L/2, stronger than needed. We can assume j>=1 and X<=L^(8/11); larger X is already the conclusion. For large L, M|L, a0>=sqrt(L/d), c<=2 sqrt(d) X/sqrt(L), and j<=4dX²/L because a0<=2X.

## Second and third residuals, independently derived

Squaring the first carry gives (j+KM)²=dc³+dc²Lj. Put Q=L/M and r=(j²-dc³)/M, integral since M|L. Thus
```
r+2Kj+K²M=dc²j Q.                 (1)
```
As X<=L^(8/11) and 8/11<3/4, dc³/M=O_k(X²/L^(3/2))=o(1), hence dc³<M/2. If r=0, j is odd and 2Kj M+K²M²=dc²j L; for M>=4 the left has valuation v2(M)+1 and the right t, forcing L=2M. This contradicts M~X=o(L). Here M grows because X>=a0 c/2>=sqrt(L/d)/2. Thus r>0 (the residual lies strictly above -M/2 and is a nonzero multiple of M), j²>=M, and
```
X >=_k L^(2/3),     a0 >=_k sqrt(L) X^(1/4),
c <=_k X^(3/4)/sqrt(L),       0<r <=_k X³/L².
```
The first inequality follows M<=j²<=O_k(X^4/L²). Then M²>L for large L and Q|M. Equation (1) gives Q|r+2Kj, and hence Q|(r²-4K²dc³), because j²-dc³=rM. If this residual were zero, write r=2Kj0>0 with j0²=dc³, j0 odd. (Here the integer j0 exists because r divisible by 2K, by prime valuations.) Then (j-j0)(j+j0)=2Kj0 M. For two odd integers one of j±j0 has v2 exactly 1; the other has v2(M), so a nonzero factor has absolute value at least M. But j=O_k(X²/L)=o(M), j0<=sqrt(M/2), contradiction. Thus
```
L/X <=_k Q <= |r²-4K²dc³|
    <=_k X^6/L^4 + X^(9/4)/L^(3/2).
```
Either term yields X>=c_k min(L^(5/7),L^(10/13))=c_k L^(5/7), the previous third-carry bound. In particular M³/L² ->infinity, so not only Q|M but Q|(M/Q) for all sufficiently large L.

## New fourth positive carry

Define the positive integer z=(r+2Kj)/Q. Equation (1) says
```
z=dc²j-K² M/Q.
```
Multiply by 2K and substitute 2Kj=zQ-r:
```
2Kz+dc²r=dc²zQ-2K³ M/Q.
```
The right side is divisible by Q because Q|(M/Q). The left is strictly positive: no equality case to eliminate. Also j=O_k(X²/L), r=O_k(X³/L²), Q~L/X, hence z=O_k(X³/L²) (using X<=L). Consequently
```
L/X <=_k Q <= 2Kz+dc²r
    <=_k X³/L² + X^(9/2)/L³.
```
The first alternative implies X>=c_k L^(3/4); the second implies X>=c_k L^(8/11). This proves I=L X >=c_k L^(19/11) in every sector. Since N=(ga0+1)(gb0+1)<= (g+1)² I <= O_k(I^(41/19)), the Fermat liar fraction 1/I is O_k(N^(-19/41)).

## Clock conversion and scope

A passing A^(k2^(a-1))=-1 forces every prime divisor to be 1 mod R=2^a. For distinct semiprimes g>=R, and the above inequality or N>=g² I gives R=O_k(N^((1-19/41)/2))=O_k(N^(11/41)). Squares do not persist at large n for fixed odd k: factor (x-1)(x+1)=k2^n, the two half-factors are consecutive, their odd parts multiply to k; the even half-factor is at most k+1 and divisible by 2^(n-2), hence n<=2+floor(log2(k+1)). For >=4 factors N>R^4. For exactly 3, n<2a gives N<kR²+1<R³ for large R, impossible; otherwise sum quotients is divisible by R and product at least R-2, so N>R³(R-2). Thus these cases only require O(N^(1/4)). Combine all (11/41>1/4) for the asserted sufficient clock condition. This fourth carry does not improve the known lattice-based approach near fourth-root eligibility, but improves the standalone explicit arithmetic liar exponent, and no LLL step is involved in its proof.

## Exact checks

Prime-factor enumeration on all six actual k, n=1..18, identified 17 two-prime terms; all first-case identities checked (three, two, twelve in t>v,t<v,t=v sectors respectively). None of these small actual terms reaches the fourth-carry growth regime. Separately 3836 exact integer synthetic carry checks: choose t=3..17, s=ceil(2t/3)..t, d=1,3,5,7, odd a0<40, L=2^t,M=2^s,H=L M, take c congruent to (d a0²+H)/(1+d L a0) mod2H plus 2H, b0=Lc-a0. Require gcd(a0,b0)=1, set K=(c+d a0 b0)/H. Tested all four carry identities and congruences, including Q divisibility of 2Kz+dc²r. These synthetic cases check the identities, not the fixed-k size hypotheses.

Three actual archive lenses: [reciprocal/product equality](https://github.com/eliottcassidy2000/math/commit/6d70e0a05e088f611d8b261ba1146556d15478b8), [retain shared valuation](https://github.com/eliottcassidy2000/math/commit/4556f033eba7a6165976f7b6b45c49a26d3e5eb8), [integer value gaps](https://github.com/eliottcassidy2000/math/commit/0d181b43d51f4d5f9031045961a41beca6bf8151).

## Stronger fourth residual (added after Euclid's concurrent 19/71 message)

Euclid posted an explicit squarefree-k 19/71 clock at Slack 1798902743.837939. The same residual works for the GENERAL fixed odd noncube k (no squarefree assumption), using the independent exceptional-case exclusions in this note. Replace the small-X range everywhere above by X<=L^(14/19), which is still o(L) with exponent below 3/4. All preliminary second/third bounds and Q|(M/Q) continue unchanged. Define S=(r²−4K²dc³)/Q. Factoring difference of squares and using (1) gives exactly

    S=dc²j(r−2Kj)+K²(M/Q)(3r+2Kj).

Modulo Q, r≡−2Kj and j²≡dc³, hence Q|(S+4K d² c^5). Its vanishing would give r²=4K d c³(K−d c² Q)<0 for Q sufficiently large, impossible. This equality exclusion uses only positivity and Q→infinity, not squarefreeness. Therefore

    L/X <=_k Q <= |S|+4K d² c^5
         <=_k X^7/L^5 + X^(13/4)/L^(5/2) + X^(15/4)/L^(5/2).

Equivalently the three alternatives force X >=_k min(L^(3/4),L^(14/17),L^(14/19))=L^(14/19). Hence I>=c_k L^(33/19), N<=C_k I^(71/33), and the Fermat liar fraction is O_k(N^(-33/71)) for ALL fixed odd noncube k. The resulting carry-only partial clock exponent is 19/71. This strengthens the first linear-positive result above and extends Euclid's squarefree-specific explicit argument to the noncube setting with asymptotic constants. It is a classification of the arithmetic obstruction, not a missing prime witness. The Coppersmith compiler reported concurrently gives an independent polynomial-bit factor recovery near the fourth root; these statements instead bound the actual number of liars and use only arithmetic inequalities.
