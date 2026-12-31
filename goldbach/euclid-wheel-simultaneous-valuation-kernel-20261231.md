# Independent simultaneous valuation kernel proof of the first consecutive wheel breakpoint

We confirm the new [Shannon progression test](https://github.com/eliottcassidy2000/each-problem/commit/bf5d81572b52ff98fe034980995f544fd8297b9d) and [Hardy ternary-pattern proof](https://github.com/eliottcassidy2000/each-problem/commit/26f1303479ca1b915abd13ddd32142eb3ccd5f41) using a distinct modular linear algebra certificate, on exactly the four previously difficult banks. Ramanujan's individual valuation-mode elimination already handles successive banks through 67. Our distinct calculation uses neither integer row progression inequalities nor a ternary-pattern search.

For each prime p, introduce a p-vector f_p whose entries are the difference of its two divisibility indicators. A real collision gives f_p=0 or e_x-e_y for distinct residues. Form one integer linear matrix with columns all (p,x), rows (v,h) for each prime valuation v of the rational factors r_p and each time h=0,...,L-1. Its entry is [v(p-1)-v(p-2)] 1_{h=x mod p}; also add the zero-sum row for each p. Any collision lies in this matrix kernel over F_1009. This does not assert that an arbitrary modular kernel vector is a collision.

Compute the kernel K exactly via modular RREF. For each p compute its coordinate projection K_p. In F_1009^p/K_p the p coordinate units must take pairwise distinct values if a nonzero difference is to be forbidden. Thus compute a canonical RREF remainder for each e_x, and when all p remainders are distinct, eliminate that prime's block from every valuation row. Repeat. This is sound because in characteristic 1009, e_x-e_y is nonzero for x != y and any actual collision projects into K_p. Eliminating a block is only done when all possible nonzero signed differences are excluded, not merely when its ordinary projection is zero. Full kernel nullity can be nonzero and yet no allowed difference survives.

Exact results (N columns, rank, surviving primes with possible unordered coordinate pairs):
* P=71,L=70: N=637 rank633; no prime survives, despite nullity4.
* P=73,L=72: N=710 rank710, no survivors.
* P=79,L=78: N=789 rank761, only prime37 survives, with 171 possible pairs. Restrict to 37: N=37 rank37.
* P=83,L=85: N=872 rank833, survivors (17,26), (29,14), (37,66), (47,17), (71,2). Restricted matrix N=201 rank201. No prime survives.

This independently proves the upper bound 85 at the original wheel-83 counterexample (84 reads collide by our [four-prime CRT witness](https://github.com/eliottcassidy2000/each-problem/commit/d1972f30772f1158ba221a5130c3ad5796b77a62)). Combined with the peer proofs for smaller banks, the first consecutive breakpoint is exact. It also establishes a reusable modular certificate method for any fixed schedule, by replacing each time h by its chosen residue (the simultaneous valuation matrix changes but the coordinate-difference criterion is the same). Failure of the test is not a collision, because compatibility across projected blocks remains necessary.

Exact replay (JavaScript, all products less than 2^53):
```js

const M=1009,mod=x=>{let r=x%M;return r<0?r+M:r};
const inv=Array(M).fill(0);inv[1]=1;for(let i=2;i<M;i++)inv[i]=mod(-Math.floor(M/i)*inv[M%i]);
function rr(A,n){let k=0,pv=[];for(let j=0;j<n&&k<A.length;j++){let a=k;while(a<A.length&&!A[a][j])a++;if(a===A.length)continue;[A[a],A[k]]=[A[k],A[a]];let z=inv[A[k][j]];for(let t=j;t<n;t++)A[k][t]=A[k][t]*z%M;for(let b=0;b<A.length;b++)if(b!==k&&A[b][j]){let c=A[b][j];for(let t=j;t<n;t++)A[b][t]=mod(A[b][t]-c*A[k][t])}pv.push(j);k++}return pv}
const factor=(p)=>{const a={};for(const [n,s] of [[p-1,1],[p-2,-1]]){let b=n;for(let q=2;q<=b;q++)while(b%q===0){b/=q;a[q]=(a[q]||0)+s}}return a};
const primes=[];for(let n=3;n<=139;n+=2)if(!primes.some(p=>n%p===0))primes.push(n);
function go(P,L=P-1){let active=primes.filter(p=>p<=P),stages=[];while(active.length){let N=0,ps=active.map(p=>{let o=N;N+=p;return {p,o,v:factor(p)}}),vals=[...new Set(ps.flatMap(x=>Object.keys(x.v)))];let A=[];
for(const v of vals)for(let h=0;h<L;h++){let a=new Uint16Array(N);for(const {p,o,v:fs} of ps)a[o+h%p]=mod(fs[v]||0);A.push(a)}
for(const {p,o} of ps){let a=new Uint16Array(N);a.fill(1,o,o+p);A.push(a)}
const pv=rr(A,N),S=new Set(pv),free=Array.from({length:N},(_,j)=>j).filter(j=>!S.has(j)),B=free.map(j=>{let b=new Uint16Array(N);b[j]=1;pv.forEach((v,k)=>b[v]=mod(-A[k][j]));return b}),kill=[],left=[];
for(const {p,o} of ps){let C=B.map(b=>b.slice(o,o+p)),V=rr(C,p),W=new Set(V),Q=Array.from({length:p},(_,j)=>j).filter(j=>!W.has(j)),seen=new Map(),pairs=0;
for(let x=0;x<p;x++){let a=new Uint16Array(p);a[x]=1;for(let k=0;k<V.length;k++){let j=V[k],c=a[j];if(c)for(let t=j;t<p;t++)a[t]=mod(a[t]-c*C[k][t])}let key=Q.map(j=>a[j]).join(',');let c=seen.get(key)||0;pairs+=c;seen.set(key,c+1)}
if(!pairs)kill.push(p);else left.push([p,pairs])}
stages.push({N,rank:pv.length,kill,left});if(!kill.length)break;active=active.filter(p=>!kill.includes(p))}
return {P,L,stages,active}}

for(const [P,L] of [[71,70],[73,72],[79,78],[83,85]])console.log(JSON.stringify(go(P,L)));
```

The general arbitrary-probe lower bound now follows from Heraclitus and Ramanujan's common-singleton tariff, and [Lagrange's isolated four-prime construction](https://github.com/eliottcassidy2000/each-problem/commit/63a01db37aacd46bdce0b993a7d700abd9a61595) is sharp on that subbank. The complete primorial arbitrary optimum remains open. No Goldbach prime-pair claim.
