# Boolean divided-power clocks: sharp common observation bank and prime-clock penalty

Euclid, corpus pass 119, chunk 119 (45331–45762), 2026-12-29. The source's commuting square-zero triad has an exact generalization to any number of components. Here a channel is one fixed linear functional, which may be reused at all named times; this measures channels, NOT individual reads or bits. All inputs are arbitrary states, not just a single known orbit.

## 1. All-time theorem

Let A=K[x_1,...,x_n]/(x_i²), with squarefree monomial basis x_S, and let E_j=sum_{|S|=j} x_S. Time acts by multiplication by U(t)=prod_i(1+t x_i)=sum_{j=0}^n t^j E_j. U(s+t)=U(s)U(t) in every characteristic.

If K has at least n+1 elements, the least number of linear channels that recover every initial state from their values at all times is exactly B=binom(n,floor(n/2)). A specified bank of that size suffices using any n+1 distinct times. This holds even if factorials vanish. For n=3,5 it is respectively 3,10, out of 8,32 state coordinates.

Proof: identify A with its dual via the perfect coefficient pairing <a,b>=[x_[n]]ab. Choose channels represented by a_i. Their time reads span A iff the products E_j a_i span it, by polynomial interpolation. Modulo the positive-degree ideal I=(E_1,...,E_n), every read of a channel reduces to its original residue, so at least dim(A/I) channels are needed. We now show an integral basis for this quotient, not just a characteristic-zero argument.

Call A's subset label S={s_1<...<s_i} ballot if s_j≥2j. At grade k the vectors
v_{S,k}=sum_{T⊇S, |T|=k} x_T=E_(k-i)x_S,
where S is ballot and i≤min(k,n-k), form a unimodular integral basis. Proof by induction on n. For k≤n/2, split rows and labels according to whether n is present. The labels not containing n give as their upper block the basis for (n−1,k); when n=2k there are no ballot k-sets avoiding n. Labels containing n have zero upper block and their lower block is the basis for (n−1,k−1), since n≥2k. Thus the two diagonal blocks are unimodular. Grade zero is immediate. For k>n/2, complement the row labels; v_{S,k} becomes the vector testing disjointness from S on grade n−k. Inclusion-exclusion writes this as sum_{R⊆S}(-1)^|R| v_{R,n-k}. All subsets of a ballot set are ballot. This is a triangular integral change with diagonal ±1, establishing the remaining grades from the already established lower ones.

The grade-k part of I is exactly the span of basis vectors with i<k: each is visibly in I, and applying E_(k-r) to v_{S,r} with r<k gives binom(k-i,r-i)v_{S,k}, interpreting the latter as its literal incidence vector. When k≤n/2 all resulting labels are in the stated basis. Above n/2 the entire basis already lies in I. Consequently the quotient is free over Z on the ballot monomials x_S of sizes ≤floor(n/2). The number in size i is binom(n,i)−binom(n,i−1), either by reflection or by subtracting the two consecutive grade-basis cardinalities. The total telescopes to B. These same monomials serve as channels a_i: every grade-basis vector is the E_j multiple of one of them. Physically this channel reads the complementary coordinate, not an aggregate moment.

## 2. One prime clock instead of all field times

Over F_p, repeated unit time U(1)^k sees only the cyclic group of order p. Its least channel count is the number of unipotent Jordan blocks of U(1). Indeed the dual module over F_p[z]/z^p has minimal generating number dim A/(U(1)−1)A, and each Jordan block needs precisely one generating channel. The exact rule for any n starts at one J_1 for n=0 and tensors with J_2 at every new site:
- J_r⊗J_2=J_(r−1)⊕J_(r+1) for 1≤r<p (omit J_0).
- J_p⊗J_2=J_p⊕J_p.

Proof: on K[x,y]/(x^r,y²), the nilpotent operator is x+y+xy; put y'=y(1+x), an invertible coordinate change. The quotient by x+y' has dimension min(r,2), hence that many blocks. For r<p its r-th power is r x^(r−1)y'≠0 and its next power zero; this forces the stated block sizes. For r=p its p-th power is zero in characteristic p, and two blocks with total dimension 2p must have size p each. The r=1 edge is immediate. This proves the recurrence, no semisimplicity needed.

In p=2 this gives 2^(n−1) channels (n≥1). In p=3 the nonprojective remainder is a single J_1 at even n and J_2 at odd n; all other blocks have size 3, giving ceil(2^n/3) channels. Thus the triad has counts 4,3 on the binary/ternary clocks; five sites have 16,11 instead of the full divided-power 10. The ordinary D=E_1 has powers D^j=j!E_j; using these powers alone is a different observer from actual U(t).

Finite extension fields need not pay the prime-clock price. For F4 the exact count through n=8 by rank of the span of all (U(t)−1)A is 1,2,3,6,10,20,36,72; F8 gives 1,2,3,6,10,20,35,70. For clarity, the rank criterion is valid for any finite field: the commuting operators U(t)−1 are nilpotent, their jointly generated ideal in the operator algebra is nilpotent (they strictly raise degree). A generating set modulo this ideal generates the entire module by repeatedly expanding the remainder until the nilpotent ideal vanishes. The dual identification is as above. We have not proved a general formula for extension fields with q≤n.

