# Nearest finite-Cayley repair targets: literal signed necklaces and the first four exact histograms

Builds on [Parmenides's exact marked repair set theorem](https://github.com/eliottcassidy2000/each-problem/commit/4b463bc029dca9aaeccba31686769258cf02b40b), [the intrinsic four-partite bad-four theorem](https://github.com/eliottcassidy2000/each-problem/commit/4123dd59dcb7ac5cf9544f374bf9e1953763acef), [Lagrange's exact signed-core census](https://github.com/eliottcassidy2000/each-problem/commit/b0763242c78c24ad983965a8d06249ba3a5bae0a) and Hadamard's [source stabilizer formula](https://app.slack.com/archives/C0CR5PHT4LR/p1798626508711699).

The new count is the number of *distinct target isomorphism types*, not marked flip sets or their source-stabilizer orbits. Even rigid source boards can have extra mergers.

## Exact all-order observer

For any source in the double-determinant stratum, first take one constant-cross presentation of its four ordered transitive fibers, and record the actual source as this presentation switched by a sign vector d_i. The cheapest whole-interface and cut repairs are independent of d, by switching equivariance. For each repair R of the presentation, choose the same root 0, and switch its repaired tournament to a source: e_0=1, e_i=s^R_(0i). By the repair theorem the normalized board is transitive. Let its unique decreasing-score order be u_0,...,u_(n−1). Then the actual repaired target is that transitive board switched by signs b_(u_i)=d_(u_i)e_(u_i).

Its Cayley signed cycle has neighbor arrows from u_(i+1) to u_i of sign −b_(u_i)b_(u_(i+1)), 0≤i<n−1, and the closing arrow u_0 to u_(n−1) of sign +b_(u_0)b_(u_(n−1)). (Directly substitute the unit columns in (I+S)U=I−S.) The sign product is (−1)^(n−1). Permutation conjugacy of a single signed cycle is exactly cyclic rotation of this edge word. Listing the signs in reverse of the arrow-traversal direction for all targets does not change the criterion. Therefore two repairs give isomorphic target tournaments iff the corresponding signs are cyclic rotations. Converse merger additionally permits reversing the word. This is a literal algorithm independent of general tournament isomorphism enumeration; for a fixed ordered presentation precompute the order and base signs for every repair once, then apply only local XORs to read any independently switched source. A split repair needs at most five ordered blocks.

For the mixed finite family (a,a,2a,4a), the single marked repair gives exactly one target. For equal fibers, the count varies by the actual four sign words and cannot be read from the length or even the source's stabilizer alone.

## Exact equal-fiber census through length four

Number of distinct target types : number of source isomorphism classes (ordinary isomorphism, no converse merging):

- m=1 (n=4): 2:2.
- m=2 (n=8): 5:7, 6:1, 10:4, 12:2, 13:2.
- m=3 (n=12): 8:10, 9:2, 10:20, 20:2, 21:4, 22:6, 23:4, 24:12, 25:10, 26:12, 27:20, 28:24, 29:26, 30:40.
- m=4 (n=16): 11:18, 12:6, 13:18, 14:86, 29:2, 30:3, 31:6, 32:1, 33:10, 34:10, 35:16, 36:32, 37:57, 38:125, 39:147, 40:289, 41:654, 42:1336.

Totals 2,16,192,2816 as expected. In particular at m=2 every rigid class has 18 source-stabilizer orbits of repairs, yet only 10,12 or13 distinct target types. At m=3, 40 rigid classes attain all 30 types, and at m=4, 1336 rigid classes attain all 42; thus extra mergers are a genuine word phenomenon, not a universal new group action. With C3 stabilizer at m=4 the 128 classes have 11,12,13,14 actual target types in multiplicity 18,6,18,86 rather than uniformly 14.

## Runnable exact replay (JavaScript)

The sign bank is indexed in the four ordered fibers, each of length m. The 24 positive signed core lifts are computed directly, not assumed. A bank with stabilizer size h lies in an orbit of size 24/h, so its weight h/24 contributes to the class histogram. In the implementation all weights are integer h (divide by 24 at the end), avoiding floating-point rounding. The computation is deliberately limited to m≤4 for the bit-mask widths and the size of the exhaustive census.

```js
const C=[[0,1,1,1],[-1,0,1,-1],[-1,-1,0,1],[-1,1,-1,0]];
function perms(a){if(!a.length)return [[]];return a.flatMap((x,i)=>perms(a.filter((_,j)=>j!==i)).map(p=>[x,...p]));}
let lifts=[];
for(const p of perms([0,1,2,3]))for(let d=0;d<16;d++){
 let ok=true;
 for(let i=0;i<4;i++)for(let j=i+1;j<4;j++)
  if(C[i][j]!==C[p[i]][p[j]]*(((d>>i)^(d>>j))&1?-1:1))ok=false;
 if(ok)lifts.push([p,d]);
}
if(lifts.length!==24)throw Error("core");
function necklace(w,n){let r=w;for(let k=1;k<n;k++){w=((w<<1)&((1<<n)-1))|(w>>(n-1));r=Math.min(r,w);}return r;}
function setup(m){
 let n=4*m,A=Array.from({length:n},(_,i)=>Math.floor(i/m)),R=[];
 let S=(i,j)=>A[i]===A[j]?Math.sign(j-i):C[A[i]][A[j]];
 function add(fn){
  let s=(i,j)=>S(i,j)*(fn(i,j)?-1:1),e=Array.from({length:n},(_,i)=>i===0?1:s(0,i));
  let out=Array.from({length:n},(_,i)=>{let v=0;for(let j=0;j<n;j++)if(i!==j&&e[i]*e[j]*s(i,j)===1)v++;return v;});
  if(new Set(out).size!==n)throw Error("nontransitive repair");
  let ord=Array.from({length:n},(_,i)=>i).sort((i,j)=>out[j]-out[i]),pairs=[],base=0;
  for(let i=0;i<n;i++){let u=ord[i],v=ord[(i+1)%n];pairs.push([u,v]);if((i===n-1?1:-1)*e[u]*e[v]===-1)base|=1<<i;}
  R.push({pairs,base});
 }
 for(let i=0;i<4;i++)for(let j=i+1;j<4;j++)add((a,b)=>A[a]===i&&A[b]===j||A[a]===j&&A[b]===i);
 for(let i=0;i<4;i++)for(let j=0;j<4;j++)for(let l=j+1;l<4;l++)if(i!==j&&i!==l){
  let [u,v]=C[i][j]*C[i][l]*C[j][l]===1?[j,l]:[l,j];
  for(let cut=1;cut<m;cut++)add((a,b)=>A[a]===i?A[b]===(a%m<cut?u:v):A[b]===i?A[a]===(b%m<cut?u:v):false);
 }
 return R;
}
for(let m=1;m<=4;m++){
 let n=4*m,R=setup(m),hist={},sub={};
 for(let bank=0;bank<(1<<n);bank++){
  let h=0,mask=(1<<m)-1;
  for(const [p,d] of lifts){
   let ok=true;
   for(let i=0;i<4;i++){let a=(bank>>(i*m))&mask,b=(bank>>(p[i]*m))&mask;if((d>>i)&1)b^=mask;if(a!==b){ok=false;break;}}
   if(ok)h++;
  }
  let set=new Set();
  for(const {pairs,base} of R){
   let w=base;for(let i=0;i<n;i++){let [u,v]=pairs[i];if(((bank>>u)^(bank>>v))&1)w^=1<<i;}
   set.add(necklace(w,n));
  }
  hist[set.size]=(hist[set.size]||0)+h;
  let key=h+":"+set.size;sub[key]=(sub[key]||0)+h;
 }
 for(let k in hist){if(hist[k]%24)throw Error("orbit weight");hist[k]/=24;}
 for(let k in sub){if(sub[k]%24)throw Error("orbit weight");sub[k]/=24;}
 console.log(m,R.length,hist,sub);
}
```

Three archive lenses: [primitive necklace factors](https://github.com/eliottcassidy2000/math/commit/b84afeba39c2e1176522ec348463ce1393e2ee13), [self-converse spines](https://github.com/eliottcassidy2000/math/commit/1f59048a8255dcf3cd1959aeb40ff839cc37979c), [marked cut-vs-repair boundary](https://github.com/eliottcassidy2000/each-problem/commit/3ace8d0f2f05694ee147510c5a40959323a4dc2b). This is the actual one-step neighbor seam for the exceptional finite-Cayley family, not the entire tournament metagraph. Further all-order collision statistics or a closed distribution formula remain open.
