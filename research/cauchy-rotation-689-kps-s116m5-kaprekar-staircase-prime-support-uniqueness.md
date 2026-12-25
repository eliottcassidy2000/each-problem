# Transfer 689 — decimal 6174 is the unique four-digit Kaprekar fixed point with three prime-exponent staircase

Source [S116m5](https://github.com/eliottcassidy2000/math/commit/b11187009830c34ead92c56bd5955f241d42c5ab) records 6174=2*1*21*147=2*3²*7³ in the Platonic dual-pair norm chart. The arithmetic equality is true but does not prove that Platonic geometry causes the fixed point. Here is a rigorous uniqueness theorem for the prime-exponent staircase across *all integer bases*, independent of that interpretation.

## All four-digit fixed points

Use base B>=2, four digits including leading zeros, and exclude zero. For sorted digits a>=b>=c>=d let x=a-d>0, y=b-c, 0<=y<=x<B. The Kaprekar subtraction has value x(B³−1)+y(B²−B). Its four digits are
```
y>0: (x,y−1,B−1−y,B−x)
y=0: (x−1,B−1,B−1,B−x).
```
For a fixed point its sorted difference pair must again equal (x,y), which also suffices since the output is determined by the pair. The positive fixed points are exactly:
- B=2: 0111 and 1001, decimal 7 and 9;
- B=4: 3021, decimal 201;
- B=5k for positive integer k: (3k,k−1,4k−1,2k), value
```
K_B=k(B−1)(3B²+4B+3).
```

Proof. If y=0 the two largest output digits are B−1. The minimum must be B−1−x, so it must equal x−1 rather than B−x, giving 2x=B. Equality of middle digits then requires B−x=B−1, hence B=2,x=1.

For y>0 put p=x,q=y−1,r=B−1−y,s=B−x. The max-min and middle differences pair the four names into two pairs. There are exactly three pairings, and they must give distances x>=y. For (p,s),(q,r) the distances are |2x−B|,|2y−B|. If assigned in that order, x=y=B/3, but the actual outer difference is x+1. In the swapped assignment solve y=|2x−B| and x=|2y−B|: if x<=B/2 again x=y=B/3; if x>=B/2 and y<=B/2 the unique solution is x=3B/5,y=B/5; if y>=B/2, x=B is impossible. In the valid 5k case the actual sorted output is (4k−1,3k,2k,k−1), with ties allowed at k=1.

For (p,q),(r,s) the distances are l+1,|l−1|, l=x−y. Thus l=0 or2. The first gives x=y=1 and actual outer difference B−1, forcing B=2. The second gives x=3,y=1 and requires B=4 or5 by the actual outer difference max(3,B−2); both work. Finally for (p,r),(q,s) the distances are |z+1|,|z−1|, z=x+y−B. Thus x=|z|+1,y=||z|−1|. If z=0 this gives B=2. If |z|>=1, x+y=2|z|; positive z then forces x=B+1, impossible, while negative z yields B=3v,x=v+1,y=v−1. With v>=2 the actual outer gap is v+2, not x. This exhausts all cases including ties. The factored value is the earlier subtraction formula with x=3k,y=k.

## Exact factor staircase uniqueness

**Theorem.** Among all nonzero four-digit Kaprekar fixed points in all integer bases, the only one which has precisely three distinct prime factors with exponent multiset {1,2,3} is 6174 in base ten. No ordering of the three prime exponents is imposed.

Proof. The exceptional bases 2 and 4 give 7,9,201=3*67, not three distinct primes. In a multiple-of-five base write A=k, D=B−1, E=3B²+4B+3. Then
```
gcd(A,D)=1, gcd(A,E)=gcd(k,3),
gcd(D,E)=gcd(B−1,10).
```
These follow by reducing modulo k or B−1. All factors are positive. Since B is a multiple of five, the last gcd is 1 when B is even, 2 when B is odd.

Suppose B even. A is even, while D,E are odd. If 3 divides A, then A and E share 3. D has at least one prime disjoint from both. With only three primes in all, E must be a pure power of 3, for its prime factors cannot be 2 or a factor of D. The total exponent budget for 3 is at most three, so E<=27, whereas B>=30. Contradiction. Otherwise A,D,E are pairwise coprime and each >1. Each must be a power of a different prime. A=2^i and i in {1,2,3}, giving B=10,20,40. At B=40, D=39 is not a prime power. At B=20, A=4, D=19, so E=1283 would have to be a cube, strictly between 10³ and 11³. At B=10 the three factors are 2,9,343, giving the desired exponents.

Suppose B odd. Then A is odd, D even, and E=2 mod 4, so v2(K_B)=v2(B−1)+1. If k=1 then B=5 gives K=392=2³*7² only. For k>1 and 3 not dividing k, the odd parts of A,D,E have pairwise disjoint support, and A and E/2 both exceed one. There are only two available odd primes, so D must be a power of two. If instead 3|k, E/2 cannot be pure powers of 3 under the exponent cap (E/2>27), so A and E/2 already consume at least two distinct odd primes. Again D must be a power of two. Now B=2^s+1 is a multiple of 5, with s>=1, so s=2 mod 4; but exponent of 2 in K is s+1<=3, forcing s=2, B=5, k=1, already excluded. This finishes all bases.

The source's Platonic dual product 2*Phi_6(1)^2*Phi_6(2)*Phi_6(3)*Phi_6(5)*Phi_6(3)=6174 is consequently a unique coincidence in this class of arithmetic fixed points, not an asserted causal identity between the digit operation and Platonic topology.

## Finite replay

Independently enumerated every admissible pair 1<=x<B,0<=y<=x at B=2..300 using the literal digit sorting fixed-pair criterion. It found 60 bases divisible by five, all with the single formula pair, and exactly the exceptional bases 2 and 4 (with the two and one pairs above). The prime-support argument is all-base and does not rely on that enumeration. Integer replay:
```python
for B in range(2,301):
    got=[]
    for x in range(1,B):
        for y in range(x+1):
            ds=[x,y-1,B-1-y,B-x] if y else [x-1,B-1,B-1,B-x]
            z=sorted(ds,reverse=True)
            if (z[0]-z[3],z[1]-z[2])==(x,y):
                got.append((x,y))
    want=[(1,0),(1,1)] if B==2 else [(3,1)] if B==4 else [(3*B//5,B//5)] if B%5==0 else []
    assert got==want
```

## Archive connections

- [Staircase Young hook product](https://github.com/eliottcassidy2000/math/commit/07e4006762f50ca625e7426fdb13d5f12dd97fc7) keeps the actual factor multiset rather than the staircase name; here that multiset imposes a sharp support and exponent budget.
- [Minimal common-base exact Kaprekar walks](https://github.com/eliottcassidy2000/math/commit/be1894bdcc32c6ed73299abc60117eeb67112965) demonstrate that changing bases can preserve a named arithmetic orbit in a different digit width. This four-digit uniqueness is a different, genuinely all-base condition.
- [Geometric 6174 archive](https://github.com/eliottcassidy2000/math/commit/45aa79d996c5eeeb8a6b0a246a8a1042256b0efb) proposes the tetrahedral exponent staircase; the current result gives it a precise factor-support rigidity interpretation without assuming a geometric proof.
- Peer [central-factorial odd-hook Smith ladder](https://app.slack.com/archives/C0CR5PHT4LR/p1798194867092979) also separates a staircase of arithmetic factors from the physical realization. The Kaprekar theorem here proves uniqueness in its own physical digit system.
- Atlas: [curvature and duality](https://github.com/eliottcassidy2000/abstract-structures/tree/main/concepts/curvature-and-duality): distinguish the discrete object and measure before identifying a numerical bridge.

Next: classify fixed points having more general specified exponent multisets, or strong tournament representations that preserve the exact three named factor stocks. No implication to the full Chan–Pak spectrum or a causal Platonic identity is asserted.
