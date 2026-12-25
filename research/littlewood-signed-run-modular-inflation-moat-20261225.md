# Mod-seven moat closes at every later strong order: signed run inflation for whole packing polynomials

Pass 499/5413, pinned 235: [Kind-Pasteur March 14 S67](https://github.com/eliottcassidy2000/math/commit/f222bb745fc93a3a421032c3a88b43aeed984e76).

## Archive audit

Source/sink padding makes H-spectrum inclusion S_n⊆S_(n+1) immediate but does not prove that only 7 and 21 are excluded globally. Finite coverage below a cutoff cannot imply unbounded coverage. The earlier eight-order complete census has additional upper-order holes; the archived below-600 observation is finite. The two permanent exclusions are established independently in the later archive and in [Hardy's short cycle-floor proof](https://github.com/eliottcassidy2000/each-problem/commit/b9af8eaa61ff8920cd2612b2d012edc715c29456). No new global Chan–Pak solution. The mod-seven barrier is exact at order six and breaks at seven, as the archive says; the claim extends to all later orders **with strong connectivity**.

## Signed-run inflation theorem (all coefficients at once)

For a tournament T and named vertex v, let T_r replace v by a transitive r-vertex fiber, with all external arcs copied from v. Write P_r(x) for its ordinary directed odd-cycle packing polynomial. Fix an odd modulus M=prod p_i^e_i; let E=max e_i, and L=lcm_i p_i^(e_i−1)(p_i−1). Then for all positive r,s≥E with r≡s mod L,

```
P_r(x) ≡ P_s(x) mod M   (coefficient by coefficient).
```

In particular when M is odd and squarefree, E=1, so filling any one vertex with r≡1 mod L transitive twins preserves the *entire* polynomial modulo M. If every prime divisor of M exceeds |T|, the threshold r,s≥E is unnecessary even for prime powers. Strong connectivity is preserved when T is strong and has at least two vertices.

**Proof.** Fix a collection of directed cycles in the inflated tournament. No directed cycle is contained wholly in the transitive fiber. Compress each maximal run of fiber vertices to a marked run slot; each slot is distinguished by its next exterior vertex, so distinct slots remain named even in an unordered cycle collection. The outcome is a finite collection of oriented circular words of distinct exterior vertices with optional slots between them, with all exterior and incident directions legal. There are at most |T|−1 slots in all. One may include those exterior-only cycles which are odd and discard invalid exterior-only cycles at this stage. This compressed type is independent of r; there are finitely many types for fixed T.

Each of the r ordered fiber sites chooses one of the labelled run slots or the unused state. Each selected slot must be nonempty, and the assigned vertices appear there in their unique increasing order. Thus this assignment gives an actual collection bijectively. A compressed cycle with h exterior vertices requires sum of its slot occupancies congruent to 1−h modulo 2. To impose all these parity tests, use the character average over the signs ±1 indexed by the cycles which have slots (divide by 2 for each cycle). To require each slot occupied, use ordinary inclusion-exclusion over omitted slots. Given the remaining slot set J and signs epsilon_C, the sum over choices of one fiber site is exactly

```
b = 1 + sum_{j in J} epsilon_(cycle containing j).
```

Independently over sites this becomes b^r. The coefficient of the compressed cycle type is therefore a finite Z[1/2]-linear combination of powers b^r, with integer b between 2−|T| and |T|. All these expressions are valid over Z/MZ since M is odd. For a unit b modulo p_i^e_i ordinary Euler periodicity holds with period dividing L; for a nonunit and r,s≥e_i both powers vanish. If every p_i>|T|, only b=0 can be a nonunit, and its positive powers vanish without a threshold. This proves each compressed type count periodic and hence the whole polynomial. The argument preserves the parity of the complete original cycle, not merely the projected word. Strong connectivity follows by lifting paths through old vertices, and by routing between any two same-fiber sites via an external directed return path if needed.

The theorem applies repeatedly to independent modules. It is stronger than preserving H mod M at one evaluation, but does not claim exact equality or preservation of the occupied-length variable.

## Exact mod-seven saturation

For n≤8 the complete isomorphism census gives the following counts of distinct (alpha1 mod7, alpha2 mod7):
```json
[
 {
  "n": 2,
  "classes": 1,
  "all": 1,
  "strong": 0,
  "H": [
   1
  ],
  "SH": []
 },
 {
  "n": 3,
  "classes": 2,
  "all": 2,
  "strong": 1,
  "H": [
   1,
   3
  ],
  "SH": [
   3
  ]
 },
 {
  "n": 4,
  "classes": 4,
  "all": 3,
  "strong": 1,
  "H": [
   1,
   3,
   5
  ],
  "SH": [
   5
  ]
 },
 {
  "n": 5,
  "classes": 12,
  "all": 6,
  "strong": 4,
  "H": [
   1,
   2,
   3,
   4,
   5,
   6
  ],
  "SH": [
   1,
   2,
   4,
   6
  ]
 },
 {
  "n": 6,
  "classes": 56,
  "all": 16,
  "strong": 15,
  "H": [
   1,
   2,
   3,
   4,
   5,
   6
  ],
  "SH": [
   1,
   2,
   3,
   4,
   5,
   6
  ]
 },
 {
  "n": 7,
  "classes": 456,
  "all": 49,
  "strong": 49,
  "H": [
   0,
   1,
   2,
   3,
   4,
   5,
   6
  ],
  "SH": [
   0,
   1,
   2,
   3,
   4,
   5,
   6
  ]
 },
 {
  "n": 8,
  "classes": 6880,
  "all": 49,
  "strong": 49,
  "H": [
   0,
   1,
   2,
   3,
   4,
   5,
   6
  ],
  "SH": [
   0,
   1,
   2,
   3,
   4,
   5,
   6
  ]
 }
]
```
Here H residues computed from 1+2alpha1+4alpha2 are exact at n≤8 because there cannot be three disjoint odd cycles. Strong order seven already realizes all 49 pairs. A finite explicit certificate also realizes all 49 at each of n=8,9,10,11,12. The six orders give one residue class each modulo 6. For every n≥7 choose its representative seed order m∈{7,...,12}, then inflate one vertex with r=1+n−m. The theorem with M=7 gives preservation of P(x) modulo 7; the resulting tournament is strong and has order n. Hence:

**Every pair (alpha1 mod7, alpha2 mod7) occurs in a strongly connected tournament at each order n≥7, and order seven is the exact cutoff.** Also every H residue mod7 occurs at every n≥7 by the same theorem applied to the whole polynomial (including higher coefficients); order seven has all residues, and for the other five base orders H residue coverage must be checked separately when higher coefficients occur. The seed whole-count residues independently verified by Hamilton endpoint DP are {"7":[0,1,2,3,4,5,6],"8":[0,1,2,3,4,5,6],"9":[0,1,2,3,4,5,6],"10":[0,1,2,3,4,5,6],"11":[0,1,2,3,4,5,6],"12":[0,1,2,3,4,5,6]}. The source monotonicity only establishes nonstrong padding; the inflation theorem retains both named coefficients.

For reproducibility, the seeds use out-neighbor masks with vertices numbered from zero. Order 7–8 seeds are from canonical census; orders 9–12 from doubling one vertex of the preceding finite witness bank, with four supplemental actual boards found by deterministic xorshift orientation. Existence of each seed, not randomness or a sampling absence, is the certificate.

```js

function pc(x){let s=0;for(;x;x&=x-1)s++;return s}
function pair(A,p){let n=A.length,N=1<<n,C=new Int32Array(N),dp=new Int32Array(N*n),par=new Uint8Array(N);for(let m=1;m<N;m++)par[m]=par[m>>1]^(m&1);for(let s=0;s<n;s++){dp.fill(0);let low=1<<s;dp[low*n+s]=1;for(let m=low;m<N;m+=2*low)for(let q=m;q;q&=q-1){let v=31-Math.clz32(q&-q),z=dp[m*n+v];if(!z)continue;if(v!==s&&(A[v]&low)&&par[m])C[m]=(C[m]+z)%p;for(let b=A[v]&~m&~(low-1);b;b&=b-1){let u=b&-b,j=(m|u)*n+31-Math.clz32(u);dp[j]=(dp[j]+z)%p}}}let z=Int32Array.from(C),a=0,b=0;for(let i=0;i<n;i++)for(let m=0;m<N;m++)if(m>>i&1)z[m]=(z[m]+z[m^(1<<i)])%p;for(let m=1;m<N;m++)if(C[m]){a=(a+C[m])%p;b=(b+C[m]*z[N-1-m])%p}return [a,b*((p+1)/2)%p]}
function inflate(A,v,r){let n=A.length,os=[];for(let i=0;i<n;i++)for(let j=0;j<(i===v?r:1);j++)os.push(i);let B=Array(os.length).fill(0);for(let i=0;i<os.length;i++)for(let j=0;j<os.length;j++)if(os[i]===os[j]?i<j:(A[os[i]]>>os[j]&1))B[i]|=1<<j;return B}

function strong(A){let n=A.length,S=1;for(;;){let W=S;for(let i=0;i<n;i++)if(S>>i&1)W|=A[i];if(W===S)break;S=W}if(S!==(1<<n)-1)return false;S=1;for(;;){let W=S;for(let i=0;i<n;i++)if(A[i]&S)W|=1<<i;if(W===S)break;S=W}return S===(1<<n)-1}
const seeds={"7":{"2,0":[62,124,120,112,96,64,1],"5,0":[62,124,56,112,96,64,5],"4,0":[62,60,56,112,96,64,7],"1,0":[62,60,120,48,96,64,11],"6,0":[62,124,120,112,32,64,17],"2,6":[94,60,120,112,96,65,2],"5,6":[30,60,120,112,96,65,3],"0,4":[94,124,56,112,96,65,4],"5,4":[30,124,56,112,96,65,5],"3,1":[94,60,56,112,96,65,6],"2,2":[94,124,120,48,96,65,8],"0,2":[30,124,120,48,96,65,9],"3,4":[94,124,56,48,96,65,12],"1,6":[94,60,56,48,96,65,14],"3,0":[30,124,120,112,32,65,17],"6,4":[94,60,120,112,32,65,18],"1,2":[30,124,56,112,32,65,21],"2,4":[94,60,56,112,32,65,22],"4,2":[94,60,120,48,32,65,26],"6,6":[94,60,120,112,96,1,34],"4,1":[94,60,56,112,96,1,38],"4,6":[62,92,56,112,96,66,5],"3,6":[62,28,56,112,96,66,7],"6,5":[62,92,120,48,96,66,9],"1,4":[62,92,56,48,96,66,13],"2,3":[62,92,56,112,32,66,21],"6,3":[62,28,56,112,32,66,23],"0,6":[62,28,120,112,96,2,35],"0,5":[62,92,120,48,96,2,41],"3,5":[62,28,120,48,96,2,43],"0,3":[62,92,56,112,32,2,53],"3,2":[62,28,120,48,32,2,59],"2,5":[30,28,120,112,96,67,3],"0,1":[30,92,56,112,96,67,5],"3,3":[30,28,120,48,96,67,11],"4,4":[94,92,56,48,96,67,12],"1,1":[30,92,56,112,96,3,37],"2,1":[94,28,56,112,96,3,38],"5,3":[62,124,88,48,96,68,9],"1,3":[62,124,24,48,96,68,13],"4,3":[62,124,24,112,32,68,21],"6,2":[62,124,24,48,32,68,29],"5,1":[94,124,88,48,96,69,8],"5,5":[94,60,88,48,96,5,42],"1,5":[30,124,24,112,32,5,53],"4,5":[94,60,120,16,96,73,10],"6,1":[110,92,56,112,33,66,20],"0,0":[110,92,56,112,97,2,36],"5,2":[46,28,88,112,33,70,19]},"8":{"4,0":[126,252,248,240,224,192,128,1],"5,0":[126,124,248,240,224,192,128,3],"6,0":[126,252,248,112,224,192,128,9],"2,0":[126,252,248,240,96,192,128,17],"1,0":[126,124,248,240,96,192,128,19],"3,0":[126,252,248,112,96,192,128,25],"2,6":[190,124,248,240,224,192,129,2],"3,6":[62,124,248,240,224,192,129,3],"0,6":[62,252,120,240,224,192,129,5],"0,1":[190,124,120,240,224,192,129,6],"3,1":[62,124,120,240,224,192,129,7],"2,1":[62,252,248,112,224,192,129,9],"1,3":[190,124,248,112,224,192,129,10],"5,3":[62,124,248,112,224,192,129,11],"2,3":[62,252,120,112,224,192,129,13],"4,1":[190,124,120,112,224,192,129,14],"2,4":[190,252,248,240,96,192,129,16],"0,4":[62,252,248,240,96,192,129,17],"4,5":[190,124,248,240,96,192,129,18],"0,5":[62,124,248,240,96,192,129,19],"0,3":[190,124,120,240,96,192,129,22],"1,1":[190,252,248,112,96,192,129,24],"1,5":[190,124,248,112,96,192,129,26],"4,6":[190,252,120,112,96,192,129,28],"6,1":[190,252,120,240,224,64,129,36],"3,4":[190,252,248,112,224,64,129,40],"1,4":[62,252,248,112,224,64,129,41],"5,1":[190,124,120,240,96,64,129,54],"6,6":[190,252,120,240,224,192,1,68],"6,4":[190,252,248,240,96,192,1,80],"1,6":[126,188,248,112,224,192,130,9],"3,3":[126,188,120,240,96,192,130,21],"5,6":[126,188,120,112,96,192,130,29],"5,2":[126,188,120,112,224,64,130,45],"6,2":[126,60,120,112,224,64,130,47],"6,3":[126,60,120,240,96,192,2,87],"4,4":[126,60,248,112,224,64,2,107],"5,5":[62,60,120,240,224,192,131,7],"3,5":[62,188,248,112,224,192,131,9],"4,2":[62,60,120,112,224,192,131,15],"3,2":[62,60,120,240,96,192,131,23],"4,3":[190,188,120,240,224,64,131,36],"0,0":[62,188,248,112,224,64,131,41],"1,2":[190,60,120,240,96,64,131,54],"6,5":[62,188,248,112,224,192,3,73],"2,5":[190,60,120,240,96,192,3,86],"2,2":[62,60,248,112,224,64,3,107],"0,2":[62,188,120,240,96,64,3,117],"5,4":[126,124,56,240,96,192,4,87]},"9":{"4,0":[254,252,504,496,480,448,384,256,3],"1,0":[254,508,504,496,480,448,384,256,1],"5,1":[126,124,504,496,480,448,384,259,3],"2,0":[254,252,504,496,224,448,384,256,19],"6,0":[254,508,504,240,224,448,384,256,25],"0,0":[254,508,504,240,480,448,384,256,9],"0,3":[126,508,504,112,480,448,384,265,9],"5,4":[126,508,504,496,96,448,384,273,17],"5,0":[254,252,504,496,224,192,384,256,51],"6,5":[126,124,504,496,96,448,384,275,19],"3,0":[126,508,504,112,96,448,384,281,25],"2,3":[382,380,248,496,480,448,384,259,4],"0,1":[382,252,248,496,480,448,384,257,6],"4,4":[382,252,504,496,480,448,384,257,2],"4,2":[126,124,248,496,480,448,384,259,7],"2,1":[126,252,248,496,480,448,384,257,7],"1,4":[126,252,504,496,480,448,384,257,3],"1,6":[126,124,504,240,480,448,384,259,11],"4,5":[126,508,504,240,480,448,384,257,9],"5,2":[126,508,248,240,480,448,384,257,13],"1,5":[126,508,248,496,480,448,384,257,5],"5,6":[62,508,120,496,480,448,385,261,5],"3,6":[382,380,248,240,480,448,384,259,12],"0,4":[382,252,248,240,480,448,384,257,14],"6,4":[318,252,248,496,480,448,385,257,6],"6,3":[446,124,120,496,480,448,385,262,6],"3,3":[126,124,248,240,480,448,384,259,15],"3,4":[126,252,248,240,480,448,384,257,15],"2,4":[62,252,248,496,480,448,385,257,7],"5,3":[126,124,504,496,224,448,384,259,19],"3,2":[126,508,504,496,224,448,384,257,17],"0,6":[126,508,504,240,224,448,384,257,25],"4,3":[62,508,504,112,480,448,385,265,9],"1,3":[382,252,504,496,224,448,384,257,18],"4,6":[126,252,248,496,224,448,384,257,23],"6,1":[446,124,120,112,480,448,385,270,14],"2,2":[382,508,504,496,224,448,384,257,16],"1,1":[446,508,504,496,96,448,385,272,16],"3,5":[126,124,504,496,480,192,384,259,35],"5,5":[382,252,504,496,480,192,384,257,34],"0,5":[126,252,504,496,480,192,384,257,35],"4,1":[62,252,504,496,224,448,385,257,19],"6,2":[446,508,504,112,96,448,385,280,24],"3,1":[382,380,504,240,480,448,128,259,72],"2,5":[382,508,248,496,480,448,128,257,68],"2,6":[382,252,248,496,480,192,128,257,102],"0,2":[382,508,504,496,224,192,384,1,176],"1,2":[254,124,504,240,224,448,128,2,219],"6,6":[104,101,209,342,419,332,272,107,135]},"10":{"4,0":[510,508,504,1008,992,960,896,768,512,7],"2,0":[510,508,1016,1008,992,960,896,768,512,3],"6,0":[254,252,248,1008,992,960,896,768,519,7],"1,0":[510,508,504,1008,992,448,896,768,512,39],"2,5":[254,252,1016,1008,224,960,896,768,531,19],"5,0":[510,1020,1016,496,480,960,896,768,512,25],"1,2":[254,1020,1016,240,224,960,896,768,537,25],"4,6":[254,1020,1016,240,992,960,896,768,521,9],"5,6":[254,1020,1016,1008,224,960,896,768,529,17],"2,6":[126,1020,1016,112,992,960,896,777,521,9],"0,1":[254,252,1016,1008,992,192,896,768,547,35],"3,1":[254,1020,1016,1008,992,192,896,768,545,33],"3,3":[254,1020,1016,1008,224,192,896,768,561,49],"6,3":[126,1020,1016,1008,96,960,896,785,529,17],"3,5":[254,252,1016,1008,224,192,896,768,563,51],"4,3":[254,252,248,1008,992,192,896,768,551,39],"6,5":[126,124,1016,1008,96,960,896,787,531,19],"1,6":[254,1020,1016,240,224,192,896,768,569,57],"1,4":[126,1020,1016,112,96,960,896,793,537,25],"2,4":[766,764,760,496,992,960,896,768,519,8],"2,2":[766,764,504,496,992,960,896,768,515,12],"0,6":[638,636,504,1008,992,960,896,771,515,4],"6,6":[766,508,504,496,992,960,896,768,513,14],"0,3":[638,508,504,1008,992,960,896,769,513,6],"1,5":[254,252,248,496,992,960,896,768,519,15],"1,1":[254,252,504,496,992,960,896,768,515,15],"0,5":[126,124,504,1008,992,960,896,771,515,7],"5,1":[126,124,248,1008,992,960,896,771,519,7],"3,6":[254,508,504,496,992,960,896,768,513,15],"5,3":[254,1020,1016,1008,480,960,896,768,513,17],"0,4":[254,1020,1016,496,480,960,896,768,513,25],"2,3":[254,1020,1016,496,992,960,896,768,513,9],"3,2":[254,1020,504,496,480,960,896,768,513,29],"0,0":[126,1020,248,240,992,960,896,769,525,13],"6,2":[126,1020,248,1008,992,960,896,769,517,5],"3,0":[62,1020,120,1008,992,960,897,773,517,5],"4,2":[766,764,504,496,480,960,896,768,515,28],"1,3":[638,636,504,496,992,960,896,771,515,12],"0,2":[126,124,504,496,992,960,896,771,515,15],"6,1":[126,124,248,240,992,960,896,771,527,15],"3,4":[254,252,1016,1008,992,448,896,768,515,35],"5,4":[254,1020,1016,1008,992,448,896,768,513,33],"4,4":[62,1020,1016,240,992,960,897,769,521,9],"6,4":[766,508,1016,1008,480,960,896,768,513,18],"5,5":[254,508,504,1008,992,448,896,768,513,39],"4,1":[958,124,120,112,992,960,897,782,526,14],"4,5":[894,252,248,1008,992,192,128,769,614,102],"5,2":[510,508,248,1008,480,448,896,256,4,439],"2,1":[176,313,771,709,876,12,423,822,553,99]},"11":{"4,0":[1022,1020,1016,1008,2016,1984,1920,1792,1536,1024,15],"4,4":[510,508,504,2032,2016,1984,1920,1792,1536,1031,7],"5,0":[1022,1020,2040,2032,2016,1984,1920,1792,1536,1024,3],"4,3":[510,508,504,496,2016,1984,1920,1792,1536,1039,15],"2,0":[254,252,248,2032,2016,1984,1920,1792,1543,1031,7],"6,0":[1022,1020,1016,1008,2016,1984,896,1792,1536,1024,79],"1,0":[1022,1020,1016,2032,2016,1984,896,1792,1536,1024,71],"3,5":[510,508,504,2032,2016,448,1920,1792,1536,1063,39],"5,3":[510,508,2040,2032,2016,448,1920,1792,1536,1059,35],"6,1":[510,508,2040,2032,480,448,1920,1792,1536,1075,51],"2,3":[510,508,2040,2032,480,1984,1920,1792,1536,1043,19],"0,0":[254,252,2040,2032,224,1984,1920,1792,1555,1043,19],"3,0":[1022,1020,2040,2032,992,960,1920,1792,1536,1024,51],"5,2":[510,2044,2040,496,480,1984,1920,1792,1536,1049,25],"2,6":[510,2044,2040,2032,480,448,1920,1792,1536,1073,49],"5,1":[510,2044,2040,496,480,448,1920,1792,1536,1081,57],"2,5":[510,2044,2040,2032,480,1984,1920,1792,1536,1041,17],"4,1":[510,2044,2040,496,2016,1984,1920,1792,1536,1033,9],"1,6":[254,2044,2040,240,2016,1984,1920,1792,1545,1033,9],"1,5":[510,2044,2040,2032,2016,448,1920,1792,1536,1057,33],"3,3":[254,2044,2040,2032,224,1984,1920,1792,1553,1041,17],"1,2":[126,2044,2040,112,2016,1984,1920,1801,1545,1033,9],"0,6":[510,508,2040,2032,2016,448,384,1792,1536,1123,99],"2,2":[254,252,2040,2032,2016,192,1920,1792,1571,1059,35],"6,2":[510,2044,2040,2032,2016,1984,384,1792,1536,1089,65],"3,2":[510,2044,2040,2032,2016,448,384,1792,1536,1121,97],"2,1":[126,2044,2040,2032,96,1984,1920,1809,1553,1041,17],"0,5":[254,252,2040,2032,224,192,1920,1792,1587,1075,51],"1,3":[510,508,504,496,2016,1984,384,1792,1536,1103,79],"5,6":[254,252,248,2032,2016,192,1920,1792,1575,1063,39],"5,5":[126,124,2040,2032,96,1984,1920,1811,1555,1043,19],"6,4":[510,2044,2040,496,480,448,384,1792,1536,1145,121],"4,6":[254,2044,2040,240,224,192,1920,1792,1593,1081,57],"5,4":[1534,1532,1528,1008,2016,1984,1920,1792,1536,1031,8],"6,3":[1790,1788,504,496,2016,1984,1920,1792,1539,1036,12],"6,5":[1150,1148,1016,2032,2016,1984,1920,1795,1539,1027,4],"1,1":[1278,1020,1016,2032,2016,1984,1920,1792,1537,1025,6],"0,2":[510,508,1016,1008,992,1984,1920,1792,1536,1027,31],"4,5":[254,2044,2040,2032,992,1984,1920,1792,1537,1025,17],"6,6":[254,2044,2040,2032,480,1984,1920,1792,1537,1041,17],"3,4":[510,2044,2040,1008,992,960,1920,1792,1536,1025,57],"0,4":[254,2044,2040,1008,992,1984,1920,1792,1537,1025,25],"1,4":[510,2044,2040,1008,2016,1984,1920,1792,1536,1025,9],"3,6":[254,2044,2040,496,2016,1984,1920,1792,1537,1033,9],"2,4":[510,1020,1016,2032,2016,960,1920,1792,1536,1025,39],"4,2":[254,1020,1016,2032,2016,960,1920,1792,1537,1025,39],"3,1":[1918,252,248,2032,2016,192,128,1793,1638,1126,102],"0,1":[1142,140,1888,1189,622,770,682,1077,1243,395,626],"0,3":[966,728,402,37,1129,1095,12,632,1786,1148,207]},"12":{"4,0":[2046,2044,2040,2032,2016,4032,3968,3840,3584,3072,2048,31],"1,0":[2046,2044,2040,2032,4064,4032,3968,3840,3584,3072,2048,15],"2,1":[1022,1020,1016,1008,4064,4032,3968,3840,3584,3072,2063,15],"1,6":[510,508,504,4080,4064,4032,3968,3840,3584,3079,2055,7],"0,4":[1022,1020,4088,4080,4064,4032,3968,3840,3584,3072,2051,3],"2,3":[1022,1020,1016,1008,992,4032,3968,3840,3584,3072,2079,31],"1,2":[510,508,504,496,4064,4032,3968,3840,3584,3087,2063,15],"2,0":[2046,2044,2040,2032,2016,4032,3968,1792,3584,3072,2048,159],"6,0":[2046,2044,2040,2032,4064,4032,1920,1792,3584,3072,2048,207],"0,0":[2046,2044,2040,2032,4064,4032,1920,3840,3584,3072,2048,79],"0,5":[1022,1020,1016,1008,4064,4032,896,3840,3584,3072,2127,79],"5,0":[2046,2044,2040,4080,4064,4032,1920,3840,3584,3072,2048,71],"3,3":[1022,1020,1016,4080,4064,4032,896,3840,3584,3072,2119,71],"4,1":[1022,1020,1016,4080,4064,960,896,3840,3584,3072,2151,103],"5,4":[1022,1020,1016,4080,4064,960,3968,3840,3584,3072,2087,39],"4,6":[510,508,504,4080,4064,448,3968,3840,3584,3111,2087,39],"6,6":[1022,1020,4088,4080,4064,4032,896,3840,3584,3072,2115,67],"5,6":[1022,1020,4088,4080,4064,960,896,3840,3584,3072,2147,99],"0,1":[510,508,4088,4080,4064,448,3968,3840,3584,3107,2083,35],"1,4":[1022,1020,4088,4080,992,960,896,3840,3584,3072,2163,115],"1,3":[1022,1020,4088,4080,992,960,3968,3840,3584,3072,2099,51],"2,5":[510,508,4088,4080,480,448,3968,3840,3584,3123,2099,51],"1,5":[254,252,4088,4080,224,4032,3968,3840,3603,3091,2067,19],"5,1":[1022,4092,4088,1008,992,960,3968,3840,3584,3072,2105,57],"6,3":[510,4092,4088,496,480,4032,3968,3840,3584,3097,2073,25],"6,4":[1022,4092,4088,4080,992,960,896,3840,3584,3072,2161,113],"0,3":[510,4092,4088,4080,480,448,3968,3840,3584,3121,2097,49],"5,2":[1022,4092,4088,1008,992,960,896,3840,3584,3072,2169,121],"5,3":[1022,4092,4088,4080,4064,960,3968,3840,3584,3072,2081,33],"0,2":[254,4092,4088,240,224,4032,3968,3840,3609,3097,2073,25],"3,0":[126,4092,4088,112,4064,4032,3968,3849,3593,3081,2057,9],"3,6":[1022,1020,4088,4080,4064,960,896,768,3584,3072,2275,227],"3,4":[510,508,504,4080,4064,4032,384,3840,3584,3143,2119,71],"6,1":[510,508,4088,4080,4064,4032,384,3840,3584,3139,2115,67],"4,2":[1022,4092,4088,4080,4064,960,896,768,3584,3072,2273,225],"4,5":[510,508,504,496,4064,4032,384,3840,3584,3151,2127,79],"5,5":[510,4092,4088,496,480,448,384,3840,3584,3193,2169,121],"4,4":[3070,3068,3064,3056,2016,4032,3968,3840,3584,3072,2063,16],"6,5":[3582,3580,1016,1008,992,4032,3968,3840,3584,3075,2076,28],"2,4":[2174,2172,2040,4080,4064,4032,3968,3843,3587,3075,2051,4],"3,5":[1022,1020,1016,2032,2016,1984,3968,3840,3584,3072,2055,63],"3,2":[1022,1020,2040,2032,2016,4032,3968,3840,3584,3072,2051,31],"2,2":[510,4092,4088,4080,2016,4032,3968,3840,3584,3073,2049,17],"4,3":[254,4092,4088,4080,480,4032,3968,3840,3585,3089,2065,17],"3,1":[1022,4092,4088,4080,2016,1984,1920,3840,3584,3072,2049,113],"2,6":[510,4092,4088,2032,2016,4032,3968,3840,3584,3073,2049,25],"1,1":[254,4092,4088,2032,2016,4032,3968,3840,3585,3073,2049,25],"6,2":[254,4092,4088,1008,4064,4032,3968,3840,3585,3073,2057,9],"0,6":[510,1020,1016,4080,4064,960,3968,3840,3584,3073,2087,39]}};
let checked=0;
for(let n=7;n<=12;n++){
 if(Object.keys(seeds[n]).length!==49)throw Error(n);
 for(let [key,A] of Object.entries(seeds[n])){
  if(A.length!==n||!strong(A)||pair(A,7).join()!==key)throw Error([n,key,A]);
  checked++;
 }
}
console.log(checked,"exact strong seed checks");
```

The all-coefficient inflation control separately verified 360 finite exact cases, including prime 3/5/7, modulus 9 above its threshold, and composite squarefree 15:
```json
[{"m":3,"r0":1,"r1":3,"c":80},{"m":5,"r0":1,"r1":5,"c":80},{"m":7,"r0":1,"r1":7,"c":60},{"m":9,"r0":2,"r1":8,"c":60},{"m":15,"r0":1,"r1":5,"c":80}]
```

## Connections

[Archive source padding](https://github.com/eliottcassidy2000/math/commit/f222bb745fc93a3a421032c3a88b43aeed984e76) supplies the moat but loses strength. [Portal subset code](https://github.com/eliottcassidy2000/math/commit/432196fef94b195e6fd296f9d24aa8a08acbd4e4) and [shared-endpoint pieces](https://github.com/eliottcassidy2000/math/commit/15fcf38e15836b9bcb7b661e0f108e28ec0ae943) supply the named-run viewpoint, which also matches Hadamard's recent disjoint-return ternary seam. For the modular context, [peer's composite stabilizer inventory](https://github.com/eliottcassidy2000/each-problem/commit/5e830a76a0c6a3d4b4ce9a045372fae7f79eb744) requires a common action across CRT factors; here a single common period preserves simultaneous coefficients. Unlike [the quinary residue wrap](https://github.com/eliottcassidy2000/each-problem/commit/fab1347f8baf72c33f3a29afd21faafb9a03a4) this is a whole polynomial congruence, not just the H value.

No claim that arbitrary coefficient pairs lift to every prime-power precision or that congruence coverage implies an exact H count.

### Independent lower cutoff and polynomial carry replays

```js

function pc(x){let t=0;for(;x;x&=x-1)t++;return t}
function H(A){let n=A.length,N=1<<n,d=new Float64Array(N*n),h=Array(N).fill(0);h[0]=1;for(let i=0;i<n;i++)d[(1<<i)*n+i]=1;for(let S=1;S<N;S++)for(let i=0;i<n;i++)if(S>>i&1){let v=d[S*n+i];h[S]+=v;for(let q=A[i]&~S;q;q&=q-1){let b=q&-q;d[(S|b)*n+31-Math.clz32(b)]+=v}}return h}
function ledger(A){let n=A.length,N=1<<n,C=new Float64Array(N),dp=new Float64Array(N*n);for(let s=0;s<n;s++){dp.fill(0);let low=1<<s;dp[low*n+s]=1;for(let mask=low;mask<N;mask+=2*low)for(let q=mask;q;q&=q-1){let v=31-Math.clz32(q&-q),a=dp[mask*n+v];if(!a)continue;if(v!==s&&(A[v]&low)&&pc(mask)%2&&pc(mask)>=3)C[mask]+=a;for(let p=A[v]&~mask&~(low-1);p;p&=p-1){let b=p&-p;dp[(mask|b)*n+31-Math.clz32(b)]+=a}}}
let f=Array.from({length:N},()=>Array(Math.floor(n/3)+1).fill(0));f[0][0]=1;for(let s=1;s<N;s++){let b=s&-s;for(let q=s;q;q=(q-1)&s)if((q&b)&&C[q])for(let k=1;k<f[s].length;k++)f[s][k]+=C[q]*f[s^q][k-1]}let L=Array.from({length:f[0].length},()=>Array(n+1).fill(0));for(let s=0;s<N;s++)for(let k=0;k<L.length;k++)L[k][pc(s)]+=f[s][k];return L}
function poly(L){return L.map(a=>a.reduce((s,z)=>s+z,0))}
function evalL(L,x,y){return L.reduce((s,a,k)=>s+a.reduce((t,z,l)=>t+z*x**k*y**l,0),0)}
function wrap(A){let n=A.length,B=[((1<<(n+1))-2),...A.map(x=>(x<<1)|(1<<(n+1))),1];return B}
function direct(L,n,x,y){let ans=evalL(L,x,y);for(let k=0;k<L.length;k++)for(let s=0;s<=n;s++)ans+=x*y*y*L[k][s]*y**s*((x+2)**k*(1+y)**(n-s)-(x-2)**k*(1-y)**(n-s))/2;return ans}
function canon(A,n){let col=Array(n).fill(0);for(let v=0;v<n;v++)col[v]=A[v].toString(2).replace(/0/g,"").length;for(;;){let keys=col.map((x,i)=>{let t=Array(n).fill(0);for(let j=0;j<n;j++)if(A[i]>>j&1)t[col[j]]++;return [x,...t].join(",")});let uniq=[...new Set(keys)].sort(),map=new Map(uniq.map((x,i)=>[x,i])),next=keys.map(x=>map.get(x));let oldN=new Set(col).size;col=next;if(uniq.length===oldN)break}let groups=[];for(let i=0;i<n;i++)(groups[col[i]]??=[]).push(i);let order=[],best=Infinity;function go(g){if(g===groups.length){let code=0,k=0;for(let i=0;i<n;i++)for(let j=i+1;j<n;j++)code+=(A[order[i]]>>order[j]&1)*2**k++;if(code<best)best=code;return}let a=groups[g];function perm(i){if(i===a.length){order.push(...a);go(g+1);order.length-=a.length;return}for(let j=i;j<a.length;j++){[a[i],a[j]]=[a[j],a[i]];perm(i+1);[a[i],a[j]]=[a[j],a[i]]}}perm(0)}go(0);return best}


function strong(A){let S=1;for(;;){let W=S;for(let i=0;i<A.length;i++)if(S>>i&1)W|=A[i];if(W===S)break;S=W}if(S!==(1<<A.length)-1)return false;for(let i=0;i<A.length;i++)if(!A[i])return false;S=1;for(;;){let W=S;for(let i=0;i<A.length;i++)if(A[i]&S)W|=1<<i;if(W===S)break;S=W}return S===(1<<A.length)-1}
function mul(a,b){let z=Array(a.length+b.length-1).fill(0);for(let i=0;i<a.length;i++)for(let j=0;j<b.length;j++)z[i+j]+=a[i]*b[j];while(z.length>1&&!z.at(-1))z.pop();return z}

let rep=[[0]],stats=[],seeds={};for(let n=2;n<=8;n++){let next=new Map;for(let A of rep)for(let w=0;w<1<<(n-1);w++){let B=A.map((x,i)=>x|((w>>i&1)?0:1<<(n-1)));B.push(w);let k=canon(B,n);if(!next.has(k))next.set(k,B)}rep=[...next.values()];let all=new Set,st=new Set,Hs=new Set,SHs=new Set,missing=[];for(let A of rep){let p=poly(ledger(A)),k=(p[1]??0)%7+","+((p[2]??0)%7),h=(1+2*(p[1]??0)+4*(p[2]??0))%7;all.add(k);Hs.add(h);if(strong(A)){st.add(k);SHs.add(h);(seeds[n]??={})[k]??=A}}for(let a=0;a<7;a++)for(let b=0;b<7;b++)if(!st.has(a+","+b))missing.push([a,b]);stats.push({n,classes:rep.length,all:all.size,strong:st.size,H:[...Hs].sort(),SH:[...SHs].sort(),missing})}console.log(JSON.stringify(stats));
```

```js

function pc(x){let t=0;for(;x;x&=x-1)t++;return t}
function H(A){let n=A.length,N=1<<n,d=new Float64Array(N*n),h=Array(N).fill(0);h[0]=1;for(let i=0;i<n;i++)d[(1<<i)*n+i]=1;for(let S=1;S<N;S++)for(let i=0;i<n;i++)if(S>>i&1){let v=d[S*n+i];h[S]+=v;for(let q=A[i]&~S;q;q&=q-1){let b=q&-q;d[(S|b)*n+31-Math.clz32(b)]+=v}}return h}
function ledger(A){let n=A.length,N=1<<n,C=new Float64Array(N),dp=new Float64Array(N*n);for(let s=0;s<n;s++){dp.fill(0);let low=1<<s;dp[low*n+s]=1;for(let mask=low;mask<N;mask+=2*low)for(let q=mask;q;q&=q-1){let v=31-Math.clz32(q&-q),a=dp[mask*n+v];if(!a)continue;if(v!==s&&(A[v]&low)&&pc(mask)%2&&pc(mask)>=3)C[mask]+=a;for(let p=A[v]&~mask&~(low-1);p;p&=p-1){let b=p&-p;dp[(mask|b)*n+31-Math.clz32(b)]+=a}}}
let f=Array.from({length:N},()=>Array(Math.floor(n/3)+1).fill(0));f[0][0]=1;for(let s=1;s<N;s++){let b=s&-s;for(let q=s;q;q=(q-1)&s)if((q&b)&&C[q])for(let k=1;k<f[s].length;k++)f[s][k]+=C[q]*f[s^q][k-1]}let L=Array.from({length:f[0].length},()=>Array(n+1).fill(0));for(let s=0;s<N;s++)for(let k=0;k<L.length;k++)L[k][pc(s)]+=f[s][k];return L}
function poly(L){return L.map(a=>a.reduce((s,z)=>s+z,0))}
function evalL(L,x,y){return L.reduce((s,a,k)=>s+a.reduce((t,z,l)=>t+z*x**k*y**l,0),0)}
function wrap(A){let n=A.length,B=[((1<<(n+1))-2),...A.map(x=>(x<<1)|(1<<(n+1))),1];return B}
function direct(L,n,x,y){let ans=evalL(L,x,y);for(let k=0;k<L.length;k++)for(let s=0;s<=n;s++)ans+=x*y*y*L[k][s]*y**s*((x+2)**k*(1+y)**(n-s)-(x-2)**k*(1-y)**(n-s))/2;return ans}
function inflate(A,v,r){let n=A.length,os=[];for(let i=0;i<n;i++)for(let j=0;j<(i===v?r:1);j++)os.push(i);let B=Array(os.length).fill(0);for(let i=0;i<os.length;i++)for(let j=0;j<os.length;j++)if(os[i]===os[j]?i<j:(A[os[i]]>>os[j]&1))B[i]|=1<<j;return B}

function modP(A,m){let p=poly(ledger(A)).map(x=>((x%m)+m)%m);while(p.length>1&&!p.at(-1))p.pop();return p.join()}
let s=123456789;function R(){s^=s<<13;s^=s>>>17;s^=s<<5;return s>>>0}
let checks=0,detail=[];for(let [m,r0,r1,maxn] of [[3,1,3,6],[5,1,5,6],[7,1,7,5],[9,2,8,5],[15,1,5,6]]){let c=0;for(let n=3;n<=maxn;n++)for(let t=0;t<20;t++){let A=Array(n).fill(0);for(let i=0;i<n;i++)for(let j=i+1;j<n;j++)if(R()&1)A[i]|=1<<j;else A[j]|=1<<i;let v=R()%n, p=modP(inflate(A,v,r0),m),q=modP(inflate(A,v,r1),m);if(p!==q)throw Error(JSON.stringify({m,r0,r1,A,v,p,q}));checks++;c++}detail.push({m,r0,r1,c})}console.log(JSON.stringify({checks,detail}));
```
