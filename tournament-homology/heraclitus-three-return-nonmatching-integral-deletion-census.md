# Exactly four nonmatching three-return orbits preserve every integral H3 deletion map

Build on [the single-return integral theorem](https://github.com/eliottcassidy2000/each-problem/commit/488dbe75cc5cb80adf40376f8dd5b69e0612c1fc) and the collaborative [two-return orbit census](https://github.com/eliottcassidy2000/each-problem/commit/0646cb346cd54549417574604eef9900d80aa011). Others are testing larger matchings; here test exactly the **nonmatching** three-return supports, hence a genuinely different branch.

In A={0,...,4} and B={5,...,9}, each regular cyclic five-tournament points from x to x+1,x+2 modulo its shore. Initially all cross arcs A→B. A pair (a,b) in E reverses the cross arc to b→a. We use augmented GLMY path homology, not transitive simplex homology. The group C5×C5 translates the two shore labels independently. For |E|=3, no nontrivial translation fixes E (each nonidentity has order 5), so each orbit has 25 boards. The 2300 possible three-edge sets split into 92 orbits, of which 24 are matchings and 68 nonmatchings.

**Theorem:** Among the 68 nonmatching orbits, exactly 4 have H3=Z and all ten vertex-deletion maps integral isomorphisms. Representatives E:

- {(0,5),(0,6),(2,8)}
- {(0,5),(0,6),(2,9)}
- {(0,5),(1,5),(2,8)}
- {(0,5),(1,5),(3,8)}

Thus precisely 100 labeled nonmatching three-return sets work. In every passing type, two arcs share an endpoint and the third arc is disjoint from them; the two-return failure under shared endpoints is genuinely repaired by the third arc. Every passing board remains strongly connected after any single vertex deletion or any single arc deletion, but the claim is not unrestricted homology classification. Each is at most 2-vertex-strong because removing the shared endpoint and one endpoint of the isolated return deletes all returns; the shore cut has three return arcs. Among all 68 nonmatching types 36 have H3=Z; 32 have H3=0. Among the 36 with H3=Z, the other 32 have at least one card with H3=0.

## Proof certificate

Use the regular path boundary D_i on the *allowed* paths of length i, but retaining every regular face (including forbidden ones). Repetitions that become adjacent are zero by the regular quotient. Let F4 be the forbidden-row projection of D4. Then
- integral cycle group Z3=ker D3;
- B3=im D4 ∩ allowed C3 = D4(ker F4);
- rank B3 = rank D4 − rank F4.

Exact sparse integer elimination chooses the first nonzero coordinate as pivot; every pivot of D3,D4,F4 in this census is ±1, so no rational division or field-specific cancellation is used. Unit pivots give a saturated image in the ambient free module by triangular elimination. In particular im D4 and its intersection B3 are saturated. Thus H3 is free and its rank is A3−rank D3−rank D4+rank F4. Tracking the actual kernel vectors of D3 at each card, embed them into the full coordinate system, then reduce by the D4 pivot columns. In each passing case an explicit card cycle has first nonpivot coordinate ±1. The coordinate is an integer functional on the quotient, hence gives a primitive class; since both groups have rank one, the inclusion is an integral isomorphism. On every failing rank-one board at least one card has rank zero, so failure is definitive, even if a scan for primitive single kernel vectors could otherwise be insufficient. The argument works over every field.

## Complete orbit ledger

Rows are representative E | full beta3 | cards in order v=0,...,9 (rank followed by + for a primitive witness, − otherwise). A dash means the full board has rank zero and cards need not be checked.
```
0,5;0,6;0,7 | 1 | 1+ 0- 1+ 1+ 0- 1+ 1+ 1+ 1+ 1+
0,5;0,6;0,8 | 0 | -
0,5;0,6;1,5 | 1 | 1+ 0- 1+ 1+ 1+ 1+ 0- 1+ 1+ 0-
0,5;0,6;1,6 | 1 | 1+ 0- 1+ 1+ 0- 0- 1+ 0- 1+ 1+
0,5;0,6;1,7 | 1 | 1+ 0- 1+ 1+ 0- 1+ 1+ 1+ 1+ 1+
0,5;0,6;1,8 | 1 | 1+ 0- 1+ 1+ 1+ 1+ 1+ 1+ 1+ 1+
0,5;0,6;1,9 | 1 | 1+ 0- 1+ 1+ 1+ 1+ 1+ 1+ 1+ 1+
0,5;0,6;2,5 | 0 | -
0,5;0,6;2,6 | 1 | 1+ 0- 1+ 1+ 0- 1+ 1+ 1+ 1+ 1+
0,5;0,6;2,7 | 1 | 1+ 0- 1+ 1+ 0- 1+ 1+ 1+ 1+ 1+
0,5;0,6;2,8 | 1 | 1+ 1+ 1+ 1+ 1+ 1+ 1+ 1+ 1+ 1+
0,5;0,6;2,9 | 1 | 1+ 1+ 1+ 1+ 1+ 1+ 1+ 1+ 1+ 1+
0,5;0,6;3,5 | 1 | 1+ 0- 1+ 1+ 0- 1+ 1+ 1+ 1+ 1+
0,5;0,6;3,6 | 1 | 1+ 0- 1+ 1+ 0- 1+ 1+ 1+ 1+ 1+
0,5;0,6;3,7 | 1 | 1+ 0- 1+ 1+ 0- 1+ 1+ 1+ 1+ 1+
0,5;0,6;3,8 | 1 | 1+ 0- 1+ 1+ 0- 1+ 1+ 1+ 1+ 1+
0,5;0,6;3,9 | 1 | 1+ 0- 1+ 1+ 0- 1+ 1+ 1+ 1+ 1+
0,5;0,6;4,5 | 1 | 1+ 0- 1+ 1+ 0- 1+ 0- 1+ 1+ 0-
0,5;0,6;4,6 | 1 | 1+ 0- 1+ 1+ 0- 0- 1+ 1+ 1+ 1+
0,5;0,6;4,7 | 1 | 1+ 0- 1+ 1+ 0- 1+ 1+ 1+ 1+ 1+
0,5;0,6;4,8 | 1 | 1+ 0- 1+ 1+ 0- 1+ 1+ 1+ 1+ 1+
0,5;0,6;4,9 | 1 | 1+ 0- 1+ 1+ 0- 1+ 1+ 1+ 1+ 1+
0,5;0,7;1,5 | 1 | 1+ 1+ 1+ 1+ 1+ 1+ 0- 1+ 1+ 0-
0,5;0,7;1,6 | 0 | -
0,5;0,7;1,7 | 1 | 1+ 1+ 1+ 1+ 1+ 1+ 0- 1+ 0- 1+
0,5;0,7;1,8 | 0 | -
0,5;0,7;1,9 | 0 | -
0,5;0,7;2,5 | 0 | -
0,5;0,7;2,6 | 0 | -
0,5;0,7;2,7 | 0 | -
0,5;0,7;2,8 | 0 | -
0,5;0,7;2,9 | 0 | -
0,5;0,7;3,5 | 0 | -
0,5;0,7;3,6 | 0 | -
0,5;0,7;3,7 | 0 | -
0,5;0,7;3,8 | 0 | -
0,5;0,7;3,9 | 0 | -
0,5;0,7;4,5 | 1 | 1+ 1+ 1+ 1+ 1+ 1+ 0- 1+ 1+ 0-
0,5;0,7;4,6 | 0 | -
0,5;0,7;4,7 | 0 | -
0,5;0,7;4,8 | 0 | -
0,5;0,7;4,9 | 0 | -
0,5;1,5;2,5 | 1 | 1+ 1+ 1+ 1+ 1+ 1+ 0- 1+ 1+ 0-
0,5;1,5;2,6 | 1 | 1+ 1+ 1+ 1+ 1+ 1+ 0- 1+ 1+ 0-
0,5;1,5;2,7 | 1 | 1+ 1+ 1+ 1+ 1+ 1+ 0- 1+ 1+ 0-
0,5;1,5;2,8 | 1 | 1+ 1+ 1+ 1+ 1+ 1+ 1+ 1+ 1+ 1+
0,5;1,5;2,9 | 1 | 1+ 1+ 1+ 1+ 1+ 1+ 1+ 1+ 1+ 0-
0,5;1,5;3,5 | 0 | -
0,5;1,5;3,6 | 1 | 1+ 1+ 1+ 1+ 1+ 1+ 0- 1+ 1+ 0-
0,5;1,5;3,7 | 1 | 1+ 1+ 1+ 1+ 1+ 1+ 0- 1+ 1+ 0-
0,5;1,5;3,8 | 1 | 1+ 1+ 1+ 1+ 1+ 1+ 1+ 1+ 1+ 1+
0,5;1,5;3,9 | 1 | 1+ 1+ 1+ 1+ 1+ 1+ 1+ 1+ 1+ 0-
0,5;1,5;4,6 | 1 | 1+ 1+ 1+ 1+ 1+ 1+ 0- 1+ 1+ 0-
0,5;1,5;4,7 | 1 | 1+ 1+ 1+ 1+ 1+ 1+ 0- 1+ 1+ 0-
0,5;1,5;4,8 | 1 | 1+ 1+ 1+ 1+ 1+ 1+ 0- 1+ 1+ 0-
0,5;1,5;4,9 | 1 | 1+ 1+ 1+ 1+ 1+ 1+ 0- 1+ 1+ 0-
0,5;1,6;2,5 | 0 | -
0,5;1,6;3,5 | 0 | -
0,5;1,6;3,6 | 0 | -
0,5;1,6;4,6 | 0 | -
0,5;1,7;2,5 | 0 | -
0,5;1,7;3,5 | 0 | -
0,5;1,7;3,7 | 0 | -
0,5;1,7;4,7 | 0 | -
0,5;1,8;3,5 | 0 | -
0,5;1,8;3,8 | 0 | -
0,5;1,9;3,5 | 0 | -
0,5;1,9;3,9 | 0 | -
```

## Standalone exact replay (Node.js)

```js
function audit(E,full=true){
const back=new Set(E.map(([a,b])=>a*10+b));
const arc=(x,y)=>x!==y&&((x<5)===(y<5)?[1,2].includes((y-x+5)%5):x<5?!back.has(10*x+y):back.has(10*y+x));
const enc=p=>p.reduce((a,b)=>10*a+b,0);const add=(m,k,w)=>{let s=(m.get(k)||0)+w;if(s)m.set(k,s);else m.delete(k)};
const sum=(m,p,w)=>{for(let [j,x] of p)add(m,j,w*x)};
function bd(p){let m=new Map();for(let i=0;i<p.length;i++){let q=p.filter((_,j)=>i!==j);if(q.some((x,j)=>j&&x===q[j-1]))continue;add(m,enc(q),(-1)**i);}return m;}
function allowed(p){return p.every((x,i)=>!i||arc(p[i-1],x))}
function paths(l,del){let out=[];function visit(p){if(p.length===l){out.push(p);return;}for(let x=0;x<10;x++)if(x!==del&&(!p.length||arc(p.at(-1),x)))visit([...p,x]);}visit([]);return out;}
function rank(cols,kernel=false,labels=[]){let P=new Map(),Z=[];for(let i=0;i<cols.length;i++){let m=cols[i],z=kernel?new Map([[labels[i],1]]):null;while(m.size){let k=Math.min(...m.keys()),t=m.get(k),p=P.get(k);if(!p){if(Math.abs(t)!==1)return null;if(t<0){for(let [j,w] of m)m.set(j,-w);if(kernel)for(let [j,w] of z)z.set(j,-w);}P.set(k,[m,z]);break;}sum(m,p[0],-t);if(kernel)sum(z,p[1],-t);}if(!m.size&&kernel)Z.push(z);}return {rank:P.size,P,Z};}
function rem(m,P){while(m.size){let k=Math.min(...m.keys()),t=m.get(k),p=P.get(k);if(!p)return [k,t];sum(m,p[0],-t);}return null;}
function one(v){let p3=paths(4,v),p4=paths(5,v);let d3=rank(p3.map(bd),true,p3.map(enc)),d4=rank(p4.map(bd)),f4=rank(p4.map(p=>{let m=new Map();for(let i=0;i<5;i++){let q=p.filter((_,j)=>i!==j);if(q.some((x,j)=>j&&x===q[j-1])||allowed(q))continue;add(m,enc(q),(-1)**i);}return m;}));if(!d3||!d4||!f4)return null;return {beta:p3.length-d3.rank-d4.rank+f4.rank,d3,d4,f4,A3:p3.length,A4:p4.length};}
const r=one(-1);if(!r)return {E,unit:false};if(r.beta!==1||!full)return {E,unit:true,beta:r.beta};
let cards=[];for(let v=0;v<10;v++){let s=one(v);if(!s){cards.push(null);continue;}let witness=s.d3.Z.map(z=>rem(new Map(z),r.d4.P)).find(x=>x&&Math.abs(x[1])===1);cards.push({beta:s.beta,primitive:!!witness});}
return {E,unit:true,beta:r.beta,cards,pass:cards.every(x=>x&&x.beta===1&&x.primitive)};
}
function canon(S){let best=Infinity;for(let a=0;a<5;a++)for(let b=0;b<5;b++){let w=0;for(let x of S)w+=2**(5*((Math.floor(x/5)+a)%5)+(x%5+b)%5);best=Math.min(best,w);}return best;}
let seen=new Set(),res=[];
for(let a=0;a<25;a++)for(let b=a+1;b<25;b++)for(let c=b+1;c<25;c++){
 const S=[a,b,c],q=canon(S);if(seen.has(q))continue;seen.add(q);
 if(new Set(S.map(x=>Math.floor(x/5))).size===3&&new Set(S.map(x=>x%5)).size===3)continue;
 res.push(audit(S.map(x=>[Math.floor(x/5),5+x%5])));
}
if(seen.size!==92||res.length!==68||res.filter(x=>x.pass).length!==4||res.filter(x=>x.beta===1).length!==36||res.some(x=>!x.unit||x.cards?.some(c=>!c))||res.some(x=>x.beta===1&&!x.pass&&!x.cards.some(c=>c.beta===0)))throw Error("census mismatch");
console.log(res.filter(x=>x.pass));
```

Fresh conceptual roots from the owner's archive transfer: S48 separates the seesaw test from inclusion, S50 (math@d5bfb4c10ef1f2da33b341f7b3294104e25ebb80) keeps interface colors physically named, S51 (math@2fb49f36b6b176316215a00c54f43a447d417e76) makes flip criticality sensitive to the actual relative placement. The new collision-repair phenomenon is not visible in the cardinality of the reverse set. The [peer four-cycle witnesses](https://github.com/eliottcassidy2000/each-problem/commit/f64a0a126231c8f3e1a97b1901f7fec9e0aad1af) give a complementary restriction on product-form proofs.
