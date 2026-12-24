# The six-vertex difference gaps are support gaps, not count gaps

The [S69 frozen pointer](https://github.com/eliottcassidy2000/math/commit/f885be23e3208889225750f5d63a07d563517f76) repeats S68's supplement, including the question why 28 and 30 are missing between neighboring Hamilton counts. This note supplies an exact independent audit. By permutation symmetry it is enough to reverse the pair (0,1) and enumerate the other fourteen independent orientation bits. The difference histogram is:

    |ΔH|   0    2    4    6    8   10  12  14  16  18  20  22  24  26  32
    pairs 2368 2400 2544 2080 2016 1536 832 864 528 608 144  96 224  96  48

There are 16,384 pairs. The max 32 occurs at masks 2078/2079, H=37 and 5; the low-H endpoint is v→R→u and R has two cyclic triangles (S68 formula). Difference 10 first occurs at masks 18/19, H=15 and 5. Masks are lexicographically ordered pairs (i,j), set bit i→j; toggle the low bit to compare. Replay:
```js
const n=6, pairs=[];
for(let i=0;i<n;i++)for(let j=i+1;j<n;j++)pairs.push([i,j]);
function hp(mask){
const A=new Uint8Array(6),D=new Uint16Array(64*6);
pairs.forEach(([i,j],b)=>{if(mask>>b&1)A[i]|=1<<j;else A[j]|=1<<i;});
for(let i=0;i<6;i++)D[(1<<i)*6+i]=1;
for(let m=1;m<63;m++)for(let i=0;i<6;i++)if(D[m*6+i])
for(let b=A[i]&~m;b;b&=b-1)D[(m|(b&-b))*6+31-Math.clz32(b&-b)]+=D[m*6+i];
return D.slice(378).reduce((a,b)=>a+b,0);
}
const hist={};
for(let m=0;m<32768;m+=2){let d=Math.abs(hp(m)-hp(m+1));hist[d]=(hist[d]??0)+1;}
console.log(hist);
```

For higher order a nonenumerative bound is available from a signed two-shore convolution. Let I_u,O_u be the residual in- and out-neighborhoods of u, and similarly v. For each S⊆R, take the endpoint-restricted Hamilton counts a_w(S) ending in I_w and b_w(R∖S) starting in O_w (empty value one). Then Δ=Σ_S[a_u(S)b_v(R∖S)−a_v(S)b_u(R∖S)]. The “28/30” problem is about this signed determinant sum, not about possible H values in isolation. This formulation retains the two named ports missing from a naive scalar-range argument; see Riemann S203 for a distinct port-restricted two-shore problem. Roots: S58 packing polynomial, S60 marked complement, S68 maximal flip.
