# A linear entropy loss for all three-lane lifts of a near-maximum support

Let M be odd, S⊂[0,M), s=|S|, and R'=r₃(3M). A lift picks one physical site x+iM, i∈{0,1,2}, at each residue x∈S. Let F be the family of all 3-AP-free lifts of S, and p=|F|/3^s. If s≥12R'/13 (equivalently R'−s≤s/12), then
```
p ≤ (7/8)^(s/24) + 2^(−s/6).
```
It holds as well for any subfamily F. In particular, the cleaned support of an actual maximum parent, at the [almost-every three-lane seam](https://github.com/eliottcassidy2000/each-problem/commit/0c96f4c5a75ca0bee730a11af4659e78771ad677), satisfies the hypothesis when the folded interval of length 3M lies in the parent and the cleanup loses o(1) relatively: s=(1−o(1))R and s≤R'≤R. Thus the *entire correlated extension bank*, not just a box of independent choices, loses a positive linear number of bits compared with its full ternary cube. This does not show that the support has few enough lift extensions to determine a signed mean.

## Union and hybrid

Take two kept lifts X,Y at Hamming distance d, and let U be the union of their physical sites. It has s+d sites, so any deletion that makes it AP-free costs at least (s+d−R')₊. Take a maximal collection of disjoint physical 3-APs in U. Removing their vertices destroys all APs, whence there are at least (s+d−R')₊/3 in this collection.

Every AP in U uses three distinct residues: if two coincide mod odd M then the third does too, and each union fiber has at most two sites. The fair hybrid W independently selects between X and Y at each residue. For each named AP the event it survives in W has probability at least 1/8. Each hybrid bit is used by at most two of these named APs, since their physical sites are all distinct. For nonnegative functions each depending on a subset of mutually independent bits, with each bit in at most two functions, the expectation of the product is at most the product of their L² norms. To prove it, integrate one bit at a time; for the two functions that use it apply Cauchy–Schwarz and replace just those functions by their partial L² norms. With a single function use the constant function 1. Repeat over all bits. Nested partial L² norms give the full L² norm. Applying this to the indicators of AP avoidance shows
```
Pr(W∈F | X,Y) ≤ (7/8)^((s+d−R')₊/6).
```
There is also an exact strengthening of the [independent-list cap](https://github.com/eliottcassidy2000/each-problem/commit/74d8d38f4ef9e333177e539ba742169292abfc61): if all binary choices on a set D of residues extend, then the whole physical union of those two-site lists is itself AP-free, by the same distinct-residue fact. Thus |D|≤floor(R'/2), with no good-shell hypothesis. This strengthening only applies to shattering; the hybrid theorem addresses arbitrary correlations.

## Entropy lower bound for hybrids

Draw X,Y independently from the full uniform three-letter cube, then take the fair hybrid W. For any fixed hybrid mask B⊂S, W equals X on B and Y on its complement. For a point w of the cube, let f_B(w_B) be the conditional proportion of F given its B coordinates. Given W=w, the unobserved coordinates in X and Y are independent, so their joint probability of belonging to F is f_B(w_B) f_(S\B)(w_(S\B)). For W uniform on F, the expected log of each f is at least log p: its marginal has density f/p relative to the uniform marginal, and the excess expected log is the nonnegative relative entropy. Jensen on the product therefore proves Pr(X,Y,W∈F)≥p³, for each mask and hence also averaged over masks.

For d≥s/3 use the union bound above with s+d−R'≥s/4, yielding ≤p²(7/8)^(s/24) for that part of the three-way event. For d≤s/3, conditional on any X the uniform Y has independent mismatch probability 2/3 per coordinate. Its distance moment E[4^(−d)]=2^(−s) yields Pr(d≤s/3)≤2^(−s/3). So the complementary contribution is at most p·2^(−s/3), even without checking W or membership of Y. Thus p³≤p²(7/8)^(s/24)+p·2^(−s/3). If p>0, the stated result follows from the positive quadratic root; p=0 is immediate.

Archive lenses: [adaptive phase entropy](https://github.com/eliottcassidy2000/math/commit/75a89647f85171dc05e565d73a74481624465c6c) uses the entropy of the conditional observer rather than independent marginal scores; [Bernoulli ladder](https://github.com/eliottcassidy2000/math/commit/c7a017927701f3ce74d778c6450ca3ab5e603483) motivates pricing an entire biased event before summing; [insertion-response calculus](https://github.com/eliottcassidy2000/math/commit/dfb2ab4239782ecd1c8d80b7b45dfd3a65110238) motivates naming the actual sites that witness an obstruction.

## Finite controls

Tests the cubic hybrid lower bound on every nonempty family in the two-coordinate ternary cube and the read-two upper bound on every distinct compatible pair of lifts of every support at seam M=5. These are checks, not the proof.

```js
const assert=x=>{if(!x)throw Error('proof replay')};
let lower=0,pairs=0;
for(let g=1;g<512;g++){
 let F=Array.from({length:9},(_,i)=>i).filter(i=>(g>>i)&1);
 for(let B=0;B<4;B++){
  let v=0;
  for(const x of F)for(const y of F){
   const z=(B&1?x:y)%3+3*Math.floor((B&2?x:y)/3);
   if((g>>z)&1)v++;
  }
  assert(9*v>=F.length**3);lower++;
 }
}
const M=5, N=3*M;
const aps=[];
for(let x=0;x<N;x++)for(let y=x+1;2*y-x<N;y++)aps.push((1<<x)|(1<<y)|(1<<(2*y-x)));
const safe=U=>aps.every(p=>(p&U)!==p);
for(let S=1;S<1<<M;S++){
 const F=[],du=[],I=[];
 for(let i=0;i<M;i++)if(S>>i&1)I.push(i);
 for(let q=0;q<3**I.length;q++){
  const A=I.reduce((u,i,j)=>u|1<<(i+M*(Math.floor(q/3**j)%3)),0);
  if(safe(A))F.push(A);
 }
 for(let a=0;a<F.length;a++)for(let b=a;b<F.length;b++){
  const A=F[a],B=F[b],U=A|B,D=[];
  for(const i of I){const z=U&((1<<i)|(1<<(i+M))|(1<<(i+2*M)));if((z&(z-1))!==0)D.push(z);}
  if(!D.length)continue;
  let touched=0,t=0;
  for(const p of aps)if((p&U)===p&&!(p&touched)){t++;touched|=p;}
  let good=0;
  for(let m=0;m<1<<D.length;m++){
   let W=A;D.forEach((z,i)=>{if(m>>i&1)W^=z;});
   if(safe(W))good++;
  }
  assert(BigInt(good)**2n*8n**BigInt(t)<=(1n<<BigInt(2*D.length))*7n**BigInt(t));
  pairs++;
 }
}
console.log({lower,pairs});
```
