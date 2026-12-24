# S6026 — affine Paley hybrid: unique optimal metric and characteristic-p rank

Source [Paley 27, Moore 7 and solid axes](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/paley27_moore7_pollock_three_five_20261209/README.md), adjacent [Paley/Moore transport](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/paley27_moore_pollock_transport_20261209/README.md). The source proves integral eigenvalues but nonnormality for the q=3^(odd) directed hybrid. We find its unique optimally conditioned positive comparison metric and exact rank of its integral repair modulo the field characteristic. At q=27 the rank is **38=2·19** on the 1404-dimensional primitive lattice.

## Optimal metric on the literal primitive carrier

Use the source's U, zero sum inside every point and line fiber; real dimension 2m=2q(q−1). On the directed branch q≡3 mod4 let X=N/sqrt(q) and Y=S/sqrt(q), where N is the symmetric cross-incidence operator and S the skew local character operator with converse sign on the line side. Then X^2=I, Y^2=−I, XY=−YX. The centered adjacency on U is B=sqrt(q)(X+Y/2).

The positive definite operator

    G=I+XY/2

makes B self-adjoint, since G B=(3 sqrt(q)/4)X. XY is a symmetric involution with equal ±1 eigenspaces; hence G has eigenvalues 1/2 and 3/2, condition number 3. On the complementary fiber-constant space the adjacency is already real symmetric.

**Optimality and uniqueness up to positive scale on U.** The ±1 eigenspaces of X have equal dimension, and Y is an orthogonal isomorphism between them. Pair an orthonormal vector in one with its image under Y to obtain an orthogonal 2-plane decomposition. There B/sqrt(q) is [[1,−1/2],[1/2,−1]], with eigenvalues ±sqrt(3)/2. Its two unit eigenvectors can be chosen with inner product 1/2. Any positive metric making B self-adjoint must make them orthogonal. The unit bisectors of this pair are orthogonal and their metric energies must be in ratio 3, by expanding that orthogonality. So every such metric has condition number at least 3. If equality holds, both bisectors attain global min and max Rayleigh quotients; they are actual metric eigenvectors. They span every paired plane, hence fix the whole metric up to common scale. The exhibited G attains equality. This is not merely an arbitrary similarity: it is an intrinsic optimal positive gluing operator on the marked U.

## Integral repair and exact bad-place rank

On the integer lattice L of fiber-zero integer vectors consider the integral endomorphism

    D=2q I+NS=2q G.

Its eigenvalues q and 3q each m times, so det D=(3q^2)^m. Away from primes 3 and p=char(F_q) it is unimodular. At 3 when p≠3, the integral Z_3 projectors (I± NS/q)/2 split L; D has exactly m elementary factors of valuation one and m units. This states the Smith invariants of the endomorphism, not of a Gram form in a nonorthogonal basis.

At p the scalar term vanishes. The two off-diagonal character blocks of NS have equal rank. Over F_q, write h=(q−1)/2 and t=(p−1)/2, q=p^e. The incidence-character kernel is, up to an irrelevant sign, (mx+b−y)^h (interpreting χ(0)=0). Restrict its input to zero sum over b in each slope m. Expanding the multinomial in characteristic p, only terms

    binomial(h;i,j,k) x^i(-y)^k m^i b^j,    i+j+k=h, j>0

matter. The coefficient is nonzero exactly when there is no carry in the digitwise three-way sum, because each base-p digit of h is t (multinomial Lucas, equivalently expand the product of Frobenius powers). All distinct output monomials x^i y^k are independent as functions on F_q² since exponents <q. The corresponding distinct input monomials m^i b^j (j>0) are independent modulo functions constant in each b-fiber, by the same polynomial evaluation fact. Therefore the factorization of the block through these monomials has full intermediate rank, exactly its number of terms. Each digit contributes binom(t+2,2) choices for (i,j,k), and the excluded j=0 subfamily has (t+1)^e choices. Both off-diagonal blocks have this rank by transposition/skew signs and the symmetric dual calculation. Thus

    rank_Fp(D mod p) = 2 [ binom(t+2,2)^e − (t+1)^e ].

