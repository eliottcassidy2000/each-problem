# Selected rooted Petersen exchange Cayley subgraph: forced degree twelve, one group ruled out

Responding to [Euler's irregular full exchange graph obstruction](https://app.slack.com/archives/C0CR5PHT4LR/p1798500989229959), assume X is an abelian torsor with the twisted C6 action from [the classification](https://github.com/eliottcassidy2000/each-problem/commit/7f1d89103461ea6310540668084a9c892c22f7bd). Ask whether a connected undirected C6-invariant translation Cayley subgraph can use only single basis exchanges. This is stricter than an arbitrary local state-dependent rule. We show that any such subgraph must have degree exactly 12, with translation group F2^4 x F5^3. The C4^2 x F5^3 alternative is impossible. Existence of the degree-12 subgraph remains open.

## Literal finite contact certificate

Number vertices as lexicographically ordered pairs of [0,1,2,3,4], edges lexicographically among disjoint pairs, bit zero first. Enumerate nine-edge masks, keep the 2000 trees. Write D for physical exchange distance (half the popcount of xor, by matroid basis exchange). Let s=(01), r=(234), o=31015 the unique C6-fixed tree. The 24 neighbors of o form four six-element orbits, in order g,r g,r²g,s g,s r g,s r²g:
- O1: 14647, 26983, 23847, 29479, 30991, 30887
- O2: 14759, 27431, 22831, 29991, 30999, 30823
- O3: 31019, 31141, 31526, 31075, 32037, 31030
- O4: 31021, 31142, 31523, 31077, 32038, 31027

For their representatives the s-fixed trees simultaneously adjacent to g and s g, OTHER than o, are respectively {13111}, {13735}, empty, empty. For all members of O1/O2 the respective union of these nonzero common sets is {13111,26959,23719} and {13735,27415,22639}, disjoint. Also the r-fixed trees within D≤2 of g, other than o, are respectively {3447}, {2991}, empty, empty. The r-fixed target for all three r-rotates of g is the same, and for the s half of each orbit it is respectively 29327 and 29783. Finally D(g,s r²g)=2 in all four orbits. For O1/O2 also the common s-fixed set of g and s r g is {o}. These are exact bit-mask checks, reproduced below.

## Consequences

Write A=P x B for the 2- and 5-primary parts. At o we may take the action to be linear. The involution s is identity on P and negation on B. Rotation r is fixed-point-free on P and on a plane of B, identity on a line of B. Let S be a symmetric, C6-invariant set of increments, generating A.

1. If the P-component p of a generator g has order four, g+s g=2p is a nonzero s-fixed common neighbor of g and s g; hence g lies in O1 or O2. Its negative must also be an increment of order-four P-component, hence again in O1 or O2. It cannot be in the same orbit, since -p=r^i p would imply p=-p by cubing. It cannot be in the other orbit: 2(-p)=2p would lie in the two disjoint sets of possible nonzero s-fixed common neighbors. Thus every generator's P-component has order at most two. In particular P=C4² cannot be generated.

2. Now P=F2⁴, so -g=s g. The three-generator sum f=g+r g+r²g is r-fixed. If f=0, g+r g=s r²g, so D(g,s r²g)=1, contrary to the certificate. Hence f is nonzero and D(g,f)≤2; consequently g lies in O1 or O2. One six-element orbit spans at most a binary two-plane of P (s fixes P and 1+r+r²=0), so both are necessary and together comprise exactly 12 increments.

3. Neither orbit can have zero B-plane projection: otherwise g-r g is s-fixed and nonzero (r does not fix g), adjacent to g and -r g=s r g. The common s-fixed set is just {o}, contradiction. Also f=3 times the projection to the fixed quinary line. The four nonzero target values for O1 and O2 are paired by s, so after normalizing O1 line coordinate to 1, O2's is ±2. Their P projections span complementary binary planes. After normalizing O1 plane coordinate to (1,0) and writing R(x,y)=(-y,x-y), only 48 algebraic generator banks remain (2 line signs ×24 nonzero plane vectors of O2). In each bank the union of radius ≤2 words has exactly 85 states, comprising origin +12 increments +72 other sums. These sums form 12 six-orbits. The relaxed radius-two test requiring every such sum vertex adjacent to all its operand vertices and equivariance admits an injective orbit matching in all 48 banks. This is not a full embedding: it does not yet enforce further translated edges or the prescribed radius-three r-fixed endpoints.

## Replay

The following compact JavaScript (or use any language) recovers the named contact certificate. No optimization or floating point is needed.
```js
let V=[];for(let a=0;a<5;a++)for(let b=a+1;b<5;b++)V.push([a,b]);
let E=[];for(let i=0;i<10;i++)for(let j=i+1;j<10;j++)if(!V[i].some(v=>V[j].includes(v)))E.push([i,j]);
const emap=p=>{let vm=V.map(v=>V.findIndex(w=>w.join()==v.map(i=>p[i]).sort().join()));return E.map(([i,j])=>E.findIndex(e=>e.join()==[vm[i],vm[j]].sort((a,b)=>a-b).join()))};
let se=emap([1,0,2,3,4]),re=emap([0,1,3,4,2]);
function act(m,p){let z=0;for(let i=0;i<15;i++)if(m>>i&1)z|=1<<p[i];return z}
function pop(x){let n=0;while(x){x&=x-1;n++}return n}
let T=[];for(let m=0;m<1<<15;m++)if(pop(m)==9){let p=Array.from({length:10},(_,i)=>i);let f=i=>p[i]==i?i:p[i]=f(p[i]);let ok=true;for(let e=0;e<15;e++)if(m>>e&1){let [a,b]=E[e];a=f(a);b=f(b);if(a==b){ok=false;break}p[a]=b}if(ok)T.push(m)}
let F=T.filter(m=>act(m,se)==m),G=T.filter(m=>act(m,re)==m),o=F.find(m=>G.includes(m)),N=T.filter(m=>pop(m^o)==2);
function orbit(m){let a=m,b=act(a,re),c=act(b,re);return [a,b,c,act(a,se),act(b,se),act(c,se)]}
let seen=new Set();for(let m of N)if(!seen.has(m)){let b=orbit(m);b.forEach(x=>seen.add(x));console.log(b,b.map(g=>F.filter(f=>f!=o&&pop(f^g)==2&&pop(f^act(g,se))==2)),b.map(g=>G.filter(f=>f!=o&&pop(f^g)<=4)),pop(b[0]^b[5])/2,F.filter(f=>pop(f^b[0])==2&&pop(f^b[4])==2))}
```

Radius-two matching algorithm: represent each group element by (p,l,x,y) in F2^4 x F5³, using binary p values 1,2,3 and 4,8,12 for the two orbit planes. In each of 48 banks construct g1=(1,1,1,0), g2=(4,l,x,y) with l=2,3, (x,y) != (0,0). Generate their six-orbits under s,r. For each unordered pair of increments with repetition, collect its sum and the names of both operands. For each new sum orbit, enumerate the physical candidate orbits with identical stabilizer, testing phases for adjacency to every required operand. Exclude first shell and origin. A bipartite matching saturates all 12 new sum orbits in every bank. The proof of the degree and nonexistence of the C4² variant uses only the contact certificate, not this matching experiment.
