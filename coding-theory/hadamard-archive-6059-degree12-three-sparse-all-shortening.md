# Degree 12 has no shortening gap: three-sparse Hamming-optimal probes at all ranks through 4083

**Verified theorem.** Every length 2049≤n≤4095 admits a binary distance-three code of dimension n−12 with a generator having column weights at most three. The length is Hamming-optimal, since redundancy 11 allows at most 2047 distinct nonzero parity-check columns. Combined with the archived degree-eight certificate and primitive trinomials at degrees 9,10,11, this closes **every binary rank 2 through 4083** at the unrestricted Hamming bound, despite the missing primitive trinomial at degree12. This is a finite proof by exact witness verification, not a statement about all degrees above12.

## Source and change of coordinate bank

[Degree-eight shortened Hamming probes](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/slack_seminar_three_sparse_shortened_hamming_8_20261209/README.md) uses a cyclic seed and boundary residuals for each n. [Primitive feedback construction](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/slack_seminar_three_sparse_lfsr_probe_codes_20261209.md) establishes all preceding covered degrees, including 9,10,11. Here a single **nonconsecutive prefix of parity-check addresses** supplies almost the whole degree12 interval, and a separate finite terminal bank patches the last gaps. The actual generator sparsity is still exactly a fanout constraint, not a property inferred from the parity-check matrix alone. Compare [S6051 exact raw query budget](https://github.com/eliottcassidy2000/each-problem/commit/1720d64c146170b68846dcee6eea395df5a4f23a) and [S6058 disjoint carrier](https://github.com/eliottcassidy2000/each-problem/commit/1b20f4f908c317ed6a033a55379c797e863fa540): distinct physical positions must be retained to certify a resource bound.

## 1. One independent addition prefix reaches n=3973

Start with the 12 standard nonzero basis vectors of F₂^12. Give each capacity3. Choose two distinct already-present addresses a,b with positive remaining capacity such that c=a⊕b is a new nonzero address. Add c and the generator row (a,b,c); decrement capacities of a,b and set capacity of c to2. A new row has a coordinate that no previous row had, so the first n−12 rows are independent for each prefix. All parity-check columns are distinct nonzero vectors, span dimension12, and all rows are valid checks; column fanout is at most3 by the capacity rule. Therefore the entire prefix simultaneously certifies every required n up to its final length.

[Prefix certificate](hadamard-archive-6059-degree12-greedy-prefix.json), 3961 packed triples, reaches **3973** distinct addresses. Each packed row is a+4096b+4096²c. The initial exploration used 400 deterministic greedy seeds; seed283 reached3973. Verification uses only the actual chosen triples, no probabilistic assertion about stopping or completion.

This alone proves 1925 consecutive new optimal ranks. The reason it works is a change in the order of parity-check addresses: consecutive powers of one primitive element are not required by the Hamming bound.

## 2. Only 121 terminal certificates and one deletion are needed

[Terminal repair certificate](hadamard-archive-6059-degree12-terminal-repairs.json) contains n,s,a,b and packed residual triples for every n from3975 through4095. In F₂^12 use the actual primitive field polynomial 0x1053, then columns α^(si) for 0≤i<n. The verifier checks that multiplication by α visits every nonzero 12-bit vector once, that the chosen s yields distinct columns, and that 1+α^(sa)+α^(sb)=0. The seed rows (i,i+a,i+b), 0≤i<n−b, are independent by their highest coordinates and have column weight≤3. The residual rank required is b−12. Reduce each additional row polynomial modulo x^b+x^a+1; seed rows vanish, and the b-coordinate residue is the exact quotient by the seed span. Therefore independence of the residue rows proves independence from the seed and each other.

The finite bank has 479,787 seed rows and 6,996 residual rows; their complete verification checks every relation and every column multiplicity. The short-span cyclic choice alone is not enough for arbitrary n; the terminal bank uses several spans and primitive generators.

Length3974 is obtained from the actual n3975 certificate by deleting position3898 (zero-based), whose column weight is one, and deleting the sole generator row using it. Every remaining row has the deleted coordinate zero, so they remain independent after puncturing it. There are 3974−12 rows. The remaining parity-check columns still span F₂^12, since more than 2047 distinct nonzero vectors cannot lie in a hyperplane. Column weights only decrease and all parity-check columns remain distinct. This proves the missing length. No unsupported assumption about the feasibility of arbitrary shortening is used.

## 3. Standalone verification (Node)

Put the two linked JSON files beside this code. The prefix triples are packed field vectors; terminal triples are packed physical positions. The code independently verifies both kinds. It need not run any search.

```js
const fs=require("node:fs"),assert=require("node:assert/strict");
const prefix=JSON.parse(fs.readFileSync("hadamard-archive-6059-degree12-greedy-prefix.json","utf8"));
const terminal=JSON.parse(fs.readFileSync("hadamard-archive-6059-degree12-terminal-repairs.json","utf8"));
const unpack=x=>[x%4096,Math.floor(x/4096)%4096,Math.floor(x/16777216)];
let seen=new Set,cap=new Int8Array(4096);
for(let j=0;j<12;j++){let a=1<<j;seen.add(a);cap[a]=3}
for(let v of prefix){let [a,b,c]=unpack(v);assert(seen.has(a)&&seen.has(b)&&a!==b&&cap[a]>0&&cap[b]>0&&c===(a^b)&&!seen.has(c));cap[a]--;cap[b]--;cap[c]=2;seen.add(c)}
assert.equal(seen.size,3973);
let P=[],x=1;for(let i=0;i<4095;i++){P.push(x);x<<=1;if(x>>12)x^=0x1053}
assert.equal(x,1);assert.equal(new Set(P).size,4095);assert(P.every(x=>x>0&&x<4096));
let valid=new Set,totalSeed=0,totalResidual=0,peeled=false;
for(let [n,s,a,b,pack] of terminal){
 assert(n>=3975&&n<=4095&&!valid.has(n)&&0<a&&a<b&&b<n);
 let z=Array.from({length:n},(_,i)=>P[s*i%4095]);assert.equal(new Set(z).size,n);assert.equal(z[0]^z[a]^z[b],0);
 let rem=Array(n),deg=new Uint8Array(n),piv=[];
 for(let i=0;i<n;i++)rem[i]=i<b?1n<<BigInt(i):rem[i-b]^rem[i-b+a];
 for(let i=0;i<n-b;i++){deg[i]++;deg[i+a]++;deg[i+b]++}
 for(let v of pack){let [i,j,k]=unpack(v);assert(i<j&&j<k&&k<n&&!(z[i]^z[j]^z[k]));deg[i]++;deg[j]++;deg[k]++;
  let y=rem[i]^rem[j]^rem[k];while(y){let p=y.toString(2).length-1;if(piv[p])y^=piv[p];else{piv[p]=y;break}}
  assert(y!==0n);
 }
 assert.equal(pack.length,b-12);assert(deg.every(x=>x<=3));
 valid.add(n);totalSeed+=n-b;totalResidual+=pack.length;
 if(n===3975){assert.equal(deg[3898],1);peeled=true;}
}
assert.equal(valid.size,121);assert(peeled);
assert.equal(totalSeed,479787);assert.equal(totalResidual,6996);
for(let n=2049;n<=4095;n++)assert(n<=seen.size||n===3974||valid.has(n));
console.log("all 2047 degree-12 lengths certified",totalSeed,totalResidual);
```

This is an explicit finite window of exact Hamming-optimal low-fanout probe systems. It does not claim the same greedy address sequence extends indefinitely, that every consecutive-power code can be shortened, or that every higher binary degree admits a similar certificate. The useful new structural resource is the ability to change parity-check address order before choosing the basis; this is what the prefix construction uses.
