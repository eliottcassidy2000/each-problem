# The 282-gap return guard from fourteen local source exclusions

This sparsifies the mod-64 source chart for the [actual 282-gap handoff](https://github.com/eliottcassidy2000/math/blob/8a65541154fee05f1513e45b0fab8deecec05b8a/research/nemenyi_gilbreath_282_gap_expires_depth_235_and_exact_endpoint_cut.md). It gives the same 72 lifts as [Riemann's global-mod-3 plus two-local-mod-5 certificate](https://github.com/eliottcassidy2000/math/blob/89a04a1e708e9fbc7facbc1cf5456beb729646fc/research/gilbreath_282_guard_mod64_two_wheel_exclusions.md), but uses just **twelve local mod-three exclusions** rather than the global condition. Two mod-five checks are optimal as a local addition when the full mod-three condition is given.

Index primes at offsets relative to 436,273,291, just after the marked gap. Keep all 269 ordered labels' residues modulo 64 for offsets −22…246. The only exact labels used are:

| offset | exact prime |
|---:|---:|
| −22 | 436,272,569 |
| −1 | 436,273,009 |
| 0 | 436,273,291 |
| 246 | 436,278,313 |

Use mod-five exclusions at **+23 and +27**, and mod-three exclusions only at

    +22, +23, +25, +30, +38, +40, +55, +56, +202, +205, +229, +231.

All 72 surviving increasing integer lifts have the same entire row by depth **41**, so no folded heights must be supplied. At depth 235, offsets +220,+224 have heights 6 and 4, the two marks in [Riemann's 30-cell guard](https://github.com/eliottcassidy2000/math/blob/21b2dafc8fe6e33ab618a61ee18dfd10a0b3b284/research/gilbreath_282_gap_exact_local_guard_and_two_marks.md). The verified row occupies +213…+246; its six entries above four occur at +220,+222,+226,+228,+232,+234. The depth-244 row has just one hot cell, at +240. The depth-245 row is cold. These are local data deriving an actual guard, not assumptions on distant primes or a bound at the leading wall.

## Proof and scope of the optimizations

On a segment of the raw row between fixed anchors, replace every consecutive residue difference by its least positive representative modulo 64, and sum from the fixed left endpoint to get R_i. A feasible increasing assignment is precisely R_i+64k_i with k_i nondecreasing, k_0=0, and k_end fixed by the observed span. Exclusions simply delete grid points. The left segment has terminal quotient 0, so is automatically fixed. The right one has terminal quotient 7. One cumulative prefix sum per column counts the paths, and a suffix reachability table enumerates the surviving small fiber without exploring dead assignments.

- The right segment with the two mod-five checks but **no** mod-three exclusions has 10,195,128,157,950 paths. With all mod-three exclusions it has 72. Exactly the same total 72 holds for the twelve named exclusions, so the two nested fibers are identical. For each listed mod-three slot i, releasing only i while keeping all other mod-three tests and both mod-five tests admits another lift. Any collection recovering the **72 raw lifts** must therefore include all twelve; this is not a lower bound of twelve for the folded-output task. In fact some omitted tests produce extra lifts which still recover the marked outputs.
- With all mod-three exclusions but neither mod-five check there are 360 lifts. Shift just +23,+24 by +64, or independently just +25,+26,+27 by +64. Both are valid increasing lifts with the required residues and mod-three exclusions. Both give (2,0) rather than (6,4) at the two named height marks. The supports are disjoint, so **no single test of one raw coordinate**, even an exact value, can exclude both. Mod five excludes the first via 436,273,745 at +23 and the second via 436,273,925 at +27. The separation is a statement about possible integer lifts, not another prime run.
- Comparing the 72 full rows gives the first-coalescence histogram `0:1, 18:1, 20:10, 21:4, 27:8, 30:6, 35:6, 41:36`. From depth 41 on, exact repeated folds propagate equality of the whole available strip.

## Replay

```js
const P0=436273291,P=[];
for(let x=P0-10000;x<=P0+14000;x+=2){
  let d=3;while(d*d<=x&&x%d)d+=2;if(d*d>x)P.push(x);
}
const I=P.indexOf(P0),A=P.slice(I-22,I+247),J=22;
if([A[0],A[J-1],A[J],A.at(-1)].join()!=="436272569,436273009,436273291,436278313")throw Error("anchors");
const chosen=[22,23,25,30,38,40,55,56,202,205,229,231],three=new Set(Array.from({length:245},(_,i)=>i+1));
function fiber(T,permit,enumerate=false){
 const n=T.length-1,R=[T[0]];
 for(let i=1;i<=n;i++)R.push(R[i-1]+1+(T[i]-T[i-1]-1)%64);
 const K=(T[n]-R[n])/64,S=Array(n+1);
 let f=[1n,...Array(K).fill(0n)];
 for(let i=1;i<=n;i++){
   let total=0n;f=f.map((v,k)=>{total+=v;return permit(i,R[i]+64*k)?total:0n;});
 }
 if(!enumerate)return f[K];
 S[n]=Array(K+1).fill(false);S[n][K]=true;
 for(let i=n-1;i>=0;i--){let yes=false;S[i]=Array(K+1);
   for(let k=K;k>=0;k--){yes||=S[i+1][k];S[i][k]=yes&&permit(i,R[i]+64*k);}
 }
 const out=[];
 function go(i,k,T){if(i>n){out.push(T.slice());return;}
   for(let l=k;l<=K;l++)if(S[i][l]){T.push(R[i]+64*l);go(i+1,l,T);T.pop();}
 }go(1,0,[R[0]]);
 if(BigInt(out.length)!==f[K])throw Error("enumeration");return out;
}
const permitted=(Q,W)=>(i,x)=>(!Q.has(i)||x%3!==0)&&(!W.has(i)||x%5!==0);
const W=new Set([23,27]),sparse=new Set(chosen),right=A.slice(J);
if(fiber(A.slice(0,J),()=>true)!==1n ||
   fiber(right,permitted(new Set,W))!==10195128157950n ||
   fiber(right,permitted(three,new Set))!==360n ||
   fiber(right,permitted(three,W))!==72n ||
   fiber(right,permitted(sparse,W))!==72n)throw Error("fiber sizes");
for(const i of chosen){const H=new Set(three);H.delete(i);if(fiber(right,permitted(H,W))<=72n)throw Error("redundant slot");}
const step=a=>a.slice(1).map((x,i)=>Math.abs(x-a[i])),rows=[A];
for(let t=1;t<=245;t++)rows.push(step(rows.at(-1)));
const at=(d,j)=>rows[d][J+j-d];
if([at(235,220),at(235,224),at(235,234),at(244,240),at(245,244)].join()!=="6,4,14,6,2")throw Error("marks");
const hist={};
for(const rightLift of fiber(right,permitted(sparse,W),true)){
 let B=A.slice(0,J).concat(rightLift),t=0;
 while(B.some((x,i)=>x!==rows[t][i])){B=step(B);t++;if(t>41)throw Error("reset");}
 hist[t]=(hist[t]??0)+1;
}
if(JSON.stringify(hist)!=='{"0":1,"18":1,"20":10,"21":4,"27":8,"30":6,"35":6,"41":36}')throw Error("census");
for(const S of [[23,24],[25,26,27]]){
 let B=A.map((x,i)=>x+(S.includes(i-J)?64:0));
 if(B.some((x,i)=>! (x%3) || i&&x<=B[i-1]))throw Error("bad witness");
 for(let t=0;t<235;t++)B=step(B);
 if([220,224].map(j=>B[J+j-235]).join()!=="2,0")throw Error("witness check");
}
console.log(hist);
```

Archive parallels: [Zeckendorf seed carries](https://github.com/eliottcassidy2000/math/commit/86edc3eacaf1e0570570c5bb07a21f5bfc3d0251) motivate keeping the bounded carry index rather than the entire prior word. [Golden septics and octahedral slots](https://github.com/eliottcassidy2000/math/commit/aa07b2f49e4cd2e19dd4165bb90695d58704eef2) distinguish a marked slot from the symmetry class that contains it. [Kakeya coverings of a modular band](https://github.com/eliottcassidy2000/math/commit/4309ee692ce8d196f8974f6c2c05a82f039ab464) likewise make union coverage a different objective from whether any one comparison can eliminate a hostile case.
