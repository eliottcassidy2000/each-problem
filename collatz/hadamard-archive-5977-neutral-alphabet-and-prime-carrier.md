# S5977 — larger neutral proof alphabet, prime order-36 square carrier, and near-optimal capacity

[Source: Collatz descent packets](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/collatz_size_descent_packets_20261209/README.md) and [carrier](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/collatz_size_descent_packets_20261209/CARRIER.md). The archived bank had twelve seven-vertex code atoms and a prime order-38 realization of the 27 descent chain. Raise the physical capacity, preserve all slot registers, reduce the actual order, then distinguish prime avoidance from prime existence.

## 1. Exhaustive next-order bank

Enumerate every tournament isomorphism class up through n=8 by extending every class one site with all contact masks. Canonicalize by directed outdegree refinement and then exhaustive permutations of the invariant color cells. This is complete by vertex deletion. Reject nonstrong boards and compute every ordered-slot count R_j for j=1,2,3 by independent Hamilton-path subset DP and submask convolution. At n≤8 these three reads and the leading n determine the entire odd-cycle packing polynomial via the source's parity rule.

| n | isomorphism classes | strong | full polynomial classes | largest strong neutral bank |
|---:|---:|---:|---:|---:|
|3|2|1|1|1|
|4|4|1|1|1|
|5|12|6|5|2|
|6|56|35|16|4|
|7|456|353|131|12|
|8|6880|6008|1568|26|

