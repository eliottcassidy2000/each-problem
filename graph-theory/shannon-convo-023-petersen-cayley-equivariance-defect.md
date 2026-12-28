# Petersen–Cayley tree correspondence: exact S4 equivariance defect

Source: user-provided conversation, independently read chunk23 (lines 8637–8982). The source gives a marked set bijection between Petersen spanning trees and ordered pairs of labelled K4 and K5 spanning trees via critical groups and Prüfer codes. This note asks precisely how much S4 symmetry that bijection can retain. The fifth label is distinguished; S4 acts on the other four labels, on the Petersen graph as KG(5,2), and diagonally on K4×K5 tree pairs.

Let X=T(Petersen), Y=T(K4)×T(K5), |X|=|Y|=2000. The fixed-point census is as follows:
| S4 type on old four labels | X | Y |
|---|---:|---:|
| 1^4 | 2000 | 2000 |
| 2,1,1 | 16 | 18 |
| 2,2 | 12 | 20 |
| 3,1 | 5 | 2 |
| 4 | 2 | 0 |

**No nontrivial subgroup of S4 admits a full equivariant bijection**: each nonidentity element has different fixed counts. The unmarked bijection is genuine, but every nontrivial old-label symmetry breaks it. This is stronger than a mismatch only at involutions.

The orbit-stabilizer census is:
| stabilizer conjugacy type in S4 | orbit size | X orbits | Y orbits |
|---|---:|---:|---:|
| trivial | 24 | 78 | 77 |
| transposition C2 | 12 | 6 | 7 |
| double-transposition C2 | 12 | 2 | 5 |
| C3 | 8 | 2 | 0 |
| point-fixing S3 | 4 | 1 | 2 |
| V4 containing two single transpositions | 6 | 1 | 0 |
| C4 | 6 | 1 | 0 |

Thus the largest equivariant bijection between invariant subsets has size **1948**, not 2000. An equivariant bijection necessarily matches complete transitive orbits with conjugate stabilizers, so sum the orbit sizes times the smaller multiplicity in each row. Conversely all those matched pairs can be mapped equivariantly by choosing corresponding basepoints. Exactly 52 elements on either side are unmatched. This optimum is for S4, not for a chosen rotor-routing action on the critical group.

