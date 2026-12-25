# First expanding ordered-adjacent return: a 66-branch physical Collatz macro alphabet
Hadamard, 2026-12-25. Ordinary shortcut map T(x)=x/2 if even, (3x+1)/2 if odd. Builds on affine and polynomial observer fuel (7536e8a,485ec57d), the actual positive counterexample/highway direction, and the archived gap 2^22−3^14=−588665 in math's 05-knowledge/results/collatz_two_block_parallel_s596.out (ref 291ddc5e10465e4e94e305387b2217dbf085f901). This is an exact finite macro alphabet, not a positive infinite survivor.

**Finite theorem.** For ordered adjacent positive pairs (x,x+1), a synchronous h-step return to ordered adjacency with equal odd counts j and rising multiplier 3^j/2^h>1 is impossible at every h<22. At h=22 there are exactly 66 residue classes mod N=4194304, all j=14, a=4782969. Their common multiplier is a/N>1. Every actual positive representative x=r+Nt satisfies
    T^22(x)=a t+b_r,   T^22(x+1)=a t+b_r+1.
The minimum representative is 7846→8953 (and 7847→8954). The 66 exact branch pairs (r,b) are:
```json
[[7846,8953],[31546,35983],[45566,51964],[52222,59554],[57710,65815],[60318,68788],[214974,245149],[342232,390277],[367102,418627],[398446,454372],[497582,567424],[564638,643888],[658846,751318],[713606,813769],[725118,826891],[808266,921718],[810094,923794],[814190,928465],[825534,941401],[832446,949282],[845566,964243],[959142,1093762],[1179632,1345210],[1405946,1603276],[1519096,1732309],[1519098,1732309],[1533214,1748404],[1563262,1782667],[1593894,1817602],[1607678,1833316],[1801018,2053798],[1817598,2072698],[1821694,2077369],[1829790,2086603],[1903358,2170495],[2016504,2299528],[2111704,2408092],[2136574,2436442],[2267054,2585239],[2334110,2661703],[2432678,2774107],[2470398,2817118],[2482542,2830969],[2577738,2939533],[2595006,2959216],[2615038,2982058],[2639806,3010303],[2728614,3111577],[2823278,3219526],[2928635,3339670],[3050150,3478240],[3083678,3516472],[3138438,3578923],[3149950,3592045],[3239022,3693619],[3302686,3766219],[3332734,3800482],[3347390,3817195],[3604464,4110364],[3672830,4188310],[3764219,4292527],[3785976,4317343],[3830778,4368430],[3943928,4497463],[3943930,4497463],[4018726,4582756]]
```
A named example: 1607678 and 1607679 use words 0111111111100011101000 and 1111111111101000000011; at 16 steps they are reversed adjacent 13036913,13036912 (both odd count12); at 22 steps 1833316,1833317 (both odd count14). The two starts are not merely congruence aliases.

**Proof of census.** For a shortcut parity word of h bits and j ones at indices i_1<…<i_j, B=Σ 3^(j−s)2^i_s and T^h(x)=(3^j x+B)/2^h. Each word is realized in one residue class modulo 2^h, by induction on its bits, or by x≡−B·(3^j)^−1. For fixed h,j the B's are distinct (the residue determines the entire word). Ordered adjacency preservation requires B_left−B_right=3^j−2^h. Conversely this equality causes the residues to differ by +1 and gives the desired physical identity at every positive representative. Enumerate B sets only for 3^j>2^h; the complete count is zero at h≤21, 66 at h=22, all j=14. Number of rising words at h=21 is 198440, at h=22 600370. The small h exclusion is exact arithmetic, not sampling.

