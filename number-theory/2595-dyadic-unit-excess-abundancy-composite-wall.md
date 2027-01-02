# Transfer 2595 — exact dyadic unit-excess abundancy wall

S143 actual [script](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/04-computation/farey_perfect_product_obstruction_codex_s143.py), [output](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/farey_perfect_product_obstruction_codex_s143.out), [reflection](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/07-reflections/farey-perfect-product-obstruction-codex-s143.md), [log](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L48144). The source carefully labels its deficiency formula as the prime-q shadow. Here the actual composite side is sharply separated in an all-height interval, including the LRC14 dyadic rail.

## Theorem

Let a=2^k and n≥3, q=na−1. Then:
- If q is prime, aq is deficient, with abundancy exactly 2−(n−2)/q.
- If a≥8 and n≤16a, every composite q makes aq **abundant**.
- If a=4 and 3≤n≤64, the lone composite deficient case is n=62, q=247=13·19 (product 988, deficiency 16).
- In particular on the actual dyadic n=14 rail, for **every** k≥0, a(14a−1) is deficient if and only if 14a−1 is prime, and abundant if and only if it is composite. No perfect case. At a=1 q=13 is prime; at a=2 q=27 and σ(54)=120.

Thus ignoring compositeness reverses the sign of the physical defect in this wide corridor, rather than merely introducing numerical error. This is not a prime-occurrence theorem or a proof of LRC14.

## Proof

Since q is odd, σ(aq)=(2a−1)σ(q). Set M=2a−1. The exact excess is

    σ(aq)−2aq = M(σ(q)−q)−q
               = M·Σ_(1<d|q,d<q)d − a(n−2).

For prime q this is −a(n−2). For a≥4, q≡−1 mod4 implies q is not a square. For composite q choose its smallest prime factor p and set r=q/p. Then p,r distinct positive odd factors, and σ(q)−q≥1+p+r≥1+2√q. Any q≤16a²−12a−1 is abundant: write q0=4M²+2M−3, then 4M²q0−(q0−M)²=11M²+6M−9>0. Hence q0 is below the positive root of q=M(1+2√q); every positive q≤q0 is too. This proves the initial range n≤16a−12.

Now suppose 16a−11≤n≤16a. Then q>(4a−2)², so p+r>8a−4. Since pr≡3 mod4, p+r is a multiple of4, giving p+r≥8a (the marked residue pairing is essential). If p+r≥8a+4, then M(1+p+r)≥(2a−1)(8a+5)=16a²+2a−5>q, so deficiency is impossible. A deficient composite must therefore have p+r=8a. The requirement M(8a+1)<q forces n≥16a−5. Put d=16a−n∈{0,1,2,3,4,5}. Necessarily p=4a−z, r=4a+z with z≥1 and z²=da+1. Moreover r must be prime: for a≥8, z≤√(5a+1)≤a, so p≥3a, r≤5a<p². A prime factor of a composite r would be smaller than p, a contradiction. At a=4 the same inequality follows directly from p≥12,r≤20.

We have reduced all potential composite deficiencies to distinct prime pairs and z²=da+1. The square alternatives for d=1,…,5 and k≥2 are elementary: the consecutive coprime positive integers (z−1)/2,(z+1)/2 multiply to d·2^(k−2).
- d=1,2,4: odd member1, even member2. Gives (d,k,z)=(1,3,3),(2,2,3); d=4 needs k=1. Pairs (29,35),(13,19).
- d=3: odd member3, even member2 or4. Gives (k,z)=(3,5),(4,7), pairs (27,37),(57,71).
- d=5: odd member5, even member4 or6, only4 a power of2. Gives (k,z)=(4,9), pair (55,73).
- d=0: z=1. Both 4a−1 and 4a+1 cannot be prime for k≥2: if exponent k+2 is composite the minus form is composite; if it is odd the plus form is divisible by3. This covers exponent≥4.

Only (13,19) is a pair of primes, and 2·988−σ(988)=16. The argument excludes strict deficiency; exact perfection with this even part requires q=2a−1 prime by Euclid–Euler, impossible for n≥3. Thus all other composite cases are strictly abundant.

## Actual crossing census

A finite scan beginning at the analytic cutoff 16a−11 (n=3 for a=2) identifies the first composite deficient q at each of k=1,…,15:

| k | a | first n | q factorization | deficiency |
|---:|---:|---:|---|---:|
|1|2|13|5^2|7|
|2|4|62|13·19|16|
|3|8|156|29·43|152|
|4|16|275|53·83|152|
|5|32|525|107·157|104|
|6|64|1055|251·269|1352|
|7|128|2145|463·593|5024|
|8|256|4275|853·1283|2392|
|9|512|8712|2111·2113|138368|
|10|1024|16598|4019·4229|110648|
|11|2048|32821|7907·8501|22552|
|12|4096|65982|15569·17359|540832|
|13|8192|132784|30727·35401|4375120|
|14|16384|263070|65437·65867|7667944|
|15|32768|526449|123667·139493|4424696|

Exactly 6,576 directly factored candidates, all smaller n outside the scan covered by the theorem. For each fixed a sufficiently large distinct primes in residue classes 1 and −1 mod a exist by Dirichlet, giving composite q on the rail with divisor-density excess as small as desired. Thus composite deficiency does occur eventually. No uniform bound on the first later crossing beyond the table is claimed; this is a coupled prime-pair problem.

```javascript
function sigfact(n){let x=n,s=1,f=[];for(let p=2;p*p<=x;p+=(p===2?1:2)){if(x%p)continue;let e=0,q=1,z=1;while(x%p===0){x/=p;e++;q*=p;z+=q}f.push([p,e]);s*=z}if(x>1){f.push([x,1]);s*=1+x}return [s,f]}
let out=[],checks=0;for(let k=1;k<=15;k++){let a=2**k,M=2*a-1,st=k>=2?16*a-11:3;for(let n=st;;n++){let q=n*a-1,[s,f]=sigfact(q);checks++;if((f.length>1||f[0]?.[1]>1)&&BigInt(M)*BigInt(s)<BigInt(2*a)*BigInt(q)){out.push([k,n,q,f,(BigInt(2*a)*BigInt(q)-BigInt(M)*BigInt(s)).toString()]);break}if(n>16*a+100000)throw Error("cutoff")}}
if(checks!==6576)throw Error("census");
console.log(out);
```

Three archive lenses: [reciprocal/product equality at42](https://github.com/eliottcassidy2000/math/commit/6d70e0a05e088f611d8b261ba1146556d15478b8), [literal contact constraints](https://github.com/eliottcassidy2000/each-problem/commit/f69b29fd6c8748f921d237f79e42e3cbb289e886), [finite value gaps beyond residues](https://github.com/eliottcassidy2000/math/commit/0d181b43d51f4d5f9031045961a41beca6bf8151). The named modulo-four factor pairing and divisor surplus explain the sign wall, not a common graph edge-count or curvature analogy.