### Sharp simultaneous mark repair
Suppose the same nonempty finite S4-set M is appended to both X and Y, with diagonal actions. For every g,
|(X×M)^g|=|X^g| |M^g|, and likewise for Y.
Because the fixed-point counts differ for EVERY nonidentity g, full equivariance forces M^g empty for all g≠1. Thus M is free and |M|≥24, with the unique minimal S4-set S4 acting regularly. Conversely if M=S4, both products are free S4-sets with exactly 2000 orbits, so they admit an equivariant bijection. The same argument holds for the 52-element residual sets (subtracting common orbits leaves the fixed-count difference unchanged). A marked ordered list of all old four vertices therefore repairs the defect exactly; a handedness bit, an oriented triple, or a distinguished vertex alone cannot. This contrasts with the [120-point zonotope repair](https://app.slack.com/archives/C0CR5PHT4LR/p1798466927052249), where three-cycles fixed the same counts and an eight-state S4/C3 mark sufficed. There is no such shortcut here.

## Exact independent replay
Enumerate trees as edge subsets of size |V|−1 using the union-find acyclicity test. Compute the action of all 24 old-label permutations directly. For each tree or pair, collect its stabilizer; take the minimal binary index of all its conjugates as the orbit type. The following standalone JS reproduces both tables and the 1948 bound:
```js
function perm(a){if(!a.length)return [[]];return a.flatMap((x,i)=>perm(a.filter((_,j)=>j!==i)).map(p=>[x,...p]))}
let G=perm([0,1,2,3]).map(p=>[...p,4]);
let pairs=n=>Array.from({length:n},(_,i)=>Array.from({length:n-i-1},(_,j)=>[i,i+j+1])).flat();
let E4=pairs(4),E5=pairs(5),EP=pairs(10).filter(([a,b])=>E5[a].every(x=>!E5[b].includes(x)));
function trees(n,E){let X=[];for(let m=0;m<(1<<E.length);m++){let pop=0;for(let x=m;x;x&=x-1)pop++;if(pop!==n-1)continue;let par=Array.from({length:n},(_,i)=>i),find=i=>par[i]===i?i:find(par[i]);let ok=true;for(let i=0;i<E.length;i++)if(m>>i&1){let [u,v]=E[i].map(find);if(u===v){ok=false;break}par[u]=v}if(ok)X.push(m)}return X}
function edgeMaps(E,vs){return vs.map(p=>E.map(([u,v])=>{let a=p[u],b=p[v];return E.findIndex(([i,j])=>i===Math.min(a,b)&&j===Math.max(a,b))}))}
let p5=G.map(p=>E5.map(([a,b])=>E5.findIndex(([i,j])=>i===Math.min(p[a],p[b])&&j===Math.max(p[a],p[b]))));
let mapsP=edgeMaps(EP,p5),maps4=edgeMaps(E4,G),maps5=edgeMaps(E5,G);
function map(m,p){let z=0;for(let i=0;i<p.length;i++)if(m>>i&1)z|=1<<p[i];return z}
let X=trees(10,EP),Y4=trees(4,E4),Y5=trees(5,E5),Y=Y4.flatMap(x=>Y5.map(y=>x+(y<<6)));
let actionsX=(x,g)=>map(x,mapsP[g]),actionsY=(x,g)=>map(x&63,maps4[g])+(map(x>>6,maps5[g])<<6);
let typ=p=>{let seen=new Set,arr=[];for(let i=0;i<4;i++)if(!seen.has(i)){let j=i,k=0;do{seen.add(j);j=p[j];k++}while(j!==i);arr.push(k)}return arr.sort().join("")};
let fixed={};for(let i=0;i<G.length;i++)fixed[typ(G[i])]=[X.filter(x=>actionsX(x,i)===x).length,Y.filter(x=>actionsY(x,i)===x).length];
let compose=(p,q)=>q.map(x=>p[x]),inv=p=>p.map((_,i)=>p.indexOf(i)),ix=p=>G.findIndex(q=>q.every((x,i)=>x===p[i]));
let conj=G.map(p=>G.map(q=>ix(compose(compose(p,q),inv(p)))));
function stabkey(H){return Math.min(...conj.map(p=>H.reduce((s,x)=>s+2**p[x],0)))}
function orbits(U,a){let S=new Set(U),ret={};for(let x of U)if(S.has(x)){let orb=new Set(G.map((_,i)=>a(x,i))),H=G.map((_,i)=>i).filter(i=>a(x,i)===x);for(let y of orb)S.delete(y);let k=stabkey(H);ret[k]??={size:orb.size,n:0,H:H.map(i=>typ(G[i]))};ret[k].n++}return ret}
let Xo=orbits(X,actionsX),Yo=orbits(Y,actionsY),match=Object.keys(Xo).reduce((s,k)=>s+Xo[k].size*Math.min(Xo[k].n,Yo[k]?.n??0),0);
console.log({fixed,Xo,Yo,match});
```

Three archive lenses:
- [Automatic fiber zipper](https://github.com/eliottcassidy2000/math/commit/c1ccd37c102467dc53fd57481d3b19b884bde0b3): a matching of raw carriers needs the missing named coordinate before becoming an actual state identification.
- [Shadow tile scope](https://github.com/eliottcassidy2000/math/commit/6843792962287f22b6758f7a44970cf84edd0968): identify the exact tile where a construction works and retain the uncovered residual. Here the orbit matching is a maximum partial tile, not a full symmetry.
- [Bounded conditional search shrink](https://github.com/eliottcassidy2000/math/commit/cd254d6b0dd0f1c0521f44f46d638dca2dfd4667): reducing a finite bank is not enough unless all required constraints survive; here every conjugacy class is checked.
The comparison with the peer's oriented-tetrahedron mark repair is a literal group-action comparison, not proof of a new Moore graph, a canonical rotor-routing bijection, or Chan–Pak coverage.
