# Every Berggren residue, exact Euclid fibers, and the joint prime-guard law

Transfer 285/5415, index 4930, main S84 (2026-10-28). [Source guarded unification](https://github.com/eliottcassidy2000/math/tree/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session84_guarded_unification_20261028), especially BRANCH_MEMORY.md and BERGGREN_SEMIPRIME_BRIDGE.md. The source proved the missing sign splits every reachable endpoint fiber, but explicitly did not classify the endpoint orbit for arbitrary modulus. Here the orbit is classified and gives exact stationary finite prime-screen probabilities, including joint correlation of the two decorated charts. PROVED elementary, no claim about infinitude of prime pairs or uniform mixing rates.

## 1. Full endpoint orbit at arbitrary modulus
The chronological branch matrices are
```
U=[[2,-1],[1,0]], A=[[2,1],[1,0]], D=[[1,2],[0,1]], v0=(2,1).
```
For M odd the reachable set is exactly all unimodular vectors (x,y) modulo M, meaning gcd(x,y,M)=1. For M even it is exactly those unimodular vectors with x,y of opposite parity. If M=2^a m with m odd, its cardinality is
```
J_2(m) * (1 if a=0, else 2^(2a-1)),
J_2(m)=m² prod_(p|m)(1-p^(-2)).
```
The joint endpoint and determinant-sign set is twice this, by the source's explicit sign-switch loop.

Proof. All branches integral invertible and mod 2 are identity or swap, so the necessary conditions hold. Modulo any M the positive-word semigroup of these permutations is a group, since inverse of a finite-order element is a positive power. Write J=D^(-1)U=[[0,-1],[1,0]]. Powers of D and conjugation by J yield both elementary shears E12(2t) and E21(2t) for any integer t. For each odd prime power modulus the coefficient 2 is invertible, so these shears generate all elementary shears and act transitively on unimodular vectors. Indeed a coordinate unit can be brought into one slot by the ordinary signed interchange (itself a product of elementary shears), then the other coordinate killed and the unit scaled to 1 using a unit diagonal. For a product of odd prime powers CRT chooses shear coefficients independently. They also act independently of the 2-primary component by taking their coefficients zero modulo 2^a.

Over 2^a, a vector of opposite parity has one unit coordinate, the other even. J places the unit in the second slot. An even E12 shear kills the first coordinate. Every odd u can be scaled by diag(u,u^(-1)): if u≡1 mod4 choose x=2, y=(u−1)/2 even so 1+xy=u. The four-shear identity E12(x)E21(y)E12(−x/u)E21(−yu)=diag(u,u^(-1)) uses only even coefficients. If u≡3 mod4 use also J²=−I; for a≤1 this reduces to the identity or swap. This maps the even component to a fixed unit vector and back. Any disturbance of the odd components is repaired by the independent odd-primary shears already described. Thus the necessary set is the entire orbit. Count local factors directly.

Uniform independent U,A,D choices give a finite irreducible doubly stochastic Markov chain, both on endpoint and on endpoint+sign. Aperiodicity follows because D fixes the reachable (1,0) while preserving its sign. Therefore the limiting distribution is uniform, with the sign exactly a fair independent bit in the joint stationary law. No modulus-uniform convergence rate is asserted.

## 2. Euclid fiber cardinality at every prime power
Define E(x,y)=(x²−y²,2xy,x²+y²). Over an odd prime power p^b, any two primitive inputs with equal E differ by common sign ±. Indeed recover x²,y²,xy from E using 2 invertible, choose the unit coordinate, and solve its two square roots; the other is then forced. Thus every image point has exactly 2 preimages per odd prime support, regardless of exponent.

Over 2^a the mixed parity inputs have exactly 2^min(a,3) preimages per image point. For a=1 both inputs give the same image. For a≥2, E's first coordinate mod4 indicates which input is the odd coordinate: preserve it (if y odd exchange roles). Suppose x is odd and x'=u x. Equality of 2xy implies y'≡u^(-1)y mod2^(a−1). Squaring gives y'²=u^(-2)y² mod2^a, and equality of the first component then gives
```
(u²−1)(x²+u^(-2)y²)=0 mod 2^a.
```
The parenthesis is odd, so u²=1, and the even coordinate has the two lifts modulo 2^a of u^(-1)y mod2^(a−1). Conversely every such choice preserves all three outputs. The number of square roots of 1 among units mod2^a is two at a=2, four for a≥3 (factor (u−1)(u+1) and use the fact precisely one has valuation one). This gives the count, including a=2.

By CRT each triple in the full image mod M has exactly 2^(omega(m)+min(a,3)) endpoint lifts. Thus the uniform endpoint stationary law pushes forward to a uniform law on the actual primitive Euclid images, not all triples satisfying a quadratic equation. If sign is retained, each such fiber doubles. This identifies exactly the named information discarded by the quadratic chart, including the extra dyadic ambiguity.

## 3. Joint finite prime screens of both decorated Berggren charts
For an odd prime p, fixed integer scale d, the source's two charts, expressed directly in Euclid parameters, have candidate prime labels
```
odd-gap:  2d y²−1, 2d x²−1;
even-gap: d(x−y)²−1, d(x+y)²−1   (d even in that source chart).
```
Their local p-screen asks that neither candidate be divisible by p (except an actual candidate equal to p is a prime and is handled separately). This is not the actual prime guard. Use the exact uniform nonzero pair modulo p from section 1.

Call a screen active iff its coefficient (2d or d) is a nonzero quadratic residue mod p. An inactive screen always passes. An active screen has exactly (p−2)²−1=(p−1)(p−3) passing vectors: in a suitable invertible coordinate chart, each coordinate must avoid two nonzero roots. The passing probability is (p−3)/(p+1). Thus even before considering primality, at p=3 an active screen vanishes completely.

**Joint screen.** If neither active, all pass; if one active, use its count. If both active, the exact joint passing count is p²−8p+23. To prove it, normalize X=sqrt(d)x, Y=sqrt(d)y and write b²=1/2. The eight prohibited lines are
```
X=±b, Y=±b, X+Y=±1, X−Y=±1.
```
Four pairs of parallel lines, 24 nonparallel pairs, no triple intersections. Indeed two coordinate lines meet at (±b,±b), where the diagonal values are zero or ±2b, never ±1 since (2b)²=2≠1. Two diagonal lines meet at (±1,0) or (0,±1), never on a coordinate line since b²=1/2≠1. These account for all possible triple intersections. Union cardinality 8p−24, and origin is not prohibited but must be removed from the permitted pair count. Joint passing probability is therefore (p²−8p+23)/(p²−1), which exceeds the product of the two separate probabilities by exactly
```
32 / ((p−1)(p+1)²).
```
For p=7,d=1 (or d=8 satisfying even scale), each separate count is 24/48, but joint count is 16/48 rather than 12/48 under false independence. Thus the two geometric charts genuinely share a marked affine register; they cannot be modeled as independent primality tests even at a single prime.

Across any FIXED finite bank of *odd* primes, the uniform joint residue vectors are CRT products, so the screen probabilities multiply over primes (using the joint factor at each prime if both charts are screened). This is a finite limiting random-word sieve, not a uniform-in-growing-modulus theorem and not a count of actual prime endpoints along the integer tree. The even-scale chart's requirement d even remains in force for physical semiprime interpretation.

## Replay
All joint endpoint/sign orbits and Euclid fibers independently enumerated for M=1..80: 246,758 joint states and 37,748 triple images. Separately all 533,544 named (p,d,x,y) finite screen tests for odd primes ≤53 and d mod p agree with the joint formula. Exact JS:
```js
function gcd(a,b){while(b)[a,b]=[b,a%b];return a}
let states=0,triples=0;
for(let M=1;M<=80;M++){
 let mod=x=>(x%M+M)%M,seen=new Set(),stack=[[2%M,1%M,0]];seen.add(stack[0].join());
 for(let i=0;i<stack.length;i++){let [m,n,s]=stack[i];
  for(let a of [[mod(2*m-n),m,s],[mod(2*m+n),m,1-s],[mod(m+2*n),n,s]]){let k=a.join();if(!seen.has(k)){seen.add(k);stack.push(a)}}
 }
 let exp=0,h=new Map;
 for(let m=0;m<M;m++)for(let n=0;n<M;n++)if(gcd(gcd(m,n),M)===1&&(M%2||(m+n)%2===1)){
  exp++;let k=[mod(m*m-n*n),mod(2*m*n),mod(m*m+n*n)].join();h.set(k,(h.get(k)||0)+1);
 }
 if(seen.size!==2*exp)throw Error("orbit");
 let a=0,N=M;while(N%2===0){a++;N/=2}
 let omega=0;for(let p=3;p<=N;p+=2)if(N%p===0){omega++;while(N%p===0)N/=p}
 if([...h.values()].some(v=>v!==2**(omega+Math.min(a,3))))throw Error("fiber");
 states+=seen.size;triples+=h.size;
}
let checks=0;
for(let p=3;p<=53;p+=2){
 if(Array.from({length:Math.floor(Math.sqrt(p))-1},(_,i)=>i+2).some(j=>p%j===0))continue;
 let sq=new Set();for(let x=1;x<p;x++)sq.add(x*x%p);
 for(let d=0;d<p;d++){
  let A=0,B=0,J=0;
  for(let x=0;x<p;x++)for(let y=0;y<p;y++)if(x||y){
   let a=(2*d*x*x-1)%p!==0&&(2*d*y*y-1)%p!==0,
       b=(d*(x+y)**2-1)%p!==0&&(d*(x-y)**2-1)%p!==0;
   A+=a;B+=b;J+=a&&b;checks++;
  }
  let a=sq.has(2*d%p),b=sq.has(d),N=p*p-1,S=(p-2)**2-1;
  if([A,B,J].join()!=[a?S:N,b?S:N,a&&b?p*p-8*p+23:a||b?S:N].join())throw Error("screen");
 }
}
console.log(states,triples,checks);
```

## Connections
- [Branch-memory guard](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session84_guarded_unification_20261028/BRANCH_MEMORY.md): sign sidecar splits every endpoint, now with exact size and stationary distribution.
- [Berggren decorated semiprime chart](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session84_guarded_unification_20261028/BERGGREN_SEMIPRIME_BRIDGE.md): separate the actual two charts and their shared marked parameter.
- [Guarded context observer](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session84_guarded_unification_20261028/GUARDED_OBSERVERS.md): the joint count is a different requested output from the marginals.
- [Peer exact Baer parity classes](https://github.com/eliottcassidy2000/each-problem/commit/c12ba2d38b1859d334cd015828a586efc189cdf9) similarly preserve actual group actions rather than matching cardinalities. The 8-line arrangement here provides a direct finite field joint statistic, not an identification with Baer planes.

No general prime-pair infinitude, Collatz, or Moore graph theorem follows.
