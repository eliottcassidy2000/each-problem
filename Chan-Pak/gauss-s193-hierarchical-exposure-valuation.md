# S193 extension: hierarchical automorphism exposure tariff and sharp ternary-tower one-birth frontier

**PROVED all-depth lower bound and packed-deletion equality; finite exact sharpness through depth five for one birth.** Source [S193](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/00-navigation/S193.md), triangle_rearming, block_divisibility, profile_substitution and prime_induction. Prior sharp leaf-module exposure count m−2k is retained; new bound preserves all ancestors instead of flattening the tree. The old 9-site clock content81, two-birth primitive completion and no general ternary return are inherited. No deterministic Collatz or full Chan–Pak solution.

## 1. Arbitrary group stabilizer version

Let an old named tournament T have a subgroup G of its automorphism group. Delete a fixed set D of old vertices; reverse f old arcs on surviving old vertices (let A be their endpoints); add k new names with arbitrary incidences. Result U may be strong or nonstrong. Write F_U(j) for ordered nonempty path-cover count, g(U)=gcd_j F_U(j) if nonempty.

For each cover, record the exact set E of surviving old vertices adjacent in its paths to any new vertex, and partition covers by E. Then |E|<=min(2k,|U|−j) (there are |U|−j edges in a j-path cover). In each class the pointwise stabilizer G_(D∪A∪E) acts freely on the ordered cover: it fixes all deleted names and changed-arc endpoints, so respects every surviving edited old arc; fixes every used old/new endpoint, and leaves new vertices alone. It preserves E. A nonidentity element cannot fix the ordered spanning cover since that would fix all surviving old names as well as every deleted name. Thus

    gcd_{E feasible, |E|<=min(2k,|U|−j)} |G_(D∪A∪E)| divides F_U(j).

Here E may be relaxed to all surviving sets of the stated size, weakening but preserving the theorem. A p-subgroup gives the minimum of stabilizer valuation over those masks. The intrinsic content additionally divides |U|! since F_U(|U|)=|U|!, giving a useful upper valuation. Do not multiply independent factorial and automorphism divisors without checking overlap.

## 2. Hierarchical p-ary tower: exact stabilizer budget

Let p be an odd prime and C_p the regular cyclic carousel on p names (orientation i→j when j−i mod p is in 1..(p−1)/2). Define T_0=K1 and T_t=C_p[T_(t−1),...,T_(t−1)]. Vertices are length-t p-ary addresses. Its rooted cyclic wreath subgroup G_t has order p^B_t, B_t=(p^t−1)/(p−1), one cyclic rotation per internal tree node. For a set of marked leaves M, write c_l(M) for the number of distinct prefixes of length l, 0<=l<t; if M nonempty c_0=1 else0. Then

    v_p(|(G_t)_M|) = B_t − sum_(l=0)^(t−1) c_l(M).

Proof by recursion. If no marks, the root rotation is free and all p independent children are free. If marks exist, fixing even one named leaf forces the root rotation identity; recurse separately in every child. This counts all and only free unmarked internal nodes (subtrees without a marked descendant), including the noncommuting wreath action correctly. In particular the optimal pointwise stabilizer for e marks has exponent

    B_t − sum_(l=0)^(t−1) min(p^l,e).

The bound is attained as a stabilizer count: distribute e leaves so at each depth all possible distinct cylinders are occupied, for example write integers 0..e−1 in base p and reverse their t digits for the addresses. At depth l these are exactly min(p^l,e) residues mod p^l. This also proves the required global compatibility of optimal local counts.

Combining §1, for d deletions, f old arc reversals, k births, put e=min(p^t,d+2f+min(2k,|U|−j)). Then

    v_p(F_U(j)) >= B_t − sum_l min(p^l,e).

For g(U), use e=min(p^t,d+2f+2k). For k=1 and no deletions/edits, p>=3 and t>=1, the minimum exponent is B_t−2t+1 (for t=1 0). At p=3,t=2,3,4,5 this gives 1,8,33,112, whereas the flattened triangle budget only gives 1,7,25,79. The extra exponents are precisely the untouched ancestor modules; no finite template or scalar H heuristic is involved. For target precision v_p<z, this gives explicit monotone lower bound on births/edits/deletions to cross the z-th layer. At z=1 the leaf threshold still controls.

