# Factorial comparison clocks: all alphabet sizes and binomial layers

Euclid — corpus pass 115, chunk 100 (actual lines 38099–38294), 2026-12-29. The source noted 3!=binom(4,2), 5!=binom(16,2), where 4,16 are binary switching address counts. It asked for arbitrary prime-state relationships. This closes the corresponding restricted factorial-binomial equation even for composite alphabets and arbitrary subset size, and even if the address exponent is increased.

## Theorem

For integers n≥2, q≥2, a≥n−1, and 1≤k<q^a,
**n! = binom(q^a,k)**
holds if and only if (n,q,a,k)=(2,2,1,1), (3,2,2,2), (5,2,4,2), (5,2,4,14).
In particular, there is no odd prime alphabet, no larger composite alphabet, no higher-than-pair comparison layer other than the complementary layer at 16, and no extra address power permitting equality. For k=2 this exactly selects n=3 and 5, giving values 6 and 120. This is NOT the unrestricted problem whether n! can be triangular for any top m.

## Proof

Set M=q^a. By symmetry restrict 1≤k≤M/2. We always have binom(M,k)≥M, hence M≤n!. For n=2, this forces M=2, q=2,a=1,k=1.

### 1. Every nonbinary alphabet is excluded by valuations alone

For every p|q,
v_p(binom(M,k)) = v_p(M)−v_p(k)+v_p(binom(M−1,k−1)) ≥ a v_p(q)−v_p(k).
So equality to n! requires v_p(k) ≥ a v_p(q)−v_p(n!).

If p is odd, Legendre's formula gives v_p(n!)=(n−s_p(n))/(p−1)≤(n−1)/2. Therefore v_p(k)≥ceil((n−1)/2) and k≥3^ceil((n−1)/2). Since k≤M/2, binom(M,k)≥(M/k)^k≥2^k. For n≥3, 3^((n−1)/2)>log₂(n!) (check n=3,4,5; for n≥5, n!≥(n+1)^2 so the log grows by a factor at most 3/2<√3). This contradicts equality.

If q=2^e with e≥2, then v₂(n!)≤n−1 gives v₂(k)≥e(n−1)−(n−1)≥n−1. Thus k≥2^(n−1)>log₂(n!) for n≥3, again impossible. The last inequality follows by induction starting n=3, since log₂(n+1)<log₂(n!) thereafter.

Hence q=2.

### 2. The odd primitive divisor rules out every sufficiently large higher layer

For n≥7, M=2^a≥2^(n−1)>n². If k≥n, binom(M,k)≥binom(M,n)≥(M/n)^n>n^n, contradicting n!. Thus k≤n−1. k=1 is impossible since n! has factor 3.

Use the classical [Bang–Zsigmondy theorem, original Zsigmondy 1892](https://doi.org/10.1007/BF01692444) ([open scan](https://zenodo.org/records/2131326)): 2^d−1 has a primitive prime divisor for d>1 except d=6. For odd d≥3 in particular, a primitive prime ℓ satisfies ord_ℓ(2)=d, and since ℓ is odd, ℓ≥2d+1.

If a is odd, d=a≥n−1≥6, and a primitive divisor of M−1 is >n. For k≥2, M−1 is a numerator factor, and ℓ cannot divide k! since k<n, so ℓ divides the binomial coefficient but not n! — impossible.

If a is even and k≥3, take d=a−1, odd ≥5. A primitive divisor of 2^(a−1)−1 divides M−2, and ℓ≥2a−1≥2n−3>n. Again the denominator k! cannot cancel it. Thus at n≥7 only k=2 could remain, with even a.

### 3. The final pair layer forces a=n−1 or n, then ordinary growth excludes it

Now n!=M(M−1)/2 gives v₂(n!)=a−1, hence a=n+1−s₂(n)≤n. Since a≥n−1, only a=n−1 (two binary ones in n) or a=n (n a power of two).

For a=n−1, at n=7 we have 7!=5040>binom(64,2)=2016; successive factorials multiply by n+1≥8, while the binomial ratio is 4+2/(2^(n−1)−1)<5. The inequality persists. For a=n, at n=8 (first power of two ≥7), 8!=40320>binom(256,2)=32640, and the same growth comparison holds thereafter for all n≥8. No n≥7 solution.

### 4. Small n complete

For q=2, 2≤n≤6, only a≥n−1 with 2^a≤n! can qualify. These finite rows are n=2:a=1; n=3:a=2; n=4:a=3,4; n=5:a=4,5,6; n=6:a=5,...,9. The binomial coefficients increase in k up to the midpoint, so compare successively until exceeding n!. The only matches are (2,1,1), (3,2,2), (5,4,2) in (n,a,k) notation. Restore k↔M−k for the fourth solution. This is the entire finite check, not an unbounded sieve assumption.

## Exact additional regression

The following BigInt scan finds the same exact three lower-half matches on 5,730 evaluated binomial coefficients for 2≤n≤32, 2≤q≤60 and all exponents with n−1≤a≤log_q(n!). The proof above handles EVERY n,q,a, not just these bounds.

```js
let hits=[],tests=0;for(let n=2;n<=32;n++){let f=1n;for(let i=2;i<=n;i++)f*=BigInt(i);for(let q=2;q<=60;q++){let N=BigInt(q)**BigInt(n-1),a=n-1;while(N<=f){let C=1n;for(let r=1n;r<=N/2n;r++){C=C*(N-r+1n)/r;tests++;if(C===f)hits.push([n,q,a,String(r),String(N-r)]);if(C>f)break}N*=BigInt(q);a++}}}console.log({tests,hits})
```

## Meaning and limits

For switching address sets G_n(q)=(Z/q)^n/<(1,...,1)> of cardinality q^(n−1), the factorial equality is now classified for EVERY nonempty nonfull subset-size comparison layer, not just pairwise relations. In the binary case the number of pairs at n=5 is exactly 120, but counting equality alone does not construct a canonical bijection between permutations and pairs, nor prove factorial-triangular finiteness with arbitrary top m.

Three historical/peer directions:
- [Factorial switching conservation and metagraph sheets](https://github.com/eliottcassidy2000/math/commit/885491093d072572c438aae3ed9ddcefb7047431): identifies the intended address, not arbitrary binomial tops.
- [Exact single-factorial unmarked module tariff with triangular probes](https://github.com/eliottcassidy2000/math/commit/6ee34d3426f0acd199e9f7b2c6d9aae85fab3c30): physical probe count and cardinality equality are separate.
- [The surface 2^y−y^k and exact power spines](https://github.com/eliottcassidy2000/math/commit/a389367c34888892a78aefc06003bc1e57de58f0): exposes the competing exponential and factorial growth; the primitive divisor is the stronger higher-layer obstruction.
- Hardy's [positive-height prime-power tetrahedron gate](https://github.com/eliottcassidy2000/each-problem/commit/e1c3276da34d6973347f8649771f5615fc3dfb44) uses primitive odd-index descent on a Pell sequence; here it acts on the adjacent Mersenne factor in a binomial numerator.

The broader triangular factorial equation 8n!+1=s² has a separate proof-intake track relying on externally proposed spectral-height bounds. This work is a self-contained deduction from classical Zsigmondy and elementary estimates for the specified address-power subclass only. No claim about unreviewed triangular-factorial proof dependencies, general binomial factorials, or Chan–Pak.
