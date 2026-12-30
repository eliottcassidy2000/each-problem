# Reservoir synchronization is O(R^(3/2)); deep carries are exact dyadic rays

Use the [peer's retiming model](https://github.com/eliottcassidy2000/each-problem/commit/3d6fbbf39a2cde3de844e6232db54f6fe2377424): K(0)=0, K(2x)=K(x), K(2x+1)=K(x)+x+(x mod 2), and fixed a,b,t,h1,h2 with h1,h2 positive, h1≠h2. For fixed L and uniformly bounded E, the number of x<2^R satisfying
```
|a x − h1 K(x) + h2 K(x+t) + b + E(x)| ≤ L
```
is O(R^(3/2)). For t>0 the part with carry depth beyond a fixed cutoff is O(R), and without E its entire tail is a union of finitely many explicitly tested dyadic rays. For t<0 swap charts and translate as in the peer's proof. This improves the O(R²) bound for the restricted reservoir; no Chan–Pak coverage follows.

## 1. Two-scale stationary count

For M=2^p, w≥0 and 0≤r<M, let rev_p(r) reverse exactly p low bits and τ_p(r) be its highest bit. Then exactly
```
K(Mw+r)=K(w)+w rev_p(r)+K(r)+τ_p(r)(w mod 2).
```
Indeed each set bit i contributes floor(x/2^(i+1)) and the next bit; the high word contributes w weighted by the reversed low digits, and only the next bit at the seam crosses. Induction gives 0≤K(x)≤x. Also the peer's approximation K(x)=xV(x)+O(1+log₂ x) follows by comparing each floor with its argument, where V is the binary radical-inverse function.

Uniform auxiliary bound: fix d≠0, |c| bounded and a fixed-width interval. The number of integers z<Z whose c z−d K(z) falls in that interval is O(√(Z+1)), **uniformly in the interval center**. On shell 2^u≤z<2^(u+1) split z=2^p w+r with p=floor(u/2). For fixed w, the exact block identity writes the expression as a constant minus d w rev_p(r), plus an error O(2^p) because K(r)≤r. Different r give distinct integers rev_p(r); since w≥2^p only O(1) residues qualify, independently of the interval center. The number of high words is O(2^(u/2)), and summing the shells proves the claim.

Now solve a stationary problem with a fixed center B:
```
|c0 x−d K(x)+B| ≤ L0.
```
On a shell 2^u≤x<2^(u+1) the radical-inverse approximation forces |c0−d V(x)|=O((u+1)2^(−u)). Split off p=max(0,u−ceil(log₂(u+1))) low bits. Multiplying by 2^p, and using 0≤V(w)<1 and 2^p V(x)=rev_p(r)+V(w), shows that only O(1) choices of r occur, and that c=c0·2^p−d rev_p(r) is uniformly bounded. The exact identity leaves c w−dK(w) in an interval of bounded width with a moving center depending on r (absorb the seam parity). Since w=O(u+1), the auxiliary bound charges only O(√(u+1)) per shell. Summing through u<R proves O(R^(3/2)). Small shells and zero cost a constant.

## 2. Retiming and the exact deep-carry rays

Use M=2^p>t. For no carry of the low residue r, both x and x+t have the same high word, so the exact identity immediately reduces to a stationary problem, with fixed coefficient and bounded parity error.

On a carrying residue r≥M−t let r'=r+t−M, v=rev_p(r), v'=rev_p(r'). If the high word has j≥1 trailing ones, write
```
x=M(2Z+1)2^j+r−M,    x+t=M(2Z+1)2^j+r'.
```
Write d=h1−h2, A0=[h1(v+1)−h2 v']/M, and
```
D_r=a(r−M)+2h1+h1 v−h1 K(r)−h1 τ_p(r)+h2K(r')+b.
```
Then the exact expression before adding E is
```
(a−A0)M(2Z+1)2^j
 + (2h1+h2)Z−d K(Z)+h2(Z mod2)+D_r.
```
To see this, at cutoff p+j+1 the low words are r+M(2^j−1) and r'+M2^j, with highest bits 0 and 1. At cutoff p, use K(2^j−1)=2^j−2 and K(2^j)=0 to evaluate their K-values, and then use the exact block identity. At j=0 the resulting fixed low block is covered directly by the stationary bound.

If a≠A0, the exponential first term uniformly dominates the O(Z+1) remainder for all sufficiently large j, so those j contribute nothing. For each of the finitely many remaining j, the same fixed-low-block stationary proof applies. If a=A0, the expression is independent of j. Since 0≤K(Z)≤Z, the nonconstant tail is at least min(2h1+h2,h1+2h2)Z. Thus the eligible Z lie in one explicit bounded interval independent of j. For E=0 test each such Z against the exact expression and retain its entire ray x=M(2Z+1)2^j+r−M for j≥1. Bounded E can only thin this finite bank. The unbounded carry length therefore costs O(R), and only the stationary pieces cost O(R^(3/2)).

Exact replay compared the displayed carry identity against direct K on 52,080 inputs (p=1…5, 1≤t<M, all carrying residues, j=1…4, Z=0…4, (h1,h2)=(1,2),(3,1), and each of resonance and an offset slope 3/M).

Three archive lenses: [small-motif ledger](https://github.com/eliottcassidy2000/math/commit/60cf6a3a64bf232a7a41b741dfeaf69a3e958db2) keeps the low word and next bit as separate registers; [stride-six prefix tariff](https://github.com/eliottcassidy2000/math/commit/27468f6387ace8374e6b2cfac2796e8dfc808e4c) suggests a second cut once the first has isolated a bounded bank; [valuation charges](https://github.com/eliottcassidy2000/math/commit/13a203714934ddd2ceb04f9d6267bba51f6bc99d) distinguish length of a carry from the physical size of its high word.