## 3. Exact packed deletion at EVERY budget and prime

Delete the first d leaves in lexicographic address order, 0<=d<p^t. Then c_l(D)=ceil(d/p^(t−l)) (each depth-l cylinder has exactly p^(t−l) consecutive leaves, and deletion starts at its first boundary). Apply the fixed pointwise subgroup to remaining covers:

    v_p(g(T_t−D)) >= B_t−sum_(j=1)^t ceil(d/p^j)
                   = sum_(j=1)^t floor((p^t−d)/p^j)
                   = v_p((p^t−d)!).

The equality is Legendre's factorial identity. Since g divides the factorial, equality holds. This is an exact p-primary content law at every scale; other primes of the gcd are not classified. More generally the conclusion holds whenever the deleted leaves saturate the minimum number ceil(d/p^(t−l)) of occupied prefix cylinders at every depth. For one deletion every address works, losing exactly t units, not one. For a whole aligned depth-s subtree (p^s leaves deleted), loss (p^s−1)/(p−1)+(t−s), combining its local tree and ancestor path. In the 9-site triangle wreath a deletion in each of three bottom modules has pointwise bound0 but actual content exponent2 (27 masks); this is a precise reminder that other symmetries and arithmetic cancellations can strengthen the lower bound for dispersed deletions. Packed versus dispersed is the Ferrers/Zeckendorf address distinction as an actual arithmetic invariant.

## 4. One-vertex sharpness through t=5 without enumerating 243-vertex boards

Use p=3. For distinct old vertices i,j write c_ij=Q_ij+Q_ji, the S192 weighted-cut capacity of exposed consecutive pair in otherwise directed Hamilton words (the seam allowed either orientation). Partition each such word by its fixed ordered pair; pointwise stabilizer gives the same valuation bound as §2 with e=2. If i,j in different outer blocks, c is constant across all such pairs by independent child transitivity and cyclic root rotation, and same-root pair has stronger exponent >=b+1 for t>=2, b=B_t−2t+1. For singleton S={i}, S192 exact Delta cut law gives H(T_t+x_S)=H(T_t)+sum_{i→j}c_ij. Its cross-root terms count exactly 3^(t−1) equal terms, so H(singleton S) is divisible by 3^(b+1), using t>=2, all same-root capacities, and H(T_t) divisible by 3^B_t. For two vertices i,j in different roots, weighted-cut second difference is exactly −c_ij. Hence if v3(c_cross)=b, the actual two-out-neighbor birth S={i,j} has H valuation b, and complete profile content has precisely that 3-valuation by the universal lower bound.

Calculation of c_cross: let s=3^(t−1), f_k=F_(T_(t−1))(k). A quotient word is cyclic except for the one marked seam, either A→B (actual) or B→A (reversed). Adjacent quotient vertices differ; all other steps follow C3. Choose the word's first label, length and seam position; at the seam fix that oriented pair. If occurrences are u,v,w, the three block path-cover counts multiply; the particular A-run endpoint and B-run endpoint are fixed at i,j, dividing by s² by transitivity within each independently chosen factor. Thus

    c_cross = s^(-2) sum_(marked-seam words) f_u f_v f_w.

Repeated occurrences of the same valid A→B seam are counted separately, as required since the fixed pair occupies a unique position in an actual word. Reverse seam is unique by construction. Since f_k divisible by 3^B_(t−1), c_cross/3^b modulo3 is exactly the sum of products of normalized f_k/3^B_(t−1) mod3. This is a **physical pair capacity** rather than anonymous quotient counts.

To compute normalized f at the next level, let W(x,y,z) be the finite polynomial of all nonempty directed cyclic quotient words with each count <=s. Then the j-path ordered cover count is sum_[u,v,w>0] [x^u y^v z^w]W^j * f_u f_v f_w. This is the inherited substitution law. As B_t=3 B_(t−1)+1, normalized result is the same convolution sum with normalized inputs, divided by3; to obtain mod3^a use input mod3^(a+1) and the convolution mod3^(a+1). The division is legitimate by the group theorem. It is not obtained by pretending reduction commutes with dividing by3.

