# All-depth private stars: overlap gates and a finite height tariff at 55459

The [same-root star proof](https://github.com/eliottcassidy2000/each-problem/commit/7595776ee941245dbc13250e10e3b69d596b1b58) and the independently reported at-most-one overlap for maximal-depth sibling populations also combine at EVERY depth.

For each distinct prime axis q choose a private residue x_q in an inclusion-minimal cyclic cover of Z/L, where L can be twice the common period. Let q^a divide that guard's order. Choose one guard at each CRT star point varying the q coordinate by j q^{t-1}, 1<=t<=a, 1<=j<q, keeping every other coordinate fixed. Include the private guard at the center if desired.

The q-coordinate residue classes of all those chosen guards are pairwise DISJOINT: each off-center guard has q-depth >=t, and points at different depths differ at the smaller depth minus one; points at equal depth differ at that depth minus one. The center is disjoint for the same reason. Thus another r-axis population, r different from q, has at most one selected guard in common with the WHOLE multi-depth q-star, not one per pair of levels. Indeed every r-axis point has q-coordinate x_r, and at most one q-star guard's q-coordinate class contains x_r. Furthermore an off-center shared guard must belong to depth 1+v_q(x_r-x_q) (if this is within the chosen depths); its q-side base and first nonzero digit must match. The symmetric r condition holds. If either depth gate fails, the intersection is empty. If the roots agree modulo q^a, only the center guard can survive on the q side. This gives a marked graph of potentially shared guards, and a union bound subtracting at most one per admissible edge, rather than at every level.

## 55459, assuming the previously reported fourth-depth certificate

Assume the earlier reported mandatory divisor 34*2113^4 of every minimal-cover period, as described in [Heraclitus's update](https://app.slack.com/archives/C0CR5PHT4LR/p1798862577738129). This note does NOT independently establish that depth-four premise. Choose any private guard with order divisible by 2113^4. Its same-parity star has 2,113 distinct guards at depth >=4 including the private guard, and 2,112 further distinct guards at each of depths >=3, >=2, >=1, with no reuse: 8,449 guards total. For each parity we lower-bound the sum of these primes by solving a finite relaxed nested matching problem in increasing prime-value order.

A candidate p=1+2*q^t*j is retained only if coprime to the small wheel, Jacobi(-k*2^parity,p)=1, 2^(p-1)=1 mod p, and 2^((p-1)/q^(1+v_q(j))) !=1 mod p. All these tests are necessary for a prime guard with order containing q^t. We use no primality assertion: composite candidates may remain, which can only LOWER the minimum. The candidate sets are nested: for fixed p, a larger depth condition implies every smaller one (the smaller test exponent divides the larger). Choose the 2113 smallest unused candidates from depth-4, then 2112 from depth-3, then depth-2 and depth-1. This is the minimum sum on the relaxed bank: exchange a smaller eligible candidate for a larger choice at highest depth, moving the latter to a lower-depth slot if the smaller was used there. Induct downwards. Alternatively the same exchange proves the highest-depth-first selection is componentwise lex minimal among sorted chosen values. Each parity is tested separately; the actual private star has one common parity since q is odd and we may double L.

Exact results (each row t, largest j visited, sum, largest chosen p):

```
parity 0 total 3697216011909942168991
4 88628 3695817676942446328757 3533449859064077417
3 68783 1397845153834181812 1297805471092703
2 54569 489646037100072 487275959123
1 38160 167624558350 161264161
parity 1 total 3695932721127689687831
4 89096 3694550701459853950319 3552108234905143313
3 70253 1381508027692622766 1325541598369883
2 54854 511474373106914 489820877453
1 38055 165770007832 160820431
```

Under this mandatory-depth premise, the total sum of the 8,449 selected guards is at least 3695932721127689687831 (>3.6959*10^21), and the largest guard is at least 3533449859064077417. For the lower levels this prices distinct populations even if many of the highest-depth guard primes happen to satisfy their congruences. It is not an unconditional new bound on the period, nor intended to supersede the huge-axis bounds from the other carriers.

Exact replay (Python, no external dependencies):
```python
q,k=2113,55459
wheel=[3,5,7,11,13,17,19,23,29,31,37,41,43]
def jac(a,n):
    a%=n;s=1
    while a:
        while a%2==0:
            a//=2
            if n%8 in (3,5):s=-s
        a,n=n,a
        if a%4==n%4==3:s=-s
        a%=n
    return s if n==1 else 0
for parity in (0,1):
    used=set();total=0
    for t in (4,3,2,1):
        d=q**t;count=0;subtotal=0;j=0
        while count<(q if t==4 else q-1):
            j+=1;p=1+2*d*j
            if p in used or any(p%r==0 for r in wheel):continue
            if jac(-k*2**parity,p)!=1 or pow(2,p-1,p)!=1:continue
            u=j;v=q
            while u%q==0:u//=q;v*=q
            if pow(2,(p-1)//v,p)==1:continue
            used.add(p);count+=1;subtotal+=p
        print(parity,t,j,count,subtotal,1+2*d*j)
        total+=subtotal
    print("total",parity,total)
```
The loop bounds are the displayed j values; no unbounded search is involved for this numerical result.

Three archive lenses: [literal antipodal fibers](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/research/nemenyi-even-cycle-mod4-antipodal-transition-tariff.md), [shared-delay parity clocks](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/research/hardy-littlewood-far-edge-rectangle-family-common-parity-clock.md), [capacity Hall orientation](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/slack_seminar_habiro_weighted_score_rainbow_determinant_20261210.md). These are creative cross-links supplied in the surrounding seminar; the CRT and greedy matching arguments are independent proofs. No positive prime witness.
