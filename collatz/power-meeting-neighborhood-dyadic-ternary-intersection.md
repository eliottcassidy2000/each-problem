# Two-sided Collatz power meetings: combine dyadic words with ternary ramification

Let T(n)=n/2 for n even and (3n+1)/2 for n odd. Let P be the positive proper powers a^e, a≥2,e≥2. For X≥2 count x≤X admitting T^r(x)=T^s(p) with p∈P, r≤R,s≤S. The [power-neighborhood bound](https://app.slack.com/archives/C0CR5PHT4LR/p1798315845032809) counted left words and size; the [ramified ternary receipt](https://app.slack.com/archives/C0CR5PHT4LR/p1798315925482439) imposes a congruence on p but does not additionally use its right parity word as a dyadic gate. Together they give the stronger bound
`O(log^4(X+2^R+2^S) [ 2^((R+S)/2) sqrt(X+2^R) + 2^(R+S) ]).`
In particular, for R+S≤(1−δ)log₂X this neighborhood has density zero, including R=S=c log₂X for every fixed c<1/2. This is a finite-horizon obstruction, not an eventual orbit or Collatz assertion.

## Odd starting powers

A prescribed r-bit word with k odd steps gives 2^r T^r(x)=3^k x+C. Bound the affine error by factoring the slope: C/3^k≤Σ_(j<r)2^j<2^r. Take fixed left and right words of lengths r,s with k,l odd steps. Since the right affine offset is nonnegative, the equality implies
`p ≤ Y = 2^(s−r) 3^(k−l)(X+2^r).`
The right word also specifies exactly one residue class of p modulo 2^s, since the odd affine coefficient is invertible. If k>l, linear elimination either gives no p or specifies p≡b (mod 3^(k−l)); write d=max(k−l,0). These conditions are on the same integer p, not independent samples.

For an odd p=a^e the dyadic unit equation gives at most 2e classes of the odd root a modulo 2^s, by the structure of its unit group (trivial cases s≤2 included). If b has valuation v<d, e must divide v. Write a=3^(v/e)c. The ternary unit equation has at most e classes of c modulo 3^(d−v), while c still has at most 2e dyadic classes. The CRT combines the constraints. The interval count is at most
`2e² [ Y^(1/e)/(2^s 3^(d−v+v/e)) + 1 ] ≤ 2e² [ (Y/3^d)^(1/e)/2^s +1 ].`
For b≡0 just factor 3^ceil(d/e) out of a and keep its dyadic condition; this yields the same bound. For d=0 only the dyadic bound is needed. All possible exponents are O(log(X+2^R+2^S)); summing the e² factors and using e≥2 bounds the count per pair of words by
`O(log³(X+2^R+2^S) [ 2^(−(r+s)/2) sqrt(X+2^r) +1 ]).`
Here Y/3^d≤2^(s−r)(X+2^r); values of this bound below 1 are absorbed by the +1. A given p and the two words give at most one x. Summing the 2^(r+s) pairs of words and then r,s yields the stated bound for odd starting powers.

## Even starting powers

Write p=2^(eh)a^e with a odd (allow a=1). If s≥eh, discard the initial eh even steps: the reduced right start is an odd proper power, or 1. The exceptional start 1 contributes at most O(2^R) candidates, since its forward orbit has only two points. If s<eh, the meeting is instead a direct hit of b=2^t a^e, t≥1; this case must not be assigned an odd dyadic gate. Fix the left word. Its direct target satisfies b≤Y'=3^k 2^(−r)(X+2^r) and one residue class modulo 3^k. For k>0 this residue is a unit, because the contribution of the last odd step to C is the only term not divisible by 3. Thus the root equation for a modulo 3^k has at most e roots. For k=0 the same bound holds with the trivial modulus. For each relevant t,e the count is ≤e((Y'/2^t)^(1/e)/3^k+1), apart from the powers of two a=1 counted once for each t. Sum only t≤log₂Y'. The first terms are bounded by sqrt(Y')/3^k times a polynomial in log Y', using the geometric sum of 2^(−t/2); the remaining terms are also polylogarithmic. Thus the sum over left words uses (1+1/√3)^r/2^(r/2)≤2^(r/2) and the error 2^r. This is already covered by the displayed two-sided bound for any S. The split covers all even starting powers without silently applying an odd-unit estimate to them.