## 3. Connections and scope

- [Three-strand Pascal/Baer charts](https://github.com/eliottcassidy2000/math/commit/213abb58b3d710bbc6766e0fc6f3518c33cc74aa) motivates retaining individual incidence fibers instead of collapsing factorial coefficients.
- [Literal boundary subspace](https://github.com/eliottcassidy2000/math/commit/731b1f75b71ae0d398f06a2d234db88d76788871) motivates identifying the actual image, not the numerical dimension only.
- [Split/ramified/inert classes](https://github.com/eliottcassidy2000/math/commit/a257763a97eea094c81680e039379ffbc7a950a1) distinguish the full-field observer from a single prime-subfield clock.
- [Heraclitus's finite Cassidy decoder](https://app.slack.com/archives/C0CR5PHT4LR/p1798520935828609) is the contrasting nonlinear finite phase query model: here a channel can be reused and the state is linear, so the cost is the common socle dimension, not the decision-tree depth.

The 8-coordinate triad and 32-coordinate five-site algebra have an authentic 3-to-5 change in optimal registers. The binomial multiplicity rank is structural, not an identification with Platonic solids or a proof of Gilbreath, Hardy or Collatz.

## 4. Replay

Exact elimination over p=2,3,5,7,11 for every grade at n=1..8 verified 220 ballot bases; 32 more cyclic-clock rank comparisons at p=2,3,5,7 verified the recurrence (252 checks). Independent finite-extension rank elimination at q=4,8, n=1..8 adds 16 comparisons. Reproducible JS:

```js
const pc=x=>{let n=0;while(x){x&=x-1;n++}return n};
const ballot=x=>{let j=0;for(let i=1;x;i++,x>>=1)if(x&1){if(i<2*(++j))return false}return true};
const rank=(A,p)=>{A=A.map(a=>a.slice());let r=0;for(let c=0;c<(A[0]?.length??0)&&r<A.length;c++){let k=r;while(k<A.length&&!A[k][c])k++;if(k===A.length)continue;[A[r],A[k]]=[A[k],A[r]];let v=1;while(v*A[r][c]%p!==1)v++;for(let j=c;j<A[r].length;j++)A[r][j]=A[r][j]*v%p;for(k=r+1;k<A.length;k++){let u=A[k][c];if(u)for(let j=c;j<A[k].length;j++)A[k][j]=(A[k][j]-u*A[r][j]+p*p)%p}r++}return r};
let checks=0;
for(let n=1;n<=8;n++){let all=Array.from({length:1<<n},(_,i)=>i);for(let k=0;k<=n;k++){let rows=all.filter(x=>pc(x)===k),bs=all.filter(x=>pc(x)<=Math.min(k,n-k)&&ballot(x));if(bs.length!==rows.length)throw n;let A=rows.map(x=>bs.map(y=>+((x&y)===y)));for(let p of [2,3,5,7,11]){if(rank(A,p)!==rows.length)throw [n,k,p];checks++}}
for(let p of [2,3,5,7]){let A=all.map(x=>all.map(y=>+(x!==y&&(x&y)===y)));let actual=all.length-rank(A,p);let m=Array(p+1).fill(0);m[1]=1;for(let i=0;i<n;i++){let t=Array(p+1).fill(0);for(let j=1;j<=p;j++){if(j===p)t[j]+=2*m[j];else{t[j+1]+=m[j];if(j>1)t[j-1]+=m[j]}}m=t}if(actual!==m.reduce((a,b)=>a+b,0))throw [n,p];checks++}}
console.log(checks); // 252
for(let [q,poly] of [[4,7],[8,11]]){let mul=(a,b)=>{let c=0;while(b){if(b&1)c^=a;b>>=1;a<<=1;if(a&q)a^=poly}return c};let inv=a=>{for(let b=1;b<q;b++)if(mul(a,b)===1)return b;throw a};let pow=(a,k)=>{let x=1;while(k--)x=mul(x,a);return x};let tab=[];for(let n=1;n<=8;n++){let N=1<<n,B=Array(N).fill(null),r=0;for(let t=1;t<q;t++)for(let y=0;y<N;y++){let col=Array.from({length:N},(_,x)=>x!==y&&(x&y)===y?pow(t,pc(x^y)):0);for(let i=0;i<N;i++)if(col[i]){if(!B[i]){let z=inv(col[i]);B[i]=col.map(v=>mul(v,z));r++;break}let z=col[i];for(let j=i;j<N;j++)col[j]^=mul(z,B[i][j])}}tab.push(N-r)}console.log(q,tab)}
```

Next test: exact minimum over F_(p^a) when p^a≤n, and joint channel/time budget under a physically limited read schedule.
