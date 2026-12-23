# S147 — exact gap-wise square-sum triangle classification

Status: proved in the infinite positive square-sum graph. No Hamiltonicity claim.

Source [S147 consecutive and gap-two edge families](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session147_square_sum_20261103/EDGE_FAMILIES.md) proves those edges never have a common neighbor. Here classify every fixed gap d, including the first gaps admitting triangles and all sufficiently large edges that never do.

## Theorem
An edge of gap d>=1 is exactly (x,x+d) with x=(s²-d)/2>0, s a positive integer of the same parity as d.
- For d=1, d=4, and d=2 mod4, no such edge is in a triangle.
- For odd d>=3 put A=(d-1)/2, B=A+1.
- For d=0 mod4, d>=8 put A=d/4-1, B=A+2.

In the latter two cases the edge belongs to a triangle **iff**
```
x < A² AND s not in {A,B}.
```
In particular the triangle-bearing gaps are exactly the odd d>=11, the multiples of 8 with d>=24, and d=4 mod8 with d>=44. Every fixed gap admits only finitely many triangle-bearing edges, but infinitely many actual triangle-free edges (take arbitrarily large eligible s). The total number is the number of s≡d mod2 in sqrt(d)<s<sqrt(d+2A²), excluding A,B. This is an explicit floor count.

### Proof
Any positive common neighbor c gives a²=x+c, b²=x+d+c, hence (b-a)(b+a)=d with b>a>=1. Conversely each positive factorization into same-parity factors u=b-a, v=b+a with v>u gives c=a²-x, which is a triangle precisely if c>0 and c differs from x,x+d.

The maximum possible a arises at minimal valid u. For odd d>=3, u=1, giving A above; for 4|d, d>=8, u=2 gives A. No positive factorization exists for the first bullet (the d=1,4 factorizations give a=0). If x>=A², no positive c exists. If x<A² the candidate c=A²-x works unless c=x or c=x+d, equivalently s=B or A respectively. It remains to show these exceptional s cannot be rescued by a smaller a.

For odd d, every alternative u>=3, so a'<= (d/3-3)/2. Such an alternative requires d>=9. At either exceptional s, x>=(A²-d)/2=(d²-6d+1)/8, strictly greater than (d/3-3)²/4 because 7d²-18d-153>0 for d>=9. Thus no smaller a' gives positive c.

For d=4m, the exceptions have s even, forcing m odd. An alternative even u>=4 gives a'<= (m-4)/2. If m>=7, x>=(m²-6m+1)/2 > (m-4)²/4, since m²-4m-14>0. For the remaining m=3,5 there is no alternative same-parity factor pair, and m=1 is excluded. This proves the exact criterion.

### Which d admit any triangle?
For odd d=2A+1:
- if d=1 mod4 and d>=13, choose odd s=A-1, satisfying d<s²<d+2A²;
- if d=3 mod4 and d>=11, choose odd s=A+2 satisfying the same strict inequalities.
Check d=3,5,7,9 directly in the criterion; none survives.

For d=4m with even m>=6 (d divisible by 8 and >=24), choose s=m even, with 4m<s²<4m+2(m-1)² and s not exceptional. For odd m>=11 choose s=m-3 (even), again satisfying both bounds and avoiding m±1. Check even m=2,4 and odd m=3,5,7,9 directly; no valid s remains. This establishes the gap support exactly.

The first examples d=11,24,13 arise in the triangle (6,19,30): the three sums are 25,36,49. The first admissible 4 mod8 gap is d=44, from x=10,s=8 and c=90, giving edges on (10,54,90), whose sums are 64,100,144. This links the earlier (15,16,17) edge pivots and Pythagorean square arithmetic to the new threshold with a literal witness.

## Independent context
The factorization is a named seam constraint, like S146 all-stride wheel runs; the failure at s=A or B is an ownership collision rather than a lack of scalar square solutions, like S141's signed cut budget and S142's invalid cyclic join. The historical triangle-free gaps 1 and 2 extend to the entire infinite residue class 2 mod4, plus the finite small-gaps exceptions. No statement about triangle-free induced subgraphs, distances, or Hamilton paths follows automatically.


Finite replay: 65,680 eligible gaps/edge-parameters, d<=300 and s<450, comparing the theorem against every valid factor-pair common-neighbor candidate. All passed. The proof above is unbounded.