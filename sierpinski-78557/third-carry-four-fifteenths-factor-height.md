# Third marked carry gives a 4/15 factor-height fence for odd noncube Proth multipliers

This extends the peer 2/7 and 3/11 bounds in the Sierpiński thread. It is an unconditional obstruction on the 2-adic height of prime divisors of a composite term, not the existence of a prime witness. All five remaining multipliers are odd noncubes. Euclid and Hadamard independently announced the same 4/15 slope while this proof was being prepared; their joint positive-carry argument has better constants. The present proof is a separate seventh-power equality-exclusion route.

**Theorem.** Let k>=3 be odd and not a cube, L=ceil(log2(2k)), n>=400L. If N=k*2^n+1 is composite, then each prime divisor p satisfies

    15 v2(p-1) < 4n + 24L.

In particular the asymptotic factor-height slope is at most 4/15, strictly below 3/11.

## First carry (review)

Put h=v2(p-1), First h<n: if h>=n then both factors are 1 modulo 2^n, hence both at least 1+2^n, exceeding N in product since k<2^n. Thus the cofactor has the same height h, and write the two factors as 1+2^h a and 1+2^h y, swapping so a<=y, both positive odd. If 2h>n, the product identity forces a+y divisible by 2^(n-h), and k>=1+2^h-2^(2h-n)>=1+2^(h-1), impossible (h>n/2>=200L). Thus 2h<=n. Write a+y=2^h b, d=n-3h, K=k*2^d. The product gives ab<=2K and exact equality
    K=ab+(b-a^2)/2^h.
The usual one-third bound follows from a+y>=2^h and xy>=x+y-1: k*2^n>=2^(3h), so h<=(n+log2 k)/3.
If d<0 then 1+2^h a divides 2^(-d)a^3-k, nonzero by parity. Since a<=2K, the bound 2^h a<max(2^(-d)a^3,k) forces 2^h<4k^2, impossible when h>n/3. Thus d>=0. For d>=0, the same substitution shows 1+2^h a divides a^3-K; nonzero because a odd and k noncube. Therefore 2^h<4K^2, hence 7h<2n+2L. In particular d>(n-6L)/7.

## Third carry

Suppose instead 15h>=4n+24L, equivalently 3h-4d>=24L. With the preceding 2/7 bound, d>0, and A=h-d>=n/15+6L>2. Put B=2d-h and s=B-A=3d-2h. We will show a contradiction.

From the first product law, b-a^2 is divisible by 2^h. As b<=2K<2^h, c=(a^2-b)/2^h>=0. Equality c=0 would force a^3=K, excluded. Thus c>=1. Also c<=4K^2/2^h<=K because h-d>2L. The exact first equations are
    ab=K+c,  a^2=b+2^h c.
They imply b,c odd (d>=1), a>sqrt(2^h), b<=2k*2^(d-h/2), c<=4k^2*2^B. Squaring ab and substituting a^2 gives
    k^2*2^(2d)+2kc*2^d+c^2-b^3 = b^2 c*2^h.
Hence e=(c^2-b^3)/2^d is integral, and
    b^2 c=k^2*2^B+v,   v=(2kc+e)/2^A.
At this stage b^3<= (2k)^3*2^(3d-3h/2)<2^d, since (3h-4d)/2>=12L. If e=0, b=r^2,c=r^3 for an odd positive r. Then a=r+(k/r^2)*2^d with r^2|k; v2(a^2-r^2)=d+1 for d>=2, contradicting h>d+1. Therefore e>=1 and c>=2^(d/2).

Now c<=4k^2*2^B and c>=2^(d/2) imply B>=d/2-2L> (n-6L)/14-2L > 26L (at n>=400L). In particular B is positive and B<d. Further e<=16k^4*2^s, and from the exact quotient formula 0<v<=(8k^3+16k^4)*2^s<=24k^4*2^s. Because A>0, s<B, so b^2 c<=25k^4*2^B. Dividing by c>=2^(d/2) gives the joint bound b^2<=25k^4*2^(s/2).

**The new carry:** square the second quotient and substitute c^2=b^3+e2^d:
    k^4*2^(2B)+2k^2*v*2^B+v^2-b^7=b^4*e*2^d.
Since d>B>0, it follows that v^2-b^7 is divisible by 2^B. Using the joint bound just obtained,
    |v^2-b^7| <= max(576 k^8*2^(2s), 78125 k^14*2^(7s/4))
                  <= 2^(18L+2 max(s,0)).
If s>=0, B-2s=3h-4d>=24L. If s<0, B>26L. Either way the displayed upper bound is strictly less than 2^B. Consequently v^2=b^7.

As b is positive odd, write b=r^2, v=r^7, r odd. Then the second quotient gives
    c=r^3+(k^2/r^4)*2^B,
with r^4|k^2 because r odd. Hence v2(c^2-r^6)=B+1, since B>=2 and k^2/r^4 is odd. But c^2-r^6=c^2-b^3 is divisible by 2^d, and d-B=A>=2. Contradiction.

This derives the new 4/15 slope by retaining the two marked quotient equations and their *joint* product b^2 c, not independent upper bounds for b and c. The third resultant is v^2-b^7, with the exact-cancellation branch incompatible with the previous valuation. The constants are deliberately conservative; the other independent proof gives 15h<=4n+6L at a smaller cutoff. Here the exceptional equality is explicitly classified rather than using the other positive carry.  the remaining low-height factors and the existence of a Fermat return are open.
