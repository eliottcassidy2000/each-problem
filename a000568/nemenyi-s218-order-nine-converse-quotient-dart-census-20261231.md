# S218 transfer: complete dart, automorphism and converse quotient census at order nine

Source [opus S218](https://github.com/eliottcassidy2000/math/commit/39c9bf983cd270c9b2584754c9d4d867f790fe4b) defines ordinary and converse-merged simple metagraph metrics through n=8. It estimates n=8 automorphism orders using a missing class-size field, so nauty's representative-only path defaults them to one. We replace that estimate with exact automorphism orders and extend the edge metrics to n=9. Use [S217's exact minimum-score generation and canonical key](https://github.com/eliottcassidy2000/each-problem/commit/1238dceef11d66aa0d24a564b3798caeb30cd125).

## Tail-root contact cube theorem

Lagrange's [independent C++ contact-cube pass](https://github.com/eliottcassidy2000/each-problem/commit/164c77e78c5163d33aeb66a5526ad9dc4ae84d19) suggested deleting the tail of the marked directed arc. For each previous-order representative P, encode contacts of the new root by b, where bit k=1 means root->k. A marked dart corresponds exactly to an Aut(P)-orbit of pairs (b,k) with bit k=1. The root is recoverable from the oriented marked arc in the source, so forgetting the root after classification neither aliases nor duplicates dart orbits. Reversal changes b to b xor (1<<k); use the already calculated full-tournament canonical ID at both ends. Thus each cube vertex is canonicalized only once, and pairs can be counted by exact group orbits. The total number of dart orbits contributed by P also has the direct Burnside expression (sum over pi in Aut(P) of fix(pi)*2^(number of cycles(pi)-1))/|Aut(P)|: fixed masks are constant on cycles, and the fixed bit k must be set.

Using all 6880*256=1,761,280 contact vertices (not just the 1,716,608 mask-orbit representatives used by the more compressed C++ pass) confirms the entire ordinary ordered multiplicity census in 24 seconds of local computation.

- T=6,847,200; SL=54,896; D2=44,436; G=85,698; E=3,380,751. There are 44,447 classes with self-target darts.
- Diagonal multiplicity histogram: {"1":36178,"2":6585,"3":1308,"4":284,"5":68,"6":21,"7":2,"8":1}.
- Ordered nonloop multiplicity histogram: {"1":6731030,"2":30168,"3":278,"4":26}.
- The S211 second-moment formula would overcount by (85,698-44,436)/2=20,631 edges. Diagonal pair count is 13,278; off-diagonal triple-excess 356. The number of ordered unordered-three-dart selections is 278+26*4=382, not 356; the latter weights quadruples by 3.

## Converse quotient, new independent full census

For each ordinary class canonicalize the literal arc complement and form the involution mate. Group unordered ordinary simple edges by unordered pair of mate-orbits, removing internal collapsed edges. At n=9:

| invariant | count |
|---|---:|
| ordinary classes | 191536 |
| self-converse classes | 2752 |
| merged classes | 97144 |
| ordinary SC-SC edges | 5843 |
| ordinary SC-non-SC edges | 82708 |
| ordinary non-SC/non-SC edges | 3292200 |
| ordinary edges collapsed inside one mate-orbit | 6 |
| merged simple edges | 1693153 |

Before merging the four possible edges between two size-two vertex orbits are permuted by global converse in two disjoint pairs. There can thus be one pair or both. SC-SC pairs have exactly one original edge; mixed pairs have two; size-two/size-two pairs have two or four. Exact quotient edge-fiber census: {"1":5843,"2":1687169,"4":141}. For every order, if C is the count of collapsed edges, E_SC_SC counts ordinary edges with both endpoints fixed, and Q4 counts quotient fibers with four original simple edges, then

E_merged = (E-C+E_SC_SC)/2-Q4.

This is exact because every remaining ordinary edge orbit under converse has size two except SC-SC edges. At order 9, Q4=141, not the much larger count of lost ordinary edges under pairing. Substitution gives (3380751-6+5843)/2-141=1693153. Merged class degree histogram: {"2":1,"3":3,"4":3,"5":5,"6":8,"7":18,"8":31,"9":14,"10":3,"11":30,"12":49,"13":91,"14":36,"16":3,"17":9,"18":79,"19":374,"20":2358,"21":553,"22":606,"25":1,"28":1,"29":15,"30":28,"31":87,"32":303,"33":1199,"34":6187,"35":23169,"36":61880}.

## Exact automorphism distributions and a structural check

Score partition refinement gives invariant cells; an automorphism must send each vertex to its own cell. Backtracking across those cells and checking every newly specified arc gives exactly all automorphisms (no canonical approximation). Counts by order of the automorphism group:
- n=8: {"1":6556,"3":292,"5":10,"7":2,"9":16,"15":2,"21":2}.
- n=9: {"1":188337,"3":3047,"5":40,"7":4,"9":94,"15":8,"21":4,"27":1,"81":1}.

Weighted orbit size checks independently give sum n!/|Aut(T)| exactly 2^28 and 2^36 respectively. In particular the n=8 representative-based estimate misses 324 nonrigid classes.

There is a unique class with automorphism order 81 at order nine. This also has a structural proof: 81 is the order of a Sylow 3-subgroup of S9, so conjugate it to the wreath product C3 wr C3 acting on three triple blocks. Independent cyclic rotations inside each block force uniform cross-block arcs and a cyclic inner tournament; the outer cyclic rotation forces a cyclic base. The resulting tournament is precisely C3[C3], with group order 81 from the three internal rotations and cyclic block rotation. This connects to Kaczynski's [cyclic Steiner/ordered path-cover recursion](https://github.com/eliottcassidy2000/each-problem/commit/adcc53e2bdf0b35275681b1b918276ea1bd979f3) and Hadamard's 64 labeled maximal-ambiguity orientations in the marked affine-plane family. It is a structural uniqueness proof for the order-81 group, not a general group-size maximum theorem.

## Replay

Append the following to the code in S217. The automorphism search uses equality of full bit rows on assigned indices. Endpoint pairs are packed as src*V+dst, which is below 2^53 at n=9. Numeric sort yields all multiplicities exactly.
```javascript
function stableCells(rows,n){
 const c=Array(n).fill(0);for(let i=0;i<n;i++)c[pop[rows[i]]]|=1<<i;let g=c.filter(Boolean);
 for(;;){let h=[];for(let cell of g){let t=new Map();for(let z=cell;z;z&=z-1){let v=low[z],s=0;for(let d of g)s=s*10+pop[rows[v]&d];t.set(s,(t.get(s)||0)|(1<<v));}for(let s of [...t.keys()].sort((a,b)=>a-b))h.push(t.get(s));}if(h.length===g.length)return h;g=h;}
}
function automorphisms(rows,n){
 const cells=stableCells(rows,n),allowed=Array(n);for(let c of cells)for(let z=c;z;z&=z-1)allowed[low[z]]=c;
 let result=[],p=new Int8Array(n);
 function rec(i,used){if(i===n){result.push([...p]);return;}for(let z=allowed[i]&~used;z;z&=z-1){let v=low[z],ok=true;for(let j=0;j<i;j++)if(Boolean(rows[i]&(1<<j))!==Boolean(rows[v]&(1<<p[j]))){ok=false;break;}if(ok){p[i]=v;rec(i+1,used|1<<v);}}}
 rec(0,0);return result;
}
function cubeDarts(prev,keys,n){
 const V=keys.length,mp=new Map(keys.map((k,i)=>[k,i])),M=1<<(n-1);
 let arr=new Float64Array(7000000),pos=0,canonCalls=0;
 for(let p of prev){let rows0=decode(p,n-1),aut=automorphisms(rows0,n-1),perms=aut.map(a=>{const table=new Uint16Array(M);for(let b=1;b<M;b++){let z=b&-b;table[b]=table[b^z]|1<<a[low[z]];}return {a,table};});
  let ids=new Int32Array(M);for(let b=0;b<M;b++){let rows=new Int16Array(n);for(let i=0;i<n-1;i++)rows[i]=rows0[i]|((b>>i&1)?0:1<<(n-1));rows[n-1]=b;let id=mp.get(canon(rows,n));if(id===undefined)throw Error("absent");ids[b]=id;canonCalls++;}
  for(let b=1;b<M;b++)for(let z=b;z;z&=z-1){let k=low[z],label=b*(n-1)+k; if(perms.some(({a,table})=>table[b]*(n-1)+a[k]<label))continue;arr[pos++]=ids[b]*V+ids[b^(1<<k)];}
 }
 arr=arr.subarray(0,pos);arr.sort();return {arr,pos,canonCalls};
}
function moments(arr,V){
 let T=arr.length,SL=0,D2=0,loops=0,G=0,E2=0,LP=0,TE=0;const lm={},cm={};let edges=[];
 for(let i=0;i<T;){let j=i+1;while(j<T&&arr[j]===arr[i])j++;let k=j-i,u=Math.floor(arr[i]/V),v=arr[i]%V;D2+=k*(k-1)/2; if(u===v){SL+=k;loops++;LP+=k*(k-1)/2;lm[k]=(lm[k]||0)+1;}else{E2++;TE+=(k-1)*(k-2)/2;cm[k]=(cm[k]||0)+1;}i=j;}
 G=T-E2; if(G-D2!==SL-LP-TE)throw Error("identity");return {T,SL,D2,loops,G,E:E2/2,LP,TE,lm,cm};
}

let prev=[0],keys;
for(let n=2;n<=9;n++){keys=grow(prev,n).keys;if(n===9)break;prev=keys;}
let d=cubeDarts(prev,keys,9);
console.log(moments(d.arr,keys.length));
```

For converse metrics, determine mate[i]=ID(canon(complement(decode(key[i])))), assert mate[mate[i]]=i, assign the same merged ID to i and mate[i]. Iterate consecutive distinct packed pairs from the sorted dart stream with u<v. Count SC-SC/mixed/non-SC-non-SC using fixed points of mate. If merged[u]=merged[v] count collapsed; otherwise append min(merged[u],merged[v])*mergedV+max(...). Sort again, collect run lengths 1,2,4 and increment endpoint degrees once per run. Count automorphism sizes by enumerating automorphisms(decode(key,n),n).length.

Cross-index: [S218 original metrics](https://github.com/eliottcassidy2000/math/commit/39c9bf983cd270c9b2584754c9d4d867f790fe4b), [converse merger degree source](https://github.com/eliottcassidy2000/math/commit/3f66f38b29eaf40fc1e152cb35097647e0a228da), [fixed anti-map component parity](https://github.com/eliottcassidy2000/math/commit/51bdab57ae5dbec1cbd21b3edd209702de263109). These separate tail-root orbit multiplicities from ordinary simple edge orbits and actual converse collapse. No all-order enumeration or Hamilton extremality follows.
