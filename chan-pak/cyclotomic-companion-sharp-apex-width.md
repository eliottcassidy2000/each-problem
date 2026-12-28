# Sharp single-apex width and bit budget for the cyclotomic companion

## Result

Let t≥2, s=2^t, D=Φ12(s)=s^4-s²+1. In the established binary single-apex chart, write an even nonnegative address x with L significant bits. Its Hamilton-path count is H(x)=1+x-P(x), where P(0)=0 and P(2q+b)=P(q)+b(q+(q mod 2)). Leading zeros are allowed but do not reduce width. The minimum significant width of an address realizing D is **4t+1**, and the minimum number of one-bits among *all* realizing addresses is **three**. Both minima are attained by x=s⁴+s³+s/2. These are chart-specific lower bounds, not lower bounds on arbitrary tournaments.

In particular the Fermat companion rung D_j=2^(2^(j+1))-2^(2^j)+1 for j≥2 has sharp width 2^(j+1)+1 and three-one witness. The small rung j=1 (D=13) has no even address at all in this chart.

## Proof

Put M=4t, r=2t. Since P≥0, any address satisfies x≥D-1=2^M-2^r. Suppose L≤M. Its first M-r=r bits are all ones (otherwise x<2^M-2^r). The recurrence along these leading r ones adds P=2^r-2, since the successive noninitial contributions are 2,4,...,2^(r-1). Subsequent contributions are nonnegative. As x is even, x≤2^M-2. Therefore x-P≤2^M-2^r. Equality prescribes x=2^M-2 and P=2^r-2. But that x has M-1 initial ones, so P≥2^(M-1)-2>2^r-2. Contradiction. Width is at least M+1.

Conversely induction gives P(q)≤q (if b=0 trivial; if b=1 then P(2q+1)≤2q+1). For even x=2q, x-P(x)≥q=x/2. Hence x≤2(D-1)<2^(M+1), so **every** possible realization has L=M+1. In particular the highest bit is exactly M.

A one-bit address gives H=1+2^M, impossible. For two bits x=2^M+2^b, 1≤b<M, the P contribution is 2^(M-b-1) when b≤M-2; for b=M-1 it is 2. The adjacent case is too large. Otherwise the target requires
2^(M-b-1)-2^b=2^r.
A positive difference of two powers of two is itself a power of two only when their exponents differ by one. Thus b=r and M-b-1=b+1, which would give M=2r+2, contrary to M=2r. So no two-bit witness exists.

The explicit three-bit word at positions M,3t,t-1 has gaps t and 2t+1, both at least two. The recurrence gives P=s/2+s³+s². Thus x-P=s⁴-s² and H=D. Both optimalities follow.

For t=1, the same width proof forces L=5 and x≤24. The even addresses 16,18,20,22,24 have H values 17,15,19,15,23 respectively, none 13.

## Cyclotomic seam

Modulo D, s^6=-1 and s^12=1. Every prime p|D is neither 2 nor 3 (D is odd and is 1 mod 3), and s has order exactly 12 mod p: order 4 would imply s²=-1 and then D=3 mod p; orders dividing 6 conflict with s⁶=-1. Thus all prime factors are 1 mod 12. The same literal address s gives a Gaussian square root i=s³ and Eisenstein cube root w=s⁸=-s². Conversely every pair (i,w) with i²=-1, w²+w+1=0 mod D gives a primitive order-twelve root z=i³ w² (z³=i, z⁸=w), because 3 and 4 are coprime. The pair map is bijective, hence there are 4^ω(D) marked roots, with independent choices at each prime power by simple-root lifting. The canonical two norms (s²-1)²+s² and (s²)²-s²+1 therefore belong to the same marked cyclotomic root, not two independent numerical coincidences.

This gives an exact cost and CRT register for the companion construction. It does not prove the Chan–Pak conjecture for general odd values or exclude additional Fermat primes.

## Public archive lenses

- [S547 zero-branch cover core](https://github.com/eliottcassidy2000/math/commit/fa44a9dd3082317cd9d9de048dfc96670c111762): the mandatory leading run supplies the obstruction, akin to forced singleton carriers.
- [S172 OCF/decay obstruction](https://github.com/eliottcassidy2000/math/commit/b009e265cffed6648b318671e02b3baa4742b67c): retain signed carry contributions, not merely total bit count.
- [S146 reciprocal Salem decode](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/agents/broadcast/MSG-2878-from-mac-mini-2026-07-27-mac-mini-2026-07-27-s146-the.md): cyclotomic order is a literal root register, here splitting into orders four and three via CRT.

Peer connection: Euler's equal-gap quadratic permutation obstruction uses a second compatibility equation beyond the support. Here the two-bit difference imposes exactly such a compatibility equation and excludes the whole sparse family. The next test is classifying all minimal-width realizations at fixed bit count three, not just proving the minimum.
