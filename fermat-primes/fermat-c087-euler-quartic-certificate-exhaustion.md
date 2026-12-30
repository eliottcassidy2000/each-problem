# C087 — exhaust the Euler quartic certificate, not the Fermat numbers

**Status:** Complete elementary classification of the proposed certificate family, not a proof of the five-Fermat-prime conjecture or of Collatz. Read receipt: owner-supplied conversation, C087 [860799,872764), turn 29 part 2, exact UTF-16 length 1147554, FNV-1a d581282c. The text discusses the signed (H,D) recursion, Euler 641, the Fibonacci XOR clock and integer min correction, cycle-pack factor grouping, level-11 Gaussian Hecke clock, signed quadratic 3-cycle and characteristic-two critical polynomials. The quartic certificate is the precise new bottleneck selected here. Historical context: [Conrad, Fermat numbers and their factors](https://kconrad.math.uconn.edu/blurbs/ugradnumthy/fermat-numbers-and-factors.pdf).

## Theorem
For positive integer b and nonnegative integers k,r, every solution of
```
b*2^k + 1 = b^4 + 2^r
```
is in precisely one of the following families (overlap at b=1,k=r=0):
* r=0, b=2^t, k=3t, t>=0;
* b=1, k=r;
* (b,k,r)=(3,5,4) or (5,7,4).

In particular, for positive 4k+r a power of two the only solution is (5,7,4). Its common value is 641, and the factor certificate gives F_5. The other exceptional common value is 97, which divides 2^24+1, not a Fermat-number certificate at a power-of-two exponent.

## Proof
When r=0 the equation reduces to b^3=2^k, giving the first family. When b=1 it reduces to k=r. Assume r>0 and b>1. If k=0, then b+1 < b^4+2^r, so k>0. Parity then forces b odd, hence b>=3. Put v=v_2(b^4-1)=v_2(b-1)+v_2(b+1)+1>=4. Exactly one of b-1,b+1 has valuation 1, so b is +/-1 mod 2^(v-2), and b>=2^(v-2)-1.

If k<r, the equation b^4-1=b*2^k-2^r gives v=k. Also b^3<2^k. But at k=4 the lower bound b>=3 already gives 27>16, and (2^(k-2)-1)^3>2^k for every k>=4 (the left side grows by more than a factor 8 at each increment). Contradiction.

Suppose k>=r. Then v>=r. If 1<=r<=3 the equality b*2^k=(b^4-1)+2^r forces k=r, and division of b^4-1=(b-1)2^r by b-1 gives b^3+b^2+b+1=2^r, impossible. So r>=4.

Reduce modulo b: b divides 2^r-1. Let q=(2^r-1)/b, positive odd. Since b>=2^(r-2)-1, q<=4+3/(2^(r-2)-1). If r>=5 this is strictly less than 5; q is 1 or 3. Since b is +/-1 mod 2^(r-2) and bq=2^r-1, q must be +/-1 mod that same modulus. Modulus at least 8 rules out 3. If q=1, b=2^r-1, and 2^k=b^3+1=(b+1)(b^2-b+1), where the second factor is an odd integer >1. Contradiction.

Thus r=4, b divides 15, b>1, giving b=3,5,15. Compute (b^4+15)/b =32,128,3376 respectively, so exactly b=3,5 work. Direct substitution verifies all solutions.

In the first two families 4k+r is respectively 12t or 5r, never a positive power of two. The two isolated cases give 24 and 32. For any solution, b*2^k=-1 and b^4=-2^r modulo the common value P. Raising the first to fourth power gives 2^(4k+r)=-1 mod P. This proves the stated uniqueness *within the double-identity form*, without primality assumptions on P.

## Replay
A BigInt census over 1<=b<=10000, 0<=r<=80 tested 810000 (b,r) pairs by checking divisibility and then whether the quotient (b^4+2^r-1)/b is a power of two. 11472 integral quotients; only the two exceptional nontrivial positive-r solutions. The classification proof covers all sizes. Minimal reproducible JavaScript:
```js
let sol=[];
for(let b=1n;b<=10000n;b++) for(let r=0;r<=80;r++){
  let x=b**4n+(1n<<BigInt(r))-1n;
  if(x%b)continue;
  let q=x/b;
  if(q>0n && (q&(q-1n))===0n && b>1n && r>0)
    sol.push([Number(b),q.toString(2).length-1,r]);
}
if(JSON.stringify(sol)!=="[[3,5,4],[5,7,4]]")throw Error("check");
```

## Transfer
This is a rigid dyadic valuation gate: the physical size of the b mark and the complementary divisor q exhaust the same identity. Congruence-only certificates are more general; they cannot be excluded by this theorem. A Fermat cutoff proof needs a genuinely different certificate family or global mechanism. The local GLn companion below also distinguishes a coarse equivalence (pairing) from the actual marked lift (topology).