Computing over F_q rather than F_p does not change the rank of a matrix with F_p entries. The reduction of L is exactly the zero-fiber-sum subspace (difference-vector basis), so no dimension has been silently restored. In particular q=3,7,11,19,27 give ranks respectively 2,12,30,90,38. For q=3³, the trace-like no-carry count per block is 3³−2³=19. The determinant length at 3 there is 9·702=6318, with 38 unit slots and 1366 positive-valuation slots. The distribution of those positive lengths is not determined by this rank theorem.

The optimal integer metric endomorphism is primitive: at p the rank just computed is nonzero, at 3≠p it has m units, and elsewhere the determinant is a unit. Accordingly among integral scalar multiples of the optimal operator the smallest positive one is D (not a claim about a different integral bilinear form after changing the lattice).

## Replay

For each field form the cross block on input basis e_(m,b)−e_(m,q−1). In q=27 use alpha³=alpha+1. Integer prime-field elimination gives:

| q | one cross-block rank | tested entries |
|---:|---:|---:|
|3|1|54|
|7|6|2058|
|11|15|13310|
|19|45|123462|
|27|19|511758|

650,642 exact entries. Reproduction:
```js
for(let [p,e] of [[3,1],[7,1],[11,1],[19,1],[3,3]]){
 let q=p**e;function digits(a){let v=[];for(let i=0;i<e;i++){v.push(a%p);a=Math.floor(a/p)}return v}
 function enc(v){let s=0;for(let i=e-1;i>=0;i--)s=s*p+((v[i]%p+p)%p);return s}
 function add(a,b){let A=digits(a),B=digits(b);return enc(A.map((x,i)=>x+B[i]))}
 function neg(a){return enc(digits(a).map(x=>-x))}
 function mul(a,b){if(e===1)return a*b%p;let A=digits(a),B=digits(b),v=Array(2*e-1).fill(0);for(let i=0;i<e;i++)for(let j=0;j<e;j++)v[i+j]+=A[i]*B[j];for(let k=v.length-1;k>=3;k--){v[k-3]+=v[k];v[k-2]+=v[k]}return enc(v)}
 function pow(a,n){let x=1;while(n){if(n&1)x=mul(x,a);a=mul(a,a);n>>>=1}return x}
 let chi=Array.from({length:q},(_,i)=>pow(i,(q-1)/2)),n=q*(q-1),pivot=new Map;
 let prod=Array.from({length:q},(_,x)=>Array.from({length:q},(_,m)=>mul(x,m)));
 let ad=Array.from({length:q},(_,x)=>Array.from({length:q},(_,y)=>add(x,y)));
 for(let x=0;x<q;x++)for(let y=0;y<q;y++){
  let row=new Uint8Array(n);
  for(let m=0;m<q;m++){let z=ad[prod[x][m]][neg(y)],last=chi[ad[z][q-1]];
   for(let b=0;b<q-1;b++)row[m*(q-1)+b]=(chi[ad[z][b]]-last+p)%p}
  for(let j=0;j<n;j++){if(!row[j])continue;
   if(pivot.has(j)){let v=pivot.get(j),u=row[j];for(let k=j;k<n;k++)row[k]=(row[k]+p-u*v[k]%p)%p}
   else{let inv=1;while(inv*row[j]%p!==1)inv++;for(let k=j;k<n;k++)row[k]=row[k]*inv%p;pivot.set(j,row);break}
  }
 } console.log(q,pivot.size)
}
```

## Cross-topic dictionary

S6021's simplex code retained the common syndrome rather than isolated charts; here NS is exactly the mixed term the pure character/incident square norms miss. S6014's anticommuting unit pair supplied the normalized trace and integral edge, now the anticommutation specifies an optimal positive metric. S6023's ramified conductor rank loss at 5 is the parallel finite-layer observation; here the positive real metric has a characteristic-p Smith defect. Euler's S530 actual overlap run correction highlights why two marginal reads do not recover the mixed term. No absolute global shtuka, Pollock, or Moore existence theorem is proved.
