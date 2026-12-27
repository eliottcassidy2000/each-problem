# Composite Cayley–Chebyshev orders: exact CRT Smith defect and a failed Hamilton sieve

Archive pass 921/index657/raw658: [Opus S92n](https://github.com/eliottcassidy2000/math/commit/86978ccc91adf3b9af4c517eb80cac31eac76d91). The earlier [prime Cayley lattice](https://github.com/eliottcassidy2000/each-problem/commit/9806510a8c01673be30e8b708d1f0fb261995575) generalizes to every odd modulus, with an exact new odd-prime gluing ladder. This is a genuine arithmetic torsion result, separate from the archived conjectural sieve on Hamilton counts.

## 1. Exact Chebyshev change of variable at arbitrary odd n

Let n>1 be odd, m=(n-1)/2, and define the monic polynomial
    C_n(X)=U_m(X/2)+U_(m-1)(X/2)
where U denotes second-kind Chebyshev. Its roots are X_k=2cos(2πk/n), 1<=k<=m, by the sine identity for the two consecutive U's. Let
    B_n(u)=Σ_(j=0..m) binom(n,2j+1)u^j.
These are the [n]-series numerator coefficients after removing a factor x and taking u=x². The exact transform, not a proportionality, is
    B_n(u)=(1-u)^m C_n(2(1+u)/(1-u)).
Indeed its roots are u_k=(X_k-2)/(X_k+2)=-tan²(πk/n). Its leading coefficient is Π(2+X_k)=1: the product equals ((z^n-1)/(z-1)) evaluated at -1. The constant term Π(2-X_k)=n. It follows that the full ring Z[X]/C_n has X+2 a unit, including for composite n. Put V=(X+2)^(-1). As in the prime proof, Z[V]=Z[X] and U=1-4V gives the exact additive quotient
    Z[X]/Z[U] ≅ ⊕_(j=1..m-1) Z/4^j.
Here we work in the reduced product of number fields, not assume the full polynomial is irreducible.

The full discriminant is
    disc(C_n)=n^(m-1),   disc(B_n)=2^[2m(m-1)] n^(m-1).
To verify: the polynomial (z^n-1)/(z-1) has absolute discriminant n^(n-2) by evaluating its derivative on its n-1 roots. Group conjugate root pairs; the within-pair squared differences account for Π(4-X_k²)=n and all cross factors for disc(C_n)^2. The Cayley difference formula has a factor four at each pair and unit denominator product. This proves both discriminants, including the claimed p=7 value 200704. Dividing a polynomial by its constant term creates denominators but does not prove any integer is unattainable as H.

## 2. Odd-prime gluing across all divisor layers: complete Smith formula

For odd divisor d>1 of n, let Ψ_d(X) be the real cyclotomic minimal polynomial of ζ_d+ζ_d^(-1), degree m_d=φ(d)/2. Then C_n=Π_(d|n,d>1) Ψ_d. Define the real cyclotomic product lattice
    L= ∏_(d|n,d>1) Z[X_d].
We compute L/Z[U], the full discrepancy between separate primitive torsion levels and the single integer Cayley order. This is stronger than just the discriminant or index.

**Theorem.** Its 2-primary part is ⊕_(j=1..m-1) Z/4^j. For each odd prime p|n write n=p^a M, gcd(p,M)=1. Its p-primary part is exactly

    (Z/p^a)^[(M-1)/2]
       ⊕  ⊕_(i=1..a-1) (Z/p^(a-i))^[M φ(p^i)/2].

There is no other primary part.

**Proof.** The real cyclotomic resultants are square roots of the absolute ordinary cyclotomic resultants: Φ_d(z)=z^m_d Ψ_d(z+z^(-1)), and each real conjugate occurs twice. By the classical [Apostol resultant theorem](https://www.ams.org/proc/1970-024-03/S0002-9939-1970-0251010-X/S0002-9939-1970-0251010-X.pdf), for e<d the real resultant is p^m_e if d/e is a power of a prime p, and 1 otherwise. They are all odd here. Hence the map Z[X]→L is an isomorphism after localizing at two, and Z[U]→Z[X] is an isomorphism after localizing at any odd prime by section 1. This proves the 2-primary claim and eliminates every prime outside n.

Fix p|n. Over Z localized at p, split the factors into chains with the same p-free part e|M, using CRT since factors in different chains have p-unit resultants. A chain has indices d_i=e p^i, 0<=i<=a, excluding d_0=1. Write X_i for its real primitive root, and denote the corresponding factor by Ψ_i. For j>i,

    Ψ_j(X_i) = p times a unit in Z[X_i].

To prove divisibility, the ordinary cyclotomic identity for e coprime p,
    Φ_(e p^j)(z)=Φ_e(z^(p^j))/Φ_e(z^(p^(j-1))),
implies Φ_(e p^j) mod p is Φ_e^(p^(j-1)(p-1)); thus the lower Φ_(e p^i) mod p divides it (for i=0 just Φ_e). Evaluating at ζ_(e p^i) shows divisibility by p in Z[ζ], and the expression Φ_j(ζ)=ζ^m_j Ψ_j(X_i) removes a unit. The equality Z[ζ]=Z[X_i]⊕ζ Z[X_i] follows by the quadratic equation ζ²-X_i ζ+1=0 and real/nonreal independence. It shows divisibility by p in the real order itself. Finally its absolute norm is p^m_i by the real resultant formula, so division by p gives norm ±1 and hence a unit. This works also for e=1 with i>=1; no d=1 factor is present.

Use the reverse Newton basis in the chain source order. Each polynomial of degree below sum m_i has a unique expansion
    Σ_i h_i(X) Π_(j>i) Ψ_j(X), deg h_i<m_i,
by successive monic division, so it gives an integral basis. On evaluating at X_k, terms i<k vanish, while i>=k carry a factor p^(a-i) times a unit. The evaluation matrix is block upper triangular, factoring as an invertible block unit triangular (diagonal unit multiplication) matrix over Z_(p), times the diagonal block p^(a-i) I_(m_i). Thus the p-primary elementary divisors for this chain are p^(a-i) repeated m_i times. Across e|M, summing m_i yields (M-1)/2 for i=0 by excluding e=1, and Mφ(p^i)/2 for i>=1 by sum of totients. This proves the complete formula.

Examples:
* n=9: the odd gluing is Z/3; the dyadic part is Z/4 ⊕ Z/16 ⊕ Z/64.
* n=15: odd gluing (Z/3)^2 ⊕ Z/5.
* n=27: odd gluing (Z/3)^3 ⊕ Z/9.
* n=45: odd gluing (Z/3)^5 ⊕ (Z/9)^2 ⊕ (Z/5)^4.
* n=63: odd gluing (Z/3)^7 ⊕ (Z/9)^3 ⊕ (Z/7)^4.
Thus the p,p³ and p²qr valuation patterns correspond to exact differences in the primitive-factor Smith register; this is not a tournament-homology assertion.

Pure prime-power simplification: for e=1 and j>i, Ψ_j(X_i)=p literally, since Φ_(p^j)(ζ_(p^i))=p and ζ^(m_j)=1. The reverse-Newton elimination is then integral even without localization. The general mixed case retains unit factors rather than pretending all contacts equal p.

Computational controls: construct C_n recursively, divide monically to obtain all real factors Ψ_d, form the raw evaluation matrix of X^j in the product bases, then compute local Smith valuations by minimal-valuation pivot elimination modulo p^(a+1). All 50 odd-primary checks for odd n=3..75 agree exactly with the closed formula. Code:
```javascript
function divs(n){let a=[];for(let d=1;d<=n;d++)if(n%d===0)a.push(d);return a}
function trim(a){while(a.length>1&&a.at(-1)===0n)a.pop();return a}
function div(a,b){a=a.slice();let q=Array(Math.max(1,a.length-b.length+1)).fill(0n);for(let i=a.length-b.length;i>=0;i--){q[i]=a[i+b.length-1];for(let j=0;j<b.length;j++)a[i+j]-=q[i]*b[j]}if(a.some(x=>x!==0n))throw Error("division");return trim(q)}
function cheb(n){let m=(n-1)/2,a=[1n],b=[0n,1n];if(!m)return a;for(let k=2;k<=m;k++){let c=[0n,...b];for(let j=0;j<a.length;j++)c[j]-=a[j];a=b;b=c}for(let j=0;j<a.length;j++)b[j]+=a[j];return b}
function factors(n){let F=new Map;for(let d of divs(n).slice(1)){let a=cheb(d);for(let e of divs(d).slice(1,-1))a=div(a,F.get(e));F.set(d,a)}return F}
function matrix(n){let out=[],m=(n-1)/2;for(let[,g]of factors(n)){let k=g.length-1,a=Array(k).fill(0n);a[0]=1n;let rows=Array.from({length:k},()=>[]);for(let j=0;j<m;j++){for(let i=0;i<k;i++)rows[i].push(a[i]);let z=a.at(-1);a=[0n,...a.slice(0,-1)];for(let i=0;i<k;i++)a[i]-=z*g[i]}out.push(...rows)}return out}
function smithLocal(A,p,a){let P=BigInt(p),M=P**BigInt(a+1),mod=x=>(x%M+M)%M,v=x=>{if(!x)return a+1;let r=0;while(x%P===0n){x/=P;r++}return r},B=A.map(row=>row.map(mod)),vals=[];
function inv(x,m){let a=x,b=m,s=1n,t=0n;while(b){let q=a/b;[a,b]=[b,a-q*b];[s,t]=[t,s-q*t]}if(a!==1n)throw Error("unit");return(s%m+m)%m}
for(let k=0;k<B.length;k++){let best=a+1,i0=-1,j0=-1;for(let i=k;i<B.length;i++)for(let j=k;j<B.length;j++){let z=v(B[i][j]);if(z<best){best=z;i0=i;j0=j}}if(i0<0)throw Error("precision");vals.push(best);[B[k],B[i0]]=[B[i0],B[k]];for(let row of B)[row[k],row[j0]]=[row[j0],row[k]];let w=P**BigInt(best),unit=inv(B[k][k]/w,M/w);for(let i=k+1;i<B.length;i++){let q=(B[i][k]/w*unit)%(M/w);for(let j=k;j<B.length;j++)B[i][j]=mod(B[i][j]-q*B[k][j])}}return vals}

for(let n=3;n<=75;n+=2){
 let A=matrix(n),t=n;
 for(let p=3;p<=t;p+=2)if(t%p===0){
  let a=0;while(t%p===0){t/=p;a++}
  let M=n/p**a,v=smithLocal(A,p,a).filter(x=>x>0).sort((a,b)=>a-b),expected=[];
  for(let j=0;j<a;j++){let k=j===0?(M-1)/2:M*(p**j-p**(j-1))/2;for(let i=0;i<k;i++)expected.push(a-j)}
  expected.sort((a,b)=>a-b);if(""+v!==""+expected)throw Error(n+","+p);
 }
}
```

## 3. Honest finite Hamilton-gap audit

Chan–Pak's [Conjecture 6.2 in Computational Complexity of Counting Coincidences](https://www.math.ucla.edu/~pak/papers/DominoPermanent16.pdf) proposes that all positive odd heights except 7,21 occur; finite coverage is not a proof. The cited paper reports a much larger earlier finite range, so the certificate here is an archive-specific exact-order audit, not a new coverage record. The archived S92n artificially inserts unavailable heights at n=7. The actual [complete seven-site census](https://github.com/eliottcassidy2000/each-problem/commit/1220160686bb5150bb053ca32175b8e262f3ddfe) gives 77 heights up to 189, with gaps
    7,21,63,107,119,149,161,163,165,167,169,173,177,179,181,183,185,187.
In particular *49 is realized on seven vertices by a strong board*, rows [114,8,3,5,14,30,62], with P=1+24x. This is a literal counterexample to the proposed inert-factor sieve. The source's suggested ramified/inert 3-versus-5 contrast also fails in the real seventh cyclotomic field: both 3 and 5 have order three modulo ±1, and only seven ramifies.

Every eight-site tournament is obtained, up to relabeling, from one of the 456 seven-site representatives by adjoining a vertex with one of 128 incident cut patterns. Independent exact Hamilton path subset DP on these 58,368 extensions gives 320 distinct heights, max=661, and precisely the gaps
    7,21,611,615,617,619,623,625,635,647,655.
Thus every temporary gap at seven closes at eight; every odd height through 609 except 7,21 is realized at size eight. The first temporary gap is 611, not another prime-power torsion phenomenon. For the nine remaining transient gaps up to 661, direct eight-to-nine extensions give witnesses:
    611: [260,385,386,263,399,159,191,265,96]
    615: [384,129,259,391,271,159,191,276,98]
    617: [128,385,387,263,271,159,191,280,97]
    619: [384,257,387,135,15,159,191,274,120]
    623: [384,257,131,391,399,31,191,290,100]
    625: [384,385,3,135,271,159,191,276,108]
    635: [384,257,387,135,271,159,191,274,104]
    647: [384,129,387,7,271,159,191,280,106]
    655: [384,385,387,391,271,159,191,272,96]
These are minimal orders for their respective heights; they close the interval through 661 at nine, not a full n=9 census. The finite mod4 bias among distinct heights is 39:38 at seven and 163:157 at eight, not a prime-racing asymptotic. Gap percentages 4/23 at six,18/95 at seven,11/331 at eight are not monotone.

## 4. Cross-index

The [Cayley Smith ladder](https://github.com/eliottcassidy2000/each-problem/commit/9806510a8c01673be30e8b708d1f0fb261995575) supplies the dyadic factor; the [odd prime-power packing voltage congruence](https://github.com/eliottcassidy2000/each-problem/commit/b7e7d7779ec6c458e3591063b621602df9c7e854) is a different physical primitive-layer decomposition. Three archived lenses: [Cayley rapidity](https://github.com/eliottcassidy2000/math/commit/2be513d3d3b3aab90b85c76af0f7b88f3f681872), [mixed CRT resonance](https://github.com/eliottcassidy2000/math/blob/4556f033eba7a6165976f7b6b45c49a26d3e5eb8/07-reflections/qr-resonance-principle.md), and [the odd prime endpoint chambers](https://github.com/eliottcassidy2000/math/blob/4556f033eba7a6165976f7b6b45c49a26d3e5eb8/research/littlewood-gilbreath-prime-power-block-endpoint-chambers.md). The dynamic question is whether integral gluing at successive prime-power levels can be transported to an actual finite tournament operation; the failed H49 sieve means mere coincidence of coefficients is inadequate.
