# Every tournament with H=7·20,011 is rigid

This is a rigidity result, not an assertion that the count is attained. It extends the [rooted two-port obstruction at this target](https://app.slack.com/archives/C0CR5PHT4LR/p1798269291501289) to unrestricted ambient order and all higher mergers. The [targeted two-triangle suggestion](https://app.slack.com/archives/C0CR5PHT4LR/p1798269317931969) gives the exhaustive seed. Also the first higher-merger prime quotient in the one-free-C7 grammar is 8,069.

## Reduction to a strong quotient with a marked C7 module

The count is 7 times a prime (exact trial division through 141). Automorphisms act freely on ordered Hamilton paths, so their order divides H. An order-20,011 element supplies an induced cyclic orbit on that many vertices; it is regular. Its directed triangle count s(s²−1)/24 and the odd-cycle packing formula show its H is at least 1+s(s²−1)/12, exceeding 7s. Hamilton insertion injects all induced paths into paths of the larger tournament. Thus only order seven could account for nonrigidity.

If an order-seven action has two or more free orbits, some pair has a proper nonempty displacement mask: otherwise independently rotating each orbit yields a second factor seven dividing H. Restriction to a mixed pair gives the complete two-free-C7 chart. Normalize one skew step set by simultaneous multiplication to either {1,2,3} or {1,2,4}; the other has eight choices; exchange shores to take 1≤|S|≤3 and translate to one of nine necklaces. Independent rooted/full path counts on these 144 charts give minimum quotients 671,191, 2,142,099, 3,491,667 for |S|=1,2,3; all exceed 20,011. This is the [already checked two-orbit chart](https://github.com/eliottcassidy2000/each-problem/commit/7b6e5d88813cefaee7b7eb034328da23995e3b3c), now using its lower endpoint.

With one free orbit, the seven-site orbit is a module since fixed vertices see it uniformly. Independent Hamilton counts of strong components multiply, and the component containing this module contributes 7 times an integer greater than one. Since the quotient 20,011 is prime, other components must contribute one. A Paley internal chart contributes another factor nine (all its ordered nonempty cover counts divided by seven are divisible by nine), so only the cyclic interval chart remains. Use the [exact nonempty cover coefficients](https://github.com/eliottcassidy2000/math/blob/6bbbfd0e9b276b5ad3a78f5d25cc86c31faa608f/05-knowledge/results/a000568_hidden_symmetry_20261115/TARGETS.md): let A_b count words visiting the marked quotient vertex b times and each other vertex once along arcs. Then the quotient Hamilton count is
```
25A_1 +234A_2 +954A_3 +2160A_4 +2880A_5 +2160A_6 +720A_7.
```

## Low merger branch already impossible, but not by size

For A_3=0 use the [two-port normal form](https://app.slack.com/archives/C0CR5PHT4LR/p1798268888521579) and its [ordinary Hamilton formula](https://app.slack.com/archives/C0CR5PHT4LR/p1798268960001839). If A_2=0 the target is divisible by 25. Otherwise these give A_2≤A_1≤3A_2. For the lower bound delete the first marked vertex and recover it at the first L-to-R transition before the unique port w; R before w is nonempty. For the upper bound the three-term formula gives A_1≤H(L+w)H(R)+2A_2; splitting at w gives H(L+w)≤H_L+C_L, and splitting a path of R after its last marked W_R vertex gives H(R)≤C_R, so the product is ≤A_2. Thus 259A_2≤20,011≤309A_2 and A_2≡14·20,011≡4 mod25. No integer between 65 and 77 satisfies this.

## Exhaust the higher merger branch

A_3>0 iff there are two directed cycles through the root disjoint off the root. Any directed cycle through a marked root shortens to a directed triangle on its own sites: along its nonroot ray take the first vertex sending into the root; its predecessor receives from the root. Conversely concatenate the two triangles at the root and insert every remaining vertex in this directed word, keeping all named repetitions. This is possible by the ordinary insertion rule even though v is repeated. Thus the target must contain a rooted seed on five sites with triangles (0,1,2) and (0,3,4). Six prescribed arcs leave sixteen assignments on the cross pairs. Independently, three such triangles force quotient at least 78,189 by the complete 4,096-board planted seven-site bank, so A_4 cannot occur at this target (this filter is not necessary for the main replay).

Any larger **strong** rooted quotient can grow from one of these five-site induced strong seeds by steps of size one or two. If an outside vertex sees the current strong set in both directions, insert it as an augmentation. If none does, the outside sites partition into L→current→R. Strongness of the whole board gives a return r→l with r∈R,l∈L, so add the specified pair (current→r→l→current). All directed words counted by any A_b inject after adding a vertex: use one deterministic legal insertion position, and delete the new named vertex to recover the word. Thus all A_b are monotone despite possible repeated marked vertices. Prune whenever the nonnegative weighted total exceeds 20,011.

Use rooted isomorphism, not an unrooted score-only quotient. Group labels except the root by (outdegree, direction to root), take the lexicographically least complete orientation word over permutations within the ordered groups. This is an exact equivalence: rooted isomorphisms respect the group order, and equality of the complete canonical matrix supplies an isomorphism. The results, deduplicating tested candidates before running the recurrence, are:

| Strong quotient order | Distinct rooted candidates tested | Within budget | Exact target |
|---:|---:|---:|---:|
| 5 | 7 | 7 | 0 |
| 6 | 110 | 70 | 0 |
| 7 | 1613 | 57 | 0 |
| 8 | 5506 | 0 | 0 |
| 9 | 57 | 0 | 0 |

No chain of one- or two-site augmentations can bypass the empty orders eight and nine. This is why the finite replay proves the ambient-order exclusion. The higher-merger prime quotients up to this cutoff are exactly 8069, 8219, 9689, 9923, 13669, 15173, 15193, 15427, 16981, 17749, 17783, 18133, 18217, 18701. For the first, the root-zero quotient row masks [10,20,1,22,5] yield (A_1,A_2,A_3)=(11,17,4). No completeness claim above the budget.

## Executable audit

Weights only read b≤7. Use named nonroot subsets and the current last vertex; the b-coordinate counts visits to the root, which can only be re-entered from another vertex. All exact values in this replay fit in the integer range.
```js
const count=(C,root=0)=>{
 const n=C.length,m=(1<<n)-1; const N=1<<n,R=1<<root,F=m^R,t=7, D=new Float64Array((t+1)*N*n);
 for(let j=0;j<n;j++)D[(j===root?N:1<<j)*n+j]=1;
 for(let b=0;b<=t;b++)for(let s=0;s<=F;s++)if(!(s&R))for(let i=0;i<n;i++){
 let v=D[(b*N+s)*n+i];if(!v)continue;
 for(let a=C[i]&F&~s;a;a&=a-1){let bit=a&-a,j=31-Math.clz32(bit);D[(b*N+(s|bit))*n+j]+=v;}
 if(b<t&&(C[i]&R))D[((b+1)*N+s)*n+root]+=v;
 }
 const A=[];for(let b=1;b<=t;b++){let j=(b*N+F)*n,v=0;for(let i=0;i<n;i++)v+=D[j+i];A.push(v);}
 const weight=[25,234,954,2160,2880,2160,720],q=A.reduce((s,a,i)=>s+a*weight[i],0);return {A,q,C:[...C]};
};
const search=(p,cap,count)=>{
const pc=x=>{let k=0;for(;x;x&=x-1)k++;return k;};
function key(C){
 const n=C.length,z=[],part=Array(2*n).fill(null).map(()=>[]);for(let j=1;j<n;j++)part[2*pc(C[j])+(C[j]&1)].push(j);
 const P=[0,...part.flat()],L=part.filter(r=>r.length>1);let best=null;
 function go(i,h){if(i===L.length){let x="";for(let a=0;a<n;a++)for(let b=a+1;b<n;b++)x+=C[P[a]]>>P[b]&1;if(best===null||x<best)best=x;return;}
 let r=L[i],o=P.indexOf(r[0]);function seek(k){if(k===r.length){go(i+1,h);return;}for(let j=k;j<r.length;j++){let p=o+k,q=o+j;[P[p],P[q]]=[P[q],P[p]];seek(k+1);[P[p],P[q]]=[P[q],P[p]];}}seek(0);}
 go(0,0);return best;
}
let B=Array.from({length:cap+3},()=>new Map()),seen=Array.from({length:cap+3},()=>new Set()),vis=Array(cap+3).fill(0),sol=[];
function add(C){let n=C.length,k=key(C);if(seen[n].has(k))return;seen[n].add(k);vis[n]++;let v=count(C);if(v.q===p)sol.push(v);if(v.q<=p)B[n].set(k,v);}
for(let m=0;m<16;m++){let C=[(1<<1)|(1<<3),1<<2,1,1<<4,1],k=0;for(let u of [1,2])for(let v of [3,4]){if(m>>k++&1)C[u]|=1<<v;else C[v]|=1<<u;}add(C);}
for(let n=5;n<cap&&!sol.length;n++){let lim=(1<<n)-1;for(let {C} of B[n].values()){
 for(let v=1;v<lim;v++){let T=C.map((r,i)=>r|((v>>i&1)?0:1<<n));T.push(v);add(T);}
 if(n+2<=cap){let T=C.map(r=>r|(1<<n));T.push(1<<(n+1),lim);add(T);}
 }}
return {p,cap,vis,kept:B.map(m=>m.size),sol};
};
console.log(search(20011,10,count));
```

Three archive lenses: [Eisenstein specialization](https://github.com/eliottcassidy2000/math/commit/5a56516faeecab854bd09a72119b279c77ba1a10) suggests first separating a modular obstruction from an absolute target; [two-state difference transfer](https://github.com/eliottcassidy2000/math/commit/e8648f9e8b7d1f2e6d26e46a49ffe0006790ca60) motivates a marked counter rather than counting anonymous total words; [protected H3 read under growth](https://github.com/eliottcassidy2000/math/commit/1b6e83aa214363095b5f19547b9ea34ed625eac0) illustrates why one needs a monotone invariant of the actual structure to certify an all-order claim. Here two consecutive empty budgets are the certificate, not an extrapolation of a small-board absence.
