# F6 common-lift phases: exact complete mean-zero histogram bank through coset index 640

Archive source: [F6 base-sixteen 256-coset degree witness](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/sessions/2026-12-22_F6_base16_256_coset_degree_witness/README.md). The succeeding [320 two-moment witness](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/sessions/2026-12-22_F6_base16_320_coset_two_moment/README.md) improves the degree upper bound by placing one root-sum witness. Here the separate question is the *complete enumeration* of every degree-lowering mean-zero invariant phase at all subgroup indices through 640, without counting repeated physical palettes twice.

Use p=274177, q=67280421310721, F6=pq=16^16+1. An admissible anchored palette consists of 0 and values (v(u)-v(j))/p mod q for masks in one common residue mod p, v(m)=sum_i b_i16^i. The archive shows every physical fiber has size <=4. In a multiplicative quotient of size N|q-1, define f(0)=0, with arbitrary constant value on each nonzero coset, from one such palette. By finite-field interpolation, degree<q-1 iff the sum of the N coset values is zero modulo q. All nonzero counts (ignoring the zero cosets) are nonnegative integers totaling <=N. A two-value palette {0,b} cannot give nonzero mean-zero at N<q.

## Complete named histogram classification (finite-exact)

For every N<=640, the full universe of nonzero value-count histograms admitting mean-zero is the following six sorted multiplicity rows (each row includes exactly 32 distinct **physical** histograms; use only those whose total <=N):
- (1,255), total 256;
- (1,256), total 257;
- (2,510), total 512;
- (1,254,257), total 512;
- (2,512), total 514;
- (1,256,257), total 514.

These are actual common-lift palettes, not merely affine-normalized classes. The entries with two or more occurrences across different cubes/anchors are counted once by their physical label and multiplicity. There are 192 distinct histograms in all, despite 2,944 occurrences when enumerating choices of physical normalization. For example, at total 257 a new two-nonzero-value ratio a=-256 b enters; it is invisible at index256 but is already present at index320. At total512 the new three-nonzero-label (1,254,257) pattern is genuinely four-valued when all zero slots occur as well. This is a precise new correction to pricing only multiples of the 256 witness.

## Exact phase counts

Let Mult(N;c_1,...,c_l)=N!/[ (N-sum c_i)! prod c_i!]. The number of distinct nonzero invariant phases with degree<q-1 at a fixed admissible N<=640 is exactly
32 sum_(row in above list, sum row<=N) Mult(N;row).
There is no division by N: the N root labels are named, and a rotation usually changes the actual polynomial. Distinct physical label histograms cannot describe the same function; within a histogram multinomial counts the assignments exactly. If a phase has a smaller true period or can be obtained from several palettes, it is still counted exactly once at this specified N, not as a sum over N.

