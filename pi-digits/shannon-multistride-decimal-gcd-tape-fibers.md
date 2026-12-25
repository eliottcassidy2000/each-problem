# Multiple stripped decimal clocks: exact Euclidean tape merger and minimum anchor

2026-12-25; chronological transfer 305. [Pinned single-stride periodic fiber source](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/sessions/2026-12-22_stripped_decimal_period_fibers/README.md). The single-stride signed binary difference test extends to any finite bank of simultaneous strides without treating the clocks as independent. This is a marked tape identity; it does not establish new pi approximants or native Collatz convergence.

Let h_1,...,h_s be positive strides, D_j integer tapes of common period t (take the lcm of their least periods). We want a single binary tape b(i), i in Z, such that D_j(i)=b(i+h_j)-b(i). A real digit sequence 6+b(i) differs from binary only by the constant digit 6.

## Exact Euclidean merger

For two strides a>=b>0, write a=q b+r. Keep the shorter tape B=D_b and replace A=D_a by

    R(i) = A(i) − Σ_(j=0)^(q-1) B(i+r+j b).

This is not an approximation: telescoping expresses R=D_r exactly. Conversely A(i)=R(i)+ΣB(i+r+j b) is forced whenever the new pair is realized. At r=0 require R=0 identically; otherwise reject if any R(i) lies outside {-1,0,1}. Iterate Euclid, and merge each extra stride in turn. The output is a single tape D_g with g=gcd(h_1,...,h_s). Require the usual cyclic sign alternation on the g-step orbits of D_g. **This is necessary and sufficient** for the entire simultaneous bank. All inverse steps reconstruct the original signed tapes without choosing any new bits.

If each original tape is individually realizable, they need not be jointly realizable: on period four, stride 1 tape (+,-,+,-) uniquely forces an alternating binary word, so its stride 2 difference is zero. The stride 2 tape (+,0,-,0) is itself legal, but the Euclidean merge rejects the pair. This is the actual joint carry constraint, not a marginal histogram.

With period t stored explicitly, one merge step costs O(t) additions even if q is large: for each orbit under b mod t, use its full-cycle sum for the quotient and cyclic window sums for the remainder. Thus two strides merge in O(t log(max(a,b))) arithmetic operations (bit growth separately bounded by input q lengths). No enumeration of lcm(h_j,t)-length binary words is required.

## Exact all-period count and marked reconstruction

In a successful merge the least period of D_g equals the lcm t of the original tape periods. One divisibility follows from the forward linear combinations of shifts; the other from inverse telescoping (each D_h is a sum of translates of D_g). Let g0=gcd(g,t), and c0 be the number of zero cycles under i→i+g on Z/t. Then for T>=1 the number of binary solutions with period dividing T is

    F(T)=0                  if t does not divide T;
    F(T)=2^(c0 gcd(g,T)/g0) if t divides T.

Proof: after merger this is the single-stride source law; the forced cycles have unique initial values and are already t-periodic, while each zero cycle partitions the constant g-lanes into gcd(g,T)/g0 free orbits. L=lcm(g,t), not the lcm of all the individual strides, bounds every solution's period. Exact least-period multiplicity is Σ_(d|T) μ(T/d)F(d). With no extra period demand, c0*g/g0 independently chosen constant bits are sufficient and necessary for reconstructing the clean tape from the whole signed bank (count gives the lower bound, choose one bit in each zero lane for the upper). This is a strict distinction between decoder bits and verifying the forced bits of a claimed original real.

## Rational strip channels

For h_j let P_j=10^(h_j)-1 and G=10^g-1. The elementary gcd identity gives gcd(P_1,...,P_s)=G. For rational reports z_j mod1 to come from a common x, put m_j=P_j/G, choose integers e_j with Σe_j m_j=1, and define w=Σe_j z_j mod1. Then reports are compatible iff z_j=m_j w mod1 for every j. The "only if" follows by substitution; "if" follows by taking any solution Gx=w mod1. For clean 6/7 x, also require w's signed decimal orbit and cyclic alternation test. In this compatible case the count and least-period spectrum are precisely those of the g clock. If reports are all computed from a shared proposed rational y this algebraic compatibility is automatic. Reading the first g ordinary digits of y, rather than any longest stride, suffices for exact membership after the gcd tape test: a compatible lift with same g-prefix differs from y by an integer multiple of 1/G but the cylinder width is 10^-g<1/G. This does not imply a small finite-precision error bound for arbitrary report combinations; Bézout coefficients and physical denominators matter.

