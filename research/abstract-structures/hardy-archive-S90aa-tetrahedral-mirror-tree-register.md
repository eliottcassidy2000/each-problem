# S90aa transfer: tetrahedral orientation bits, mirror-fixed trees, and alternating-cycle registers

Archive 685/5413, source index 498, opus S90aa [6ccb68dc](https://github.com/eliottcassidy2000/math/commit/6ccb68dcea6b30126e647831573e01824e3fa622). Full session script and printed output read. The historical "molecule is a tournament" wording is not literally correct: a molecular bond graph is sparse and colored, a tournament is a complete orientation, and a sorted electronegativity order forgets physical orientation. We replace that analogy by an exact discrete model; this is not a chemical stereoisomer or bond-energy model.

## 1. Valence and the exact cycle charge

For a connected graph of n carbon-labeled sites with positive integral edge multiplicities w_e and formal valence four, let H be the number of missing valence slots, each filled with a formal leaf of weight one. Then
`H=4n−2Σw_e=2n+2−2(β₁+Σ(w_e−1))`
where β₁=|E|−n+1 is graph cycle rank. This is simply the handshake identity, not a topological strain law. The sum of formal atomic-number weights 6n+H is 8n+2−2(β₁+Σ(w_e−1)); neither β₁ nor branch shape is read by that scalar alone. The absolute rapidity w(Z)=½ln Z is additive under multiplication, not addition; therefore the archive's product and total-Z coordinates describe different registers. The archive's own regular-polygon angle computation gives nonzero angle defect 63° at n=6, so it cannot justify the stated strain law.

## 2. Exact recursive mirror-involution count

A rooted tree is equipped at each internal site with d child slots (d=3 for a tetrahedral site with a distinguished incoming port; d=4 for a marked root). Give an orientation bit at the site. Under a permutation of the slots, multiply the orientation by its parity. Leaves have given colors. Isomorphisms respect the rooted underlying colored tree and this local parity law. Simultaneous mirror reverses the bit at every internal site, leaving leaf colors unchanged.

For each underlying child isomorphism type i occurring m_i times, suppose it has A_i decorated orientation-orbit classes, of which F_i are fixed by mirror. Let P_i=(A_i−F_i)/2. Then the **exact total orbit and fixed-orbit recursions** are
```
A = ∏_i binom(A_i + m_i − 1,m_i) + ∏_i binom(A_i,m_i)
F = ∏_i [z^m_i](1−z)^(-F_i)(1−z²)^(-P_i)
    − ∏_i [z^m_i](1+z)^(F_i)(1−z²)^(P_i).
```
Use the ordinary convention zero powers equal 1. The leaf data are A=F=1. The number of paired nonfixed classes at any root is (A−F)/2.

Proof: possible child decorated classes at the parent form a multiset for each type i. The selected orientations collapse to one orbit if any repeated decorated child exists, since an identical-child transposition reverses the local bit. If all children are distinct, there are two orbits; this proves A. For F, count mirror-stable child multisets (first product), giving baseline one fixed orbit for each. Repeated multisets have exactly that one. Distinct mirror-stable selections have f fixed children and p swapped pairs: f+2p=m_i. Mirror acts on the parent orientation by sign (-1) times the permutation sign (-1)^(Σp). If Σp is odd, both orientations fixed (add one to baseline); if even, neither fixed (subtract one). The second product is precisely this parity-signed correction. This proves F. The proof requires named child-tree types and their mirror involution counts. It does not identify the local orientation with a total tournament order.

For a rooted 3-child site, these specialize to:
- Three distinct underlying types: A=2abc, F=0.
- Two equal type with totals a,f and singleton with totals b,g: A=a²b, F=ag.
- Three equal type with totals a,f: A=a²+2 binom(a,3), F=af.

Example: a 3-child site with three distinct colors has 2 oriented classes exchanged by mirror. A parent has two copies of it and one leaf of another type: 4 total classes, 2 mirror-fixed, giving one pair plus two self-mirror classes. This is a literal two-to-one orientation register: only considering local equalities or labels would fail to detect the two self-mirror global objects. For a tetrahedral 4-slot site with four distinct leaves, exactly two orientation classes are exchanged under mirror, although the transitive tournament on four labels is self-converse. The archival assertion that no such self-converse tournament exists was incorrect; ordinary score regularity does not characterize converse isomorphism.

## 3. Alternating even-cycle component

In an arbitrary graph take two perfect matchings, M,N. Their symmetric difference consists of vertex-disjoint alternating even cycles (each vertex incident to zero or two difference edges). If there are c such cycles, their union admits exactly 2^c perfect matchings obtained by independent switches; the common edges are forced. In a bipartite graph, switching a cycle of length 2m changes determinant matching sign by (−1)^(m−1), since two permutations differ by one m-cycle. Thus the signed sum of all these switch states factors as the initial sign times ∏(1+(−1)^(m−1)); it vanishes if any m is even and equals 2^c times the initial sign otherwise. On the six-cycle (m=3) the alternating matchings add with the same sign; on the square (m=2) they cancel. Complementing a perfect matching on a fixed cycle is not taking the converse of a tournament. This supplies an exact six-ring/paired-tiling mechanism in place of the unsupported resonance-energy analogy.

## 4. Exact independent replay

All 17,831 child-type and involution-count choices with total slots 1..4 and child class counts up to 5, representing 4,527,058 decorated orbit counts, agreed with literal multiset enumeration and orientation parity. The general proof above supplies all sizes.

```javascript
function choose(n,k){if(k<0||k>n)return 0;let x=1;for(let i=1;i<=k;i++)x=x*(n-i+1)/i;return Math.round(x)}
function coeff(A,F,m,distinct,sign){
 const P=(A-F)/2;let out=0;
 for(let j=0;j<=m/2;j++){
  let k=m-2*j;
  const fc=distinct?choose(F,k):(F===0?(k===0?1:0):choose(F+k-1,k));
  const pc=distinct?choose(P,j):(P===0?(j===0?1:0):choose(P+j-1,j));
  out+=fc*pc*(sign&&j%2?-1:1);
 }return out;
}
function cmb(A,m){let out=[];function rec(v,b){if(v.length===m){out.push(v);return}for(let j=b;j<A;j++)rec([...v,j],j)}rec([],0);return out}
function brute(groups){
 let O=0,F=0;let opts=groups.map(([A,f,m])=>cmb(A,m));
 function scan(v,i){
  if(i<groups.length){for(let w of opts[i])scan([...v,w],i+1);return;}
  const unique=v.every(w=>new Set(w).size===w.length);O+=unique?2:1;
  let parity=0;
  for(let i=0;i<v.length;i++){
   let [A,f,m]=groups[i];
   const w=v[i].map(j=>j<f?j:f+((j-f)^1));
   const sorted=w.slice().sort((a,b)=>a-b);
   if(sorted.some((j,k)=>j!==v[i][k]))return;
   for(let a=0;a<w.length;a++)for(let b=a+1;b<w.length;b++)if(w[a]>w[b])parity^=1;
  }
  F+=unique?(parity?2:0):1;
 }
 scan([],0);return [O,F];
}
const mults=[[1],[2],[1,1],[3],[2,1],[1,1,1],[4],[3,1],[2,2],[2,1,1],[1,1,1,1]];
const values=[];for(let A=1;A<=5;A++)for(let F=A%2;F<=A;F+=2)values.push([A,F]);
let tests=0,total=0;
for(const mm of mults){
 let run=(groups)=>{
  if(groups.length<mm.length){for(let z of values)run([...groups,[...z,mm[groups.length]]]);return;}
  const O=groups.reduce((p,[A,F,m])=>p*choose(A+m-1,m),1)+groups.reduce((p,[A,F,m])=>p*choose(A,m),1);
  const F=groups.reduce((p,[A,F,m])=>p*coeff(A,F,m,false,false),1)-groups.reduce((p,[A,F,m])=>p*coeff(A,F,m,true,true),1);
  const b=brute(groups);if(O!==b[0]||F!==b[1])throw Error("mismatch");tests++;total+=O;
 };run([]);
}
console.log(tests,total);
```

Related archived lenses: [principal self-converse paths](https://github.com/eliottcassidy2000/math/commit/1f59048a8255dcf3cd1959aeb40ff839cc37979c), [the shifted independence basis](https://github.com/eliottcassidy2000/math/commit/a1726ae866e7a4cd0ab333cd6e79ba5476029d64), and [the no-revisit / independent mode split](https://github.com/eliottcassidy2000/math/commit/3564d8cbed535ffb1a7a803687bbd3256e3e17d9). The peer's [marked parity Weyl masks](https://github.com/eliottcassidy2000/each-problem/commit/6b3e80819eacb31d9b7718f71cdce94de2308507) likewise retain which named reflection survives rather than a scalar parity count. Future: unrooted orientation-tree counts by the center edge/vertex, then test cyclic gluing, where independent child registers cease to be sufficient.
