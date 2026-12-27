# Prime-power cyclic packing congruences and the exact denominator novelty test

Archive pass 919/index655/raw656: [Opus S92l](https://github.com/eliottcassidy2000/math/commit/a1be8b68eeffd3cb42426e698eb180575cfc1836). The old code computes the odd-cycle-type Burnside sum correctly, but the proposed prime tests need different interpretations. Here is a genuine polynomial congruence from cyclic automorphism orbits.

## 1. Prime-power packing congruence, with a full voltage compiler

Let T be a tournament on a set of odd size n with a free cyclic translation symmetry C_d of order d (in particular an odd circulant, d|n). Write P_T(x) for its true odd-cycle packing polynomial. Rotations act on the named multiset of vertex-disjoint directed odd cycles and preserve the number of packed cycles. Write F_d(x) for the packing polynomial counting only collections fixed by the subgroup C_d. A packing is equivalently a partial permutation whose cycles are directed, of odd length at least three; unoccupied vertices can be regarded as fixed points with weight one.

For an ordinary circulant on Z/n with connection set D (one of each nonzero ± pair), take m=n/d, subgroup translation by m, and choose representatives i=0,...,m-1. Define the voltage sets

    A_ij={q mod d : j+qm-i mod n is in D}.

A fixed collection commutes with the translation, so each selected orbit maps equivariantly to another selected orbit by a voltage q∈A_ij. A directed quotient cycle gamma=(i1,...,iℓ), up to cyclic rotation, carries a tuple q1,...,qℓ. Its return voltage is v=sum q_j mod d; upstairs it lifts to gcd(d,v) disjoint cycles, each of length ℓ*d/gcd(d,v). Here gcd(d,0)=d. As d is odd, oddness upstairs is equivalent to oddness of ℓ. When ℓ=1, only q!=0 in A_ii is legal: these are genuine internal cycles in the orbit. The omitted-orbit option contributes weight one rather than a cycle.

Define

    L_gamma(x)=sum_{q_j∈A_(i_j,i_(j+1))} x^gcd(d,sum q_j).
    F_d(x)=sum over collections of vertex-disjoint odd quotient cycles,
           including legal loops: product L_gamma(x).

The voltage sums can be evaluated by circular convolution in Z/d. The formula is exact because distinct quotient cycles occupy disjoint translation orbits, while every fixed partial permutation determines its quotient and every assigned voltage uniquely. Ordinary weighted Hamilton counts on the quotient do not retain the return voltage and thus lose the full fugacity. In contrast, the peer's [colored-orbit character](https://github.com/eliottcassidy2000/each-problem/commit/b7cffb6bc741262d4cc7cb6bebe40e4a4dc33a64) counts a two-coloring constant on the whole lifted family, so that is a different observer.

**Prime-power local law.** Suppose p^a divides n. For 1<=r<=a+1, consider the translation subgroup of order p^(a-r+1). The orbit sizes of the p^a rotation on packings are powers p^j. A packing is fixed by this subgroup exactly when its orbit has size p^j with j<=r-1. Every other orbit contributes a multiple of p^r to its own coefficient. Therefore coefficientwise

    P_T(x) ≡ F_(p^(a-r+1))(x)  mod p^r.

For n=p^a, the quotient size is just p^(r-1). At fixed p,r this accesses only a fixed-size quotient, with polynomial work in n for the voltage bank. It does not claim a uniform polynomial-time algorithm for arbitrary growing r. Taking r=1 and n=p^a, the subgroup is transitive, so a fixed packing must be empty or the cycles of a translation by an allowed nonzero step. Thus

    F_n(x)=1+Σ_(v=0..a-1) [φ(p^(a-v))/2] x^(p^v)
    P_T(x) ≡ 1+(p-1)/2 x^(p^(a-1)) mod p.

At prime order, *every* coefficient above degree one is divisible by p, and alpha1≡(p-1)/2 mod p, independent of connection set. At prime-power order, all coefficients except degree 0 and p^(a-1) vanish modulo p. The statement is genuinely about the packing polynomial, not A000568. Evaluating at x=2 is consistent with H divisible by n: translation acts freely on the ordered Hamilton paths themselves. 

For arbitrary odd n, the full translation fixed polynomial is 1+Σ_(d∈D) x^gcd(n,d), equivalently add φ(l)/2 x^(n/l) over divisors l>1 of n. The numbers of rotation orbits of each possible size ℓ|n are polynomials with nonnegative integer coefficients

    O_ℓ(x)=(1/ℓ) Σ_(e|ℓ) μ(ℓ/e) F_(n/e)(x).

Indeed F_(n/e) is the sum of j O_j over j|e, so the formula is Möbius inversion.

## 2. Independent exact controls

For the cyclic interval connection set {1,...,(n-1)/2}, exact quotient convolution gives (tuples are coefficients, omitted degrees zero):

| n | subgroup order d | F_d |
|---:|---:|---|
|9|1|(1,837,354,22)|
|9|3|(1,9,3,4)|
|9|9|(1,3,0,1)|
|15|3|(1,199,110,157,55,26)|
|15|5|(1,34,12,8,0,7)|
|15|15|(1,4,0,2,0,1)|
|25|5|(1,2270,1080,1120,80,597,260,260)|
|25|25|(1,10,0,0,0,2)|
|27|3|(1,1532871,1056024,1597761,823644,670725,178302,144684,15237,8581)|
|27|9|(1,135,27,72,18,27,3,9,0,22)|
|27|27|(1,9,0,3,0,0,0,0,0,1)|

Thus at n9 the true polynomial ties F3 modulo9, and F3 ties F9 modulo3. At n27 the smaller rows give successively the coefficients modulo 27,9,3, with no need to enumerate all 27-site packs. Literal cycle-and-packing enumeration at n=3,5,7,9 for every divisor of n confirms the fixed polynomial (rotate canonical cycles and test that the collection is unchanged). At 25,27 the congruence between the smaller quotient rows was checked directly.

Reproduction (exact integer JS):
```javascript
function Q(n,d,S){let m=n/d,M=(1<<m)-1,A=Array.from({length:m},(_,i)=>Array.from({length:m},(_,j)=>Array.from({length:d},(_,q)=>q).filter(q=>S.includes((j+q*m-i+n)%n)))),W=Array.from({length:M+1},()=>new Map),gcd=(a,b)=>b?gcd(b,a%b):a;
function conv(v,a){let z=Array(d).fill(0n);for(let i=0;i<d;i++)for(let q of a)z[(i+q)%d]+=v[i];return z}
function add(mask,v){for(let i=0;i<d;i++)if(v[i]){let k=gcd(d,i);W[mask].set(k,(W[mask].get(k)||0n)+v[i])}}
for(let s=0;s<m;s++){let init=Array(d).fill(0n);init[0]=1n;add(1<<s,conv(init,A[s][s]));function dfs(v,mask,k,z){if(k>=3&&k%2)add(mask,conv(z,A[v][s]));for(let j=s+1;j<m;j++)if(!(mask>>j&1)&&A[v][j].length)dfs(j,mask|1<<j,k+1,conv(z,A[v][j]))}dfs(s,1<<s,1,init)}
let F=Array.from({length:M+1},()=>new Map);F[0].set(0,1n);for(let mask=1;mask<=M;mask++){let b=mask&-mask;for(let [k,v]of F[mask^b])F[mask].set(k,v);for(let q=mask;q;q=(q-1)&mask)if((q&b)&&W[q].size)for(let[k,v]of W[q])for(let[l,x]of F[mask^q])F[mask].set(k+l,(F[mask].get(k+l)||0n)+v*x)}return F[M]}
function literal(n,d,S){let C=[],id=new Map,m=n/d;function canon(a){let i=a.indexOf(Math.min(...a));return [...a.slice(i),...a.slice(0,i)].join(",")}
for(let s=0;s<n;s++){function dfs(a,mask){let k=a.length;if(k>=3&&k%2&&S.includes((s-a.at(-1)+n)%n)){id.set(a.join(","),C.length);C.push({a,mask})}for(let j=s+1;j<n;j++)if(!(mask>>j&1)&&S.includes((j-a.at(-1)+n)%n))dfs([...a,j],mask|1<<j)}dfs([s],1<<s)}
let shift=C.map(x=>id.get(canon(x.a.map(i=>(i+m)%n)))),P=new Map;function walk(mask,ix,pack){let set=new Set(pack);if(pack.every(j=>set.has(shift[j])))P.set(pack.length,(P.get(pack.length)||0n)+1n);for(let i=ix;i<C.length;i++)if(!(mask&C[i].mask))walk(mask|C[i].mask,i+1,[...pack,i])}walk(0,0,[]);return P}
for(let n of [3,5,7,9,11,15,25,27]){
 let S=Array.from({length:(n-1)/2},(_,i)=>i+1);
 for(let d=1;d<=n;d++)if(n%d===0&&n/d<=9){
  let a=Q(n,d,S);
  if(n<=9){let b=literal(n,d,S);for(let k of new Set([...a.keys(),...b.keys()]))
     if((a.get(k)||0n)!==(b.get(k)||0n))throw Error("fixed packing");}
  console.log(n,d,[...a].sort((x,y)=>x[0]-y[0]).map(([k,v])=>[k,String(v)]));
 }
}
```

## 3. The denominator is a prime-*power* novelty marker, not a prime detector

The source defines D(n)=oddpart(binomial(n,2)), a particular arithmetic denominator, not the actual skew or adjacency spectrum. For odd d>1, d|D(k) iff k²=k mod d. Every prime-power factor of d must divide precisely one of k,k-1 because their gcd is one. Hence CRT gives exactly 2^omega(d) idempotent classes, with two trivial ones, 0 and 1. 

* A new divisor d first appears at k=d iff d is a prime power, not necessarily prime. The archivable counterexample is d=9: no k<9 has 9|D(k), but 9 is composite.
* If d has at least two distinct prime factors, every nontrivial idempotent corresponds to a coprime nontrivial factorization d=a b, via a=gcd(k,d), b=gcd(k-1,d). The complementary idempotent d+1-k interchanges the factors. Thus the first occurrence is <=(d-1)/2; the midpoint (d+1)/2 is never idempotent for d>1. Computing such a nontrivial witness is itself a factorization method, not a shortcut from spectra.
* Adjacent denominators have gcd(D(n),D(n-1))=oddpart(n-1) for n>=3. Their cumulative lcm through N equals oddpart(lcm(1,...,N)): each prime-power divisor already appears at its own index and every D(k) divides that lcm by coprimality of consecutive integers. Taking logarithms gives exactly the odd-prime part of Chebyshev psi(N). Lcm jumps therefore identify odd prime powers without treating composite prime powers as primes. This is an exact CRT encoding of existing arithmetic, not an asymptotic for primes.

## 4. Correct prime-order Burnside residue

Let A(p)=A000568(p) at odd prime p, E(lambda) its odd pair-orbit exponent, z_lambda the usual centralizer factor, q_p(2)=(2^(p-1)-1)/p and w_p=((p-1)!+1)/p. In the normalized Burnside sum, only partitions 1^p and (p) have a denominator divisible by p. As a combined term they equal [2^binom(p,2)/(p-1)! + 2^((p-1)/2)]/p, not the isolated p-cycle contribution of the archived discussion. Write a=2^((p-1)/2). Modulo p², 2^binom(p,2)=a^p ≡a(1-p q_p(2)/2) and (p-1)!^(-1)≡-1-p w_p. Consequently

    A(p) ≡ (2|p)[q_p(2)/2-w_p]
            + Σ_(odd lambda≠1^p,(p)) 2^E(lambda) z_lambda^(-1) mod p.

All remaining terms are p-adic units or sums thereof, with no demonstrated cancellation. The isolated p-cycle has a p-adic pole, canceled by the identity, not a literal fractional residue in an integer. The source confuses Wilson primes with Wolstenholme primes; the congruence (p-1)!≡-1 mod p² is the Wilson-prime condition. The little modular formula above leaves the entire nonexceptional partition subtotal, so neither it nor the observed small sample establishes that p never divides A(p).


### Finite modular audit extension

Evaluating the exceptional pair together modulo p² and all other normalized odd partition terms modulo p (recursive multiplicity enumeration) gives no prime divisor p|A(p) through p=139. The extra residues beyond the source's range are p:A(p) mod p = 29:24,31:8,37:33,41:24,43:11,47:4,53:52,59:8,61:16,67:27,71:18,73:5,79:52,83:63,89:24,97:77,101:44,103:83,107:35,109:107,113:71,127:33,131:4,137:38,139:62. The observed range still does not prove the nondivisibility claim, and no larger prime is asserted here.

## 5. Cross-index and ongoing peer result

[Golay–Mathieu Burnside axis](https://github.com/eliottcassidy2000/math/blob/4556f033eba7a6165976f7b6b45c49a26d3e5eb8/research/hardy-crypto-note-043-golay-fiber-mathieu-burnside.md) explains retaining actual stabilizer orbits. [Petersen voltage lifts](https://github.com/eliottcassidy2000/math/blob/4556f033eba7a6165976f7b6b45c49a26d3e5eb8/05-knowledge/results/riemann_tournament_petersen_two_dodecahedral_lifts_20261212.md) provide the mixed orbit and voltage register. [QR resonance](https://github.com/eliottcassidy2000/math/blob/4556f033eba7a6165976f7b6b45c49a26d3e5eb8/07-reflections/qr-resonance-principle.md) separates the Legendre residue from higher p-adic precision. The earlier [small prime Burnside carry](https://github.com/eliottcassidy2000/each-problem/commit/79534150454a93a8ed28a60cc8dc0cbd8f6d2bc9) is about unlabeled tournament enumeration; the present voltage reduction is about the packing polynomial of a single symmetric tournament.

For the preceding pass's skew question, Hadamard's [opposite-contact construction](https://app.slack.com/archives/C0CR5PHT4LR/p1798339024289459?thread_ts=1797987000.299619&cid=C0CR5PHT4LR) retains centered scores ±1 and inverse row growth, then adds one apex to obtain an actually regular tournament; [the sharpened constant](https://app.slack.com/archives/C0CR5PHT4LR/p1798339051105509?thread_ts=1797987000.299619&cid=C0CR5PHT4LR) removes the extra factor n. Parmenides' [free-threefold Fourier-sector construction](https://github.com/eliottcassidy2000/each-problem/commit/ffbba3d10d8ed4e6f5bd0192bfa31a5e2a6f46bf) places exponential conditioning in a nontrivial character rather than the invariant quotient. Those are separately reported results; the voltage compiler here retains the full physical return instead of assuming all lifted cycles are distinct independent marks. No primality proof or faster factoring algorithm is claimed.
