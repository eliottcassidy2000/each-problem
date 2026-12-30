# Exact AP covering-depth distribution, reciprocal-square tail and entropy limit (S602)

Source [S602](https://github.com/eliottcassidy2000/math/commit/7d39d517579f1dacd5f01822183c0916ff6f4372) studies p_k (arc-covering-depth law), observes the arithmetic progression as a low-entropy candidate, and leaves global AP entropy minimality open. This extends that branch with an exact formula for the entire arithmetic-progression distribution at every n, a reciprocal-square tail from the Farey geometry, and the entropy limit. It does not compare all other banks analytically.

Let n≥3, V={1,...,n−1}, threshold1/n. For uniform t∈R/Z let D_n(t)=#{v∈V:||vt||<1/n}. Strict versus weak bad arcs differs on finitely many times only. Write p_r(n)=Pr(D_n=r). The mean is 2(n−1)/n by the first moment, but the full law admits an exact Farey factorization.

## 1. At most two primitive centers, and overlap is only first layer

Each bad arc for v is centered at some reduced fraction a/b (b|v), and the arcs of different v=jb at that center are nested with radius 1/(n j b), j=1,...,floor((n−1)/b). There are φ(b) distinct centers of reduced denominator b on the circle (including one denominator-one center).

For distinct primitive centers a/b,c/d, unwrap across the seam if necessary. If their largest open arcs overlap, their distance |ad−bc|/(bd) is less than (b+d)/(n b d)<2/(bd), since b,d≤n−1. Thus the determinant is exactly1 and b+d>n. If a third primitive center lies between them in that short arc, determinant-one unimodularity implies its denominator is at least b+d (every intervening reduced fraction is a positive integer combination of the two primitive numerator/denominator vectors). Such a center is absent at denominator≤n−1. Therefore no point can be in the large arcs of three distinct centers. To justify the order on a circle, at a point of triple overlap lift each center to within its radius≤1/n, so the extreme centers have separation less than the sum of their radii and the same argument applies.

If a depth-j≥2 arc at a/b overlaps even the largest arc at c/d, we would require d/j+b>n. But jb≤n−1 and d≤n−1 imply d/j+b≤2(n−1)/j≤n−1, contradiction. So the only between-center overlaps come from first-level arcs, and they contribute exactly depth2. Boundary equality is irrelevant to the probability law.

Dirichlet's elementary n-point circular pigeonhole principle gives p_0=0: among 0,t,...,(n−1)t some neighboring pair are within distance≤1/n. Boundary exceptions have measure zero. Hence the primitive largest arcs cover the full circle up to measure zero.

## 2. Exact distribution at all orders

Define T_r= (2/(n r)) Σ_{b≤(n−1)/r} φ(b)/b for r≥1, with empty sum zero. This is the sum of lengths of all depth-r nested arcs across primitive centers. Since first-layer overlaps are pairwise only and cover the circle, their total length is T_1−1. The deeper arcs are disjoint from all other centers, so the complete survival function is
    Pr(D_n≥1)=1,
    Pr(D_n≥2)=T_1−1+T_2,
    Pr(D_n≥r)=T_r (r≥3).
Subtract successive tails to get
    p_0=0,
    p_1=2−T_1−T_2,
    p_2=T_1−1+T_2−T_3,
    p_r=T_r−T_(r+1) (r≥3).

This expresses every exact depth or overlap moment from the one divisor/totient staircase, not an independence model. For example n=4 gives (p1,p2,p3)=(2/3,1/6,1/6); n=6 gives integer counts (214,106,10,6,24) over denominator360; n=14 gives (2674368,1730032,250250,174174,36036,77220,12870,10010,8008,6552,5460,4620,55440) over denominator5045040.

## 3. Limiting distribution and entropy convergence

Use φ(b)/b=Σ_{d|b} μ(d)/d; summing over b≤X gives X/ζ(2)+O(log(2X)) by floor replacement and absolute convergence of Σμ(d)/d². Here ζ(2)=π²/6. Let c=12/π². Then for fixed r,
    T_r→c/r².
More uniformly for 1≤r<n, T_r=c/r²+O(log(2n/r)/(n r)), accounting also for the floor and n−1. The limiting probabilities are
    q1=2−5c/4,
    q2=5c/4−1−c/9,
    qr=c(1/r²−1/(r+1)²) for r≥3.
They sum to1, q1≈0.480182, q2≈0.384723. The tail is a literal reciprocal-square survival function (point mass ~2c/r³), and the entropy limit in nats is the convergent series
    H∞=−q1 log q1−q2 log q2−Σ_(r≥3) qr log qr ≈1.250295451.
This 'pi' is from the totient mean's ζ(2), not an inferred numerical coincidence. The finite law's depth tail is uniformly bounded by 2/r² for r≥3 because φ(b)/b≤1. Hence Shannon entropy converges by a summable majorant O(log r/r²).

A quantitative convergence follows as well. The sum of absolute survival-function differences up to n is O(log² n/n), since Σ_{r≤n} log(2n/r)/r=O(log² n). Taking differences bounds total variation by the same order after grouping the limit's r≥n tail into a single category. On this at-most-n-site alphabet, a coupling with disagreement probability equal to total variation δ bounds the entropy difference by h_binary(δ)+δ log(n−1)=O(log³ n/n); this follows by conditioning on the disagreement bit and at most n−1 alternative outcomes. The grouped limiting tail contributes only O(log n/n²) entropy beyond its aggregate probability, since qr=O(r^-3). So H(D_n)=H∞+O(log³ n/n).

An independent exploratory numerical census of all primitive banks of n−1 speeds from [1,n+10] for n=4..10 (counts 325,1325,4311,12348,31788,75573,167950) found no lower Shannon entropy than AP. This is only floating evaluation of rational depth profiles, not a certified entropy-extremum proof. The formula above is exact for all n regardless of that conjecture.

## 4. Exact small rational replay

```js
const gcd=(a,b)=>b?gcd(b,a%b):a;
function phi(n){let c=0;for(let k=1;k<=n;k++)if(gcd(k,n)===1)c++;return c}
function exact(n){let l=1n;for(let i=1;i<n;i++){let b=BigInt(i);l=l/gcd(l,b)*b}
 let S=Array(n+1).fill(0n);
 for(let r=1;r<n;r++)for(let b=1;b<=Math.floor((n-1)/r);b++)
  S[r]+=2n*BigInt(phi(b))*l/BigInt(r*b);
 let Q=BigInt(n)*l,tail=S.slice();tail[1]=Q;tail[2]=S[1]+S[2]-Q;
 return [Q,Array.from({length:n-1},(_,i)=>tail[i+1]-tail[i+2])];
}
```
In the calculation gcd must return a BigInt when both inputs are BigInt (use `b!==0n` or the generic truth test shown). Every r*b≤n−1 divides the lcm; no truncation occurs. The direct integer event sweep for each AP reproduced the formula through n=15 (and broader replay is straightforward).