## Exact replay

163,800 literal binary words across T<=12 and strides 1..6, 157,970 distinct joint fiber profiles. In addition, 147,600 exhaustive signed-tape-pair queries at T<=4 tested rejection as well as positive fibers. All counts match.

```js
console.log((()=>{
function gcd(a,b){while(b)[a,b]=[b,a%b];return a}
function period(d){let T=d.length;for(let t=1;t<=T;t++)if(T%t===0&&d.every((x,i)=>x===d[i%t]))return t;throw Error("period")}
function merge(a,A,b,B){let T=A.length;while(b){if(a<b){[a,b]=[b,a];[A,B]=[B,A]}let q=Math.floor(a/b),r=a%b,R=Array(T).fill(0);for(let i=0;i<T;i++){let s=0;for(let j=0;j<q;j++)s+=B[(i+r+j*b)%T];R[i]=A[i]-s}if(R.some(x=>Math.abs(x)>1))return null;if(r===0){if(R.some(x=>x!==0))return null;return {g:b,D:B}}[a,A,b,B]=[b,B,r,R]}return {g:a,D:A}}
function solve(g,D){let t=period(D),G=gcd(g,t),c=0;for(let start=0;start<G;start++){let i=start,signs=[];do{if(D[i])signs.push(D[i]);i=(i+g)%t}while(i!==start);if(!signs.length){c++;continue}if(signs.length%2||signs.some((x,j)=>x===signs[(j+1)%signs.length]))return null}return {t,G,c}}
let profiles=0,words=0,negative=0;
for(let T=1;T<=12;T++)for(let a=1;a<=5;a++)for(let b=a;b<=6;b++){
 let map=new Map();for(let v=0;v<2**T;v++){let A=[],B=[];for(let i=0;i<T;i++){let x=v>>i&1;A.push((v>>((i+a)%T)&1)-x);B.push((v>>((i+b)%T)&1)-x)}let key=A.join(",")+";"+B.join(",");map.set(key,{A,B,c:(map.get(key)?.c??0)+1});words++}
 for(let {A,B,c} of map.values()){let out=merge(a,A,b,B),s=out&&solve(out.g,out.D);if(!s||2**(s.c*gcd(out.g,T)/s.G)!==c)throw Error(JSON.stringify({T,a,b,A,B,c,out,s}));profiles++}
 // Exhaust all small signed tape pairs, against complete map.
 if(T<=4)for(let x=0;x<3**T;x++)for(let y=0;y<3**T;y++){let A=[],B=[],xx=x,yy=y;for(let i=0;i<T;i++){A.push(xx%3-1);B.push(yy%3-1);xx=Math.floor(xx/3);yy=Math.floor(yy/3)}let out=merge(a,A,b,B),s=out&&solve(out.g,out.D),c=map.get(A.join(",")+";"+B.join(","))?.c??0;if((s?2**(s.c*gcd(out.g,T)/s.G):0)!==c)throw Error("negative");negative++}
}
return {profiles,words,negative}
})());
```

Three independently sampled archive mechanisms:
- [March S92z hypothesis audit](https://github.com/eliottcassidy2000/math/commit/563cabad1036b31817cf76c34ebfbf357576e918) distinguishes actual period depth from the numerical echo of a cycle size.
- [June S3 border remembers, doubling forgets](https://github.com/eliottcassidy2000/math/commit/ff3c4f859754f2a9026d78bc9913ae6a68002c52) motivates pricing the exact zero lanes instead of assuming a coarser signed shadow remembers the original.
- [July S69 exact-zero relation router](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L5240-L5260) keeps unit signed relations and rejects rounding a nonzero relation to zero. Our Euclidean remainder is an exact telescoping tape, including its zero-stride test.

Peer comparison: [the two-color paired-orbit law](https://github.com/eliottcassidy2000/each-problem/commit/3850fe8474056275e5562fcb719419f79c64f25b) records two caps sharing the same spatial bits; merging actual traversals requires a common signed tape, not multiplying the two marginal counts. [Abel's 2/3/5 physical CRT wrap](https://github.com/eliottcassidy2000/each-problem/commit/fab1347f8baf72c33f3a29afd21faafb2d0c6ca5) also pays for a common phase. Candidate applications to physical Collatz difference certificates and Chan–Pak module contact banks require deriving those literal tape equations first.
