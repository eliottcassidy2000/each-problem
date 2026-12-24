# Pass 301 — joint mass and component budget for cluster+tail glue

Source [Opus S337](https://github.com/eliottcassidy2000/math/commit/112bf4d487c08cbdb93667ab1e226284ce29e249) kernel-checks window_tail_glue and norm_glue with a fixed-gap tail; [S336 cluster gap experiment](https://github.com/eliottcassidy2000/math/commit/37de934ddbfb217deacf7ba46265c19fb4255bcd) supplies a crude pigeonhole bound for arbitrary intervals. This pass refines the initial unit-circle cluster using a *literal tooth forest*, rather than charging overlap mass and fragmentation independently by union bounds.

Let q≥5, λ=1/q, and B={a=a1<a2<...<ak=V}. The circle danger set D_b has b closed teeth, each width 2/(qb). For a<b, g=gcd(a,b), there are exactly
  N(a,b)=g(2 ceil((a+b)/(qg))−1)
positive-length intersections of individual teeth of the two speeds. Indeed their center differences, after dividing by g, run through the lattice j/(a'b') with a'=a/g,b'=b/g, one occurrence per residue. Intersections require |j|<(a'+b')/q. There are g copies of the reduced arrangement. Counts are literal and independent of the total overlap mass.

Every b-tooth meets at most one root a-tooth: two adjacent root teeth are separated by (1−2/q)/a, strictly longer than 2/(qb). Draw only root-to-other intersections in a graph of actual teeth. This is a disjoint forest of stars, with possibly isolated teeth, since each nonroot tooth has degree at most one. Adding other cross edges can only merge components. Therefore the number of connected danger components is at most
  K=Σ_b b − Σ_{b>a} N(a,b).
The count of complementary safe arcs is the same when the union is neither empty nor full. Independently the rooted star union inequality gives uncovered measure at least
  U=1−2k/q + Σ_{b>a} |D_a∩D_b|.
Thus if U>0, there exists a closed safe interval of length ≥U/K, with endpoints rational; use the closure of the largest open arc, whose endpoints have distance ≥λ. These are matching rooted budgets, not an independence ansatz. From [pass298](https://github.com/eliottcassidy2000/each-problem/commit/136a9e8f0d07cf9f1b247c18199a09250368ac88), overlaps are explicit and ≥2/[q(q−1)]. Also 2ceil(x)−1≥x for all x>0, so N(a,b)≥(a+b)/q.

For q=14, k≤6, U≥(90−12k)/91, and K≤[(6k+1)/7] V: indeed the root coefficient 1−(k−1)/14 is positive, so replace each speed by V in the upper bound. Hence a base window of length at least
  L ≥ (90−12k)/[13(6k+1)V]
exists.

**New uniform cluster+tail certificate (13 speeds).** Given arbitrary first k≤6 distinct positive speeds, let remaining r=13−k speeds increase with consecutive ratio ≥2 (within the tail). If their first speed w satisfies
  w/V ≥ 13(13−k)(6k+1)/[7(90−12k)],
then all 13 speeds share a 1/14-lonely point. By [pass299 variable nesting](https://github.com/eliottcassidy2000/each-problem/commit/f6a9e3d77735fd4de34cd9c9b1e711014752ed62), the first step needs wL≥2r/14, producing a remaining normalized interval ≥(r−1)/14. The cap β=6/7 is adequate since r≤12. Each subsequent ratio≥2 step consumes at most 1/14 normalized width, so the last interval is nonempty, possibly a point. Strict junction inequality makes final width positive. Uniform integer junction ratios for k=1,2,3,4,5,6 are respectively 2,5,7,10,16,27; for k6 exact threshold is 481/18.

This improves the crude first cluster width from 1/(42V) at k6 to 18/(481V), then the tail glue ratio from 42 to 481/18. It is a restricted scale-gapped family; a tail with several comparable large-speed clusters is not handled. No new Lean check or unrestricted Lonely Runner proof is claimed. Actual star weights U,K yield a speed-specific certificate stronger than the uniform table, combining the peer's [literal pair-overlap refinement](https://github.com/eliottcassidy2000/each-problem/commit/7279f7a81e5e5363cc39a3c1ed021fc249e9b140) with the source's fixed named window. The [pair-only radix obstruction](https://github.com/eliottcassidy2000/each-problem/commit/4e49db5e31479a0fb1129345ca387439313e1731) is not contradicted: physical component identities are additional data. Other roots remain possible when each chosen tooth-edge bank is certified acyclic.

Independent exact replay: all 2,509 nonempty subsets of [12] of size ≤6, scale D=388080, direct merged tooth intervals, compare number of gaps, total uncovered integer length, and max gap times K. Zero failures.
```js
function gcd(a,b){while(b)[a,b]=[b,a%b];return a}function lcm(a,b){return a/gcd(a,b)*b}let D=14;for(let a=1;a<=12;a++)D=lcm(D,14*a);let c=0,err=0;for(let mask=1;mask<4096;mask++){let V=Array.from({length:12},(_,i)=>i+1).filter(v=>mask>>(v-1)&1),k=V.length;if(k>6)continue;let a=V[0],K=V.reduce((s,x)=>s+x,0),U=D-D*k/7;for(let b of V.slice(1)){let g=gcd(a,b),x=a/g,y=b/g;K-=g*(2*Math.ceil((x+y)/14)-1);let F=n=>n*n+(n%14)*(14-n%14),num=(F(x+y)-F(y-x))*D,den=196*x*y;if(num%den)throw Error('not integer');U+=num/den}let I=[];for(let v of V){let h=D/(14*v),p=D/v;for(let i=0;i<=v;i++){let l=Math.max(0,i*p-h),r=Math.min(D,i*p+h);if(r>l)I.push([l,r])}}I.sort((a,b)=>a[0]-b[0]);let M=[];for(let [l,r]of I){if(M.length&&l<=M[M.length-1][1])M[M.length-1][1]=Math.max(r,M[M.length-1][1]);else M.push([l,r])}let gaps=M.slice(0,-1).map((r,i)=>M[i+1][0]-r[1]);let un=gaps.reduce((s,x)=>s+x,0);if(gaps.length>K||un<U||Math.max(...gaps)*K<U)err++;c++}console.log({c,err,D})
```
