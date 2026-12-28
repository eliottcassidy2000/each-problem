# Convo passage 52 — no odd integer score in a positive dyadic fruit subdivision

Full passage lines 25,806–26,363 read. The source proves only that even integer score N can occur in a positive dyadic reciprocal fruit subdivision at N=2. The following strengthens this to **every integer score**. We also extend the signed Dottie expansion to its exact analytic threshold. The source's square-shell tensor rank and smoothed prime-mass formulations of Legendre remain reformulations or sufficient conditions; no prime-survivor theorem is inferred.

## All-integer dyadic fruit rigidity

Let x,y,z>0 be dyadic rationals summing to 1, and require their reciprocals to be the three side lengths of a strict triangle (equivalently the source's original fruit variables are positive). Set
N=(1/x+1/y+1/z)/2−3.
Then if N is integral, up to permutation (x,y,z)=(1/4,1/4,1/2) and N=2.

Proof. Write x=A/2^k, y=B/2^k, z=C/2^k with at least one numerator odd and sum 2^k. Exactly two are odd; take A,B odd and C even. Let t=v_2(N+3)≥0, N+3=2^t u with u positive odd. The equation
2^k(AB+AC+BC)=2(N+3)ABC
forces v_2(C)=k−t−1 by comparing valuations (AB+AC+BC odd). Hence z=d/L, where L=2^{t+1}, d odd, 0<d<L. Let v=L−d, positive and odd. Then
x+y=v/L, xy=dv/[L²(ud−1)].
The product xy is dyadic and its numerator dv is odd. Hence ud−1=2^w for some w≥1. Since A,B odd, v_2(xy)=−2k is even; the displayed equation gives w even, so put s=2^{w/2}≥2. Now k=t+1+w/2 and the primitive integer coordinates obey
A+B=vs, AB=dv, C=ds, ud=s²+1.
Because gcd(d,v)=1 (d+v=L is a power of two), every prime dividing v occurs to the same positive valuation in A and B: if two valuations were unequal, the valuation of their sum would be the smaller one, but their product has valuation v_p(v) and their sum has exactly v_p(v). Thus v_p(v) is twice that common valuation. Every prime exponent in v is even, so v is an odd square.

Positivity of the fruit variables yields the strict reciprocal triangle inequality |1/x−1/y|<1/z, equivalently |A−B|s<v. Squaring and substituting sum/product gives
v²s²−4dv < v²/s²,
v(s²−s^{-2})<4d≤4(s²+1).
Therefore v<4s²/(s²−1)≤16/3. The only positive odd square below 16/3 is v=1. It follows that |A−B|s<1, so A=B. Their sum s and product d imply d=s²/4. As d odd and s a positive power of two, s=2, A=B=1,d=1. Then L=v+d=2,t=0,u=(s²+1)/d=5, N=2 and z=1/2. Conversely the stated triple has strict reciprocal triangle inequalities and score 2.

This closes all odd scores as well as the source's even-score case, at unbounded dyadic precision. Any positive integral score other than 2 requires a genuine odd denominator factor in the length fractions; merely increasing dyadic depth cannot work. This is a necessary obstruction, not a construction of score 4.

Exact literal replay: primitive numerator triples with A≤B odd and C even, retaining only the strict triangle cases, through denominator 2^11. 
k=2: 1 positive triples; 1 integer hits [[1,1,2,2]]
k=3: 2 positive triples; 0 integer hits []
k=4: 5 positive triples; 0 integer hits []
k=5: 18 positive triples; 0 integer hits []
k=6: 68 positive triples; 0 integer hits []
k=7: 251 positive triples; 0 integer hits []
k=8: 983 positive triples; 0 integer hits []
k=9: 3867 positive triples; 0 integer hits []
k=10: 15377 positive triples; 0 integer hits []
k=11: 61278 positive triples; 0 integer hits []
The only solution is the primitive denominator 4 triple. Counting each normalized orbit once removes repeated scaling.

## The Dottie ghost has a genuine analytic cutoff, not merely a fourth-order echo

Define x_+(a) by x=cosh(ax), near a=0 with x(0)=1, and x_−(a) by x=cos(ax) with the same normalization. Write y=a x. Lagrange inversion in y=a cosh y gives the exact coefficients
x_+(a)=Σ_{k≥0} c_k a^{2k},
c_k = [t^{2k}] cosh(t)^{2k+1}/(2k+1)
    = (Σ_{j=0}^{2k+1} binom(2k+1,j)(2k+1−2j)^{2k}) /
      [(2k+1)·2^{2k+1}·(2k)!].
Each c_k is strictly positive, c_0=1,c_1=1/2,c_2=13/24. Complex substitution gives x_−(a)=x_+(ia), hence the signed mean is exactly Σ_{j≥0} c_{2j}a^{4j}, and the half-difference exactly Σ_{j≥0} c_{2j+1}a^{4j+2}. No unmarked averaging of branches is used.

Let y_* be the unique positive solution of y tanh y=1 (strictly increasing left side from zero to infinity), and a_*=y_*/cosh y_*. The function y/cosh y increases to that maximum then decreases to zero. Thus for real 0<a<a_* there are precisely two positive hyperbolic fixed points, the smaller attracting and the larger repelling, with multiplier a sinh y=y tanh y. At a=a_* there is one double fixed point; above it none. Numerically y_*=1.199678640257734, a_*=0.6627434193491816.

The Taylor radius of x_+ is exactly a_*. For |a|<a_*, choose 0<r<y_* with |a|<r/cosh r; the map y→a cosh y is a contraction of the complex disk |y|≤r since |a| cosh r<r and |a| sinh r<r tanh r<1. Its fixed point is holomorphic by uniform iteration on smaller parameter disks. At a_* the inverse y(a) of y/cosh y has a square-root branch singularity: g'(y_*)=0 and g''(y_*)<0, because derivative of 1−y tanh y is strictly negative there. Thus the convergent signed expansion has a sharp physical threshold. At the degree scale a=π/180 the two near-one values are 0.9998477415310881 and 1.0001523589933523; their mean exceeds one by only about 5.02622·10^−8. The mean's strictly positive fourth-order residual is not just a truncation artifact.

## Shared structure and limitations

Here the fourth-order Dottie average is an exact even projection of two analytic branches, while the fruit dyadic constraint is an integral denominator obstruction that no smoothing can erase. The source's B-spline Legendre approach requires a lower bound on weighted von Mangoldt mass after subtracting prime powers. Rank noncollapse is not such a lower bound: even if each local CRT axis has many units, the finite shell's trajectory could still avoid all simultaneous units. The fruit result gives a cautionary example of positivity and arithmetic integrality combining much more strongly than a continuous address-space argument. Compare [fruit tetrahedron Smith](https://github.com/eliottcassidy2000/math/blob/main/05-knowledge/results/fruit_tetrahedron_smith_20261206/TETRAHEDRON.md), [dyadic Zeckendorf ternary smoothing](https://github.com/eliottcassidy2000/math/blob/main/05-knowledge/results/dyadic_zeckendorf_ternary_smoothing_20261207/README.md), and [finite-value gaps beyond residues](https://github.com/eliottcassidy2000/math/commit/0d181b43d51f4d5f9031045961a41beca6bf8151). No assertion of a proof of Legendre, Schanuel, or arbitrary integer fruit solvability.
