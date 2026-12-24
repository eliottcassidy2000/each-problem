# S4 revisited: the first cyclic Fano-resolution obstruction at Paley(31)

Historical source: [opus 2026-03-06 S4](https://github.com/eliottcassidy2000/math/commit/c44b89e5ac70399cf68a7601470f98f7d9c934d5), in particular MSG-030 (Paley(7)'s two Fano planes, cyclic-triple BIBD, transfer symmetry). This is a new exact partial resolution theorem, not an assertion that arbitrary noncyclic Steiner systems cannot resolve Paley(31).

## Difference-register dictionary

For a prime p=7 mod 12 let Q be the nonzero squares. A directed cyclic triple has successive differences x,y,z in Q with x+y+z=0. Modulo additive translations its orbit is exactly the cyclic ordering of this ordered triple. Each orbit contains p triples (p>3). Each undirected difference class has a unique representative in Q since -1 is nonsquare. Hence an additive-translation-invariant Steiner triple subsystem of the directed-triangle hypergraph is *exactly* a partition of Q into difference triples, with one of the two cyclic ordering choices per triple of distinct differences. Repeated differences cannot occur in a Steiner subsystem. Indeed each translation orbit covers each undirected edge of a given difference exactly as many times as that difference occurs among x,y,z. For p=19 mod 24 the orbit (1,1,-2) has repeated difference since -2 is square; it can never be covered by a cyclic resolution. For p=7 mod 24 all three differences of a directed triple are distinct, as equal differences would force -2 to be square.

## Exact maximum packing at p=31: five

Use generator g=9 of Q (order15). The powers indexed 0 through14 are
`1,9,19,16,20,25,8,10,28,4,5,14,2,18,7`.
Normalize the first difference to 1. Direct addition mod31 gives exactly the exponent pairs
`(3,11),(4,7),(5,10),(7,4),(8,12),(10,5),(11,3),(12,8)`.
The resulting unordered exponent sets are all translates of A={0,3,11} or B={0,5,10} in Z/15. A has 15 translates; B has five. Each has two independent cyclic orderings, so the 40 additive triangle orbits consist of 30 long and ten short. Each Steiner subsystem needs five orbits. A full cyclic resolution would need eight subsystems.

But each B is balanced across exponent classes mod3; each translate of A has two vertices in one class and one in the preceding class. Let b be the number of short orbits picked and x_i the number of long orbits whose doubled class is i. Partitioning the 15 differences requires
`2x_i+x_(i+1)=5-b` for i mod3.
The coefficient matrix is invertible over Q (determinant 9), and therefore all x_i=(5-b)/3. Thus b is 2 or 5. Every subsystem consumes at least two of the ten short orbits. At most five disjoint cyclic Steiner subsystems exist; in particular the eightfold resolution is impossible.

Sharpness: a partition is
`{0,3,11}, {1,5,8}, {6,10,13}, {2,7,12}, {4,9,14}`.
Translate by each k=0,1,2,3,4 in exponent space. The three long triples are translates by 0,5,10 of A, so each long difference triple occurs once across these partitions. Each short triple occurs twice, and we choose opposite cyclic orderings at the two occurrences. This makes the five resulting additive-invariant STS pairwise disjoint. The remaining 15 long orbits possess no cyclic STS, by the mod3 obstruction.

This is the exact first nontrivial p≡7 mod24 failure after p7. p7 instead has just the short type and its two cyclic orders give the original two Fano systems.

## All-order cyclotomic test for a single multiplicative shape

A three-element exponent set D in Z/m, 3|m, tiles that group by translates iff there exists j in 1..v_3(m) such that its entries are congruent modulo 3^{j-1} and pairwise distinct modulo 3^j. Proof: from a partition D+E=Z/m, the product of mask polynomials vanishes at every primitive 3^j root. If all these roots were zeros of E, its mask would be divisible in Z[X] by the product of the corresponding cyclotomic factors, whose value at 1 is 3^{v_3(m)}; this cannot divide |E|=m/3. Thus one factor divides the D polynomial. Three unit complex numbers sum to zero exactly if they form an equilateral triangle; this gives exactly the claimed residues. Conversely, choose the translation complement with base-3 digit j-1 fixed to zero modulo 3^j, and freely vary the reduced higher quotient modulo m/3^j. Distinct residues below and at digit j-1 give unique representation. This criterion concerns one shape, not mixtures of shapes; the mod3 accounting above is what rules out mixed resolution at p31.

## Verification and cross-connections

Exact reproducible 20-edge matching enumeration (JS):
```js
const m=15,p=31,g=9,ex=new Map();
for(let k=0,r=1;k<m;k++,r=r*g%p)ex.set(r,k);
const edges=[],seen=new Set();
for(const [x,a] of ex)for(const [y,b] of ex){
 const c=ex.get((2*p-x-y)%p);
 if(c===undefined||new Set([a,b,c]).size!==3)continue;
 const A=[a,b,c].sort((u,v)=>u-v),key=A.join(",");
 if(seen.has(key))continue;seen.add(key);
 edges.push({mask:A.reduce((z,i)=>z|(1<<i),0),
  short:A[1]-A[0]===5&&A[2]-A[1]===5});
}
const hist={};
function rec(mask,k){
 if(mask===(1<<m)-1){hist[k]=(hist[k]||0)+1;return;}
 let i=0;while(mask>>i&1)i++;
 for(const e of edges)if(e.mask>>i&1&&!(mask&e.mask))
  rec(mask|e.mask,k+Number(e.short));
}
rec(0,0);console.log(edges.length,hist); // 20, {2:5,5:1}
```

Historical dictionary: S4 Fano/BIBD lines, S281 Paley cyclic conductor, S272 Fano Hamming syndrome, S296 named terminal sign. Peer [S6148 six-vertex triangle-code obstructions](https://github.com/eliottcassidy2000/each-problem/commit/69cdccb3a3a28ae6b5b64e568eb479f159f6cb7a) finds joint incompatibility not visible on all five-restrictions; here all local pair degrees agree, but global orbit capacity blocks resolution. Keeping the three named exponent shores rather than just the total degree exposes the obstruction. This does not settle Chan–Pak, Gilbreath, nor the general noncyclic resolution question.
