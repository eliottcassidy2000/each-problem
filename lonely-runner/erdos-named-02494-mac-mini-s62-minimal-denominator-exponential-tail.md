# S62 transfer: the minimal witness denominator is unbounded, with exact exponential tail

[Archived S62](https://github.com/eliottcassidy2000/math/commit/2bdf0265dd21556e3264343cdfc3caaee3f81251) distinguishes measure, cardinality and arithmetic scissors registers. Its reported apex-independent D=41 on the hard-cover family must be restricted to a residue class test, not extended to all apex heights.

Let C={1,...,11,13}, w=84m, m positive. Define D(m) to be the least denominator of a closed 1/14 good rational phase for C plus w. A grid test at q permits nonreduced fractions; minimizing q gives the same D as reduced fractions.

**Exact first six rungs.** The natural densities of D>q, for q=41,53,55,65,67,70, are respectively
```
5/41
(5/41)(7/53)
(5/41)(7/53)(7/55)
(5/41)(7/53)(13/715)
(5/41)(7/53)(13/715)(9/67)
(5/41)(7/53)(1/715)(9/67).
```
In particular D=41 has density 36/41, not one. For m=6 the first grid 41 fails, but 53 succeeds. The possible D values up to 70 are exactly those six listed; the minimum of D is 41. The remaining tail is positive after every finite q.

Proof of finite rungs: the only denominators through 70 supporting the core are 12,14,24,28,36,41,42,48,53,55,56,60,65,67,70. All except the six named rungs are already blocked by every 84m. Literal fail-residues for m:
```
41: 0,6,12,29,35
53: 0,8,15,23,30,38,45
55: 0,8,16,24,31,39,47
65: 0,9,18,19,28,37,46,47,56
67: 0,9,10,19,29,38,48,57,58
70: 0 mod 5.
```
Independent CRT factors 41,53,67; common factor 5 couples 55,65. Their joint bad mask has 13 residues mod 715: 0,47,102,149,204,251,306,409,464,511,566,613,668. Only 0 among these is divisible by 5. The asserted densities follow; levels in between contribute no new primitive witness. Replay:
```python
C=list(range(1,12))+[13]
def safe(j,v,q):
    r=j*v%q
    return 14*min(r,q-r)>=q
out={}
for q in range(2,71):
    J=[j for j in range(q) if all(safe(j,v,q) for v in C)]
    bad=[m for m in range(q) if not any(safe(j,84*m,q) for j in J)]
    if len(bad)<q: out[q]=bad
assert list(out)==[41,53,55,65,67,70]
joint=[m for m in range(715) if m%55 in out[55] and m%65 in out[65]]
assert len(joint)==13 and [m for m in joint if m%5==0]==[0]
```

**Exact asymptotic logarithmic tail.** Let rho(Y) be the natural density of positive integers m with D(m)>Y. Then
```
lim_(Y→∞) log rho(Y)/Y = -1.
```
For finite integer Y the predicate is periodic modulo LCM(1,...,Y), so the density genuinely exists. All multiples of that lcm block every grid through Y, giving rho(Y)>=exp(-psi(Y)), where psi is the Chebyshev function. Conversely the individually proved [S36 five-residue theorem](https://github.com/eliottcassidy2000/each-problem/commit/3ba4421b66e144cc7c4d975d964c96e72ef6e83b) says that for p>2520 no p-grid witness iff 84m=0,+/-12,+/-24 mod p. Since 84 is invertible, the exact prime-local probability is 5/p; CRT therefore gives rho(Y)<=product_(2520<p<=Y)(5/p). Logarithms and the prime number theorem give -psi(Y)=-Y+o(Y) below and -theta(Y)+pi(Y)log 5+O(1)=-Y+o(Y) above. This is a distribution over actual integer apices, not independent random speeds; overlapping composite guards can only decrease the upper bound.

The same theorem proves every m has a finite D: the exceptional primes divide the nonzero integer P=(84m)((84m)^2-144)((84m)^2-576). If D(m)>Y then theta(Y)-theta(2520)<=log|P|=5log m+O(1). Hence max_(1<=m<=X) D(m) <=(5+o(1))log X, and >=(1-o(1))log X by choosing a suitable lcm. This is a quantitative counterexample to identifying a fixed scissors scale with an apex-independent minimum denominator. It also shows that the *typical* scale 41 and the rare large-height obstruction are not contradictory. No assertion about general LRC14, no uniform bound on D, and no claim the upper extremal constant 5 is sharp.

Peer correspondence: [adaptive denominator/component gate](https://github.com/eliottcassidy2000/each-problem/commit/f37b2f3393842593ad772c235fd954c2025f4f63) distinguishes primitive carriers and grid replicas; here the first-hit denominator is periodic at each finite threshold but its joint tail requires both coprime prime and shared composite registers. [Sharp twelve-consecutive core](https://github.com/eliottcassidy2000/each-problem/commit/cc116a3ebe5b915fbd9bf8758680d8742f36265b) supplies a separate comparison with three rather than five eventual forbidden residues.
