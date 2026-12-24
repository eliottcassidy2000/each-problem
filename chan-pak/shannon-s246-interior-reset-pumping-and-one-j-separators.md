# S246: interior-pumped rank-one resets, and the single-J threshold

Source: [S246](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/00-navigation/S246.md), THM-5120. The archived family and [the peer's trigger reduction](https://github.com/eliottcassidy2000/each-problem/commit/840006001dd3625e39e412d1e5d47ca41aa52206) are inherited. [Hardy's independent reset examples](https://github.com/eliottcassidy2000/each-problem/commit/34e5b1a1bde8744ee852078eaa23c99eb404b5fa) agree at length 14. Here the new variable-length run is *interior*, not the already understood initial Z padding.

## Exact two interior families

Use chronological source operations O(D,E,U,d)=(D,0,2U,d), Z=(D−E+U,d,2U−d,d), J=(D−E+U,D−E,D+U,D). Write R=JZ=OJ, with image (x,y,x,y), x=D+2U and y=D. For m≥0 the leading Z^m changes x to x_m=D+2^(m+1)U and fixes y=D.

For every r≥1 define
```
A_r = OOZJO Z^r OZJJJOZ
B_r = OZJJJOZ O^r ZJOZZ
```
(space only for grouping). The full words R Z^m A_r R and R Z^m B_r R have rank one. Their exact maps are
```
A: [(21*2^r+3)x_m - 2^(r+1)y] * (249,71,249,71)
B: [89*x_m - 18*y] * (61*2^r+9,19*2^r+3,61*2^r+9,19*2^r+3).
```
Thus they retain two independent length parameters, and their output ray or charge varies with the **interior** run. The factors are positive integral on all physical prefixes; the first A scalar is (19*2^r+3)D+(21*2^r+3)2^(m+1)U, and B's is 71D+89*2^(m+1)U. Each exceeds one. The remaining vector is integral and has D>1. Monotonicity along every legal suffix follows by scaling a physical seed image, so all words containing these factors have composite Hamilton count.

Proof: on the image plane before either intervening word, compute the two rows D,U. For A they are 71,89 times (21*2^r+3,-2^(r+1)); for B they are (19*2^r+3,21*2^r+3) times (89,-18). To establish the formulas for every r rather than extrapolate a finite list, after the first Z the state has E=d. Further Z leaves D−U,d fixed and doubles U−d, so every coordinate after Z^r is affine in 2^r for r≥1. After O^r the E coordinate is zero, D,d unchanged, and U scales by 2^r. A fixed suffix is linear; consequently checking r=1,2 establishes both affine identities. Apply R once more.

The first and last R are the only JZ triggers in either normal word (neither OJ nor interior JZ appears); deleting either end removes a whole trigger. By the peer's rank-three hyperplane/kernel test rank one needs at least two triggers. Thus each word is a minimal rank-one factor. Its interior contains O and J, so it is outside the old normal reset ideal JZ^+JZ. The number of distinct minimal factors from these families of length at most L is Ω(L²), already distinct by (m,r) within family A. This is a new two-parameter subfamily, not a classification of the full zero set.

## Exact separator census through length 17

Using the peer's trigger reduction, examine OJ/JZ-free middle words not ending O. Counts by separator length 0..17 are 1, 2, 4, 9, 21, 49, 114, 265, 616, 1432, 3329, 7739, 17991, 41824, 97229, 226030, 525456, 1221537. Zero determinants (including Z-only and leading Z variants) are 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 3, 3, 7, 12, 24, 28, 42, 64. Total 2,143,648 tests. Among words with exactly one J, the first zero occurs at length 12, and the only two roots without leading Z through length 17 are OOZOZJOZOOZZ and OOZZOZJOZOZZ. Their D,U rows respectively are (2409,-330),(2993,-410) = (33,41) tensor (73,-10), and (2583,-504),(2993,-584) = (63,73) tensor (41,-8). Hence the complete reset maps at m=0 have physical factors (115,33,115,33)*(63D+146U) and (209,63,209,63)*(33D+82U), respectively. **We do not assert a general count of single-J separators past length 17.** Another surprise: the separator J^13 itself has determinant zero, rows (2632,-423),(3136,-504) = (47,56) tensor (56,-9) (check: 47*56=2632, 56*56=3136); final factor (159,47,159,47)*(47D+112U). Whether J^k has any other positive zero remains open here.

## Reproducible exact replay (JS BigInt)
```js
const add=(a,b)=>[a[0]+b[0],a[1]+b[1]],sub=(a,b)=>[a[0]-b[0],a[1]-b[1]],dbl=a=>add(a,a),zero=[0n,0n];
const P=[[1n,0n],[0n,1n],[1n,0n],[0n,1n]];
function step(c,[D,E,U,d]){
 if(c==="O")return [D,zero,dbl(U),d];
 if(c==="Z")return [add(sub(D,E),U),d,sub(dbl(U),d),d];
 return [add(sub(D,E),U),sub(D,E),add(D,U),D];
}
function run(w){return [...w].reduce((a,c)=>step(c,a),P);}
const counts=Array.from({length:18},()=>[0,0]),single=[];
function dfs(w,a){const [D,E,U,d]=a,n=w.length,p=w.at(-1);
 if(p!=="O"){counts[n][0]++;if(D[0]*U[1]===D[1]*U[0]){
 counts[n][1]++;if(!w.startsWith("Z")&&(w.match(/J/g)||[]).length===1)single.push(w);}}
 if(n===17)return;
 for(const c of "OZJ")if(!(p==="O"&&c==="J"||p==="J"&&c==="Z"))dfs(w+c,step(c,a));
}
dfs("",P);console.log(counts,single);
for(let r=1;r<=32;r++){
 let q=2n**BigInt(r);
 for(const [w,f,g,s,t] of [["OOZJO"+"Z".repeat(r)+"OZJJJOZ",71n,89n,21n*q+3n,-2n*q],["OZJJJOZ"+"O".repeat(r)+"ZJOZZ",19n*q+3n,21n*q+3n,89n,-18n]]){
  let [D,,U]=run(w);
  if(D[0]!==f*s||D[1]!==f*t||U[0]!==g*s||U[1]!==g*t)throw Error("affine");
 }
}
```

## Three historical lenses

* [S644 Vieta/perfect aliquot carrier](https://github.com/eliottcassidy2000/math/commit/8f7e73b7589c84362992545318c6defb6c48db57): factorization of the triangular number C(2p,2)=p(2p−1) leads to an exact 3p aliquot shadow when 2p−1 is prime. Here the physical factorization retains an independent output rather than just a numerical echo.
* [Klein S171 flip-parity trilogy](https://github.com/eliottcassidy2000/math/commit/6ebd5b39a3d360497c66c730004a72a0e2925a19): affine dependence on the boundary tile variables is exact but the nonaffine witness classification is separate. Here two evaluations certify an affine interior-run parameter, not every word.
* [Opus S225 decorrelation correction](https://github.com/eliottcassidy2000/math/commit/1b252fbe6091ba758ec8761e7ac7c73bcd66d471): low-order correlation does not sum the alternating full series; here an exact rank-one factor cannot be inferred from matching a few unmarked counts. Use the physical two-column state.

Next: classify pure J^k zeros (a linear recurrence in the second exterior power), or bound the number of essential separator roots with a fixed number of J's. No unrestricted Chan–Pak or prime-existence claim.