The divisors N<=640 of q-1 are 1,2,4,5,8,10,16,20,32,40,47,64,80,94,128,160,188,235,256,320,373,376,470,640 (using the source's factorization or trial division by each N). The count vanishes below256 and is exactly8192 at256. For 256<=N<512 the closed expression simplifies by Pascal to 32 N binom(N,256). Specifically the count at320 has 73 decimal digits and begins 199078744045, at373 has104 digits and starts 305684929736, at376 has105 digits and starts 964347461868, at470 has144 digits and starts258619392970; at640 all six rows contribute and the count has295 digits, starting230445102315. These huge counts are for *at least one* missing coefficient, not a claim that they all reach the stronger two-moment degree.

## Proof by exhaustive finite arithmetic with all anchors retained

Enumerate all 65536 cube masks, group by residue mod p, and for every ordered distinct anchor j, normalization point u, divide the remaining physical values by the normalized denominator. A normalized palette is {0,1,A} or {0,1,A,B} with other residues sorted. Exactly 54 such normalized charts occur. For each, enumerate x (or x,y) nonnegative with sum<=640, solve the remaining count by a single modular inverse, and test its unique least nonnegative representative. This is complete because every count <q, so there cannot be two candidate lifts in the window. Only 13 normalized charts have any relation. Then return to every physical ordered normalization and denormalize the labels; the key of a histogram is the sorted list of nonzero (physical value, count) pairs. Verify each original zero relation after denormalization. That is sufficient to enumerate every admissible phase histogram, regardless of how many charts generate it.

```js
const p=274177n,q=67280421310721n,mod=x=>(x%q+q)%q;
function inv(a){let r=q,s=mod(a),x=0n,y=1n;while(s){let k=r/s;[r,s]=[s,r-k*s];[x,y]=[y,x-k*y]}if(r!==1n)throw Error("inverse");return mod(x)}
const vals=[],groups=new Map;
for(let m=0;m<65536;m++){
 let z=0n;for(let i=0;i<16;i++)if(m>>i&1)z+=16n**BigInt(i);
 vals.push(z);let k=String(z%p);if(!groups.has(k))groups.set(k,[]);groups.get(k).push(m);
}
if(Math.max(...Array.from(groups.values(),v=>v.length))!==4)throw Error("fiber");
function *charts(){
 for(let V of groups.values())if(V.length>=3)
  for(let j of V)for(let u of V)if(j!==u){
   let den=mod((vals[u]-vals[j])/p),I=inv(den);
   let pairs=V.filter(x=>x!==j&&x!==u).map(x=>{let v=mod((vals[x]-vals[j])/p);return {v,k:mod(v*I)}}).sort((a,b)=>a.k<b.k?-1:1);
   yield {den,pairs,key:pairs.map(a=>a.k).join(",")};
  }
}
const N=640,rels=new Map;
for(const {pairs,key} of charts())if(!rels.has(key)){
 let a=pairs.map(x=>x.k),r=[];
 if(a.length===1){
  const h=inv(a[0]);for(let x=0;x<=N;x++){let y=mod(-BigInt(x)*h);if(y<=BigInt(N-x)&&x+Number(y)>0)r.push([x,Number(y)])}
 }else{
  let h=inv(a[1]),aa=mod(-h),bb=mod(-a[0]*h);
  for(let x=0;x<=N;x++){
   let z=mod(BigInt(x)*aa);
   for(let y=0;y<=N-x;y++){
    if(z<=BigInt(N-x-y)&&x+y+Number(z)>0)r.push([x,y,Number(z)]);
    z+=bb;if(z>=q)z-=q;
   }
  }
 }
 rels.set(key,r);
}
let distinct=new Map,occ=0;
for(const {den,pairs,key} of charts())for(const r of rels.get(key)){
 let a=[den,...pairs.map(x=>x.v)].map((x,i)=>[String(x),r[i]]).filter(x=>x[1]).sort((a,b)=>BigInt(a[0])<BigInt(b[0])?-1:1);
 if(a.reduce((v,[x,i])=>mod(v+BigInt(x)*BigInt(i)),0n)!==0n)throw Error("relation");
 let s=a.map(x=>x.join(":")).join(",");distinct.set(s,a);occ++;
}
let hist={};for(let a of distinct.values()){let k=a.map(x=>x[1]).sort((a,b)=>a-b).join(",");hist[k]=(hist[k]||0)+1}
console.log(rels.size,[...rels.values()].filter(r=>r.length).length,distinct.size,occ,hist);
function binom(n,k){k=Math.min(k,n-k);let r=1n;for(let i=1;i<=k;i++)r=r*BigInt(n-i+1)/BigInt(i);return r}
for(let N of [256,320,373,376,470,640]){
 let C=0n;
 for(let [l,w] of Object.entries(hist)){
  let counts=l.split(",").map(Number),n=N;
  if(counts.reduce((s,c)=>s+c,0)>N)continue;
  let a=BigInt(w);for(let k of counts){a*=binom(n,k);n-=k}C+=a;
 }
 console.log(N,C.toString());
}
```

Three archive roots: [March 13-coset representations](https://github.com/eliottcassidy2000/math/commit/ff706731f0c6c303552473b227acca648e5757df), [one-apex bilinear geometric-sum read](https://github.com/eliottcassidy2000/math/commit/8acbc16ebc283a5863f8d5455cec0353ea394a83), [Fermat-line 81 mod256 depth tree](https://github.com/eliottcassidy2000/math/commit/a015a5a6d4761d705d80e65af4d016982a1aac1b). The all-order prime-power section count similarly distinguishes physically named coefficient patterns from quotient counts, and Gauss's relative cycle-index chart distinguishes a named rotation from a symmetry quotient. Next: exploit the new 257 and 512 count patterns for higher moment annihilation. This finite classification neither proves the global minimum polynomial degree nor a five-Fermat-prime cutoff.
