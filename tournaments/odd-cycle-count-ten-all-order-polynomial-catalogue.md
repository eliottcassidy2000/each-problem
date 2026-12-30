# S66: all-order alpha1<=10 odd-cycle-pack catalogue; exact alpha1=10 forcing

The [historical S66 packet](https://github.com/eliottcassidy2000/math/commit/1aaf0ab0a55a14fabcb46559d5a3176287a4e2d2) asks why alpha1=10 forces alpha2>=2. Its high-order scripts omitted longer odd cycles (e.g. length seven at order seven), and its claim alpha2=2 for all sampled alpha1=10 does not extend to arbitrary SCC words. We prove the exact all-order catalogue for this finite coefficient budget, including arbitrary numbers of singleton SCCs, by a small exhaustive growth certificate.

Write I_T(z)=sum alpha_j z^j for the polynomial counting packs of vertex-disjoint directed odd cycles, with alpha0=1. **Theorem.** The strong non-singleton cores with alpha1<=10 have exactly the following pack-polynomial types, with multiplicities of isomorphism classes:
    n=3:  1+z (1)
    n=4:  1+2z (1)
    n=5:  1+4z (2),1+5z (1),1+6z (1),1+7z (2)
    n=6:  1+6z+z² (1),1+7z (2),1+8z (1),
           1+9z (2),1+9z+z² (2),1+10z+2z² (1)
    n=7:  1+9z+3z² (1),1+10z+2z² (2)
    n>=8: none.
Consequently the complete all-order formal image of actual tournament pack polynomials with alpha1<=10 is the collection of **products** of the twelve distinct core polynomials above with total linear coefficient <=10. Every such product is attained, by the ordered SCC join of the displayed cores (and arbitrary singleton padding). This does not assert realizability of arbitrary formal coefficients.

In particular for alpha1=10 there are exactly 33 distinct pack polynomials, and the set of possible alpha2 is
    {2,9,10,12,16,17,23,24,25,28,29,30,31,32,33,34,35,36,37,38,39,40,41,42,43,44,45}.
The minimum2 occurs exactly when the only non-singleton SCC is one of three isomorphism classes (one at n6 and two at n7), whose pack polynomial is 1+10z+2z². Ten disjoint C3 components instead give alpha2=45. This proves the all-order forcing asked in S66 and corrects the overstrong equality reading. As a secondary consequence, using the [Grinberg–Stanley H=I(2) identity](https://arxiv.org/abs/2307.05569), every H<=21 has alpha1<=10 and the actual low values in the catalogue are precisely 1,3,5,9,11,13,15,17,19. Thus 7 and21 are excluded by this independent small-core certificate, not a proof that all other odd heights are attained (that remains Chan–Pak).

## Completeness and exact pruning

A strong tournament has a directed cycle of each length 3,...,n. For completeness, a cycle C shorter than n can be increased by one: if an outside vertex has mixed incidences to C, insert it on a suitable consecutive arc. Otherwise all outside vertices are uniform toward C. Strong connectivity forces nonempty dominating and dominated classes and an arc b->a from the latter to the former. Replace one site of C by b,a between its two neighbors on C; this increases the cycle length by one (valid also for length3). Start with a directed triangle, which exists in any nontransitive strong board. In particular a strong n>=4 board has a strong (n−1)-card.

Grow from C3 by adding a new vertex whose nonempty proper out-neighbor mask is U. Such an extension of a strong old board stays strong. Compute once per parent the matrix W(i,j) of all simple directed paths with an EVEN number of vertices from i to j, on all even-size subsets of the parent. Then the exact increment in alpha1 is
    sum_(i in U, j notin U) W(i,j),
because every new odd cycle is uniquely anchored at the new vertex followed by one such even-vertex path, and every such path closes a new odd cycle. This is not a triangle-only count. Discard whenever the total exceeds10. Counts of old cycles never decrease under induced extension. Canonicalize by sorting scores and minimizing the orientation bit word over permutations within equal-score groups; this is a complete isomorphism invariant by definition (same canonical representative iff isomorphic). The growth produces exactly 1,1,6,9,3,0 cores at n=3,...,8. Every larger strong board would contain a strong 8-card with <=10 odd cycles, impossible.

For each retained board, find the counts c(S) of directed Hamilton cycles on every odd subset S by anchored subset DP with its least vertex fixed as start (one count per cycle, not per rotation). Then enumerate unordered collections of mutually disjoint such subsets, multiplying c(S)'s. This gives its exact odd-cycle-pack polynomial including all odd lengths. The verified V8 replay:
```js
function odd(A){let n=A.length,counts=new Map,F=1<<n;
 for(let r=0;r<n;r++){let D=Array.from({length:F},()=>new Int32Array(n));D[1<<r][r]=1;
 for(let s=1<<r;s<F;s++){if(!(s>>r&1)||(s&((1<<r)-1)))continue;
  let c=0;for(let v=0;v<n;v++)if(D[s][v]){if(v!==r&&A[v][r])c+=D[s][v];for(let w=r+1;w<n;w++)if(!(s>>w&1)&&A[v][w])D[s|1<<w][w]+=D[s][v]}
  let k=0,x=s;while(x){k+=x&1;x>>=1}if(k>=3&&k%2&&c)counts.set(s,c)
 }}return counts;}
function canon(A){let n=A.length,ds=A.map(r=>r.reduce((a,b)=>a+b,0)),groups=[];for(let d=0;d<n;d++){let g=[];for(let i=0;i<n;i++)if(ds[i]===d)g.push(i);if(g.length)groups.push(g)}
 let best=Infinity,ord=[];function emit(){let b=0;for(let i=0;i<n;i++)for(let j=i+1;j<n;j++)b=2*b+A[ord[i]][ord[j]];if(b<best)best=b}
 function rec(g){if(g===groups.length){emit();return}let vs=groups[g],used=Array(vs.length).fill(false);function perm(k){if(k===vs.length){rec(g+1);return}for(let i=0;i<vs.length;i++)if(!used[i]){used[i]=true;ord.push(vs[i]);perm(k+1);ord.pop();used[i]=false}}perm(0)}
 rec(0);return best;}
function ways(A){let n=A.length,F=1<<n,M=Array.from({length:n},()=>new Int32Array(n));
 for(let st=0;st<n;st++){let D=Array.from({length:F},()=>new Int32Array(n));D[1<<st][st]=1;
 for(let s=1;s<F;s++){if(!(s>>st&1))continue;let k=0,x=s;while(x){k+=x&1;x>>=1}
 for(let v=0;v<n;v++)if(D[s][v]){if(k%2===0)M[st][v]+=D[s][v];for(let w=0;w<n;w++)if(!(s>>w&1)&&A[v][w])D[s|1<<w][w]+=D[s][v]}}}return M;}
function poly(A){let list=Array.from(odd(A).entries()),p=Array(1+Math.floor(A.length/3)).fill(0);p[0]=1;
 function add(i,used,k,w){for(let j=i;j<list.length;j++){let [s,c]=list[j];if(!(s&used)){p[k+1]+=w*c;add(j+1,used|s,k+1,w*c)}}}add(0,0,0,1);while(p.length>1&&p.at(-1)===0)p.pop();return p;}
let A=[[0,1,0],[0,0,1],[1,0,0]],parents=[{A,c:1}],types=new Set(["1,1"]);
for(let n=4;n<=8;n++){let keep=new Map;
 for(let {A,c} of parents){let M=ways(A),l=n-1;
  for(let s=1;s<(1<<l)-1;s++){let v=c;
   for(let i=0;i<l&&v<=10;i++)if(s>>i&1)for(let j=0;j<l;j++)if(!(s>>j&1))v+=M[i][j];
   if(v>10)continue;
   let T=A.map((r,i)=>[...r,Number(!(s>>i&1))]);T.push([...Array.from({length:l},(_,i)=>(s>>i)&1),0]);
   let code=canon(T);if(!keep.has(code))keep.set(code,{A:T,c:v});
  }
 }
 parents=Array.from(keep.values());let hist={};for(let {A,c} of parents){let p=poly(A);if(p[1]!==c)throw Error("count");types.add(p.join(","));hist[p]=(hist[p]||0)+1}
 if(parents.length!==[1,6,9,3,0][n-4])throw Error("core count");console.log(n,hist);
}
let ps=Array.from(types,x=>x.split(",").map(Number));if(ps.length!==12)throw Error("types");
function conv(a,b){let c=Array(a.length+b.length-1).fill(0);for(let i=0;i<a.length;i++)for(let j=0;j<b.length;j++)c[i+j]+=a[i]*b[j];return c}
let hists={},unique=new Set,lo=999;
function gen(i,rem,p){if(!rem){unique.add(p.join(","));let a=p[2]||0;lo=Math.min(lo,a);hists[a]=(hists[a]||0)+1;return}
 if(i===ps.length)return;gen(i+1,rem,p);if(ps[i][1]<=rem)gen(i,rem-ps[i][1],conv(p,ps[i]));}
gen(0,10,[1]);if(unique.size!==33||lo!==2)throw Error("product catalog");console.log(hists);
```
All counts are small integer computations; the canonical mask at n<=8 uses <=28 bits and the path DP <=8! entries per count, hence no arithmetic overflow. This is a finite exhaustive proof for an unbounded-order statement thanks to the hereditary strong growth cutoff. The exact polynomial product law follows because directed cycles cannot pass between SCCs and their packs combine independently. This is a stricter statement than H=21 exclusion and does not assume the archived invalid argument that every formal low-degree tuple is realizable.
