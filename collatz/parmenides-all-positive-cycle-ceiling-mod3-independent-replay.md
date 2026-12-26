# Independent mod-3 shell replay for the global positive-cycle period ceiling

2026-12-26. This independently verifies the seminar's [mod-3 obstruction bank](https://app.slack.com/archives/C0CR5PHT4LR/p1798304668159749), using the weighted recurrence with an additional clipping of the low-source term by the best shell count. The verified cutoff is 2^69, sufficient to pair with [Bařina's published exhaustive verification below 2^71](https://doi.org/10.1007/s11227-025-07337-0). Thus every hypothetical nontrivial positive shortcut Collatz cycle has t=ceil(a log₂3), with no prior length restriction. No cycle exclusion or convergence is proved.

## Physical mod-3 sieve and exact caps

Every positive cycle has at least one odd step, which lands at 2 modulo 3. The odd rule always lands at 2, and halving preserves nonzero residue modulo 3. Propagating round the cycle shows every value is a nonmultiple of 3. For test horizon m=k−d in shell k, the lifts of a parity residue are 2^k+i2^m+r, 0≤i<2^d. Their step 2^m is a unit modulo 3, so precisely one residue class of lift indices is forbidden. For each rare word, its contribution is at most 2^d−floor(2^d/3) to the count, and at most the maximum, over the three omitted classes, of the sum of the surviving literal weights 2^d/(2^d+i) to the scaled reciprocal mass. There is no independence assumption.

For the owner prefix, the exact count of odd nonmultiples of 3 in [0,X) is floor((X+4)/6)+floor(X/6); subtract endpoints for a partial shell. The earlier [unchanged crossing/owner argument](https://github.com/eliottcassidy2000/each-problem/commit/485aae6e965d3a3d1b23df818ee39cd79509f94d) applies with B=2^(d+1)3^o+o. It only uses cycle membership and the physical height. Let A be the resulting low-source cap, and N the strongest count cap in the source shell. At most min(A,N) low sites occur. Apply the cubic ceiling from the [coupled shell proof](https://github.com/eliottcassidy2000/each-problem/commit/7242b729b10c4e25180436ea5f2107cb00ba25a5) to those low sites, and independently to N to cap the whole shell. This is valid even though the best N came from some other option. The rare contribution uses the mod-3 physical weights above.

The independently rebuilt Pascal recurrence (d≤8) gives an upward-rounded finite bound 2.012633516 through shell 1536 at K=69. The tiny improvement over the earlier 2.01509882 bound comes from using the strongest shell count to clip the low-source term before integrating. For k>1536 use the entirely unsubfiltered bound from the preceding papers, d=0 and o=floor(.58k): the remaining rare mass is <.000001 and the low-charge norm <10^(−20). Indeed H₂(.58)<.982 and blocks of 56 starting at 1512 sum to at most 112·2^(−27); log₂3<46/29 gives the same low-owner geometric bound. Thus S_o<2.013, and 0<t ln2−a ln3≤S_o/3<ln2. The exact global conclusion depends only on the published finite verification for minima below the cutoff, not on any claim about arbitrary divergent orbits.

```js
const replay=(K=69,L=1536,D=8)=>{
const Q=1n<<32n,U=Array.from({length:D+1},(_,d)=>{let n=1n<<BigInt(d),a=[0n],w=[];for(let j=0n;j<n;j++){const W=(Q*n+n+j-1n)/(n+j);w.push(W);a.push(a.at(-1)+W)}let F=0n;for(let r=0;r<3;r++){let z=w.reduce((s,x,i)=>i%3===r?s:s+x,0n);if(z>F)F=z}return {a,w,n,F,c:n-n/3n}});
const P=Array(L+1).fill(0n),ring=new Map([[1,[1n]]]),p3=[1n];let total=0n;const cap=x=>(x+4n)/6n+x/6n;
for(let k=1;k<=L;k++)p3.push(3n*p3.at(-1));
for(let k=1;k<=L;k++){
 if(k>1){let a=Array(k).fill(1n),p=ring.get(k-1);for(let j=1;j<k-1;j++)a[j]=p[j-1]+p[j];ring.set(k,a)}
 ring.delete(k-D-1);if(k<K)continue;
 const H=1n<<BigInt(k);let best=cap(2n*H)-cap(H),options=[];
 for(let d=0;d<=D;d++){
   const m=k-d,p=ring.get(m),{n,F,c}=U[d];let R=1n<<BigInt(m-1);
   for(let o=1;o<=m;o++){
    R-=p[o-1];const B=2n*n*p3[o]+BigInt(o),J=(B-1n).toString(2).length-1;
    if(J>=k)break;
    if(B>=3n*n*p3[o])throw Error("owner");
    const C=cap(B)-cap(1n<<BigInt(J)), NJ=P[J]-P[J-1];
    const A=BigInt(o)*(P[J-1]+(C<NJ?C:NJ)),count=c*R+A;
    if(count<best)best=count;options.push([d,R,A]);
   }
 }
 P[k]=P[k-1]+best;let z=Q*best;
 for(const [d,R,A] of options){
   const {F}=U[d],w=A<best?A:best,num=Q*(3n*w*H*H-3n*w*w*H+4n*w**3n),den=3n*H*H;
   const f=F*R+(num+den-1n)/den;if(f<z)z=f;
 }
 let num=Q*(3n*best*H*H-3n*best*best*H+4n*best**3n),den=3n*H*H,v=(num+den-1n)/den;
 if(v<z)z=v;total+=z<<BigInt(L-k);
}
const upper=Number((total*1000000000n+(Q<<BigInt(L))-1n)/(Q<<BigInt(L)))/1e9; if(K===69&&upper>=2.016)throw Error("bound");
if(50n**500n>=2n**491n*29n**290n*21n**210n)throw Error("entropy");
return upper;
};
console.log(replay());
```

Archive analogies: [Mondrian versus Petersen period seams](https://github.com/eliottcassidy2000/math/commit/74be0401adb3ef08340f8192294ddaa424631c39) distinguish coincidence from a shared physical period; the [ternary Ferrers rank cut](https://github.com/eliottcassidy2000/math/commit/f7cb8b48aec96b95fdb1dc4eb5c8479a5f645f3a) keeps the low portion of a named destination rather than giving it full capacity; [primitive Berggren parent chambers](https://github.com/eliottcassidy2000/math/commit/e32a1efafa0e1633d6e362c77aeac5728600b3a1) suggest filtering each lift orbit separately rather than guessing its average survival.
