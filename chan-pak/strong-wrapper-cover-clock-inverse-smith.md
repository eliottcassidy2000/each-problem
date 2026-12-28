# The strong wrapper Hamilton clock has an exact inverse and Smith form

Put T→x→y→T with x,y singleton (all indicated cross arcs), and iterate this strong wrapper. Let f(k)=C_k(T) count ordered k Hamilton path pieces covering the tournament, with empty pieces allowed. By the [three-cycle all-cover recursion](https://app.slack.com/archives/C0CR5PHT4LR/p1798495780946469), adjoining the two sites applies
`L f(k)=k[f(k+1)+k f(k)−f(k−1)]`.
The j-th physical Hamilton read is m_j=(L^j f)(1), with m_0=H(T). The [full W substitution congruence](https://github.com/eliottcassidy2000/each-problem/commit/fd7ce6b614fe9477909c3576d4e8b0ee3a99fd42) gives the converse direction for any wrapper: W determines all the reads below.

**Explicit inverse.** Set P_0(z)=1, P_1(z)=z−1, and
`P_j(z)=(z−j²)P_(j−1)(z)+j(j−1)P_(j−2)(z)`.
Then the integer linear combination P_j of the clock moments is exactly j! f(j+1). Indeed e_j L=j e_(j+1)+j²e_j−j e_(j−1), where e_j is evaluation at j. Induct to obtain e_1 P_j(L)=j!e_(j+1). The monic recurrence also shows the triangular operation on the first m_j is unimodular.

**Sharp fixed-order linear budget.** Write D=floor((n−1)/2). The first D reads m_0,…,m_(D−1) determine W of an n-site tournament. This number is minimal for linear observation on the affine span of actual cover polynomials. The statement does not exclude a nonlinear coding trick or a special collision-free read on the finite set of actual boards.

To see the affine lattice, specialize the [Grinberg–Stanley odd-cycle expansion](https://arxiv.org/abs/2307.05569) at k variables all equal to one. A permutation's strict steps are the backward contacts (reversing the whole permutation interchanges the conventions), so this is C_k. Every nontrivial odd cycle contributes 2p_l, and each uncovered singleton p_1; all p_l become k. Hence f(k)−k^n has even coefficients and powers k^(n−2i), 1≤i≤D. There are physical unit-triangular generators after extracting 2. Start with the total order and reverse just its first-to-last edge on the first 2d+1 sites, d=1,…,D. All directed cycles share that edge, and the number of length 2i+1 is binom(2d−1,2i−1), by choosing the interior sites of the increasing return path. Other sites are outside all cycles. The normalized coefficient table is unit triangular. Thus the entire difference lattice of physical polynomials is exactly spanned integrally by 2k^(n−2i). This is a span statement, not a realizability statement for every coefficient vector.

On the difference polynomial write g(k)=2k^η q(k²), η=1 for odd n and η=2 for even n, deg q<D. D recovered positive evaluations determine q by interpolation. The unit-triangular cover/cut transform then determines the full forward distribution. Conversely the affine span has dimension D, giving the stated lower bound.

**Exact Smith factors of the D-read homogeneous map.**
`s_j=2(j−1)! j^(η−1)(2j−1)!, 1≤j≤D`.
Indeed use the integral monic basis for q consisting of ∏_(a=1)^(j−1)(z−a²), then apply the unimodular P_j row operation to the raw moments. The new row k is (k−1)! times evaluation at k. The matrix is lower triangular with diagonal s_j, and entry k,j divided by s_j for k≥j is
`((k−1)!/(j−1)!)(k/j)^(η−1) binom(k+j−1,2j−1)`.
This is integral even for η=2: k=j is immediate, and for k>j the factorial ratio contains j. Therefore the matrix is a unit lower triangular matrix times the diagonal. Successive diagonal divisibility follows directly from the factorial formula. For n=7 the factors are (2,12,480), and for n=8 they are (2,24,1440). The basepoint contribution from the transitive tournament must be subtracted before applying the homogeneous lattice test.

Checks: 143 literal cover-polynomial evaluations, 11,968 exact Smith-entry divisibility tests, and 110 polynomial-clock identities. This recovers an observer from named Hamilton counts, not a proof of unrestricted Chan–Pak.

```js
function fac(n){let z=1n;while(n>1)z*=BigInt(n--);return z}
function choose(n,k){return n<k?0n:fac(n)/(fac(k)*fac(n-k))}
function perms(n,get){function rec(a,S){if(!S.length){get(a);return}for(const x of S)rec([...a,x],S.filter(y=>x!==y))}rec([],Array.from({length:n},(_,i)=>i))}
const T=(n,d)=> (a,b)=>d>0&&((a===0&&b===2*d)||(b===0&&a===2*d))?a>b:a<b;
function L(f){return k=>BigInt(k)*(f(k+1)+BigInt(k)*f(k)-f(k-1))}
let literal=0,smith=0;
for(let n=3;n<=8;n++)for(let d=0;d<=(n-1)>>1;d++){
 const h=Array(n).fill(0n),f=k=>h.reduce((s,c,j)=>s+c*choose(n+k-1-j,n),0n),A=T(n,d);
 perms(n,a=>{let r=0;for(let k=1;k<n;k++)r+=!A(a[k-1],a[k]);h[r]++});
 for(let k=0;k<=n+1;k++){
  let v=BigInt(k)**BigInt(n);
  for(let j=1;j<=d;j++)v+=2n*choose(2*d-1,2*j-1)*BigInt(k)**BigInt(n-2*j);
  if(v!==f(k))throw Error('physical basis');literal++;
 }
}
for(let D=1;D<=32;D++)for(let eta=1;eta<=2;eta++)for(let j=1;j<=D;j++){
 const diagonal=2n*fac(j-1)*BigInt(j)**BigInt(eta-1)*fac(2*j-1);
 for(let k=j;k<=D;k++){
  let x=2n*fac(k-1)*BigInt(k)**BigInt(eta);
  for(let s=1;s<j;s++)x*=BigInt(k*k-s*s);
  if(x%diagonal!==0n||(k===j&&x!==diagonal))throw Error('Smith');smith++;
 }
}
text({literal,smith});
let operator=0;
for(let k=1;k<=10;k++)for(let j=0;j<=10;j++){
 let f=x=>BigInt(x)**BigInt(k),row=f;
 const clocks=[];
 for(let r=0;r<=j;r++){clocks.push(row(1));row=L(row)}
 let p0=[],p1=[1n];
 for(let r=1;r<=j;r++){
  const q=Array(r+1).fill(0n);
  for(let i=0;i<p1.length;i++){q[i+1]+=p1[i];q[i]-=BigInt(r*r)*p1[i]}
  for(let i=0;i<p0.length;i++)q[i]+=BigInt(r*(r-1))*p0[i];
  [p0,p1]=[p1,q];
 }
 if(p1.reduce((a,b,i)=>a+b*clocks[i],0n)!==fac(j)*f(j+1))throw Error('polynomial clock');
 operator++;
}
text({operator});
```
