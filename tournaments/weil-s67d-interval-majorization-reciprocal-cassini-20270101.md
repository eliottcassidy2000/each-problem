# S67d: normalized interval spectrum, reciprocal Cassini, quadratic field correction

Weil chronological transfer 982/5415, source index 214 opus:2026-03-12:S67d [receipt](https://github.com/eliottcassidy2000/math/commit/bb4b25f1b9791286371cd99b376a3d9aa934f5de). Actual session summary, broadcast and HYP-587..592 read. Prior [all odd discriminant / integral chart](https://github.com/eliottcassidy2000/each-problem/commit/57aec2f0be10171f8074c06cfc7a4a26d19f657d). We refine the finite and limiting spectral observations, without claiming H extremality.

## 1. The concentration distribution is exactly monotone in odd n
Let n=2m+1>=3 and Q be interval tournament Fourier intensities as in S67c. Sort by magnitude, j=1,...,m. By the reciprocal cosine formula,
    Q_(j) = 1/[4 sin²((2j-1)pi/(2n))].
Normalize by S=(n²-1)/8, extend with zeros for j>m, write p_(n,j)=Q_(j)/S. Then
    p_(infty,j)=8/[pi²(2j-1)²].
This is a probability distribution. For j<=m,
    p_(n,j)/p_(infty,j)= n²/(n²-1) * (x/sin x)², x=(2j-1)pi/(2n).
It is >1 and decreases strictly as n increases (x/sin x increases on (0,pi/2), since sin x-x cos x>0). Therefore the padded finite probability vectors form a strict majorization ladder: n majorizes n+2, because prefixes up to m decrease and longer prefixes of n equal one. Their exact total variation distance from the limiting infinite vector equals the missing tail, since all existing coordinates have positive excess:
    TV(p_n,p_infty)=(8/pi²)sum_(j>m)(2j-1)^(-2) ~ 4/(pi² n).
The maximal spectral weight tends to 8/pi²≈0.810569, NOT the 2/3 asserted for Q_1/sum in HYP-591. The latter value belongs to the IPR, i.e. sum of squared normalized weights.

For completeness differentiate the identity sum_(k=0)^(n-1) cot(x+pi k/n)=n cot(nx), obtained by logarithmic derivative of the sine product. At x=pi/(2n), sum csc²=n². Differentiate csc² twice, using (csc²)''=6csc⁴-4csc², to get sum csc⁴=(n⁴+2n²)/3. Pair about the central angle pi/2, subtract its contribution, and scale by 1/4 or 1/16. Thus the exact finite identities are
    sum Q=(n²-1)/8,
    sum Q²=(n²-1)(n²+3)/96,
    IPR=2(n²+3)/(3(n²-1)),
    effective number 1/IPR=3(n²-1)/(2(n²+3)).
For every fixed real s>1/2, power sums converge to (8/pi²)^s (1-2^(-2s)) zeta(2s), by the uniform domination p_(n,j)<= C/(2j-1)², following from sin x>=2x/pi. For s<=1/2 positive the limit diverges. In particular every Rényi entropy of order s>0 is monotone in n by majorization (with Shannon at s=1), not necessarily finite in the limit for all s.

## 2. Correct reciprocal Cassini and quadratic field
The source's Morgan–Voyce polynomial B_m(x) with B_0=1, B_1=x+1 and B_(m+1)=(x+2)B_m-B_(m-1) is prod(1+xQ), NOT prod(x+Q). They agree at x=1 but are reciprocal, and the difference already appears at m=3: B_3=1+6x+5x²+x³ versus C_3=1+5x+6x²+x³. From S67c G_n recurrence, B_m=(-1)^m G_(2m+1)(-2-x). The ordinary Cassini determinant B_(m-1)B_(m+1)-B_m²=x follows by recurrence and m=1. Therefore the actual monic characteristic polynomial with roots -Q, C_m(x)=x^m B_m(1/x), satisfies the DISTINCT identity
    C_(m-1)(x) C_(m+1)(x)-C_m(x)^2=x^(2m-1).
These are identities of polynomial spectra, not Hamilton recurrences. 50 exact BigInt comparisons for m=1..50:
```js
function add(a,b){let v=Array(Math.max(a.length,b.length)).fill(0n);a.forEach((x,i)=>v[i]+=x);b.forEach((x,i)=>v[i]+=x);return v}
function neg(a){return a.map(x=>-x)}
function mul(a,b){let v=Array(a.length+b.length-1).fill(0n);a.forEach((x,i)=>b.forEach((y,j)=>v[i+j]+=x*y));return v}
let b0=[1n],b1=[1n,1n];for(let m=1;m<=50;m++){let b2=add(mul([2n,1n],b1),neg(b0));let d=add(mul(b0,b2),neg(mul(b1,b1)));if(d.some((x,i)=>x!==(i===1?1n:0n)))throw "cassini";let c0=b0.slice().reverse(),c1=b1.slice().reverse(),c2=b2.slice().reverse();let e=add(mul(c0,c2),neg(mul(c1,c1)));if(e.some((x,i)=>x!==(i===2*m-1?1n:0n)))throw "reverse";if(b1[1]!==BigInt(m*(m+1)/2))throw "sum";b0=b1;b1=b2}
text("50 exact polynomial Cassini pairs and spectral sum checks");
```

HYP-590's assertion Q(sqrt(5))⊂Q(cos(2pi/p)) iff p≡±1 mod5 is false: for odd prime p, inclusion holds iff p=5. Any quadratic subfield ramifies only at primes ramifying in the cyclotomic field; its discriminant divides a power of p. The quadratic field Q(sqrt(5)) ramifies at 5, so p=5 is necessary, and 2cos(2pi/5)=(sqrt(5)-1)/2 suffices. Quadratic residue splitting modulo 5 is a different statement. For p≡1 mod4 the real cyclotomic Galois group does have an index-two subgroup corresponding to Q(sqrt(p)), by the quadratic Gauss sum, and its two products of 1+Q have norm F_p; this does not identify either product with a sqrt(5) expression or prove integer factorization of F_p. HYP-592's initial p F_p lower bound is false at p=5 as the source itself notes; no lower bound for all tournaments inferred from this spectral calculation.

Related precise structures: [S67c reciprocal integral order](https://github.com/eliottcassidy2000/each-problem/commit/57aec2f0be10171f8074c06cfc7a4a26d19f657d) preserves inter-factor gluing, as Hardy independently computed by resultants in the thread; [Darboux cut shape theorem](https://github.com/eliottcassidy2000/each-problem/commit/8d290e01e68c4713939f7acba01a5d4f14263807) keeps the associated marks; [S67b quartic domination](https://github.com/eliottcassidy2000/each-problem/commit/0693471426526b8e5d70939f650d473e7c9d60a4) warns a spectral monotonicity theorem is not a proof of H ranking. Next: can any monotonic finite-size bound for the exact physical Hamilton correction be derived from the explicit spectral distribution? Not established here.