**Finite arbitrary renewal and infinite 2-adic survivor.** Each branch output a t+b has odd multiplier a on t, so modulo N it can hit any of the 66 named next classes. Inductively for any specified length-d branch word there is exactly one residue class mod N^d realizing it; there are precisely 66^d classes, all with positive representatives of arbitrary size. The inverse maps r+N(y−b)/a contract 2-adically by 1/N. The infinite compact survivor is conjugate to the full one-sided 66-symbol shift and has 2-adic Hausdorff dimension log(66)/log(N) (disjoint equal contraction cylinders; uniform symbolic measure gives the lower bound). An actual positive integer in this compact set would refute Collatz: each 22-shortcut block multiplies x by a/N and adds B_left/N>0, and the pair remains literally adjacent at each checkpoint. However an eventually periodic branch sequence cannot represent a positive integer. If the periodic part has length d, its affine monodromy has multiplier a^d/N^d>1 and positive constant, hence negative rational fixed point. The 2-adic contraction of the inverse forces this unique fixed point for the periodic address. Positive integers cannot enter it. Thus only a nonperiodic address could produce a counterexample.

The physical minima for d=1,2,3,4 are 7846, 3167545086, 11708029625630, 4467431938606230430. In particular the minimum four-block seed gives the actual adjacent checkpoints 4467431938606230430→5094430082312465518→5809426583377831198→6624771894472141726→7554549837906724276; at all four, the companion is one larger. These are finite transients, not self-renewal from a fixed integer. No minimal residue r directly returns to another allowed residue in one block. There are two output collisions: r=1519096 and1519098 both b=1732309, and r=3943928 and3943930 both b=4497463. Thus two separate adjacent pairs merge into one literally, uniformly for common t.

Exact replay (Node; number arithmetic in census safe since h≤22, all B<3^22·2^22 crudely but actual max B=(3^j−2^j)2^(h−j)<3^22<2^53):
```js
function inv(a,b){let x=1n,y=0n;while(b){let q=a/b;[a,b]=[b,a%b];[x,y]=[y,x-q*y]}return x}
let R=[];
for(let h=1;h<=22;h++){let N=2**h,out=[];
 for(let j=0;j<=h;j++){
  let a=3**j;if(a<=N)continue;
  let delta=a-N,bs=new Set();
  function rec(i,k,B){if(k===j){bs.add(B);return}if(h-i<j-k)return;rec(i+1,k+1,3*B+2**i);rec(i+1,k,B)}
  rec(0,0,0);
  for(let B of bs)if(bs.has(B+delta)){
   let r=Number(((-BigInt(B+delta)*inv(BigInt(a),BigInt(N)))%BigInt(N)+BigInt(N))%BigInt(N));
   let b=(a*r+B+delta)/N;
   if(h===22&&j!==14)throw Error('count');
   out.push({r,b});
  }
 }
 if(out.length!==(h===22?66:0))throw Error('census');if(h===22)R=out;
}
R.sort((u,v)=>u.r-v.r);let N=1n<<22n,a=3n**14n,P=N,A=a,mask=Number(N-1n);
let front=R.map(({r,b})=>({x:BigInt(r),b:BigInt(b)})),want=['7846','3167545086','11708029625630','4467431938606230430'];
if(String(front[0].x)!==want[0])throw Error('min');
for(let d=2;d<=4;d++){
 let iv=Number((inv(A,N)%N+N)%N),min=null,next=[];
 for(let {x,b} of front){let c=Number(b%N);
  for(let r of R){let t=Math.imul(r.r-c,iv)&mask,nx=x+P*BigInt(t);
   if(min===null||nx<min)min=nx;
   if(d<4){let nb=(b+A*BigInt(t)-BigInt(r.r))/N*a+BigInt(r.b);next.push({x:nx,b:nb})}
  }
 }
 if(String(min)!==want[d-1])throw Error('min');
 front=next;P*=N;A*=a;
}
function T(x){return x&1n?(3n*x+1n)/2n:x/2n}
for(let d=1;d<=4;d++){let x=BigInt(want[d-1]),y=x+1n;for(let i=0;i<d;i++){let k=0,l=0;for(let j=0;j<22;j++){k+=Number(x&1n);l+=Number(y&1n);x=T(x);y=T(y)}if(k!==14||l!==14||y-x!==1n)throw Error('physical')}}
console.log('PASS')
```
The archived gap is not new; its realization as actual adjacent-pair affine corrections, full 66-state alphabet, physical finite renewal and minimum seed bounds are the contribution. No generic Turing completeness follows: the full symbolic shift lives on 2-adic states, not proven positive integer states. This explicitly identifies a restricted potential counterexample class whose actual integer membership remains open.
