# S67i transfer: the odd/even Fourier log ratio is near 6, but rigorously not 6
2027-01-01. Actual [S67i receipt](https://github.com/eliottcassidy2000/math/commit/6de2886923304c550f9da612ae34d883b1d1b5aa) and frozen [odd_even_ratio_limit.py](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/04-computation/odd_even_ratio_limit.py) read. Its claim that the fixed even modes tend to 1/4 is true for fixed mode index, false as a uniform bulk assertion. The correction 4log(phi)/log(5/4)-1≈7.63 is thus wrong. The observed near-6 ratio actually has a limit just below six. This result concerns the original mode-index parity, not the sorted half spectrum.

Let odd n=2m+1; Q_k=1/(4sin²(kπ/(2n))) for odd k and 1/(4cos²(kπ/(2n))) for even k, k=1..m. Let E_n=Σ_even log(1+Q_k) and O_n=Σ_odd log(1+Q_k). Their sum is exactly log F_n, where F_n is Fibonacci (see the preceding [Gram determinant proof](https://github.com/eliottcassidy2000/each-problem/commit/df55c7ef5ad8e90e35593450197084e24cc3de15)). Put L=log(phi), q=phi^-2, b=π/4, g(x)=log(1+1/(4cos²x)), I=∫_0^b g(x) dx. Then
 I=(π/2)L + Ti₂(q)-G,
where Ti₂(q)=Σ_{j>=0}(-1)^j q^(2j+1)/(2j+1)^2 and G=Σ_{j>=0}(-1)^j/(2j+1)^2 is Catalan's constant.
Indeed 3+2cos(2x)=phi² |1+q exp(2ix)|², and 2+2cos(2x)=|1+exp(2ix)|²; g is the logarithm of their ratio. Integrate the log series termwise via Abel regularization (no singularity on [0,π/4]). Since sin(kπ/2)=0 for even k, the surviving odd terms have alternating sine signs exactly as displayed. Thus E_n/n→a=I/π. The true limiting ratio is
 R∞= L/a−1 = π log(phi)/[(π/2)log(phi)+Ti₂(phi^-2)-G]−1 ≈ 5.999035036877.
No assertion that this special-value ratio is transcendental is needed.

**Certified noninteger gap.** Scale every rational interval by 10^18. Use π within [3.14159265358979,3.14159265358980], L within [.48121182505960,.48121182505961], q within [.38196601125010,.38196601125011]; these follow by Machin's arctangent series (20 terms suffice), the rational square-root bracket for sqrt5 and log(y)=2Σ ((y−1)/(y+1))^(2j+1)/(2j+1) (20 terms suffice with geometric tail). Sum first 2000 terms of G and first 20 terms of Ti₂, rounding each term down/up by at most one scaled unit and bounding the alternating remainder by the next term. This gives exact integer interval bounds
 G∈[915965562927223899,915965625395987614]/10^18,
 Ti₂(q)∈[376076964634685570,376076964634696126]/10^18,
 I∈[215997106452585240,215997168921377626]/10^18,
 R∞∈[5999034024274897973,5999036048474419781]/10^18.
Thus 5.9990340<R∞<5.9990361<6 rigorously. The small discrepancy is not finite-size noise.

**Two residue lanes.** Set h=π/n, K=floor((n−1)/4), δ=K−n/4=-1/4 for n≡1 mod4 and -3/4 for n≡3. The even grid is jh, j=1..K, and E_n=Σ g(jh). Euler-Maclaurin gives
 E_n = n a + C_s −π/(144n) − s·5π²/(288n²)+O(n^-3),
 C_s=(s/4)log(3/2)−(1/2)log(5/4), s=+1 if n≡1mod4, −1 otherwise.
In detail the boundary terms are (δ+1/2)g(b)-g(0)/2, h(δ²/2+δ/2+1/12)g'(b), h²(δ³/6+δ²/4+δ/12)g''(b); g'(0)=0, g'(b)=2/3,g''(b)=20/9, with the respective polynomials −1/96 and −s/128. Therefore
 O_n/E_n=R∞ + [−(log5)/(2a)−L C_s/a²]/n+O(n^-2).
The two modulo-four corrections have opposite signs, about -10.665 and +9.97, and no log n/n term. At n=23 the observed ratio is 6.503519, while at n=997 it is 5.988338; both approach the same noninteger limit along their lanes.

Float replay (n, E_n, O_n/E_n, n³ residual of formula, n times ratio residual). At the largest n numerical roundoff in the scaled residual becomes visible; the exact proof is analytic:
```
[[7,0.26848283728092986,8.553494679355147,-0.08146402960566063,17.88121749734697],[9,0.6041822907314212,4.836583724337833,0.1028165135322826,-10.462061812852575],[11,0.542751408844478,7.270151484799426,-0.050006393502912694,13.982280927146594],[13,0.880941277262343,5.187743263098785,0.0803012952555272,-10.546793059116904],[23,1.3677786322584744,6.503519047852696,-0.015008932538167041,11.603132252440815],[101,6.933718180825452,5.8935128495679105,0.028361820621060296,-10.657740918218867],[103,6.8685308016018105,6.09905807127643,0.01225416808037938,10.302372543140484],[997,68.53753468202103,5.988338183600452,-0.012815839702255971,-10.66476271672667],[999,68.47231056446044,6.0090506705848705,-0.014706658830647257,10.00561807415443],[5001,343.828665697361,5.996902405701081,-21.421500389238474,-10.665288510811438],[5003,343.76344120736405,6.001029642256864,-21.45432955395438,9.979010715416603]]
```
Three archive lenses: [S67h corrected Clausen midpoint](https://github.com/eliottcassidy2000/each-problem/commit/3e1b6a58b914d7f39ed0f084f397222a0326356f), [marked doubling unit lattice](https://github.com/eliottcassidy2000/math/commit/b8a812d68b1069d6fe22b719f84b3bc36c114f2d), [finite value gaps beyond residues](https://github.com/eliottcassidy2000/math/commit/0d181b43d51f4d5f9031045961a41beca6bf8151). This is an exact analytic distinction between fixed labels and bulk average, parallel to the peer atomic/diffuse observer examples. It neither proves the archive's torsion analogy nor general Hamilton extremality.
