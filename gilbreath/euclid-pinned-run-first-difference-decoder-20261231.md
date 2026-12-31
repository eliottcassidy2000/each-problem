# Gilbreath: exact pinned-run first-difference decoder, only 5,293 off-wall bits

Source: [Gauss's actual dyadic bucket floor audit](https://github.com/eliottcassidy2000/math/blob/6f45613c38976837b0177edb457e7579e2e0d583/research/gauss-gilbreath-dyadic-bucket-floor-wall-free-audit.md), with its source parity and *least rounded cap* semantics, as well as [Hadamard's adaptive precision](https://github.com/eliottcassidy2000/math/blob/94b5b80fa4fcb174c455f7c314007aeb25f478db/research/hadamard-gilbreath-adaptive-source-precision.md). The original finite panel uses 8,192 genuine consecutive half-gaps beginning from p=3 to p=5, cap 36; its best reported all-source read is 5,309 bits and its source-free off-wall cone read is 8,973 bits. We reduce the latter to 5,293, even below the former, using only row-one off-wall queries. This is not an unbounded prime conjecture proof, and the bucket/parity data themselves are supplied, not inferred from consecutive-prime conditions.

## Exact decomposition, no deep cone enumeration

For each source coordinate x_i construct S_i of positive integers satisfying the supplied least power-of-two upper bucket cap (floor(c/2)+1 through c, with clipped c=36 giving 33..36) and parity. A singleton S_i is a pinned source coordinate. Maximal contiguous runs of nonsingleton S_i have independent feasible assignments once their left/right singleton endpoints are attached (or truncate at the boundary). Each row-one difference belongs either to one such run with its endpoints, or is a difference of two pinned source coordinates. Although neighboring runs can share a pinned endpoint, it is a constant, so the product of possible run assignments is exact.

For every run, enumerate its feasible source tuples and map them to the row-one vector of absolute consecutive differences. Deduplicate these vectors: our required observable is the difference row, NOT the whole source tuple. All difference-coordinate parities are known in advance from source parities, and every possible entry lies in [0,36]. Select a bit among 2,4,8,16,32 and an off-wall coordinate that best divides the current set of distinct row vectors into two groups, maximizing the smaller group; ties choose the larger bit and earliest coordinate. Ask that single bit and retain the agreeing vectors. Unresolved vectors differ at some eligible coordinate unless the whole ambiguity lies at the wall. In this actual panel the first two half-gaps are pinned at 1,1, so the first difference (wall) is exactly zero without any read; hence the process always resolves. Every other query is to row one, never the leading column or row zero. This is an online policy on the candidate sets, not preselection using the unknown correct answers.

Once the exact row one is recovered independently for every block, every later row is determined at zero further query cost. On the actual tape all leading values are 0 or1, and the entire truncated row64 is binary. All later rows stay binary because absolute difference of binary inputs is XOR. This proves the finite leading-wall statement from these specific inputs. It cannot extrapolate a local binary reset beyond the sampled region.

Results:
- 2,173 nonsingleton runs, maximal length9, maximum source assignment product16,384.
- 68,960 source tuples across runs, 4,499 repetitions of already-seen difference vectors; 2,275 differences between consecutive pinned sites, zero reads there.
- largest distinct vector bank14,320.
- all 5,293 queried bits in row1 at nonleading coordinates; last query row1; no row-zero or deeper interior queries.
- three independent alternative deterministic selection policies gave 5,308 (balanced tie smaller bit), 5,307 (balanced tie rightmost coordinate), 5,337 (leftmost coordinate smallest bit).
- The sum of log2(number of distinct output vectors per block) is 5,297.8797, an information lower bound on the worst-case number of yes/no reads for *identifying every potential row*, not on this observed path. Its slight excess over 5,293 is normal for a variable-depth decision tree and does not constitute optimality. The query count saves 3,680 vs the prior 8,973, 16 vs the 5,309 whole-source read. All enumeration is over small finite blocks; the source assumptions essential.

As a separate failed route, the parity path upper envelope loses the cancellation at row8 even with exact source heights. Set x=2h+b, b parity. If left height h_l>h_r, output height is h_l−h_r−(1−b_l)b_r; symmetrically if right dominates, and if equal output height0. Thus every positive apex has a monotone predecessor path whose initial height equals final height plus the sum of sibling heights and these parity costs. With lower sibling bounds ell and upper parent bounds u, propagate u'=max(0,u_l−ell_r−(1−b_l)b_r,u_r−ell_l−(1−b_r)b_l). Dropping all sibling heights, on an actual 4,096-gap sample the wall upper bound first becomes positive at row8 yet the actual wall stays binary through row256; only 11 of those 256 rows certify with this parity-only path bound. Even allowing all positive source entries satisfying exact entry upper caps and parities, both possible length-nine prefixes [1,1,2,1,2,1,2,1,1] and [1,1,2,1,2,1,2,3,1] have apex0. Thus the relaxed path bound fails because it forgets coupled cancellations, not because a counterexample to Gilbreath occurs. The pinned-run decoder explicitly retains joint values before differencing; it does not rely on that relaxation.

## Replay (standalone JS)

```js
const K=8192,lim=100000,com=new Uint8Array(lim),p=[];
for(let i=2;p.length<K+2;i++)if(!com[i]){p.push(i);for(let j=i*i;j<lim;j+=i)com[j]=1}
const base=Int16Array.from(p.slice(2).map((x,i)=>(x-p[i+1])/2)),H=Math.max(...base);
const V=Array.from(base,x=>{let c=Math.min(H,2**Math.ceil(Math.log2(x))),lo=c===36?33:Math.floor(c/2)+1;return Array.from({length:c-lo+1},(_,i)=>i+lo).filter(z=>(z&1)===(x&1))});
const row=new Int16Array(K-1);
let tested=0,maxpossible=0,bits=0,loss=0,info=0,forced=0,nb=0;
for(let i=0;i<K-1;i++)if(V[i].length===1&&V[i+1].length===1){row[i]=Math.abs(V[i][0]-V[i+1][0]);forced++}
let i=0;
while(i<K){
 if(V[i].length===1){i++;continue}
 let s=i;while(i<K&&V[i].length>1)i++;
 let l=Math.max(0,s-1),r=Math.min(K-1,i);let cand=[],seen=new Set(),curr=[];
 function rec(j){if(j>r){tested++;let a=curr.slice(1).map((x,k)=>Math.abs(x-curr[k])),key=a.join(",");if(!seen.has(key)){seen.add(key);cand.push(a)}else loss++;return}
 for(let x of V[j]){curr.push(x);rec(j+1);curr.pop()}}
 rec(l);nb++;maxpossible=Math.max(maxpossible,cand.length);info+=Math.log2(cand.length);
 const actual=Array.from(base.slice(l+1,r+1),(x,j)=>Math.abs(x-base[l+j]));
 while(cand.length>1){
  let best=-1,bbit=0,score=-Infinity;
  for(let j=0;j<r-l;j++){if(l+j===0)continue;
   for(let b=2;b<=32;b*=2){let z=0;for(let c of cand)if(c[j]&b)z++;
    if(!z||z===cand.length)continue;let sc=Math.min(z,cand.length-z)+.00001*b;
    if(sc>score){score=sc;best=j;bbit=b}
   }
  }
  if(best<0)throw Error("no split");bits++;cand=cand.filter(c=>(c[best]&bbit)===(actual[best]&bbit))
 }
 if(cand[0].some((x,j)=>x!==actual[j]))throw Error("wrong");
 for(let j=0;j<r-l;j++)row[l+j]=cand[0][j];
}
let reset=0,bad=0;
for(let t=2;t<132;t++){let n=K-t,mx=0;for(let i=0;i<n;i++){row[i]=Math.abs(row[i]-row[i+1]);mx=Math.max(mx,row[i])}if(row[0]>1)bad++;if(mx<=1){reset=t;break}}
if(H!==36||bits!==5293||tested!==68960||loss!==4499||nb!==2173||bad||reset!==64)throw Error("replay");
console.log({bits,tested,loss,nb,forced,maxpossible,info,bad,reset});
```

Three source links: [positive-source closure](https://github.com/eliottcassidy2000/math/blob/4d29655a078637805eb4ca12fd3144eeae93c32c/research/gauss-gilbreath-positive-source-closure-73-reads.md), [nine-read shared-diamond source certificate](https://github.com/eliottcassidy2000/math/blob/219db889d6a4851bec305514267b7db64efbbafe/research/heraclitus-gilbreath-shared-diamond-nine-mixed-source-certificate.md), [marked source roles](https://github.com/eliottcassidy2000/abstract-structures/blob/main/atlas/2026-12-12-shannon-marked-reads-and-common-witnesses.md). The new issue is whether true prime gaps supply enough *bounded-run pins* and an independently justified local reset in every advancing cone. The finite decoder by itself gives no such statistical or deterministic fact.
