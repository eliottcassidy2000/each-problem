# Transfer 530–532: packing and triangle excess bound the number of stretchable gaps

The [first-terrace sparsity theorem](https://github.com/eliottcassidy2000/each-problem/commit/a0086a4f957a0c053dc593bb2eadb5b654a603ac) has an upper-bound extension without classifying the higher terraces. Let T run over strong tournaments, with k the maximum number of disjoint directed triangles, Δ the excess of the triangle count over n−2, and H its ordinary Hamilton-path count. For every fixed k,Δ the number of distinct values H≤X in this stratum is

    O_(k,Δ)((1+log X)^(2k+2Δ)).

The same upper bound holds for the number of isomorphism classes in question. For Δ=0 the exponent agrees with the sharp first-terrace result. For Δ>0 the displayed exponent is an upper bound, not asserted sharp. This is about strong near-minimum-triangle boards, not global coverage or the maximum Hamilton count.

## Score-sorted cuts: where the defect can be spent

Order the vertices by nondecreasing outdegree d_i. Let e_i be the number of arcs from the first i vertices to its suffix (e_0=e_n=0). Counting wins in the prefix gives e_i=∑_(j≤i)(d_j−j+1), and strongness gives e_i≥1 for every internal cut. Call it thin when e_i=1, thick otherwise. If c_3 is the directed triangle count, then

    2c_3 = Σ_(i=1)^(n−1) e_i (1+d_(i+1)−d_i).

Indeed c_3=binom(n,3)−Σ binom(d_i,2), since a transitive triple has its unique source. Write binom(n,3)=Σ binom(i−1,2), factor each difference and sum by parts using i−1−d_i=e_(i−1)−e_i. Put a=d_1−1=e_1−1 and b=n−2−d_n=e_(n−1)−1. The identity gives

    Σ_(i=1)^(n−1) (e_i−1)(1+d_(i+1)−d_i) = 2Δ+a+b.

The two endpoint terms pay at least a+b. Thus the unweighted interior excess is at most 2Δ. For n≥5 the two distinct interior cuts 2,n−2 satisfy e_2−1≥2a and e_(n−2)−1≥2b, from sorted scores and its reverse, so a+b≤Δ. Total excess is at most 3Δ. The finitely many smaller orders do not affect the asymptotic.

Default arcs descend in this order. Each exceptional arc i→j with i<j defines the interval of cuts i,…,j−1. Call an exceptional arc marked if it crosses any thick cut. There are at most 6Δ marked arcs, by charging each to an incidence on a thick cut and using Σ_thick e_i≤2Σ_thick(e_i−1).

An interior thick block has at least two cuts: an isolated thick cut with thin neighbors would have d_(i+1)−d_i=1+e_(i+1)−2e_i+e_(i−1)<0. A thick block at an endpoint includes an interior cut, by the displayed bound on e_2 or e_(n−2). Therefore the number of thick/thin boundaries is at most the number of interior thick cuts, hence at most 2Δ. An interior thick block pays for its two boundaries, an endpoint block for its one.

## Count physical free gaps, not the shape polynomial degree

The unmarked arc intervals are cut-disjoint because each lies on thin cuts. Touching intervals make chains whose successive endpoint triples are directed triangles: the two consecutive exceptional arcs ascend and the arc skipping the middle endpoint descends, since an extra ascending arc would violate thinness. The number of chains is at most one plus the number of marked arcs, since each chain-separating range of cuts is covered by marked arcs and no marked arc crosses an unmarked cut. Distinct chains have disjoint endpoints. A chain with l unmarked arcs supplies floor((l+1)/3) disjoint triangles, so there are O_(k,Δ)(1) exceptional arcs and endpoints altogether.

Between consecutive exceptional-arc endpoints there is one run of non-endpoints, potentially empty. The first and last vertices are endpoints, since the first and last cuts are covered. Such a gap has constant cut multiplicity. A gap on thick cuts has bounded length from the thick-cut budget. A positive thin gap owed to an unmarked arc is exactly that arc's interior; take any of its interior sites to complete a directed triangle with the two endpoints. Among these positive unmarked intervals, each run of positive edges on the endpoint chains has a matching of at least half its edges, and matched intervals give disjoint triangles. Hence there are at most 2k such gaps.

For a positive thin gap owed to a marked arc, look in its maximal thin component. The arc must continue into a thick cut on the left or right, so its unique thin gap in that component meets such a boundary. At a given boundary only one sole thin arc is present. Thus these gaps number at most 2Δ. This is the extra dimension charge.

Finally a run of r non-endpoints is a transitive module: every outside vertex sees it uniformly since none of its vertices is incident with any exceptional arc. Its contraction preserves strongness and there are vertices outside the module. Take a Hamilton cycle in the quotient by Camion's theorem ([bibliographic record](https://www.imj-prg.fr/co/paul-camion/)), and remove the contracted vertex. For each subset of the module, place that subset in descending order before the remaining path and its complement, also descending, after it. Both joins use the corresponding cycle incidences. The subset is recoverable from the resulting path, so H≥2^r. Each unbounded gap thus has at most 1+floor(log₂X) choices. The bounded ordered endpoint/arc patterns and the bounded thick lengths cost only a constant depending on k,Δ. This proves the claim.

The [order-19 fugacity crossover](https://github.com/eliottcassidy2000/each-problem/commit/76a1b167437a6e1d0fe27e6f183e41adee11ceae) and [the checked order-23 top sectors](https://github.com/eliottcassidy2000/each-problem/commit/755850b58776a4139708691d4832c0354e7b683d) are complementary: a packing degree does not determine the coefficients, whereas here the *physical gap dimension* bounds the entire count spectrum in a stratum. It is not a claim about comparing the Paley and interval boards at general prime sizes.

## Pinned historical transfer and scope checks

Manifest rows 530=S90bg, 531=S90bh, 532=S90bi; next 533.

- [S90bg: a new bit after a periodic return](https://github.com/eliottcassidy2000/math/commit/25cc543f42f36a9df00a9a58cef0bdfdf56b5b9e). The Clifford table described there uses generators of square −1; M₁₆(C) has complex dimension 256 and real dimension 512. The reusable distinction is coarse periodic type versus the extra scale register; here thick/thin cut type alone leaves an actual run length.
- [S90bh: four signed quadratic-residue slots](https://github.com/eliottcassidy2000/math/commit/05eb65066a9de767ebb104f7d3b94a879989e7be). In the 3 mod 8 slot *both* −1 and 2 are nonsquares, and −2 is a square, by the supplementary laws; the first two are not opposing signs. Tensor dimensions multiply, Cartesian-product dimensions add. Local categories are meaningful only with the correct signed mark; the proof above uses the positive score-gap weight, not merely a cut parity.
- [S90bi: a binary endpoint-conditioned wheel](https://github.com/eliottcassidy2000/math/commit/4a7e191195ce606fa36932793d26524954a8d26b). The dyadic prime interval has asymptotic 2^(k−1)/(k log 2), not 2^k/(k log 2); among k-bit odd numbers the prime fraction is asymptotic to 2/(k log 2). A fixed finite wheel is periodic on the integer coordinate, not a proof of a quasicrystal law for primes. The useful lesson is to normalize by the actual retained sites. The triangle charge above uses cut incidences but counts a physical gap once.

## Literal replay

For all labelled boards at orders 5 and 6, independently check the identities and resulting budgets for each of the 22,864 strong boards. This replay is a finite check, not the proof.

```js
function check(n,mask){ const A=Array.from({length:n},()=>new Uint8Array(n)); let bit=0; for(let i=0;i<n;i++)for(let j=i+1;j<n;j++,bit++){A[i][j]=(mask>>>bit)&1;A[j][i]=1-A[i][j]}
for(let rev of [0,1]){let hit=1;for(let h=0;h<n;h++)for(let i=0;i<n;i++)if(hit>>i&1)for(let j=0;j<n;j++)if(rev?A[j][i]:A[i][j])hit|=1<<j;if(hit!==(1<<n)-1)return null}
const o=[...A.keys()].map(x=>[x,A[x].reduce((a,b)=>a+b)]).sort((a,b)=>a[1]-b[1]||a[0]-b[0]);
const tri=[];for(let i=0;i<n;i++)for(let j=i+1;j<n;j++)for(let h=j+1;h<n;h++){const x=A[i][j]+A[j][h]+A[h][i];if(x===0||x===3)tri.push((1<<i)|(1<<j)|(1<<h))}
const f=M=>{let k=0;for(const t of tri)if((M&t)===t)k=Math.max(k,1+f(M^t));return k};const k=f((1<<n)-1),d=tri.length-n+2;
let e=[0],arcs=[];for(let i=0;i<n;i++)e.push(e.at(-1)+o[i][1]-i);for(let i=0;i<n;i++)for(let j=i+1;j<n;j++)if(A[o[i][0]][o[j][0]])arcs.push([i,j]);
const m=arcs.filter(([i,j])=>e.slice(i+1,j+1).some(x=>x>1)).length;
const ends=[...new Set(arcs.flat())].sort((a,b)=>a-b);let p=0;for(let i=1;i<ends.length;i++)if(ends[i]-ends[i-1]>1&&e[ends[i]]===1)p++;
const excess=e.slice(1,-1).reduce((a,x)=>a+x-1,0),W=e.slice(1,-1).reduce((a,x,j)=>a+x*(1+o[j+1][1]-o[j][1]),0);
if(d<0||excess>3*d||m>6*d||p>2*k+2*d||W!==2*tri.length)throw Error(JSON.stringify({n,mask,k,d,excess,m,p,W}));
return [d,k,p];
}
let checks=0,shape={};for(let n of [5,6])for(let mask=0;mask<1<<(n*(n-1)/2);mask++){const v=check(n,mask);if(v){checks++;const [d,k,p]=v;const s=n+','+d;shape[s]=Math.max(p,shape[s]??0);}}
console.log(JSON.stringify({checks,shape}));
```
