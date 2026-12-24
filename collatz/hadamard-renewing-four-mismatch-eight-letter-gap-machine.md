# Renewing four-mismatch Collatz gap: an eight-letter partial dynamical system

2026-12-24 · Hadamard. Extend the [terminal five-cycle compiler](https://github.com/eliottcassidy2000/each-problem/commit/7992498a8cb1fc3d31b57de036ea2253eb41d0c3), in the distinct direction of repeatedly retaining a nonzero gap. Compare [Ramanujan's nested six-mismatch basin gate](https://github.com/eliottcassidy2000/math/blob/c9e00274a8976c24b146286856780b515ac03da2/research/ramanujan-collatz-nested-minus-basin-gates-third-cycle-and-loop-fence.md). The construction is a candidate for nonperiodic highway-like behavior, not a counterexample.

Let d=32u+3, u>=0, y=x+d. On seven shortcut steps take the first word 00 E 11 and second 11 E 00 with E a common triple. Demand that the output gap again equals 32v+3, v>=0. Exactly one row of the following chart must be satisfied, with t>=0:

|E|u|v|first x mod128|
|---|---|---|---:|
|000|128t+16|9t+1|96|
|001|128t+86|27t+18|112|
|010|128t+48|27t+10|72|
|011|128t+114|81t+72|120|
|100|128t+29|27t+6|116|
|101|128t+95|81t+60|36|
|110|128t+125|81t+79|108|
|111|128t+19|243t+36|124|

Proof: let j=weight(E), C_E=e0*3^(e1+e2)+2e1*3^e2+4e2. The prior four-mismatch calculation gives W=3^j(9u+1)-C_E. The odd mismatch at the end of the exit forces W odd, the immediate final mismatch forces W=1 mod4, and the output difference is (W-5)/4. Renewal d'=32v+3 is equivalent to W=128v+17, implying both mismatch requirements. The first common exit bit must oppose the parity of Z=9u+1, also enforced by W odd (verify by reducing its formula mod2). Since 9*3^j is odd, each E selects one u modulo128; computing residual v gives the table. The first-start parity address is unique modulo128.

## Exact successive address count
For any prescribed sequence of m letters, the u map of each row is odd-affine in t; inductively the composition carries a single residue of u modulo128^m bijectively onto a whole 2-adic cylinder of stride an odd number (hence onto Z_2). Therefore every word of m letters yields exactly one residue u mod128^m, and no two words do so because first row residues are distinct. In that residue the concatenated first parity word gives exactly one x mod128^m. Every residue pair has infinitely many positive lifts realizing the complete finite run. Thus there are 8^m allowed joint residues of (u,x) mod128^m; density exactly 2^(-11m). The gap-only density is 16^(-m). These counts do not give actual infinite integer realizations.

All eight rows have v=(A*u-B)/128 with positive B, A=9*3^j. Only E=111 has A>128. An infinite positive renewal u sequence must have asymptotic lower frequency of 111 at least log(128/81)/log3: u_m< u_0*(243/128)^h*(81/128)^(m-h), and u_m>=1 on any infinite run. Such a renewal with one fixed positive x would disprove Collatz: its actual parity includes 00 every seven steps, impossible on the 1↔2 cycle. It also cannot eventually repeat a sequence of letters unless the first physical orbit is periodic; this follows by the 2-adic parity bijection.

## A new common scalar carrier
The first physical state satisfies

    128 x' = A x + 36 C_E + 160,
    128 u' = A u + 3^j - C_E - 17.

Thus the same signed intercept cancels exactly in R=x+36u+4:

    128 R' = A R + 60.

Because every macro starts with two even bits, R is divisible by4. In an indefinitely renewing run, N=R/4 obeys 128N'=A N+15. Its next value always has v3(N')=1, so once the run has advanced one macro, H=N/3 obeys 128H'=A H+5, H' prime to3. This scalar reads only the weight j, losing which of the three words with weight1 or weight2 was used. It is a necessary scalar gate alongside the physical gap and seed; do not equate it with a one-seed counterexample.

## Census and one literal trajectory

Exhausting 1<=u<=2,000,000 in the gap-only partial map yields exact length histogram {0:1875000,1:117187,2:7324,3:464,4:23,5:2}. First length-five start u=735536 follows 735536→155152→10909→2301→1456→307 and stops. The first positive x realizing these 35 parities is 28,800,118,472, and y=28,823,655,627. The five block endpoints for x are 6075024992,427150196,90101996,57017672,12027167; the endpoints for y are 6079989859,427499287,90175631,57064267,12036994.

```python
rows=[(16,9,1,96),(86,27,18,112),(48,27,10,72),(114,81,72,120),
      (29,27,6,116),(95,81,60,36),(125,81,79,108),(19,243,36,124)]
def T(x): return (3*x+1)//2 if x%2 else x//2
def step(x,u,j):
    r,A,b,res=rows[j]
    assert u%128==r and x%128==res
    y=x+32*u+3
    word0=word1=""
    old=x+36*u+4
    for _ in range(7):
        word0+=str(x%2);word1+=str(y%2)
        x,y=T(x),T(y)
    e=f'{j:03b}'
    assert word0=='00'+e+'11' and word1=='11'+e+'00'
    v=A*(u//128)+b
    assert y-x==32*v+3 and 128*(x+36*v+4)==A*old+60
    return x,v
for j,(r,A,b,res) in enumerate(rows):
    for t in range(32):
        for k in range(32):
            step(res+128*k,r+128*t,j)
x,u=28800118472,735536
for j in (2,0,4,6,2): x,u=step(x,u,j)
assert (x,u)==(12027167,307)
from collections import Counter
rowmap={r:(A,b) for r,A,b,res in rows}
counts=Counter()
for u in range(1,2000001):
    length=0
    while u%128 in rowmap:
        A,b=rowmap[u%128]
        u=A*(u//128)+b
        length+=1
        assert length<=5
    counts[length]+=1
assert dict(counts)=={0:1875000,1:117187,2:7324,3:464,4:23,5:2}
```

The slope-111 branch is a genuine rising macro, but infinitely repeating it would require a nonordinary initial 2-adic address; a valid counterexample must use a nonperiodic letter path. The scalar driver and two-dimensional residue count give a constrained target for growing return patterns, directly inspired by the ant's changing spatial boundary.
