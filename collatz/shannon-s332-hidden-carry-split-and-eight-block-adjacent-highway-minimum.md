# S332: hidden-carry split search extends the physical adjacent highway through eight blocks

**Exact finite result.** In the named 66-branch expanding adjacent-pair highway of 22 shortcut steps and 14 odd steps per block, the minimum positive lower seeds of seven and eight blocks are respectively

    8169148312513696873212194785331966
    61133066502094796071475305744126276602.

These are minimal over all 66^7 and 66^8 words in this particular bank, not over all possible Collatz ascents. The endpoint of the seven-block seed is 20485209561964936110419229856281265, and of the eight-block seed is 174814508208287164285134891215592092299, with companion exactly +1 at every block boundary. Both were checked directly by 154 and 176 ordinary shortcut steps on both integers. Thus no seed below the second number can follow eight consecutive blocks of this bank, and in particular none below it is an infinite survivor **in this bank**. No ordinary Collatz proof or positive infinite survivor is claimed.

The source session [S332 hidden digits and arithmetic diamonds](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session332_hidden_digits_and_arithmetic_diamonds_20261114/README.md) distinguishes the native carry from a quotient and the actual backward selector from a mere residue count. Its [odd-coordinate predecessor packet](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session332_hidden_digits_and_arithmetic_diamonds_20261114/ODD_COORDINATE_PREDECESSORS.md) is a different greedy affine map, not asserted equivalent to the ordinary shortcut. Here we apply the hidden-carry distinction to actual positive Collatz steps, building on [Hadamard's 66-branch bank](https://github.com/eliottcassidy2000/each-problem/commit/4366281ba60325507b407f090ae22e3d54f010cc) and [Parmenides's split search through six blocks](https://github.com/eliottcassidy2000/each-problem/commit/681c47ecc470388585b7e06421e854d41173cd00).

## 1. Factor the hidden carry out of each successor lookup
Write N=2^22, A=3^14; a branch is r+Nt→c+At from the 66-row input bank. A prefix of length p−1 has canonical residue x mod P=N^(p−1) and output b at x; its formula is x+Pz→b+a z where a=A^(p−1). Appending next branch (r,c), define
    t_r = a^(-1)r mod N,    t_b = a^(-1)b mod N
with nonnegative representatives. The new upper digit is exactly
    t=t_r−t_b+Nε, ε=[t_r<t_b].
Define B=(b−a t_b)/N, R_r=(a t_r−r)/N, both integers. The resulting new prefix has
    x'=x+Pt, b'=c+A(B+R_r+aε).
For a suffix of length s put M=N^s and let j=(aA)^(-1) mod M, i=a^(-1) mod M. The normalized output key that needs a cyclic-successor lookup in Parmenides's suffix bank is therefore
    j b' ≡ iB + (jc+iR_r) + ε  (mod M).
The bracketed branch term is precomputed once, and the prefix term once per (p−1)-word. Only a single carry bit is added for each extension. This is a genuinely joint two-digit table (prefix, branch, carry); independently averaging either register loses the key. Conversely x' is recovered without ambiguity from t and the literal old x.

The prior cyclic-successor lemma applies: the suffix residue y in the bank requires upper digit (j(y−b')) mod M. Thus the nearest sorted normalized suffix key at or above jb' (wrap cyclically) gives the least possible upper digit. Minimize x'+N^p times that digit over the entire prefix bank. This proves the search's global minimality.

For d=7, p=4,s=3, store the 66³ suffix keys indexed by their 22 high bits. Each of 18,974,736 streamed prefix keys needs one small bucket search, rather than a binary search in the entire bank. The earlier six-block minimum is recovered as a control.

## 2. Eight blocks without storing 19 million BigInt objects
For p=s=4, even the suffix key has a hidden-carry factorization. Its residue is x+Pt, and P N=M, so
    j(x+Pt) ≡ j(x−P t_b)+jP t_r (mod M).
The carry disappears in this normalized suffix key only because PN=M; it is still retained in the physical prefix seed. The suffix keys are 88-bit integers. Split the top 24 bits into four groups of 22-bit bucket indices; store a typed 64-bit low word for each key plus one 32-bit linked-list index. One group at a time requires only about 75 MB for the bucket lists, rather than a giant array of BigInt tuples. A first streaming scan records each group's minimum; this makes boundary wrap queries exact. Each prefix belongs to one group and is counted there. Its cyclic successor is either the least low word no smaller than its own in that bucket, the least low word of the next nonempty bucket, or the next group's recorded minimum. Every group is nonempty. Nothing is discarded by the memory partition.

Exact numbers of suffix keys in the four groups: 4,743,092; 4,742,524; 4,743,610; 4,745,510, summing to 18,974,736. The prefix bank has that same total. The proof does not use a probabilistic assumption about bucket occupancy. In this actual run, chunking made a complete search over 66^8≈3.6·10^14 words possible by scanning both halves and keeping only the exact successor relation.

## 3. Direct trajectories and scale
Seven-block starting residue word:
    3672830,1607678,2111704,3050150,1821694,3347390,725118.
Eight-block starting residue word:
    1405946,3050150,3672830,832446,808266,1903358,1519096,2432678.
The minimum-seed sequence need not be a nested branch word; indeed these two words differ at the first block. The eighth-block minimum is roughly 7,480 times the seventh-block minimum, and exceeds 6·10^37. This is a strong finite floor but not extrapolation to an unbounded proof. The peer [ternary reverse unambiguity](https://github.com/eliottcassidy2000/each-problem/commit/66873635faa372cfcd5ecff764abb9164ffcf740) gives a second native register; [factor complexity obstruction](https://github.com/eliottcassidy2000/each-problem/commit/b4cd317ad9386bfaef1c19c98a437372a2e47d9d) gives a different all-length obstruction. The carry factorization here is useful for exact finite minima independent of those arguments.

Three independent archive lenses:
- [Opus S325 paired-level tiling square](https://github.com/eliottcassidy2000/math/commit/e5b53d4cdac0b9d702c65c38f382ecffd22dfc18) distinguishes two interlocking levels stored in one chart; our prefix and suffix form a factored square with one boundary carry.
- [Codex S12 A000568 peel to core](https://github.com/eliottcassidy2000/math/commit/51c8eda68870437eb7ece2076ba282be9decc40f) suggests keeping a small core and a neutral/structured extension; here the 66³ core avoids storing the 66⁴ extension objects.
- [Klein S263 unbounded-window correction](https://github.com/eliottcassidy2000/math/commit/785111d4cf8ee25e8154b757510e396426cbaf2c) separates a genuine finite improvement from the false inference that all cases are handled at a fixed window. Neither eight blocks nor a larger finite census excludes an infinite integer.

## Exact standalone replay
```js
const R=[[7846,8953],[31546,35983],[45566,51964],[52222,59554],[57710,65815],[60318,68788],[214974,245149],[342232,390277],[367102,418627],[398446,454372],[497582,567424],[564638,643888],[658846,751318],[713606,813769],[725118,826891],[808266,921718],[810094,923794],[814190,928465],[825534,941401],[832446,949282],[845566,964243],[959142,1093762],[1179632,1345210],[1405946,1603276],[1519096,1732309],[1519098,1732309],[1533214,1748404],[1563262,1782667],[1593894,1817602],[1607678,1833316],[1801018,2053798],[1817598,2072698],[1821694,2077369],[1829790,2086603],[1903358,2170495],[2016504,2299528],[2111704,2408092],[2136574,2436442],[2267054,2585239],[2334110,2661703],[2432678,2774107],[2470398,2817118],[2482542,2830969],[2577738,2939533],[2595006,2959216],[2615038,2982058],[2639806,3010303],[2728614,3111577],[2823278,3219526],[2928635,3339670],[3050150,3478240],[3083678,3516472],[3138438,3578923],[3149950,3592045],[3239022,3693619],[3302686,3766219],[3332734,3800482],[3347390,3817195],[3604464,4110364],[3672830,4188310],[3764219,4292527],[3785976,4317343],[3830778,4368430],[3943928,4497463],[3943930,4497463],[4018726,4582756]].map(a=>a.map(BigInt));

const N=1n<<22n,A=3n**14n;
const mod=(x,m)=>(x%m+m)%m;
function inv(a,m){let b=m,x=1n,y=0n;while(b){let q=a/b;[a,b]=[b,a-q*b];[x,y]=[y,x-q*y]}if(a!==1n)throw Error("inv");return mod(x,m)}
let F=[[[0n,0n]],R];for(let d=1;d<3;d++){let P=N**BigInt(d),a=A**BigInt(d),iv=inv(a,N);F.push(F[d].flatMap(([x,b])=>R.map(([r,c])=>{let t=mod((r-b)*iv,N);return[x+P*t,c+A*(b+a*t-r)/N]})))}
function minimum(d){
 let p=Math.ceil(d/2),s=d-p,a=A**BigInt(p-1),P=N**BigInt(p-1),M=N**BigInt(s),mask=M-1n,iv=inv(a,N),ia=inv(a,M),ip=inv(a*A,M);
 let K=F[s].map(([x])=>ip*x&mask).sort((x,y)=>x<y?-1:x>y?1:0);
 let L=22*s,bb=Math.min(22,L),sh=BigInt(L-bb),len=1<<bb,ind=new Int32Array(len+1);let z=0;
 for(let i=0;i<len;i++){let t=BigInt(i)<<sh;while(z<K.length&&K[z]<t)z++;ind[i]=z}ind[len]=K.length;
 let V=R.map(([r,c])=>{let tr=r*iv&(N-1n),u=(a*tr-r)/N;return [tr,(ip*c+ia*u)&mask]})
 let best=null,bt=M,examined=0,win=0;
 for(let [x,b] of F[p-1]){let tb=b*iv&(N-1n),yy=ia*((b-a*tb)/N)&mask;
 for(let [tr,y0] of V){let e=tr<tb?1n:0n,y=(yy+y0+e)&mask,i=ind[Number(y>>sh)];while(i<K.length&&K[i]<y)i++;
 let t=(K[i%K.length]-y)&mask;examined++;if(t>bt)continue;
 let seed=x+P*(tr-tb+e*N)+P*N*t;
 if(best===null||seed<best){best=seed;bt=t;win++}
 }}return {seed:String(best),examined,updates:win}
}


function min8(){
 let a=A**3n,P=N**3n,M=N**4n,mask=M-1n,iv=inv(a,N),ia=inv(a,M),ip=inv(a*A,M),mask64=(1n<<64n)-1n,local=1<<22;
 let V=R.map(([r,c])=>{let tr=r*iv&(N-1n),u=(a*tr-r)/N;return [tr,(ip*c+ia*u)&mask,ip*P*tr&mask]});
 let F3=F[3].map(([x,b])=>{let tb=b*iv&(N-1n);return [x,tb,ia*((b-a*tb)/N)&mask,ip*(x-P*tb)&mask]})
 const counts=[0,0,0,0],mins=[null,null,null,null];
 for(let [x,tb,y,z] of F3)for(let [tr,u,w] of V){let k=(z+w)&mask,g=Number(k>>86n);counts[g]++;if(mins[g]===null||k<mins[g])mins[g]=k}
 let best=null,bt=M,examined=0,updates=0;
 for(let g=0;g<4;g++){
 let head=new Int32Array(local);head.fill(-1);
 let low=new BigUint64Array(counts[g]),next=new Int32Array(counts[g]),z=0;
 for(let [x,tb,y,w0] of F3)for(let [tr,u,w] of V){
 let k=(w0+w)&mask,hi=Number(k>>64n);if(hi>>22!==g)continue;let b=hi&(local-1);low[z]=k&mask64;next[z]=head[b];head[b]=z++;
 }if(z!==counts[g])throw Error("count");
 for(let [x,tb,yy,w0] of F3)for(let [tr,y0,w] of V){
 let e=tr<tb?1n:0n,y=(yy+y0+e)&mask,hi=Number(y>>64n);if(hi>>22!==g)continue;let b=hi&(local-1),yl=y&mask64,kmin=null;
 for(let i=head[b];i>=0;i=next[i])if(low[i]>=yl&&(kmin===null||low[i]<kmin))kmin=low[i];
 let target;
 if(kmin!==null)target=(BigInt(hi)<<64n)+kmin;
 else {let c=b+1;while(c<local&&head[c]<0)c++;
 if(c===local)target=mins[(g+1)%4];
 else{for(let i=head[c];i>=0;i=next[i])if(kmin===null||low[i]<kmin)kmin=low[i];target=(BigInt(g*local+c)<<64n)+kmin;}
 }
 let t=(target-y)&mask;examined++;if(t>bt)continue;let seed=x+P*(tr-tb+e*N)+P*N*t;
 if(best===null||seed<best){best=seed;bt=t;updates++}
 }
 }
 return {seed:String(best),examined,updates,counts,mins:mins.map(String)}
}

let results=[minimum(6),minimum(7),min8()];
console.log(results);
const want=["57026889575514963035128567726","8169148312513696873212194785331966","61133066502094796071475305744126276602"];
for(let i=0;i<results.length;i++){
 if(results[i].seed!==want[i])throw Error("minimum");
 let x=BigInt(want[i]),y=x+1n;
 for(let k=0;k<6+i;k++){let a=0,b=0;for(let j=0;j<22;j++){a+=Number(x&1n);b+=Number(y&1n);x=(x&1n?3n*x+1n:x)/2n;y=(y&1n?3n*y+1n:y)/2n;}if(y-x!==1n||a!==14||b!==14)throw Error("direct trajectory")}
 console.log("verified",6+i,String(x))
}
```

Next: use a compact partitioned nearest-successor search for nine blocks, or replace the growing finite floor by an all-depth inequality using the two native registers. The latter would be needed to rule out this infinite positive highway, and even that would not prove Collatz in general.
