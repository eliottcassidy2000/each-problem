# All Paley tournaments of order at least eleven have exactly one integral triangle slot of order three

The [six-pattern proof at large order](https://github.com/eliottcassidy2000/each-problem/commit/557c39ea461035f3d2ee121ae8f9811df14da8a4) together with a compact affine certificate closes the intervening Paley orders. For every odd prime power q≡3 mod 4 with q≥11, the integral circulation lattice of Paley(q) modulo its directed triangles is Z/3. This includes nonprime q. It is not a statement about all doubly regular or all skew-Hadamard tournaments.

The earlier proof reduces the claim to connectivity of the transitive-triple shift graph and a source over a directed triangle. The latter exists at every q≥11, since an out-neighborhood is regular of order (q−1)/2 by double regularity. The large-order proof treats q≥18000. Below that range we certify exactly 1,052 fields using no labeled n³ triple graph.

## Affine shift compression with the return maps retained

Let Q be the nonzero squares. Every ordered transitive triple has a unique expression g(0,1,r), where g is an affine map of square nonzero multiplier and r,r−1∈Q. Denote this affine group by G and the types by R. Put A_r(z)=1+(r−1)z. The shift from a triple of type r to one of type s exists precisely if A_r(s) is a nonzero nonsquare: in the chart (0,1,r) the fourth vertex is d=A_r(s), and then d→0, 1→d and r→d. The last two conditions follow from s,s−1∈Q. In named affine coordinates the shift is

    (g,r) → (g A_r,s).

A backwards step uses A_r^−1. In particular a self-loop in the quotient is not a self-loop in the physical graph.

Take a tree through the quotient from r₀, recording g_r for the corresponding lift path from (id,r₀) to (g_r,r). Each quotient edge r→s gives the root return map g_r A_r g_s^−1, since the tree path to s can be retraced on the right. Two noncommuting returns give a nonzero translation in their commutator. If the multiplier exponents of the verified returns generate Q, conjugating by returns gives the entire square orbit of that translation. This orbit has (q−1)/2>q/p elements in characteristic p for q≥11; the translation subgroup is F_p-linear, so cannot be proper. Returns then generate every translation and have full multiplier projection, hence generate G. Every point of the root fiber is reachable, and the tree reaches all other fibers.

The proof only needs the successful finite set of verified returns; untested edges cannot compromise the certificate. This also explains why a connected scalar type graph alone is insufficient (for example q=7).

## Exact replay for the remaining fields

A primitive polynomial is recognized by the orbit of the symbol x visiting every nonzero residue in the degree-e quotient; every nonzero element is then invertible, supplying an exact finite-field test. For e=1 the same check just finds a multiplicative generator. The shift and loop arithmetic below use only these finite-field tables.

```js
function field(p,e){
 const q=p**e,log=new Int32Array(q),exp=new Int32Array(2*q-2);
 function add(x,y){if(e===1)return (x+y)%p;let z=0,m=1;for(let i=0;i<e;i++){z+=((x%p+y%p)%p)*m;x=Math.floor(x/p);y=Math.floor(y/p);m*=p;}return z;}
 function neg(x){if(e===1)return (p-x)%p;let z=0,m=1;for(let i=0;i<e;i++){z+=((p-x%p)%p)*m;x=Math.floor(x/p);m*=p;}return z;}
 function sub(x,y){return add(x,neg(y))}
 let primitive=0;for(let c=1;c<q;c++){if(c%p===0)continue;log.fill(-1);let x=1,j=0;
  while(x&&log[x]===-1){log[x]=j;exp[j++]=x;if(e===1)x=x*c%p;else{let v=Math.floor(x/(q/p));x=(x*p)%q;if(v){let z=0,m=1,y=c;for(let i=0;i<e;i++){z+=((y%p)*v%p)*m;y=Math.floor(y/p);m*=p;}x=sub(x,z);}}}
  if(j===q-1&&x===1){primitive=c;break;}
 }
 if(!primitive)throw Error("field");for(let j=0;j<q-1;j++)exp[j+q-1]=exp[j];
 return {q,log,add,sub,neg,mul:(x,y)=>x&&y?exp[log[x]+log[y]]:0,inv:x=>exp[q-1-log[x]],qr:x=>x!==0&&log[x]%2===0};
}
function cert(p,e){
 let {q,log,add,sub,neg,mul,inv,qr}=field(p,e),gcd=(a,b)=>b?gcd(b,a%b):a;
 let R=[];for(let r=2;r<q;r++)if(qr(r)&&qr(sub(r,1)))R.push(r);
 const A=r=>[sub(r,1),1], comp=([u,v],[x,y])=>[mul(u,x),add(v,mul(u,y))], inverse=([x,y])=>[inv(x),mul(inv(x),neg(y))];
 const edge=(r,s)=>{let d=add(1,mul(sub(r,1),s));return d&&!qr(d);};
 let G=Array(q).fill(null), S=[R[0]];G[R[0]]=[1,0];let unseen=R.slice(1);
 for(let i=0;i<S.length&&unseen.length;i++){let r=S[i];unseen=unseen.filter(s=>{let g=edge(r,s)?A(r):edge(s,r)?inverse(A(s)):null;if(!g)return true;G[s]=comp(G[r],g);S.push(s);return false;});}
 if(unseen.length)return ["quotient",S.length,R.length];
 let d=(q-1)/2,noncomm=false, first=null,cnt=0;
 function addLoop(r,s){let L=comp(comp(G[r],A(r)),inverse(G[s]));d=gcd(d,log[L[0]]/2);if(L[0]!==1||L[1]!==0){if(!first)first=L;else if(comp(L,first)[1]!==comp(first,L)[1])noncomm=true;}cnt++;}
 for(let r of R)if(edge(r,r))addLoop(r,r);
 for(let r of R){if(d===1&&noncomm)break;for(let s of R){if(r!==s&&edge(r,s))addLoop(r,s);if(d===1&&noncomm)break;}}
 return [d===1&&noncomm,R.length,cnt];
}
const prime=p=>{for(let d=2;d*d<=p;d++)if(p%d===0)return false;return p>=2;};
let checked=0;
for(let p=3;p<18000;p+=4)if(prime(p)){
 for(let e=1;p**e<18000;e+=2)if(p**e>=11){
  if(cert(p,e)[0]!==true)throw Error([p,e]);checked++;
 }
}
if(checked!==1052)throw Error(checked);
```

All 1,052 cases passed, including the eight fields 27,243,2187,343,16807,1331,6859,12167 of extension degree greater than one. Each replayed certificate uses at most 2,268 return maps. The [doubled skew-Hadamard checks](https://app.slack.com/archives/C0CR5PHT4LR/p1798198757657009) are a distinct family and are not subsumed by the Paley affine action.

Three archive lenses: [interval bridge certificates](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L18202-L18210) distinguish an exact bridge from a numerical approximation; [color CRT reservoir versus legality](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L38711-L38718) keeps the physical lift separate from placements; [additive versus multiplicative fraction addresses](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L48220-L48230) mirrors the separation of translation and multiplier tests. This is an integral circulation statement, not a general Paley extremality or graph-existence theorem.
