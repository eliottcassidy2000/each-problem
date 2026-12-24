# Even-graph Burnside valuation at every odd order and two-ended audit of a(107)

Transfer 411/5413, pinned index 147, [Opus March S48](https://github.com/eliottcassidy2000/math/commit/8fcad820401c5470f088d979f8b533a4b3fb1d2f). [A002854](https://oeis.org/A002854) counts unlabeled graphs all of whose degrees are even (not necessarily connected); the equality to switching-class counts is classical [Mallows–Sloane](https://epubs.siam.org/doi/10.1137/0128070). The new assertion here is the odd-order valuation and the deliberately partial large-term audit, not their classical enumeration.

## Fixed parity constraints and exact Burnside weights

For a permutation of cycle lengths l_i, c cycles, let

    E = Σ floor(l_i/2) + Σ_{i<j} gcd(l_i,l_j),
    z = Π l_i · Π m_l!.

The free edge-orbit coordinates are E. Within an even cycle its antipodal orbit independently generates one degree-parity constraint; within an odd cycle every internal orbit has degree parity zero. Between odd cycles each pair's orbit contributes the incidence vector of the two cycles. Between even/odd it can only contribute to the even-cycle row; between two even cycles it does not alter the odd rows. Hence the rank of degree constraints is c if all cycles even, c−1 if any odd. This proves the familiar Burnside weight

    a(n)=Σ_{λ⊢n} 2^(E−c+1_{any odd})/z.

The argument keeps the actual degree equations instead of substituting the number of edge orbits.

## Theorem: exact odd-order 2-adic staircase

For every odd n≥9,

    v2(a(n)) = (n−1)/2 − floor(log2(n−1)).

Moreover exactly one Burnside summand has this minimum valuation: the partition (2^L,n−2^L), L=floor(log2(n−1)). Thus the minimum is not the near-identity shell that determines the leading decimal digits.

Proof. Let o be the odd-cycle count (positive odd), t the even-cycle count, c=o+t, and b=v2(Π m_l!). The valuation of a summand minus H=(n−1)/2−L is

    W = Σ_{i<j} gcd(l_i,l_j) − t − 3(o−1)/2 + L − Σ_even v2(l_i) − b.

If t=0, b≤o−1 and all gcd terms ≥1, so W≥(o−1)(o−5)/2+L>0 (the worst is o=3, with −2+L≥1).

If t≥1, order the even valuations s1≥...≥st≥1; s1≤L. The sum over all gcd pairs is at least binom(c,2)+Σ_{j=2}^t(j−1)(2^s_j−1). As (j−1)(2^s−1)−s≥j−2 for s≥1, and b≤c−2 (at least one odd and one even size class), obtain

    W ≥ binom(c,2) − t − 3(o−1)/2 − (c−2) + (t−1)(t−2)/2.

For c≥5 the first four terms equal c(c−6)/2+7/2+t/2>0. For c=4, t=3,o=1 gives bound2; t=1,o=3 improves b≤1 (three odd cycles), yielding positive W. For c=3, t=2,o=1 gives bound0, but equality requires s1=L, s2=1, b=1. The latter requires the two even lengths equal, impossible since L≥3. Thus W>0 except possibly c=2. For c=2 one even length e and one odd n−e give W=gcd(e,n−e)−1+L−v2(e). Equality requires v2(e)=L and gcd=1. The only multiple of 2^L below n is 2^L itself, and its odd complement is coprime to it. The equality term has odd denominator after extracting its power of two. Every other term is divisible by an extra power of two in Z_2; hence the valuation of the sum is H. QED.

This is explicitly odd n≥9. No even-order extension is assumed. Small full Burnside replay n=9,11,...,31 agrees on valuations 1,2,3,4,4,5,6,7,8,9,10,11. At n107 the unique valuation-47 type is (64,43). This yields v2(a107)=47 independently of the archived decimal expansion.

## Two-ended exact audit of archive term 107

Leading-digit shell: let r moved vertices, f=n−r, k=n−c. Relative to identity, the edge-orbit loss from fixed-to-moved pairs is f k. Among pairs of moved sites the only individually fixed unordered pairs are the 2-cycles (at most r/2); all others have orbit length≥2. Hence the dimension deficit is ≥(f−1)k+r(r−2)/4. For r<n use k≥r/2; for r=n use k≤r−1, giving integer lower bounds

    D(r)≥ceil(r(2n−r−4)/4)       (r<n),
    D(n)≥ceil(n(n−6)/4+1).

The possible permutations at support r are at most n!/(n−r)!. Multiply by 2^(d_id−D(r)), sum the omitted supports, and divide by n!: that is an integer-certified upper error. All retained support shells are enumerated exactly by partitions of r without parts1. This conservative bound verifies the following counts of leading decimal digits against the archived 1504-digit term (not the full value):
|r cutoff|cycle types retained|common leading digits|
|---:|---:|---:|
|8|22|118|
|20|627|257|
|32|8349|375|
|44|75175|473|
|50|204226|513|

Low-end audit: instead prune by the valuation of each individual rational summand. For c cycles, extending a sorted prefix of length p by k remaining lengths of sum R, let E_partial be its already counted edge orbits and V_prefix the valuations of its cycle lengths. All future internal contributions have sum at least ceil((R−k)/2). At least pk+binom(k,2) new gcd terms occur. The future product of lengths is at most the product of the balanced integer sizes, so its valuation is at most the floor base-two log of that product. Finally b≤c−1. Thus

    lower valuation = E_partial+ceil((R−k)/2)+pk+binom(k,2)−c−V_prefix−floor(log2(max product))−(c−1).

Discard prefixes with this bound ≥64. All arithmetic including odd-denominator inversions is exact modulo 2^64. At n107 only c≤13 need consideration; 682079 full partitions are reached and 69680 summands survive the exact valuation test. The unique valuation-47 summand agrees with the proof. Sum modulo 2^64 is **9280089244661972992**, exactly the archived residue. This certifies the last 64 binary digits; there are 17 nontrivial bits above the 47 zero bits. Together the leading 513 decimal digits and low 64 bits are independent checks leaving the middle unevaluated.

### Replay
```js
const fact=[1n]; for(let i=1;i<=107;i++)fact[i]=fact[i-1]*BigInt(i);
function gcd(a,b){while(b){[a,b]=[b,a%b]}return a}
function* parts(n,min=2){if(n===0){yield [];return;}for(let j=min;j<=n;j++)for(let tail of parts(n-j,j))yield [j,...tail];}
function term(n,ls){let f=n-ls.reduce((s,x)=>s+x,0),e=f*(f-1)/2+f*ls.length,den=fact[f],c=f+ls.length,odd=f>0||ls.some(x=>x%2);for(let i=0;i<ls.length;i++){e+=Math.floor(ls[i]/2);for(let j=0;j<i;j++)e+=gcd(ls[i],ls[j]);den*=BigInt(ls[i]);}for(let i=0;i<ls.length;){let j=i+1;while(ls[j]===ls[i])j++;den*=fact[j-i];i=j;}return {fixed:e-c+(odd?1:0),count:fact[n]/den};}
function bound(n,R){let s=0n,visited=0;for(let r=0;r<=R;r++)for(let ls of parts(r)){let t=term(n,ls);s+=t.count*(1n<<BigInt(t.fixed));visited++;}let d=(n-1)*(n-2)/2,err=0n;for(let r=R+1;r<=n;r++){let loss=r<n?Math.ceil(r*(2*n-r-4)/4):Math.ceil(r*(r-6)/4+1);err+=fact[n]/fact[n-r]*(1n<<BigInt(d-loss));}
let lo=(s+fact[n]-1n)/fact[n],hi=(s+err)/fact[n];return {lo,hi,visited,error:err};}
function common(a,b){a=a.toString();b=b.toString();let i=0;while(i<a.length&&i<b.length&&a[i]===b[i])i++;return i;}
const archive=BigInt("1390756709383861661909722131660816442982290076852815061610277271228771447354740384839247708900550770952566949836480024623722116626134713588701170087372447892675522856446523060761018098165577779070614450864423904127202097642416001021175187280345854522166774178987982912044269626231011388770104647036059854593786387705633572825379781145670895027258009239935540985473745158044674580558763129793003647079447054061267796114776760537370634181020570650313633533036798542313349623406246235405565165711958874557338415507223611962500566101483036111969133053693642047165263659398778873251415880147829252902950918634533968023898745969538864779728886182624696001791869543163018798215947208614525286242148258766578061038848715366334517420334606526964950079296073391660409093558431723573311988309501355894116862674602759716330602260948355150925123660452838559095459059016869398609989314136668849471353278044521537314749538385855357946561399695027502077083989112648236391615742574859014747540992567729531707733323128380851072376830436445834610635471233622100889217518615819727864358988164876546126921421783470150261127966709466513573078873602316104704839653136920094030822012474951239039867596097088901105700337154484091371732328269191996862028952129090718841663008150643815368103479618620692767058436324513683083159332642678886679648226991957111295566524382462950557153404004406527321385326443869125040777371958338462654875121574387182657225060220101473913238263875844242386771758901412508284556223908554862509869236224");
for(let R of [8,20,32,44,50]){
  let x=bound(107,R);
  console.log(R,x.visited,common(x.lo,x.hi),x.lo<=archive&&archive<=x.hi);
}
function low(n,q){
let mod=1n<<BigInt(q), mask=mod-1n, total=0n,seen=0,active=0,counts={},mins={},L=[];
let vp=[0],odd=[1n];for(let i=1;i<=n;i++){let x=i,v=0;while(x%2===0){v++;x/=2;}vp[i]=v;odd[i]=BigInt(x);}
function gcd(a,b){while(b)[a,b]=[b,a%b];return a}
function inv(x){let y=1n;for(let k=1;k<q;k*=2)y=(y*(2n-x*y))&mask;return y;}
function maxlog(R,k){if(k===0)return 0;let h=Math.floor(R/k),r=R%k,x=BigInt(h)**BigInt(k-r)*BigInt(h+1)**BigInt(r);return x.toString(2).length-1;}
const logs=Array.from({length:n+1},(_,R)=>Array.from({length:R+1},(_,k)=>maxlog(R,k))); const G=Array.from({length:n+1},(_,x)=>Array.from({length:n+1},(_,y)=>gcd(x,y)));
function rec(R,k,min,E,V,vm,last,mult,hasOdd,c){
const p=L.length; if(!k){if(R!==0)return;seen++;let v=E-c+(hasOdd?1:0)-V-vm;if(v<q){if(v<0)throw Error("negative");let dd=1n,mm=0,prev=0;for(let a of L){mm=a===prev?mm+1:1;prev=a;dd=dd*odd[a]*odd[mm]&mask;}let x=(inv(dd)*(1n<<BigInt(v)))&mask;total=(total+x)&mask;active++;counts[v]=(counts[v]||0)+1;mins[c]=Math.min(mins[c]??999,v);}return;}
if(R<k*min)return;
let lb=E+Math.ceil((R-k)/2)+p*k+k*(k-1)/2-c-V-logs[R][k]-(c-1);
if(lb>=q)return;
let lim=Math.floor(R/k);for(let l=min;l<=lim;l++){let m=l===last?mult+1:1; let cross=0;for(let x of L)cross+=G[x][l];L.push(l);rec(R-l,k-1,l,E+Math.floor(l/2)+cross,V+vp[l],vm+vp[m],l,m,hasOdd||(l%2===1),c);L.pop();}
}
let cmax=0;for(let c=1;c<=n;c++){let lb=Math.ceil((n-c)/2)+c*(c-1)/2-c-logs[n][c]-(c-1);if(lb<q){cmax=c;rec(n,c,1,0,0,0,0,0,false,c);}}
return {total:total.toString(),seen,active,counts,mins,cmax};}
console.log(low(107,64));console.log((archive&((1n<<64n)-1n)).toString());
```

## Archive and peer links

- [THM-479 level holonomy and branch split](https://github.com/eliottcassidy2000/math/blob/2d0e3384419d0bd0b5cc9ea14fcdac7411b2cd2c/01-canon/theorems/THM-479-level-holonomy-and-branch-split.md) distinguishes the linear even-graph Burnside sum from the affine tournament switching obstruction. Our unique valuation-minimum type is mixed odd/even, which cannot be level for the oriented switching problem; the staircase does not transfer unchanged to A049313.
- [Three determinant geometries](https://github.com/eliottcassidy2000/math/blob/2d0e3384419d0bd0b5cc9ea14fcdac7411b2cd2c/07-reflections/the-determinant-lens-sgn-vs-chi-and-the-three-geometries.md) separates signed and unsigned pair part; the present even graph parity equations use only unsigned pair orbits, not signed tournament Pfaffians.
- [Corrected figurate reciprocal ladder](https://github.com/eliottcassidy2000/math/blob/2d0e3384419d0bd0b5cc9ea14fcdac7411b2cd2c/01-canon/theorems/THM-1990-the-figurate-reciprocal-ladder-and-the-harmonic-edge.md) warns against extrapolating an unverified numerical tail; this audit certifies just the actual overlapping prefixes/residues.
- [Peer prime-step Smith ladder](https://github.com/eliottcassidy2000/each-problem/commit/f4e74424817d834991cff482ad5bcb4560ddd98f) similarly identifies the minimum valuation through a constrained family of integer terms, though its matrix minors are not our Burnside rational weights.
- Prior [A000568 odd-cycle Burnside shell bound](https://github.com/eliottcassidy2000/each-problem/commit/342d4d9cd57bfa480da73d63c1855d291c72d09a) uses the near-identity shell; the opposite low-end optimum here is a long even cycle and one odd residual.

Next: even n encounters two-adic branch competition, including the all-even branch. Find its exact lowest valuation and collision cancellation; do not infer it from neighboring odd orders. No external sequence submission.
