# S126 transfer 326/5415: Rule150 cyclic transient and exact dyadic unit-circle periods

[Source S126](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session126_primegame_symmetry_20261031/README.md) proves the specific six-perimeter Rule150 projection. Extend the literal cyclic binary automaton, not the ten-node tournament quotient or the FRACTRAN program.

Let n=2^a m, m odd, a>=0. Write B=I+T+T^{-1} over F2 on n cyclic sites.
**Theorem.** If 3 does not divide m, B is invertible. Otherwise its nilpotent part consists of exactly two Jordan blocks of length 2^a (over F2), and the transient index is exactly 2^a. The periodic core has dimension n-2^{a+1} in this case. At time t, the rank is n-2 min(t,2^a) if 3|m, and n otherwise. In particular every surviving state has 2^{2 min(t,2^a)} preimages at time t in the singular case.

Let D_m be the lcm of multiplicative orders of 1+z+z^{-1} over all m-th roots z in the algebraic closure of F2 for which this value is nonzero. It is an odd integer. The exact order on the invertible part is
 D_m * 2^a if m>3,
 D_m * 2^{max(a-1,0)} if m=1 or 3.
For q=2^d, d>=1, there are two explicit entire families:
 - m=q+1: D_m=q-1 for every d.
 - m=q-1: D_m=q-1 except q=4 (m=3), when D_m=1.
This gives exact periods even for composite m. The m=3, n=6 case is precisely the inherited B^3=B^2, rank2. At n=8 the period is four; n=9 has transient one, rank seven, period seven; n=17 has no transient and period15; n=257 has period255. The Fermat-rung echo is a field norm-circle structure, not a primality constraint.

## Proof
Identify the configurations with F2[X]/(X^n-1), where B is multiplication by b(X)=(X^2+X+1)/X. The squarefree factorization of X^m-1, raised to e=2^a, splits this algebra into primary blocks. Only the irreducible quadratic X^2+X+1 can make b nonunit, exactly when 3 divides m. After extension to the algebraic closure the two primitive cube roots are simple zeros of b; each local block is a truncated polynomial algebra of length e and b is a uniformizer times a unit. Multiplication by b has rank e-min(t,e) on each block. The F2 Jordan type is the same (kernel dimensions determine it), proving the transient, rank and preimage assertions.

On every other root z, b(z) is nonzero and lies in a finite characteristic-two field, with odd multiplicative order d_z. The derivative b'(X)=1+X^{-2} vanishes only at z=1. For any nonzero eigenvalue with z!=1, b(X)^{d_z}-1 has a simple zero at z: d_z is odd and the derivative is nonzero. Hence the smallest 2-power multiple that makes this expression vanish modulo (X-z)^e is e itself, by Frobenius. At z=1, b=1+(X+1)^2/X has exact local vanishing order two after subtracting one, so its local order is 2^{max(a-1,0)}. Taking the lcm of the block orders gives the general formula; when m>3 there is at least one unit root other than one and the two excluded cube roots.

For m=q-1, all roots lie in F_q^*. For m=q+1, they lie in the norm-one circle of F_{q^2}: z^q=z^{-1}, hence b(z)^q=b(z), so again the nonzero values lie in F_q^*. The equality b(z)=b(w) iff w=z or z^{-1} follows from factoring (z-w)(1-1/(zw))=0. The image has (m+1)/2 values (inversion has just one fixed point), and at most one is zero. Thus for m=q+1 it has at least q/2 nonzero values, and for m=q-1 at least q/2-1 (or q/2 when zero is absent). Every proper subgroup of F_q^* has at most (q-1)/3 elements, because its order q-1 is odd. The nonzero image therefore generates the full multiplicative group for q+1 always (q=2 trivial), and for q-1 with q>=8. At q=4,m=3 only the root one survives, with period1; q=2,m=1 is also trivial. The lcm of the element orders of the generating set equals q-1.

No inference about Rule30, Turing universality, Collatz convergence, or whether any specific Fermat number is prime follows. This is a complete linear CA classification on the stated rings.

## Exact polynomial replay
The following checks d=1..8, both signs and a=0..3, verifying the period, all prime-divisor shortenings, rank, and strict transient onset.
```js
function degree(x){return x===0n?-1:x.toString(2).length-1}
function gcd(a,b){while(b){while(a&&degree(a)>=degree(b))a^=b<<BigInt(degree(a)-degree(b));[a,b]=[b,a]}return a}
function mul(a,b,n){let m=(1n<<BigInt(n))-1n,r=0n;while(b){if(b&1n)r^=a;b>>=1n;a=(a<<1n)&m|(a>>BigInt(n-1));}return r}
function power(a,k,n){let r=1n;while(k){if(k%2)r=mul(r,a,n);k=Math.floor(k/2);if(k)a=mul(a,a,n)}return r}
function primes(n){let p=[];for(let d=2;d*d<=n;d++)if(n%d===0){p.push(d);while(n%d===0)n/=d}if(n>1)p.push(n);return p}
for(let d=1;d<=8;d++)for(let sign of [-1,1])for(let a=0;a<=3;a++){let q=2**d,m=q+sign,n=m*2**a;let b=1n^(1n<<BigInt(1%n))^(1n<<BigInt((n-1)%n));let s=m%3===0?2**a:0,p=(m===3?1:q-1)*(m<=3?2**Math.max(a-1,0):2**a),B=power(b,s,n);if(power(b,s+p,n)!==B)throw Error('period');for(let l of primes(p))if(power(b,s+p/l,n)===B)throw Error('shorter');if(s&&power(b,s-1+p,n)===power(b,s-1,n))throw Error('earlier');if(n-degree(gcd(B,(1n<<BigInt(n))^1n))!==n-2*s)throw Error('rank');}
```
64 cyclic rings, 321 exact polynomial controls. 
