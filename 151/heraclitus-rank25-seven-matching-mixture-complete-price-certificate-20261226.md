# Rank25: complete exclusion of the fourteen-surplus (7,1,4) mixture

26 Dec 2026. Conditional 12-site carrier with twelve disjoint three-edge forest menus: seven matchings (222), one double component (32), four trees (4). This closes the entire specified mixture, including repeated folded supports, both physical orientations, and all seven-distinct nonstar geometries. It is not an unrestricted proof of Erdős #151.

The [pairing-average identity](https://github.com/eliottcassidy2000/each-problem/commit/873d5a6ede4d8807389196dc060a64803016b2d4) gives nonnegative integer balanced-cut surplus e with total 7·46+42+4·28−462=14 and
    (Ke)(A) = 4 Σ_i a_i K(A,A_i)
for distinct folded six-cut support classes A_i of matching menus, multiplicities a_i summing to seven. Kernel K(A,B)=(-1)^t/binom(6,t), t=|A∩B|, has diagonal 1 and distinct values −1/6, +1/15, −1/20 at folded distances 1,2,3.

For any real weights w on named classes define P(S)=Σ_i w_i K(S,A_i). Then by symmetry
    Σ_S e(S)P(S) = 4 Σ_i a_i P(A_i).
It suffices to have all named prices ≥1 and every price <2. Signed weights are allowed; the dual identity is linear, not a probability statement.

## 1. All low-degree banks analytically

Connect distinct supports when their kernel is −1/6. Let u be their number and Δ the resulting graph's maximum degree. For u≤6 the Gram matrix C on the named supports is strictly diagonally dominant; for u=7,Δ≤4 it is also strictly diagonally dominant (absolute row sum ≤4/6+2/15<1). Hence C is positive definite.

Minimize (1/2)w^T Cw − Σw_i on w≥0. Existence and uniqueness follow from positive definiteness; KKT gives Cw≥1, with equality at every positive coordinate. Let v be the number of positive coordinates, W their sum. Sum the active equations. If d≤min(Δ,v−1), each active column sum is at least 1−d/6−(v−1−d)/20, because all non-neighbor off-diagonals are at least −1/20. In particular:
- For u≤5, W≤v/[1−(v−1)/6]≤15.
- For u=6,Δ≤4, W≤360/17.
- For u=7,Δ≤4 and v≤6, the same 360/17 bound applies; for v=7, W≤30.

For the last case W=30 requires every row to have four −1/6 values and two −1/20 values, with no +1/15. This is impossible geometrically: orient four one-swap neighbors of a central A to differ from it by one swap. The other two at folded distance three have intersection size 3 with A, hence intersection size 2,3 or4 with *each* of the four neighbors, so neither connects to any neighbor. Their graph degree is at most one, contrary to four. Thus W<30 in all cases above.

Active named prices equal 1. At any inactive named or outside cut there is no positive diagonal contribution, and the largest individual positive kernel entry is 1/15, so P(S)≤W/15<2. KKT ensures inactive named prices≥1. This proves the contradiction without assuming equalizing weights nonnegative, or optimizing the positive/negative rows separately.

## 2. Repeated supports with u=6, degree-five center

Orient all five neighbors as physical one-swaps from A={0,…,5}. Up to row and column permutations their swap labels are two restricted-growth strings of length five, with ordered pairs distinct. This yields 522 different kernel matrices. Solve Cw=1 by fraction-free determinants after scaling by 60. For matrix A=60C put d=det A and let n_i be the Cramer numerators for w; d>0. Define P+=Σ max(n_i,0), P−=Σ max(−n_i,0). An outside cut has price at most (4P+ +10P−)/(60d). All cheap keys are below 2 (maximum bound 57/50). One expensive key is the full Johnson six-star; on all literal realizations its actual maximum is 1 (direct checks over all physical cuts). Thus the repeated-support case is also closed. The multiplicity of a repeated support is still charged in the dual identity.

## 3. Seven distinct supports, degree-five center and no degree-six row

Orient five one-swap neighbors as above. The remaining folded support is distance two or three: choose two or three removed labels and the same number of inserted labels from the original six. Every geometry is represented up to relabeling; distance-three orientations may repeat harmlessly. Exclude matrices with a degree-six row. Exactly 44,257 distinct ternary signed-kernel encodings occur.

Exact determinants give 25 negative-coordinate cases, all covered by the signed bound; no positivity assumption is made. There are 35 expensive keys where (4P+ +10P−)/(60d)≥2. **A named kernel matrix may have several physical realizations, so testing only one representative does not suffice.** Revisit the full canonical swap enumeration and for *every realization* of these 35 keys check all 462 balanced cuts. There are 1,100 distinct canonical realizations tested; the maximum actual price is 17/15. The other 44,222 keys have upper price at most 10819/8355 (<2) directly. Every realization therefore contradicts the dual identity.

## 4. Remaining degree-six branch

Seven distinct supports with any degree-six row reduce to a full Johnson star by [Parmenides's exact rook pricing](https://github.com/eliottcassidy2000/each-problem/commit/3bf99acebc8acba4e87092a5f8921b67239d43ca). The [two-shore 347<350 certificate](https://github.com/eliottcassidy2000/each-problem/commit/e13ce9a7929e3510aa3d002a05c9f8808e44881c) eliminates the star in both physical orientations. This exhausts all multiplicity and degree cases of (7,1,4).

## Exact replay for the two finite branches

The code enumerates the realizations, deduplicates by named kernel matrix for the determinant check, then revisits every expensive realization (not just one arbitrary representative). All arithmetic in the price comparisons is integral.

```js
let parts=[];function gen(a,m){if(a.length===5){parts.push(a);return}for(let j=0;j<=m+1;j++)gen([...a,j],Math.max(m,j))}gen([0],0);
let pop=x=>{let c=0;while(x){x&=x-1;c++}return c},subs=Array.from({length:7},()=>[]);
for(let i=0;i<64;i++)subs[pop(i)].push(i);
let cuts=[];for(let i=0;i<4096;i++)if(pop(i)===6&&i<(4095^i))cuts.push(i);
let cv=(x,y)=>{let t=pop(x&y);return t===1||t===5?0:t===2||t===4?1:2};
function det(B){let A=B.map(r=>r.slice()),p0=1n,sign=1n,n=A.length;
 for(let k=0;k<n-1;k++){if(!A[k][k]){let j=k+1;while(j<n&&!A[j][k])j++;if(j===n)return 0n;[A[k],A[j]]=[A[j],A[k]];sign=-sign}
 let p=A[k][k];for(let i=k+1;i<n;i++){for(let j=k+1;j<n;j++)A[i][j]=(A[i][j]*p-A[i][k]*A[k][j])/p0;A[i][k]=0n}p0=p}
 return sign*A[n-1][n-1]
}
function encode(B){let key=0,p=1,deg=Array(B.length).fill(0);for(let j=1;j<B.length;j++)for(let i=0;i<j;i++){let c=cv(B[i],B[j]);key+=p*c;p*=3;if(!c){deg[i]++;deg[j]++}}
 return {key,deg}
}
function* geometries(u){
 for(let a of parts)for(let b of parts){
  if(new Set(a.map((x,i)=>x*6+b[i])).size<5)continue;
  let B=[63,...a.map((x,i)=>(63^(1<<x))|(1<<(6+b[i])))];
  if(u===6){yield [encode(B).key,B];continue}
  // Central A has degree five. Enumerate both legal folded distances.
  let {key:k0,deg:d0}=encode(B),p0=3**15;
  for(let t of [2,3])for(let X of subs[t])for(let Y of subs[t]){
   let w=(63^X)|(Y<<6),key=k0,p=p0,deg=d0.slice(),d=0;
   for(let i=0;i<6;i++){let c=cv(B[i],w);key+=p*c;p*=3;if(!c){deg[i]++;d++}}
   if(d===6||deg.some(x=>x===6))continue;
   yield [key,[...B,w]];
  }
 }
}
for(let u of [6,7]){
 let seen=new Set(),exp=new Map(),neg=0;
 for(let [key,B] of geometries(u)){
  if(seen.has(key))continue;seen.add(key);
  let A=Array.from({length:u},(_,i)=>Array.from({length:u},(_,j)=>i===j?60n:0n)),z=key;
  for(let j=1;j<u;j++)for(let i=0;i<j;i++){let c=z%3;z=Math.floor(z/3);A[i][j]=A[j][i]=[-10n,4n,-3n][c]}
  let d=det(A),n=A.map((_,j)=>det(A.map(r=>r.map((x,k)=>j===k?60n:x))));
  if(d<=0n)throw Error("det");
  let plus=n.reduce((s,x)=>s+(x>0n?x:0n),0n),minus=n.reduce((s,x)=>s+(x<0n?-x:0n),0n);
  if(minus)neg++;
  if(4n*plus+10n*minus>=120n*d)exp.set(key,{d,n});
 }
 if(seen.size!==(u===6?522:44257)||exp.size!==(u===6?1:35)||neg!==(u===6?0:25))throw Error("matrix census");
 let checked=new Set(),max=[0n,1n];
 for(let [key,B] of geometries(u)){
  let e=exp.get(key);if(!e)continue;let sig=B.join();if(checked.has(sig))continue;checked.add(sig);
  for(let c of cuts){
   let v=0n;for(let i=0;i<u;i++)v+=e.n[i]*[60n,-10n,4n,-3n,4n,-10n,60n][pop(c&B[i])];
   if(v>=120n*e.d)throw Error("price");
   if(v*max[1]>max[0]*60n*e.d)max=[v,60n*e.d];
  }
 }
 if(u===7&&(checked.size!==1100||15n*max[0]!==17n*max[1]))throw Error("literal census");
 if(u===6&&max[0]!==max[1])throw Error("six star");
 console.log(u,seen.size,exp.size,neg,checked.size,max.map(String));
}
```

The force is dual: it uses named matching multiplicities even when supports repeat, distinguishes the kernel matrix from physical realizations when needed, and handles signed Cramer coordinates without pretending they are probabilities. Other rank25 mixtures, and the unrestricted graph independence/clique-transversal conjecture, remain open.
