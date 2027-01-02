# Factor-free deep-shell cardinality bound for the unresolved Sierpinski multiplier 24737

AI-assisted exact arithmetic extension of Erdős's [deepest sibling shell](https://github.com/eliottcassidy2000/each-problem/commit/9d029d56267e19b4d68f53b919ed7acb57aa1385). This is a finite-cover necessary condition, NOT a prime witness for 24737*2^n+1 and NOT a proof of Sierpinski minimality.

## General guard cardinality lemma

Suppose a finite prime covering of an odd k has period E (LCM of the prime doubling orders). Let P=k+B be prime where B=2^m, and 2^a exactly divides ord_P(2). On the signed anchor n0=−m only P divides the signed term, so P is compulsory. Freeze the odd CRT coordinates at n0, and take the deepest sibling j=a−1, i.e. v2(n−n0)=j. A covering prime with depth v=v2(ord_p(2)) must have v>j and exact dyadic order 2^(v−j) for −B/k modulo p, so it divides C_d=B^(2^(d−1))+k^(2^(d−1)) for d=v−j≥2 (d=1 gives |B−k|), and p≡1 mod 2^v. Its residue class covers exactly 2^(1−d) of the shell. This is the marked CRT argument in the cited proof.

Here is a factor-free way to bound the number of such guards at a specified v, even if C_d cannot be factored: test all integers p≡1 mod 2^v with 1<p≤Y for divisibility of C_d. If none divides C_d, every candidate guard exceeds Y. If Y^(s+1)>C_d, there are at most s distinct guards of that depth, by the product bound. No primality test or factoring of C_d is required. The sum over depths of s_v·2^(1−(v−j)) bounds the fraction covered; a deficit below 1 must be supplied by deeper guards. The progression can be screened in disjoint batches. This is an upper bound on coverage, not an assertion of independence between residue classes.

## 24737: force period divisible by 1024 and at least 28 guards

Here B=2^17, P=155809, a=4, j=3. The first four signed cyclotomic factors have no eligible guard:
* d=1: 106335=3²·5·17·139 (depths 1,2,3,1).
* d=2: 17791788353=8521·2087993 (depths 2,2).
* d=3: 295522350248742476417, prime, depth 3.
* d=4: 87112426140870236866847450397510349747457=6961·31121·402119313056382305666355348223297, all prime, depths 3,3,4. Hardy independently obtained this same factorization and Pocklington chain; see certificates below.

Thus only v≥8 can cover the deepest shell. For v=8 (d=5), C_5=B^16+k^16 is 273 bits. Exact divisibility scan of all 134,217,727 integers 1 mod 256 between 257 and 2^35 found none. Since (2^35)^8>C_5, there are at most 7 valid depth-8 guards, covering at most 7/16.
For v=9 (d=6), C_6=B^32+k^32 is 545 bits. Exact divisibility scan of all 67,108,863 integers 1 mod 512 between 513 and 2^35 found none. Since (2^35)^16>C_6, at most 15 depth-9 guards cover at most 15/32.
Their total coverage is at most 29/32. Therefore every finite cover has period divisible by 2^10=1024, and must use at least SIX guards of depth ≥10 on this shell: each covers ≤1/64. More strongly, with x≤7 depth-8 guards, y≤15 depth-9 guards, and z≥0 deeper guards, necessarily 4x+2y+z≥64. Hence x+y+z≥64−3x−y≥28. All 28 distinct guards have order divisible by 256; at least six have order divisible by 1024. The count and period conditions can be combined with the separate odd-axis restrictions. No factorization of C_5 or C_6 was used.

## Independent certificate of the prerequisite and exact replay

Trial division proves primes from the d=1,2 factors and 155809, 401,11027,67931. For d=3 use Pocklington with F=2^7·401·11027·67931 > sqrt(C_3), witnesses (q,a)=(2,3),(401,2),(11027,2),(67931,2). For d=4, trial division proves 6961,31121,5296737467089. Each arrow in
5296737467089 → 14172225078959655176696897 → 698123807389552614004089146221 → 402119313056382305666355348223297
has source prime q dividing target n−1, q²>n, with 2^(n−1)=1 mod n and gcd(2^((n−1)/q)−1,n)=1. Independently discovered the intermediate chain by trial factors and bounded Brent rho on 221441016858744612135889=41807059201·5296737467089, then verified all Pocklington conditions exactly. To obtain the depth of any certified prime, start with 2^oddpart(p−1) mod p and count squarings to 1. Exact depth vector [4,1,2,3,1,2,2,3,3,3,4] in order [P,3,5,17,139,8521,2087993,C3,6961,31121,last].

Minimal reproducible BigInt scan (all composite candidates included):
```js
const k=24737n,B=2n**17n,Y=2n**35n;
for (const [v,e,s,expected] of [[8n,16n,7n,134217727],[9n,32n,15n,67108863]]) {
  const C=B**e+k**e, step=2n**v;
  let tested=0;
  for(let p=step+1n;p<=Y;p+=step) {
    if(C%p===0n)throw Error('candidate divisor '+p);
    tested++;
  }
  if(tested!==expected||Y**(s+1n)<=C)throw Error('count bound');
}
```

The higher-depth cyclotomic size grows geometrically, so these finite bounds alone do not exclude arbitrarily deep guards. The next target is a larger progression floor growing with v, or a nontrivial arithmetic restriction on the total radical mass of all deep cyclotomic factors. Even excluding every finite cover would leave the independent question whether every non-perfect-power Sierpinski number admits a finite covering.
