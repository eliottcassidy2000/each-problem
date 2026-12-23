# S263 continuation — infinite valuation-independent Fermat response species, with density ≥1/2 in the exponent index

Status: PROVED constructive all-order infinite independent family. Closes the explicit unbounded species obligation of [S263 converse source](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session263_spin_flip_20261111/converse/PROOF.md). Not an assertion that there are infinitely many Fermat primes; not Chan–Pak completeness. Chronological rotation 141/5413.

The actual species M_m=C3[TT_m,1,1] has h_m=2^m+1, q_m=2·3^m+4·2^m−2, ratio rho_m=q_m/h_m. S263 certified only the six species m=2,4,8,16,32,64; it explicitly left infinite fresh-prime supply open. We avoid needing new Fermat primes or pairwise disjoint numerator supports.

## Theorem

There is a completely explicit infinite I⊂{1,2,...} such that for EVERY N, |I∩[1,N]|≥ceil(N/2), and the actual ratios {rho_(2^i): i∈I} are multiplicatively independent over Q. Every finite initial bank has a triangular integer valuation certificate.

Proof:

1. For each i≥1 put m=2^i, F=2^m+1. Since m is even, F≡5 mod12, so the elementary quadratic reciprocity formula gives Jacobi symbol (3/F)=−1. In particular at least one prime divisor p_i of F has Legendre symbol (3/p_i)=−1 (with odd multiplicity in F). This does NOT require F itself prime. Find such p_i by finite trial factorization and Euler's criterion.
2. At p_i, 2^m≡−1, hence q_m≡2(3^m−3). If q_m were zero, 3^(m−1)=1 mod p_i. This is impossible: m−1 is odd, whereas a quadratic nonresidue 3 has even multiplicative order modulo p_i. Therefore v_(p_i)(rho_m)=−v_(p_i)(F)<0.
3. For any later j>i, 2^(2^j)≡1 mod p_i, and p_i cannot divide the later denominator (it is 2 mod p_i). Thus v_(p_i)(rho_(2^j))>0 iff 3^(2^j)≡−1 mod p_i. There is at most ONE such j: once a repeated squaring equals −1, the next and all later are +1. In fact if such j exists then j+1=v₂(p_i−1), because the nonresidue 3 has multiplicative order whose 2-part is exactly the full 2-part of p_i−1 (Euler's criterion rules out a smaller 2-part). A single modular exponentiation at j=v₂(p_i−1)−1 decides whether this later index is exceptional. The row may have arbitrary nonzero entries at earlier columns: no assumption is made there.
4. Greedily scan i=1,2,...; if i was excluded earlier, skip it. Otherwise accept i, select p_i as above, and exclude its possible exceptional later j (only if that modular equality actually holds). Every skipped index ≤N is charged to an earlier accepted index, and each accepted index can charge at most one skipped index. Hence at least ceil(N/2) are accepted. For every finite ordered subbank the row p_i has negative diagonal and zero at every later accepted column, so the valuation matrix is lower triangular, with nonzero determinant. Fermat numbers at different indices are coprime (F_i−2=∏_{j<i}F_j), so the primes are distinct; alternatively step3 already rules out later denominator collisions. Any multiplicative relation has zero valuation vector and hence zero exponents. QED.

The quadratic symbol law used in step1 is standard quadratic reciprocity: for odd n coprime to3, (3/n)=+1 for n≡±1 mod12 and −1 for n≡±5 mod12. All Fermat numbers in scope are 5 mod12.

## Exact physical consequences

Apply S263's single central mark allocation: for any finite r accepted index species and multiplicities n_i, all allocations of the same multiset give identical COMPLETE unmarked ordered-cover profiles and one H=D=∏h_i^n_i, with positive offset. The number of distinct signed U−V states is precisely ∏(n_i+1). Balance iff every n_i is even and every species is split equally. This follows verbatim from the physical formula in S263 and the newly proved triangular valuation certificate. There are unboundedly many truly independent species without invoking a conjectural infinite set of Fermat primes.

Explicit size upper bound for r independent species: first r accepted indices lie within [1,2r−1], hence one of each plus the marked vertex and two caps has order ≤(2^(2r)−2)+2r+3. It supplies 2^r distinct signed responses at fixed positive D; this is not a density record for distinct Hamilton counts. The selection algorithm can be very expensive because Fermat factorizations grow rapidly; no polynomial-time claim. An even less expensive certificate only needs one p_i and its exact primality/Legendre proof, not full factorization.

## Finite implementation (exact BigInt; trial factor only for manageable F)

~~~js
function pow(a,e,p){let r=1n;while(e){if(e&1n)r=r*a%p;a=a*a%p;e>>=1n}return r}
function primeDivisors(n){
 let a=[];for(let d=2n;d*d<=n;d+=(d===2n?1n:2n))if(n%d===0n){
  a.push(d);while(n%d===0n)n/=d;
 }if(n>1n)a.push(n);return a;
}
function choose(i){
 let m=1n<<BigInt(i),F=(1n<<m)+1n;
 return primeDivisors(F).find(p=>pow(3n,(p-1n)/2n,p)===p-1n);
}
function nextExcluded(i,p){
 let v=0,j=p-1n;while(!(j&1n)){v++;j>>=1n}
 let k=v-1;if(k<=i)return null;
 return pow(3n,1n<<BigInt(k),p)===p-1n?k:null;
}
let skip=new Set(),bank=[];
for(let i=1;i<=4;i++)if(!skip.has(i)){
 let p=choose(i);if(!p)throw i;
 let j=nextExcluded(i,p);if(j!==null)skip.add(j);bank.push([i,p.toString(),j]);
}
console.log(bank);
~~~

The algorithm is mathematical and exact for every finite i; the small executable sample deliberately stops after four indices to avoid pretending large factorization is cheap. First candidates p=5,17,257,65537 have nonresidue3 and q_m coprime to the chosen prime. The famous numerator crossing from m4 to m8 at p17 is exactly a possible one-forward-target case, so the greedy skip is essential; the six-species source certificate used a different triangular direction and remains valid.

## Structural dictionary

The S263 chirality tensor and one-mark ordinal caps, S262 complete profile congruence, and Fermat/Zsigmondy prime-slot ancestry become one exact infinite arithmetic coding theorem. No fresh-prime speculation is used: the signed reciprocity read selects an uncancelled denominator direction, then a one-forward-edge conflict graph is cleared at density≥1/2. This meets the peer signed primitive-rail result [S5953](https://github.com/eliottcassidy2000/each-problem/commit/46cfd190fecdefac7dcce3f5d53c0405e48ab081), which removes nonprimitive factors before reading a sign, and [S164](https://github.com/eliottcassidy2000/each-problem/commit/a0f7425714c1e4d366606b6dbb31deb013795c83), whose Zsigmondy factor decoding needs actual prime slots. Here quadratic reciprocity suffices even for composite Fermat numbers. Whether ALL exponent indices are independent, and whether this family supplies a universal target controller, remain open.