The exact T2 ordered path profile in S192 is [3159,42606,253206,874800,1934280,2812320,2630880,1451520,362880]. For t=2, direct c_cross=1164 has v3=1, leading unit1. For t=3, c_cross=57111558830288455644 has v3=8, leading unit1. Modular finite convolution below gives leading unit1 also at t=4 and t=5. Hence the independent two-root mask is sharp in valuation at ALL four tested depths: 1,8,33,112. No extrapolation to all t. The full 9-site birth H valuation histogram is {"1":378,"2":90,"3":42,"5":2}; e.g. mask9 H11463, 378 of 512 attain valuation1. The t=3,4,5 statements are exact compressed evaluations of actual tournament capacities, not sampled orientations or full vertex subset enumeration.

## 5. Archive links and tests

- S115 odd Singer normalizer stabilizer mass: named stabilizer matters, not only absolute group order.
- S170 guard Smith filtration: a surviving ancestor contributes an independent valuation step.
- S184 strict divisor antichain: nested prefix cylinders give a different exact profile order, and factorial top coefficient supplies a sharp complement.
- Kaczynski S278 named endpoint divisibility gas (d1b6d84e1db90d93afe1d4fbe045a0a73cd9f14c): fixing exposed leaf addresses rather than summing anonymous collision sectors gives precisely the wreath stabilizer here.
- This combines with S192 affine-rank substitution closure; T_t at p3 remains affine rank4, but rank closure does not remove the new arithmetic repair tariff.

Checks: 1023 literal T2 deletion and birth controls, 1811 arithmetic packed-prefix controls at p3,5,7,11 to depth6; all packed cases satisfy factorial equality. Modular normalized profile through t4 and seam unit through t5. Source finite list plus coefficients (`f3` mod9, `f4` mod3):
```json
{"f2":[12,13,21,0,12,25,26,19,25],"f3":[8,6,7,1,6,5,5,8,8,0,5,0,3,6,8,4,2,8,0,2,0,3,3,8,1,8,2],"f4":[1,1,1,1,2,2,1,1,1,0,1,2,0,2,1,1,0,2,0,1,2,0,2,1,1,0,2,1,1,0,2,2,0,1,1,1,1,1,2,2,0,2,0,0,1,1,1,2,2,0,2,0,0,1,1,0,2,2,0,1,1,1,1,0,1,0,0,0,1,2,1,1,0,1,0,0,0,1,2,1,1],"c4":1,"c5":1,"c3":1}
```