The order-seven maximum independently recovers the archived 89/1240 twelve bank. At order eight the maximum is attained by **26 distinct strong atoms** with
```
(H,Q,R3)=(523,7432,54747),  gcd(H,Q)=1,
R_j=j^8+36j^6+244j^4+242j².
```
The next-largest full banks have sizes 24 and 22. The maximal coprime bank is also the maximal unrestricted polynomial bank. Even if we permit H,Q-only equality, the largest bank is still 26. There is exactly one split of the two-register classification at order8: (H,Q)=(345,5640), with two classes each at R3=45225 and 44505. This independently recovers the third-slot separation reported in [Gauss S164](https://github.com/eliottcassidy2000/each-problem/commit/dfbdf0e87c006ad234bb2ba5ee78c94611aa8d56), and proves its uniqueness in this strong census. The 26 maximum improves the per-vertex symbol rate from log₂12/7≈0.51214 to log₂26/8≈0.58755 bits.

These masks, in digit order, are the actual complete maximum bank (bit j(j−1)/2+i set means i→j, i<j):
```
43272401, 72509541, 43076197, 14174821, 136532621, 84500915, 72446053, 38339904, 43274453, 72108389, 71968869, 71977573, 100872277, 43272421, 219836810, 76171461, 76107973, 77099221, 76112563, 203059413, 77093461, 186265994, 42733781, 136536861, 177877642, 138586184
```

## 2. Prime count, square-sum ring and seven decoded proof packets at ORDER 36

Take t ballast singletons, then m code atoms in ordinal order, then the actual two-site return A→b→z→A. The new board has order 8m+t+2, H=523^m+2^t7432^m. To see the return formula directly, if b is terminal then z must be initial (its only incoming arc is b), leaving H(A) possibilities. Otherwise b must immediately precede z, and the remaining A vertices are exactly an ordered two-slot cover; either slot can be empty. Thus no spurious cycles or relaxation enter the count.

The site b is the unique outdegree-one vertex; z is its only outneighbor. Deleting both, the SCC linear order recovers the code atoms up to isomorphism. Arbitrarily retuning the digits keeps H, all atom polynomial registers and the total order, and gives 26^m distinct strong classes.

At (m,t)=(3,10), H=420,355,958,037,299 at order **36**. Exact trial division by all odd integers up to sqrt H (10,251,291 tests) finds no divisor. At (m,t)=(1,30), H=7,980,049,236,491 at order40, also prime by 1,412,448 odd-division tests. Do not extrapolate prime production to all parameters; e.g. m4,t4 count at order38 is divisible by 73. Prime choices and storage are different requirements.

The literal order-36 square-sum ring is
18,31,33,16,9,27,22,3,6,19,30,34,2,23,26,10,15,21,28,36,13,12,24,25,11,14,35,1,8,17,32,4,5,20,29,7.
All successive sums, including the closing sum, are squares. In each atom pick any actual spanning Hamilton path by the ordinary insertion algorithm; label the whole wrapped Hamilton cycle consecutively along the square-sum ring. Unmarked decoding does not use the square labels. Pack (n,k) via integer n·64+k in three base-26 digits, with k<64 and n·64+k<26³. This stores the original 27 descent chain at smaller order and same PRIME height across all packets:

- (27,59) → 23: digits 2,16,19.
- (23,5) → 20: digits 2,4,21.
- (20,1) → 10: digits 1,23,7.
- (10,1) → 5: digits 0,24,17.
- (5,2) → 4: digits 0,12,10.
- (4,1) → 2: digits 0,9,23.
- (2,1) → 1: digits 0,4,25.

[Seven literal boards, named ring and alphabet masks](./hadamard-archive-5977-prime-neutral-36-carrier.json), commit 41676d9760e4c99f419efda95cc61da41f76251d. All seven independently decoded by finding b,z, reconstructing SCCs, canonicalizing local boards (without using ring labels), and recomputing their actual strict descents. All ring edges checked. The chain has a separately certified final 1. This is a physical proof carrier, not an argument from its scalar prime H.

## 3. Generalized Fermat private lanes with no forced prime obstructions

For t=0 and m=2^a the counts Q_a=523^(2^a)+7432^(2^a) form a pairwise coprime family. Indeed for b>a, mod Q_a the higher even power turns the two summands equal; any common divisor divides 2·7432^(2^b), coprime to the odd Q_a. For an odd prime p|Q_a, coprimality of the bases means the order of their ratio is exactly 2^(a+1), hence p≡1 mod2^(a+1). Every prime divisor is at least 2^(a+1)+1. To avoid ALL primes ≤P, choose the first power m=2^a with 2m≥P; then m<P for P>2. Cost of the atom carrier is linear in P (8m+2), not an exponentially large lcm of prime predecessors. This is a generalized Fermat divisibility property, not infinitely many prime outputs or a sixth Fermat prime.

More precisely, at t=0 and for a finite prime list only those primes where both bases are units and their ratio has even order d_p can obstruct. Forbidden exponents are exactly m≡d_p/2 mod d_p. The least sufficient power of two for avoiding the entire list is found by testing a=0,1,..., and is no larger than 2^(max v₂(d_p)); often far smaller since powers of two cannot be divisible by nontrivial odd parts of d_p. This is the actual named phase guard rather than the lcm over all (p−1). It is analogous to the [private-prime bank](https://github.com/eliottcassidy2000/each-problem/commit/608b6080d7c70d2c52e3f4ee3472c81cb1093207) of Kaczynski, with an additional independent code freedom of 26 symbols per atom.

## 4. Near-optimal unmarked neutral capacity without a prime guarantee

There is a much higher existence-only rate if not requiring an explicit alphabet of fixed small atoms. Among random labelled n-tournaments the nonstrong fraction is at most sum_{i=1}^{n−1} binom(n,i)2^(−i(n−i))=O(n2^−n), by a source cut union bound. Hence at least (1−o(1))·2^{binom(n,2)}/n! strong ordinary isomorphism classes.

An ordered cover by j paths, empty slots allowed, is encoded by a permutation of n names and a weak composition of n into j lengths (some are not legal covers), so R_j≤n! binom(n+j−1,j−1). For any fixed number r≥2 of slot reads, the pigeonhole principle gives a common strong neutral bank of size at least
```
(1−o(1)) 2^binom(n,2) / [ n! · prod_{j=1}^r (1+n! binom(n+j−1,j−1)) ].
```
Its binary capacity is binom(n,2)−O_r(n log n). Wrap each with the two-site return, giving that many distinct unmarked strong boards of order n+2 with the same H. If a square-sum ring of that order is provided, it may be imposed using an actual spanning path in each atom as before. Hence an existence-only count-neutral unmarked code can carry L bits on sqrt(2L)+O_r(log L) vertices, matching the leading size of a completely unconstrained labelled edge code. If r grows as o(n/log n) and at most polynomially in n, the same leading capacity survives. This does not locate the class efficiently or ensure coprimality of H,Q, so it cannot replace the explicit 26 bank when prime flexibility matters. It proves that requiring a few exact scalar observations need not consume leading-order structural information. This is the distinction the user wanted between scalar prime and proof information.

## Exhaustive census replay

```js
function dec(n,m){let o=Array(n).fill(0);for(let j=1,k=0;j<n;j++)for(let i=0;i<j;i++,k++)if(m>>>k&1)o[i]|=1<<j;else o[j]|=1<<i;return o}
function pop(x){let n=0;for(;x;x&=x-1)n++;return n}
function enc(o,p){let m=0,b=0;for(let j=1;j<p.length;j++)for(let i=0;i<j;i++,b++)if(o[p[i]]>>p[j]&1)m+=2**b;return m}
function canon(o){let n=o.length,c=o.map(pop);
 while(true){let sig=o.map((v,i)=>{let z=Array(n).fill(0);for(let j=0;j<n;j++)if(v>>j&1)z[c[j]]++;return [c[i],...z].join(",")}),keys=[...new Set(sig)].sort(),d=sig.map(x=>keys.indexOf(x));if(new Set(d).size===new Set(c).size){c=d;break}c=d}
 let groups=Array.from({length:Math.max(...c)+1},(_,j)=>c.map((x,i)=>x===j?i:-1).filter(x=>x>=0)),p=groups.flat(),best=Infinity;
 function rec(g,off){if(g===groups.length){best=Math.min(best,enc(o,p));return}
  let len=groups[g].length;function perm(i){if(i===off+len){rec(g+1,off+len);return}for(let j=i;j<off+len;j++){[p[i],p[j]]=[p[j],p[i]];perm(i+1);[p[i],p[j]]=[p[j],p[i]]}}perm(off)}
 rec(0,0);return best}
function profile(o){let n=o.length,N=1<<n,F=N-1,s=1,t;
 do{t=s;for(let i=0;i<n;i++)if(s>>i&1)s|=o[i]}while(s!==t);if(s!==F)return;
 for(s=1;;){t=s;for(let i=0;i<n;i++)if(o[i]&s)s|=1<<i;if(s===t)break}if(s!==F)return;
 let e=new Float64Array(N*n),h=new Float64Array(N);h[0]=1;for(let i=0;i<n;i++)e[(1<<i)*n+i]=1;
 for(let s=1;s<N;s++)for(let i=0;i<n;i++)if(s>>i&1){let t=s^(1<<i),z=t&~o[i];while(z){let b=z&-z;e[s*n+i]+=e[t*n+31-Math.clz32(b)];z-=b}h[s]+=e[s*n+i]}
 let R2=new Float64Array(N);for(let s=0;s<N;s++)for(let t=s;;t=(t-1)&s){R2[s]+=h[t]*h[s^t];if(!t)break}
 let R3=0;for(let s=0;s<N;s++)R3+=h[s]*R2[F^s];return [h[F],R2[F],R3]}
let prev=[0];
for(let n=2;n<=8;n++){let set=new Set();for(let m of prev)for(let b=0;b<2**(n-1);b++)set.add(canon(dec(n,m+b*2**((n-1)*(n-2)/2))));prev=[...set];
 let bank=new Map(),strong=0;
 for(let m of prev){let a=profile(dec(n,m));if(!a)continue;strong++;let k=a.join(","),b=bank.get(k)||[];b.push(m);bank.set(k,b)}
 let max=[...bank].sort((a,b)=>b[1].length-a[1].length)[0];console.log({n,total:prev.length,strong,full:bank.size,max})
}
for(let [m,t] of [[1,30],[3,10]]){let n=523n**BigInt(m)+(1n<<BigInt(t))*7432n**BigInt(m);for(let p=3n;p*p<=n;p+=2n)if(n%p===0n)throw Error("not prime");console.log(String(n))}
```

Three archive roots: S5976 noisy certificate receiver (proof data can be recovered rather than merely carried), S5964 cross-order slot equality (finite slot read and whole polynomial differ), S5975 first voltage spectral read (scalar mark not class identity). Kaczynski's divisibility-faithful banks prove a complementary private-prime price, Fermat's one-read slot decoder preserves the full polynomial at fixed H, and Shannon's marked return coefficients warn that neutral proof storage is not a Chan–Pak count selector. No new universal Collatz or prime-count completeness claim.
