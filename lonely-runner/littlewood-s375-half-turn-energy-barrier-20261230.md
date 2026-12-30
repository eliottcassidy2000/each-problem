# S375 exact half-turn shell energy landscape and repair bottleneck

[Source session](https://github.com/eliottcassidy2000/math/commit/79b95e41ed9077be8bb29a85ddacf1335f0ec292), [source output](https://github.com/eliottcassidy2000/math/blob/79b95e41ed9077be8bb29a85ddacf1335f0ec292/05-knowledge/results/lonely_runner_feedback_loop_s375.out). The old search ran supports up to 5 and local far-from-scalar searches. This transfer exactly covers all 2^13 half-turn words, including every higher support; it is not a certificate for arbitrary residues.

For n=14 the half-turn word x in {0,1}^13 represents residue 7x. For each of 812 exact alpha stencils let A be the coordinate bit mask with b_i in {0,13}, and B those with b_i+7 in {0,13} mod14. These are disjoint. An odd shift misses precisely when (x&A)=A and (x&B)=0. Even shifts always block. Thus the miss cost is seven times the number of subcubes [A, complement B] containing x. This is a literal Boolean interval count, not a heuristic energy.

The only zero words are 0 and 5461 (alternating odd coordinate bits); they are the two scalar representatives in this binary shell. Gauge by adding any scalar ramp preserves the result because it translates alpha for each s. The minimum at distances d=0,..,9 from scalars is respectively
0,56,112,126,182,168,112,112,154,308
with multiplicities 2,2,2,2,2,2,2,4,2,2. Other scalar ramps cannot be nearer: in this binary shell a multiplier other than 0 or 7 matches at most one position. There are 38 weak one-bit local minima, six are strict minima: the two scalars, two of cost 210 (1499,4238), and two of cost 364 (3998,6859) (the full weak local-minimum census is reproducible by code below). The far-field 112 minimum, observed but not certified by local search in S375, is thus exact for the entire half-turn family.

## Repair geometry
The eight stencils originally opened by the coordinate-6 puncture x=32 have A=32 in all eight, and B=4 twice, B=260 six times (one-based positions 3 and 9). Therefore with coordinate 6 held punctured, all 56 old misses disappear iff coordinate 3 is punctured. The best single added half-turn repair is x=36 (cost 308); even with exactly two added half-turn repairs the cost is at least 308, attained at x=2084 and 4132. This is the precise two-step persistence of the archived deficit. For arbitrary non-half-turn one-coordinate changes, shift s=7 forces the repair to be odd at coordinate 3 (or revert coordinate 6); the two reflected stencils with b_3=6,7 require at s=1 that the only common residue change is 7. Thus x=36 is the only nonreverting additional-coordinate change that covers all old misses. This claim is about closing the old missed set, not minimum total cost.

## Energy barrier
Give the binary cube the usual Hamming edges. The exact minimum of the maximal miss cost along a path joining the two scalar words is 224. At threshold 217 they are in distinct components; at 224 they are connected. One explicit path is
0,8,40,56,184,248,252,2300,6396,7420,7421,5373,5629,5597,5469,5461.
Its successive costs are 0,126,126,224,182,182,224,224,196,196,210,210,126,210,126,0. At threshold 182 the best near puncture 32 can first connect to a far minimum of cost 112 at distance at least 6; one path is 32,40,168,184,248,504,488,2536,2537,2409. This distinguishes static repair deficit from dynamic reachability. The scalar excess is not a monotonically increasing function of distance.

For n=15 the coordinate-6,+5 puncture has twelve unique-blocker alpha stencils; shift classes s not divisible3 give 120 old misses. The maximum gains over all single nonreverting edits, by coordinate 1..14, are 24,60,24,60,18,24,16,50,24,20,20,24,20,24. Thus no single nonreverting change can cover more than half. The maximizers are coordinates 2 or 4 with delta 5 or 10, as in S375. This is finite exact, not arbitrary odd-order theorem.

## Reproducible exact shell certificate (JavaScript)
```js
const n=14,k=n-1,W=1<<k;
const cmp=(a,b)=>a[0]*b[1]-b[0]*a[1];
let cuts=[];
for(let i=1;i<n;i++)for(let a=0;a<=n*i;a++)cuts.push([a,n*i]);
cuts.sort(cmp);
let pats=new Map();
for(let j=1;j<cuts.length;j++){
  let a=cuts[j-1],b=cuts[j]; if(!cmp(a,b))continue;
  let p=a[0]*b[1]+b[0]*a[1],q=2*a[1]*b[1];
  let pat=Array.from({length:k},(_,i)=>Math.floor(n*((i+1)*p%q)/q));
  pats.set(pat.join(","),pat);
}
if(pats.size!==812)throw Error("patterns");
let S=new Uint16Array(W),A=[],B=[];
for(let pat of pats.values()){
  let a=0,b=0;
  for(let j=0;j<k;j++){
    if([0,n-1].includes(pat[j]))a|=1<<j;
    if([0,n-1].includes((pat[j]+7)%n))b|=1<<j;
  }
  A.push(a); B.push(b);
  let free=(W-1)^a^b;
  for(let f=free;;f=(f-1)&free){S[a|f]++;if(!f)break}
}
for(let x=0;x<W;x++){
 let c=A.reduce((s,a,i)=>s+Number((x&a)===a&&(x&B[i])===0),0);
 if(c!==S[x])throw Error("direct census");
}
function reach(start,L){
 let Q=[start],vis=new Set(Q);
 for(let i=0;i<Q.length;i++)for(let j=0;j<k;j++){
   let y=Q[i]^(1<<j);
   if(S[y]*7<=L&&!vis.has(y)){vis.add(y);Q.push(y)}
 }
 return vis;
}
if(reach(0,217).has(5461)||!reach(0,224).has(5461))throw Error("barrier");
```
6,651,904 direct subcube incidence checks agree with the independent submask enumeration. All rational midpoint calculations use integers below 2^53. For n=15 replace n and compute the 12 unique-blocker stencils explicitly, then test s=1..14 with s mod3 nonzero and each possible edit modulo 15 against those stencils.

Three archive lenses: [scalar ramp symmetry](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L59889-L59898); [two-puncture support cut](https://github.com/eliottcassidy2000/each-problem/commit/04c2d61c645b5165ba7466ce7c8568865887efb1); [exact two-protector interval law](https://github.com/eliottcassidy2000/each-problem/commit/ca06534025aede3700cefb18ec846f8e216938cf). Unlike the unbounded nearSpan lattice gap, here the exact finite forbidden subcube geometry exposes a first energy barrier. Next: find a subset of stencils certifying the 224 barrier without enumerating all binary words.