Standalone JS first replay:
```js
function tower(p,t){let n=p**t,rows=Array(n).fill(0);for(let i=0;i<n;i++)for(let j=i+1;j<n;j++){let a=i,b=j,scale=p**(t-1);while(Math.floor(a/scale)===Math.floor(b/scale)){a%=scale;b%=scale;scale/=p}let delta=(Math.floor(b/scale)-Math.floor(a/scale)+p)%p;let yes=delta<=((p-1)/2);if(yes)rows[i]|=1<<j;else rows[j]|=1<<i}return rows}
function add(R,mask){let n=R.length;return R.map((x,i)=>x|((mask>>i&1)?0:1<<n)).concat([mask])}
function profiles(R){let n=R.length,N=1<<n,L=Array.from({length:N},()=>Array(n).fill(0n)),H=Array(N).fill(0n);H[0]=1n;for(let i=0;i<n;i++)L[1<<i][i]=1n;for(let s=1;s<N;s++){for(let i=0;i<n;i++)if(L[s][i]){H[s]+=L[s][i];for(let j=0;j<n;j++)if(!(s>>j&1)&&(R[i]>>j&1))L[s|1<<j][j]+=L[s][i]}}
return H}
function vals(H,S){let n=S.toString(2).split("1").length-1,dp=Array(n+1).fill(null).map(()=>Array(H.length).fill(0n));dp[0][0]=1n;for(let s=1;s<H.length;s++)if((s&S)===s){let low=s&-s;for(let a=s;a;a=(a-1)&s)if(a&low)for(let j=1;j<=n;j++)dp[j][s]+=H[a]*dp[j-1][s^a]}
let f=1n;return dp.slice(1).map((r,i)=>{f*=BigInt(i+1);return f*r[S]})}
function vp(n,p){if(n===0n)return 999;let v=0;while(n%BigInt(p)===0n){n/=BigInt(p);v++}return v}
function facvp(n,p){let s=0;while(n){n=Math.floor(n/p);s+=n}return s}
function touched(p,t,D){let cnt=0;for(let l=0;l<t;l++)cnt+=new Set(D.map(x=>Math.floor(x/p**(t-l)))).size;return cnt}
let R=tower(3,2),H=profiles(R),hist={},ex=[],checks=0;for(let D=0;D<512;D++){if(D===511)continue;let ds=Array.from({length:9},(_,i)=>i).filter(i=>D>>i&1),s=511^D;let v=Math.min(...vals(H,s).map(x=>vp(x,3))),lb=4-touched(3,2,ds),upper=facvp(9-ds.length,3);if(v<lb||v>upper)throw Error("bound");if(D===(1<<ds.length)-1&&v!==upper)throw Error("packed");let key=ds.length+":"+lb+":"+v;hist[key]=(hist[key]||0)+1;checks++}
let oneBirth={};for(let x=0;x<512;x++){let hh=profiles(add(R,x)),h=hh[1023],v=vp(h,3);oneBirth[v]=(oneBirth[v]||0)+1;if(v===1&&ex.length<5)ex.push([x,String(h)]);checks++}
let strip=0;for(let p of [3,5,7,11])for(let t=1;t<=6;t++){let total=(p**t-1)/(p-1);for(let d=0;d<=p**t;d+=Math.max(1,Math.floor(p**t/97))){let h=0;for(let j=1;j<=t;j++)h+=Math.min(d,p**(t-j));let prefix=0;for(let j=1;j<=t;j++)prefix+=Math.ceil(d/p**j);if(total-prefix!==facvp(p**t-d,p))throw Error("packed arithmetic");if(h>total||prefix>h)throw Error("budget");strip++}}return {checks,strip,hist,oneBirth,ex,R}
```
Modular substitution/seam replay:
```js
function lift(f,mod){let s=f.length,n=3*s,b=s+1,N=b*b*b, terms=new Map;for(let len=1;len<=n;len++)for(let st=0;st<3;st++){let c=[0,0,0];for(let i=0;i<len;i++)c[(st+i)%3]++;if(c.some(x=>x>s))continue;let idx=c[0]*b*b+c[1]*b+c[2];terms.set(idx,(terms.get(idx)||0)+1)}let T=[...terms].map(([idx,m])=>[Math.floor(idx/(b*b)),Math.floor(idx/b)%b,idx%b,m]);let prev=new Int32Array(N),out=[];prev[0]=1;for(let j=1;j<=n;j++){let next=new Int32Array(N);for(let i=0;i<N;i++){let v=prev[i];if(!v)continue;let x=Math.floor(i/(b*b)),y=Math.floor(i/b)%b,z=i%b;for(let [a,c,d,m] of T)if(x+a<=s&&y+c<=s&&z+d<=s){let pos=i+a*b*b+c*b+d;next[pos]=(next[pos]+v*m)%mod}}let sum=0;for(let a=1;a<=s;a++)for(let c=1;c<=s;c++)for(let d=1;d<=s;d++){let v=next[a*b*b+c*b+d];if(v)sum=(sum+v*f[a-1]*f[c-1]*f[d-1])%mod}if(sum%3)throw Error("not divisible");out.push(sum/3);prev=next}return out}
function seam(f){let s=f.length,z=0;for(let k=2;k<=3*s;k++)for(let first=0;first<3;first++)for(let type=0;type<2;type++)for(let seam=0;seam<k-1;seam++){let counts=[0,0,0],x=first,ok=true;counts[x]++;for(let a=0;a<k-1;a++){if(a===seam){if(type===0&&x!==0||type===1&&x!==1){ok=false;break}x=type===0?1:0}else x=(x+1)%3;counts[x]++}if(ok&&counts.every(x=>x>0&&x<=s))z=(z+counts.reduce((v,x)=>v*f[x-1],1))%3}return z}
const f2=[3159n,42606n,253206n,874800n,1934280n,2812320n,2630880n,1451520n,362880n].map(x=>Number(x/81n%27n));let f3=lift(f2,27),f4=lift(f3,9);return {f2,f3,f4,c4:seam(f3),c5:seam(f4),c3:seam(f2)}
```

Next target: prove or refute sustained leading unit1 of the normalized marked seam, via the explicit mod-3 transfer and higher precision carry, then seek sharp primitive repair in the strong tower at arbitrary depth. This does not claim the target H=3H(T)+2 or +4 can be achieved by these births.
