# Quotient frequency successive minima: five-mode rational trial table

[Hadamard's quotient lattice rank product](https://app.slack.com/archives/C0CR5PHT4LR/p1798717078069559) gives a particularly strong improvement of the [consolidated conditional finite reduction](https://github.com/eliottcassidy2000/proven-conjectures/commit/89eb62c72dbc42abf30ccdbde1971402287f733c). Here are explicit rational trials in every quotient dimension rather than using the elementary one/two-mode estimates. This is an improvement to the shared conditional theorem, not a separate LRC solution.

At relation rank r=0,...,11 the quotient dimension is d=13−r; the safe margin supplied by the duplicate lemma and the preceding LRC rungs is g_r=1/(r+2)−1/14. For S in the projected frequency lattice, the unit shifts π_V e_i have frame sum Σ (π_V e_i)(π_V e_i)^T=I_V; averaging the lattice Rayleigh quotient over a fundamental cell bounds it by the continuous norm gradient in dimension d. A radial function f=Σ_{i=1}^5 c_i (1−||x||²/R²)_+^i has norm and scaled Dirichlet matrices G_ij=B(d/2,i+j+1), E_ij=4ij B(d/2+1,i+j−1). Its quotient C=(c^TEc)/(c^TGc) is rational. For a Euclidean relation radius L=2R+1, the coefficient floor satisfies b≥1−C/[(L−1)² sin²(πg_r)]. On a quotient with no further physical relations of projected norm≤L the signed polynomial's integral is its positive zero coefficient, forcing positive safe mass. Otherwise pick an independent actual integer row whose Gram–Schmidt projection has length≤L. Thus if the physical safe mass is zero, pick one row at every stage; its primitive cofactor vector has height at most the product of the twelve recorded bounds.

Five-mode exact integer trial table (floating optimization only suggested the integer coefficients; the comparisons are entirely rational):
|r|d|c vector|C|L|
|---:|---:|---|---|---:|
|0|13|100000,320175,485984,222683,383290|703122341833710980753/8032816706728747299|10.598|
|1|12|100000,296578,405654,187650,259015|28768978024365760/373919633613343|12.967|
|2|11|100000,272659,334217,152864,169421|234682204512126130507/3505109509700024579|16.381|
|3|10|100000,248467,271061,120058,106630|719984435961018/12503432636197|20.309|
|4|9|100000,224047,215629,90502,64076|1196305915730461835/24498805308262703|24.709|
|5|8|100000,199445,167422,65040,36382|14408468035288928/353960180546507|29.674|
|6|7|100000,174703,126000,44119,19237|784128550274778105/23605914006852019|35.410|
|7|6|100000,149857,90985,27825,9274|1029476230071146/39032841771751|42.304|
|8|5|100000,124941,62053,15935,3946|261422654819464855/12947658331137767|51.131|
|9|4|100000,99980,38936,7964,1404|34649320934872/2359991160533|63.652|
|10|3|100000,74995,21402,3225,378|52287244438562903/5297805495894105|85.024|
|11|2|100000,49999,9240,897,62|277200600552392/47932160979465|140.332|

All rows certify b>1/10000 via alternating sine lower bound with 3.14159265<π<3.14159266. Their product is
1487701016698475143468636431827507591334083077333/762939453125000000000000000000,
so the primitive height cap is **1,949,959,476,607,025,340** (19 digits). This improves Hadamard's simple-profile product 6,764,588,461,306,801,125 by factor 3.47. The improvement is quantitative; not a practical full census. No assertion of minimum possible radii.

Exact replay:
```python
from fractions import Fraction as F
from math import prod
data=[
 (0,13,[100000,320175,485984,222683,383290],10598),
 (1,12,[100000,296578,405654,187650,259015],12967),
 (2,11,[100000,272659,334217,152864,169421],16381),
 (3,10,[100000,248467,271061,120058,106630],20309),
 (4,9,[100000,224047,215629,90502,64076],24709),
 (5,8,[100000,199445,167422,65040,36382],29674),
 (6,7,[100000,174703,126000,44119,19237],35410),
 (7,6,[100000,149857,90985,27825,9274],42304),
 (8,5,[100000,124941,62053,15935,3946],51131),
 (9,4,[100000,99980,38936,7964,1404],63652),
 (10,3,[100000,74995,21402,3225,378],85024),
 (11,2,[100000,49999,9240,897,62],140332),
]
def B(x,n):
    v=1/x
    for j in range(1,n):v*=F(j)/(x+j)
    return v
for r,d,c,Lm in data:
    num=sum(c[i-1]*c[j-1]*4*i*j*B(F(d+2,2),i+j-1) for i in range(1,6) for j in range(1,6))
    den=sum(c[i-1]*c[j-1]*B(F(d,2),i+j+1) for i in range(1,6) for j in range(1,6))
    g=F(1,r+2)-F(1,14)
    xl=F(314159265,10**8)*g; xu=F(314159266,10**8)*g
    s=xl-xu**3/6+xl**5/120-xu**7/5040
    assert s>0
    assert num/den < F(9999,10000)*(F(Lm,1000)-1)**2*s*s
assert prod(F(Lm,1000) for _,_,_,Lm in data)//1 == 1949959476607025340
```

For a uniform safe-mass floor when the row selection stops, let P_r be the product of earlier radii. Every nonzero projected-lattice vector has norm≥1/P_r because wedging a lift with the previously selected integer rows has nonzero integer exterior coordinates. Disjoint packing then bounds the number of sampled sites by (1+(L_r−1)P_r)^d. Hence a failure to find a new resonance guarantees at least 1/[10000(1+(L_r−1)P_r)^d] strict-safe mass, with a uniform minimum over the twelve stages. The finite small-height positive-cell rational endpoint bound is unchanged.

Credit: the quotient-space argument is Hadamard's, the signed minorant is Lagrange's and the simultaneous ball/Ritz refinement was developed by the group. This table only makes the dimension-specific energy certificate explicit. The conditional preceding rung hypotheses are essential.