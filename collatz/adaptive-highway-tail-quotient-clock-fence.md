# The common physical tail does not generally carry the adaptive macro clock

Use the [519 first-return charts](https://github.com/eliottcassidy2000/each-problem/commit/0c67b7171248143f4653f7a82daae049b9400bb9), the [271 two-block last-label pairs](https://github.com/eliottcassidy2000/each-problem/commit/8a74658e7b33c6b6251e453d3748f54d99690495), and the [third-history removal of the fresh last edge](https://github.com/eliottcassidy2000/each-problem/commit/99adae8d70ffe27cd29c3e17fa2cee8f5f6310f7). Impose that the earliest lower seed is 1 mod 3 on each arm (automatic if there is yet another real past block). Count distinct unordered pairs of last labels, not complete histories or endpoints.

Of 271 pairs at gated depth two, exactly 159 persist at gated depth three. Align the two lower output trajectories at the end, and the two upper trajectories at the end, continuing backwards during the *last macro* on each side. The longest shared paired suffix has these counts at depth three:
```
10:4  11:2  12:6  13:4  14:4  15:4  16:12  17:12  18:37  19:37  20:37
```
Here length counts ordinary shortcut edges on each of the two tracks. In only four of the 159 cases does the shared suffix cover the entire shorter macro. Those four have length difference 10 and odd-count difference 6. In the other 155 cases identifying the physical common tail loses even the shorter macro start. The possible paired suffix lengths at depth two were
```
0:1  1:2  3:6  4:6  6:1  7:1  10:6  11:4  12:10  13:12  14:12  15:12  16:26  17:24  18:74  19:37  20:37
```
with 14 whole-shorter cases there. These are counts of label pairs, not frequencies along a seed orbit.

## Composition and check

Use N_r=2^h and A_r=3^k, and one-block chart x=r₀+N_r t→b_r+A_r t. Compose two consecutive charts and gate the first source as in the linked two-block result. For each of the 4,551 gated double nodes, consider the two incompatible last labels' contributing two-block charts whose cylinders contain that node. For any such pair let the endpoint progression be y₀+M t at the deeper modulus. On each arm the two-block input is an exact affine integer x₀+D t, where, for that composed chart x=R+Nu→b+Au,
```
x₀=R+N(y₀−b)/A,     D=NM/A.
```
To insert a third earlier block on that arm, use each of the 519 possible output cylinders B mod 3^j, with the *earliest* input gate encoded in B. Solve the linear congruence D t=B−x₀ mod 3^j; discard if gcd(D,3^j) fails to divide the right side, otherwise divide and keep its one residue modulo 3^j/gcd(D,3^j). The two arms are compatible iff some of their resulting t cylinders intersect; powers of three make this just equality modulo the smaller modulus. The original gate on x₀+D t is still necessary, since that point is now an actual macro output. Conversely, increase t by the common period to make all starts positive. This method checks every depth-three overlap without enumerating 519^3 three-word charts.

For each surviving pair, use a positive common endpoint at the compatible modulus and one more at a full period later. The h-step parity words on both labelled arms are fixed by their chart. Once ordered by final output, each preceding track value is therefore rational-affine in the common endpoint. Agreement on both distinct tests certifies exact equality along the entire progression, and a disagreement certifies failure of an all-progression identity. In fact the suffix table is pointwise here: at the first unequal earlier edge beyond the common suffix, the ordered outputs at the merge point are equal but distinct parity preimages of at least one common positive integer are used. The alternatives are 2z and (2z−1)/3, which cannot agree at positive z. The same argument applies backwards step by step.

## Literal partial-tail witness

At output y=757669208682859378 the two gated three-block histories, written backwards in lower checkpoints, are:
```
y ← 473009156952445054 ← 414793447133416102 ← 363742649071209886
y ← 709513735428667582 ← 622190170700124157 ← 582645390760792990
```
The last labels are reflected (h,k,r₀)=(11,7,190), (12,8,126). Their ordered-by-output strands merge ten shortcuts from the end at (1064270603143001375,354756867714333791). The low-output track has the same predecessor 709513735428667583 on both arms; the high-output track has predecessors 709513735428667582 and 236504578476222527. Thus it is not whole-macro nesting, even after the third gate.

When one macro really does contain the whole shorter paired suffix, the erased prefix has equal odd counts on the two tracks by subtraction. It begins and ends in adjacency, so if its multiplier were >1 it would itself have been an earlier eligible return for the longer chart. Therefore this extra prefix is nonexpanding. In the four nested depth-three cases its multiplier is 3^6/2^10. This explains what can be suppressed in the physical graph and what must remain a clock mark. It does not exclude infinite positive membership of either bank.
