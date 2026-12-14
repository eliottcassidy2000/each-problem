# Complete Pell orbits for short Type II divisor collisions

**Input and scope.** This reverses the weighted descent in the [sharp universal short Type II count](https://github.com/eliottcassidy2000/math/blob/e1501f012abd1b258115955d2acef891b35a8944/research/erdos_straus_sharp_universal_short_type_ii_pell_descent_20261214.md). Its claim K+floor(K/m) is stronger than our earlier fixed- and growing-rational count bounds. The new result is a complete list of doubled **divisor** residues and their positions, not a lower bound for any particular prime and not a solution of Erdős #242. An actual Type II count also retains the positivity and denominator-order marks of Jiang's parametrization.

## Exact normal form

For m≥4 and L≥1 write q=m²L. Set A₀=B₀=1 and repeatedly apply
```
A_(r+1) = A_r + q B_r,
B_(r+1) = B_r + A_(r+1).
```
For every r≥0 set Y=mL A_r B_r. Then the complete list of collisions u<v among the divisors of Y² modulo mY−1, as Y ranges over positive integers, is
```
(u,v) = (g A_r², g q B_r²),    g | L.
```
Every triple (L,r,g) specifies a distinct row-and-pair. Distinct pairs at the same row give distinct residue classes. In particular, there are τ(L) doubled classes from each (L,r); one can just add when a row admits multiple levels or parameters. The corresponding prime class is p≡−u/Y mod (mY−1). In lowest terms or not, the candidate chart can equivalently be written p≡−A_r/(m (L/g) B_r), because every denominator factor is a unit in that row.

**Why exhaustive.** Use the notation of the cited descent: divide u,v by their gcd g, write the coprime quotients as αs², βt² with squarefree α,β, and put H=Y/(αβst), M=mH. Each step swaps the two coefficient/coordinate pairs after replacing t by t−Mαs, reverses the sign ε on the constant term, and decreases the larger weighted square. The descent proves q_gap=(v−u)/(g(mY−1))=1 and terminates at a smaller square of weight one, ε=+1, i.e. the last positive pair has α=s=1 and t=M. The original sign is also +1; hence this last positive pair is followed by an even number of inverse steps. Reversing one step necessarily swaps and adds the multiple of the other coordinate (it is not a branch choice). Starting at (1,M), every *two* inverse steps preserve these coefficient roles and, with t=M B and s=A, give exactly the displayed update with q=βM². Now put L=H²β. Then q=m²L, Y=mL A B, and the coprime quotients are A²,q B². The permitted common factors g are exactly divisors of Y²/(A²·qB²)=L. The canonical descent and the unique square/squarefree factorization of L give injectivity.

**Direct check of the converse.** Start with q B₀²−A₀²=q A₀ B₀−1. Substitution in the two-step update preserves that identity. Thus gcd(A_r²,q B_r²)=1 (otherwise its prime divisor divides 1), and qB_r²−A_r²=mY−1. The two proposed numbers divide Y² when g divides L, and their difference is g(mY−1). The parent theorem excludes triple collisions; hence two different pairs at one row cannot give the same residue class.

## The first new row and its frequency

Level zero gives the familiar pair (g,gmY), g|Y/m, at each m|Y. Level one consists of precisely the rows
```
Y = m L (1+m²L)(2+m²L),    L=1,2,...
```
so the first non-base row for m=4 is **1224**, with non-base pair (289,5184), in the class p≡−289/1224; the two divisors differ by 4895=4·1224−1. It is the first new row, not merely the first example found: level one increases strictly with L, and every later level is larger than level one at the same L.

For fixed m, the number of rows Y≤K with any non-base pair is
```
m^(-5/3) K^(1/3) + O_m(K^(1/5)).
```
Indeed the level-one polynomial is strictly increasing with leading term m⁵ L³, giving this main term with O_m(1) error. At level two, A₂=1+3q+q² and B₂=3+4q+q², so Y≥m⁹ L⁵. As B_r≥A_r, both coordinates subsequently grow by at least q+1 per level, and hence the sum of the counts of all level-two-and-higher rows is O_m(K^(1/5)) by a geometric series. Repeated rows between levels can only change this error term. Counting **extra doubled residues** with their multiplicities instead gives main term (m^(-5/3)/3) K^(1/3) log K, with O_m(K^(1/3)) error: sum τ(L) at level one by the elementary divisor hyperbola, and at higher levels use the same geometric counting with the factor O(log K).

Direct independent divisor enumeration verified the complete named-pair census for 216,000 (m,Y) rows (4≤m≤12, Y≤24,000), including 254,474 pairs. The proof gives all rows without this cutoff. The next existence obligation is different: show an arbitrary prime has *some* row where its residue is one of the single or doubled divisor classes, or supply a Type I witness. Classifying doubled cases alone cannot force that.
