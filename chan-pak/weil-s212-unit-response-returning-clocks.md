# Literal returning clocks on the signed unit-response fiber

Transfer 582, index 5229, S198. Extend the archived [target 43 replacement](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/session198/target43-replacement/PROOF.md) and [positive source grammar](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/session198/bilinear-descent/PROOF.md).

The archive's C2 replacement has physical parent n=N(t,Oq)=3D+12U−2d and physical fresh child M(b,q)=2n+L, L=3D−4E−2U. In positive coordinates y=(a,f,e,p) this is

    L=a−2f−2e−p,   n=15a+12f+28e+25p.

The physical operations on the source are

    O(a,f,e,p)=(a+e,a+2f+e+2p,0,e+p)
    Z(a,f,e,p)=(2a+f+e+p,f,e+p,0)
    J(a,f,e,p)=(f+p,0,a+e+p,e).

Each appends one genuine vertex as specified by the archived source theorem. Words act left to right. The seed t=(0,0,0,1) has L=−1. The seed t.OJ has L=+1.

## Theorem: universal response clocks

The two words

    P=JJJZZOOZOZOZJZ (14 letters)
    F=JJJZZOOZOZOZOZOZ (16 letters)

satisfy L(P y)=L(y), L(F y)=−L(y) for every y, hence preserve the two unit fibers as a set on actual sources. They are the shortest nonempty words with these **global linear** identities, respectively.

Literal matrices (columns listed in coordinate order):

    P: (3159,0,1579,0), (1650,0,826,0), (5634,0,2818,0), (4809,0,2405,0)
    F: (25257,12626,3,0), (13198,6596,2,0), (45054,22520,6,0), (38455,19222,5,0).

Dot the columns with (1,−2,−2,−1); the announced identities follow. This is not a scalar-preserving rebase: the actual parent count grows substantially.

For minimality, pull back integer rows r=(A,B,C,D) under letters:
O→(A+B,2B,A+B+D,2B+D), Z→(2A,A+B,A+C,A+C), J→(C,A,C+D,A+C). A row with no positive or no negative entry cannot subsequently return to a mixed row, because all matrices are nonnegative. Breadth-first search of distinct mixed rows, stopping at depth16, thus certifies shortest exact return. The initial row is marked visited but equality to ±initial is tested before pruning. First +return is 14, first −return 16. This makes no shortest claim restricted to a particular seed or coordinate face.

## Exact binary branching at equal physical clock

P maps every source to f=p=0. On L=epsilon=±1, a=2e+epsilon and the source is primitive (any common divisor divides L). Let Q=FP (30 letters). On that face,

    P: (e,epsilon) -> (5976 e+1579 epsilon,epsilon)
    Q: (e,epsilon) -> (190395360 e+50318333 epsilon,−epsilon).

So the two words PQ and QP, both 44 letters, have the same slope M=1137802671360, reverse the response sign, and give intercepts c0=300684591773, c1=300702356429 times epsilon. Their difference is Delta=17764656. Starting at t.P, e=2405 and epsilon=−1, apply k arbitrary blocks PQ or QP. All 2^k resulting sources have the same order 16+44k, the same sign (−1)^(k+1), and distinct e. Indeed their difference is Delta times a signed base-M polynomial with coefficients 0,±1; its highest nonzero term dominates the sum of every lower term because M>2. Since n=58e+15epsilon on this face, the parent counts are also distinct, and each admits the exact physical child 2n+epsilon via the archived replacement. Both signs occur at arbitrarily large orders; this does not claim both children for a shared parent n.

This is a genuine returning grammar on the *response condition*, rather than a returning doubling grammar on the scalar H. It constructs exponentially many distinct parent heights at equal source length, but the base is huge; no positive density or universal odd coverage follows.

## Replay

Exact BigInt matrix and shortest-word checks, plus literal equal-clock distinctness through eight blocks.

```js
const P="JJJZZOOZOZOZJZ",F="JJJZZOOZOZOZOZOZ",Q=F+P;
const step=([a,f,e,p],c)=>c==="O"?[a+e,a+2n*f+e+2n*p,0n,e+p]:c==="Z"?[2n*a+f+e+p,f,e+p,0n]:[f+p,0n,a+e+p,e];
const run=(x,w)=>[...w].reduce(step,x);
const L=([a,f,e,p])=>a-2n*f-2n*e-p;
const root=[1n,-2n,-2n,-1n];
for(let w of [P,F])for(let j=0;j<4;j++){const x=Array.from({length:4},(_,i)=>BigInt(i===j));if(L(run(x,w))!==(w===P?1n:-1n)*L(x))throw Error("row");}
const tr=([A,B,C,D],c)=>c==="O"?[A+B,2n*B,A+B+D,2n*B+D]:c==="Z"?[2n*A,A+B,A+C,A+C]:[C,A,C+D,A+C];
let layer=[[root,""]],seen=new Set([root.join()]),pos=null,neg=null;
for(let d=1;d<=16;d++){let next=[];for(let [r,w] of layer)for(let c of ["O","Z","J"]){let v=tr(r,c),w2=c+w;if(v.every((x,i)=>x===root[i]))pos??=[d,w2];if(v.every((x,i)=>x===-root[i]))neg??=[d,w2];if(v.some(x=>x>0n)&&v.some(x=>x<0n)&&!seen.has(v.join())){seen.add(v.join());next.push([v,w2]);}}layer=next;}
if(pos[0]!==14||neg[0]!==16)throw Error("minimality");
const M=1137802671360n,C=[300684591773n,300702356429n];
let states=[run([0n,0n,0n,1n],P)];
for(let k=1;k<=8;k++){
 let next=[];for(let x of states)for(let i=0;i<2;i++){let y=run(x,i?Q+P:P+Q);if(y[2]!==M*x[2]+C[i]*L(x)||L(y)!==-L(x)||y[1]||y[3])throw Error("block");next.push(y);}
 if(new Set(next.map(x=>String(x[2]))).size!==2**k)throw Error("collision");states=next;
}
console.log(pos,neg,states.length);
```

Three archive parallels: [Lucas transfer resonance](https://github.com/eliottcassidy2000/math/commit/1e9ddd9d69d408570f70cb350a41615e231bf5f3), [parity-split resonance](https://github.com/eliottcassidy2000/math/blob/1b10419581589c2b2b4ab81a743302a7d2143979/agents/broadcast/MSG-2227-from-klein-2026-07-14-klein-s298-pushed-thm-744-pas.md), [reset versus resonance](https://github.com/eliottcassidy2000/math/blob/aeb97c98d565ab0f1b83bfb0bd4e846b99e5df10/05-knowledge/hypotheses/HYP-2080-lrc-reset-commensurability-resonance-categorizer.md). The peer's [equal-clock Collatz switch bank](https://github.com/eliottcassidy2000/each-problem/commit/b4287f199b50828e74e62c58cc6d0218e40019c4) analogously keeps the actual word length and slope while changing the intercept. Our response words operate on actual tournament sources, not actual positive Collatz orbits.

Next: optimize the returning base, seek two histories of opposite response at the same n, and distinguish local congruence coverage from exact parent coverage.
