# A joint multinacci logarithm bank: all even and prime orders, and every order through 92

This extends the [pairwise transcendence proof](https://github.com/eliottcassidy2000/each-problem/commit/97a5668a3021650f021af725c4b427883259d0a9) and archived [S106b base comparison](https://github.com/eliottcassidy2000/math/commit/b938cad20f475cc3992903bb49f27e1d1fa82df6). No Schanuel assumption is needed for the linear-independence conclusion. It does not assert algebraic independence.

Write f_d=X^d-X^(d-1)-...-1, with roots alpha_(d,i), and distinguished positive Pisot root tau_d. Recall from the pairwise proof that every f_d is irreducible, all roots are algebraic integer units, and tau_d is the unique root outside the unit disk.

For a finite set D of distinct degrees whose Galois groups contain A_d for d>=5 and are S_d for d=2,3,4, choose any d-1 of the roots of f_d for each d. Then the union of all chosen roots and any finite list of distinct rational primes is multiplicatively independent even modulo roots of unity. Consequently their logarithms, together with i*pi, are linearly independent over the algebraic numbers, by Baker's theorem. In particular the bank of 1 and all real epsilon clocks 1-log_2(tau_d) in D is linearly independent over the algebraic numbers.

The theorem applies to every even d and every prime d by [Paulo Martin, JPAA 190 (2004), 213–223](https://doi.org/10.1016/j.jpaa.2003.10.028). In addition the exact modular certificates below establish the required alternating subgroup for all odd composite d through 92. Thus all orders 2 through 92 form a single certified bank: 91 normalized real epsilon coordinates plus 1, and if retaining all but one complex conjugate per block, 4186 independent unit logarithms plus log2 and i*pi, a total of 4188. This is linear, not polynomial, independence.

## 1. The exact intra-block relation
If a product of roots of one f_d to integer powers is a root of unity, all exponents are equal. Indeed choose an index of maximum exponent and apply a Galois automorphism sending its root to tau_d. Taking log moduli and subtracting the maximum exponent times the log of the absolute norm (zero) leaves a sum of nonnegative terms: every other root has negative log modulus and every exponent difference is nonpositive. One is strictly positive unless every exponent equals the maximum. The product of all roots is +/-1, so these are precisely the relations modulo torsion. This is the classical Pisot conjugate argument; compare [Diophantine Triples and k-Generalized Fibonacci Sequences, Lemma 1](https://link.springer.com/article/10.1007/s40840-016-0405-4).

## 2. Descending Galois isolation
Suppose a mixed product of roots and rational primes is a root of unity. Valuations at prime ideals over each rational prime remove all rational-prime exponents, since the roots are units. Let d be the largest remaining degree, K_d its splitting field, and E the compositum of the splitting fields of the smaller degrees in the relation.

For d>=5, Gal(K_d/Q) is A_d or S_d. The Galois group of E embeds in the product of symmetric groups of degrees <d. By successively projecting to these factors, it has a normal series whose factors are subgroups of the smaller symmetric groups. Each has order at most (d-1)!<|A_d|, so none has A_d as a composition factor. Thus K_d is not contained in E, since that would make Gal(K_d/Q) a quotient with simple composition factor A_d. The normal subgroup Gal(K_d/K_d intersect E) is nontrivial, hence contains A_d and is transitive. It lifts to automorphisms fixing E pointwise. For d=4 the degree of E is at most 2*6<24, and every nontrivial normal subgroup of S4 contains its transitive Klein four. For d=3 the degree of E is at most 2; the nontrivial normal subgroup of S3 is transitive. The final d=2 case is the single-block argument.

Apply each automorphism fixing E to the mixed relation and divide by the original. The exponent change on block d is now a pure root-of-unity relation. By step 1 the changes are all equal; their sum is zero, so every change is zero. Transitivity forces the original block exponents all equal. Remove the product of the block (a root of unity) and descend. Thus the only full-root relations modulo torsion are the separate all-one lines. If one root per block is omitted, even these disappear. For a family containing unsupported odd composite degrees, this also proves that the largest degree involved in a nontrivial relation must be one of those unsupported degrees.

Baker's [original linear-forms paper](https://doi.org/10.1112/S0025579300003971) and his [1970 ICM statement](https://www.mathunion.org/fileadmin/ICM/Proceedings/ICM1970.1/ICM1970.1.ocr.pdf#page=58) give algebraic-linear independence of any rationally independent bank of logarithms of algebraic numbers. Here use any determinations of log roots, real log primes and i*pi=log(-1). A rational relation, cleared and exponentiated, would contradict the independence just proved modulo roots of unity, then the i*pi coefficient must vanish too. Dividing the real bank of logs by log2 and replacing by deficiencies is an invertible rational change with the constant coordinate retained. In particular ratios of two nonproportional algebraic-coefficient affine forms in these deficiencies cannot be algebraic. This is not a claim that epsilon equals Cassidy's proposed value, or a Schanuel/polynomial-independence theorem.

## 3. Finite modular Galois certificates
For every odd composite d <=92 the following records (d,p,q,l,g) specify a squarefree reduction of f_d mod p, with
    deg gcd(f_d,X^p-X)=l,
    deg gcd(f_d,X^(p^q)-X)=g=l+q.
Since q is prime and q>d/2, these imply exactly one degree-q factor. Frobenius cycle decomposition has one q-cycle and all other cycles shorter than q, so a power isolates this q-cycle. The transitive Galois group must be primitive: a nontrivial block system has both block size and number of blocks <=d/2, so an order-q element cannot act nontrivially on either. For q<=d-3, [Jordan's theorem, as stated in Jones, Theorem 1.1](https://arxiv.org/abs/1209.5169) gives A_d. In d=9 the degree-7 and degree-2 factors exhaust the polynomial, so a power gives a transposition. A primitive group containing a transposition is S_d (conjugate-transposition graph components are blocks, and a connected graph's transpositions generate S_d).

The 22 records were computed exactly over the specified finite fields. They are sufficient to include all odd composite degrees through 92; no primality heuristic or root approximation was used. The broader Galois theorem for all odd composites is not claimed.

```js
const rows=[[9,13,7,0,7],[15,19,11,0,11],[21,5,11,1,12],[25,71,13,2,15],[27,19,23,1,24],[33,7,29,1,30],[35,3,19,0,19],[39,11,29,0,29],[45,7,41,1,42],[49,17,43,0,43],[51,17,47,1,48],[55,11,37,0,37],[57,17,41,2,43],[63,23,53,2,55],[65,13,47,0,47],[69,59,53,4,57],[75,3,43,0,43],[77,13,71,0,71],[81,5,71,1,72],[85,97,59,0,59],[87,3,79,0,79],[91,61,47,0,47]];
function trim(a){while(a.length&&a[a.length-1]===0)a.pop();return a}
function mod(x,p){return (x%p+p)%p}
function inv(a,p){for(let i=1;i<p;i++)if(a*i%p===1)return i;throw Error()}
function rem(a,b,p){a=a.slice();const u=inv(b[b.length-1],p);while(a.length>=b.length){let c=a[a.length-1]*u%p,k=a.length-b.length;for(let j=0;j<b.length;j++)a[j+k]=mod(a[j+k]-c*b[j],p);trim(a)}return a}
function gcd(a,b,p){while(b.length)[a,b]=[b,rem(a,b,p)];const u=inv(a[a.length-1],p);return a.map(x=>x*u%p)}
function mul(a,b,f,p){let c=Array(a.length+b.length-1).fill(0);for(let i=0;i<a.length;i++)for(let j=0;j<b.length;j++)c[i+j]=(c[i+j]+a[i]*b[j])%p;return rem(trim(c),f,p)}
function pow(a,n,f,p){let r=[1];while(n){if(n&1)r=mul(r,a,f,p);a=mul(a,a,f,p);n>>=1}return r}
const isp=p=>p>=2&&Array.from({length:Math.floor(Math.sqrt(p))-1},(_,i)=>i+2).every(q=>p%q);
function frobDegree(f,p,k){let x=[0,1];for(let i=0;i<k;i++)x=pow(x,p,f,p);while(x.length<2)x.push(0);x[1]=mod(x[1]-1,p);return gcd(f,trim(x),p).length-1}
for(let [d,p,q,l,g] of rows){
 let f=Array(d).fill(p-1).concat(1),df=trim(f.slice(1).map((v,i)=>v*(i+1)%p));
 if(!isp(p)||!isp(q)||2*q<=d||g-l!==q||gcd(f,df,p).length!==1||frobDegree(f,p,1)!==l||frobDegree(f,p,q)!==g)throw Error("certificate");
 if(d===9){if(frobDegree(f,p,2)!==2||l!==0||q!==7)throw Error("nine")}else if(q>d-3)throw Error("Jordan");
}
console.log(rows.length,"modular certificates");
```

Three source lenses: [S106b literal base and tribonacci arithmetic](https://github.com/eliottcassidy2000/math/commit/b938cad20f475cc3992903bb49f27e1d1fa82df6), [rank-two unconditional logarithm transfer](https://github.com/eliottcassidy2000/math/commit/261d5654cd2c111cdeeaa58d613b60fec71c0ef8), [Petersen/dodecahedral A5 marked action](https://github.com/eliottcassidy2000/math/commit/12990671b75180477e70756b43697d6f270bbebd). Here distinct nonabelian simple factors, rather than a purely symbolic joint phase count, isolate the literal arithmetic blocks. Nothing in this result establishes an optimal tournament encoding or Chan–Pak completeness.
